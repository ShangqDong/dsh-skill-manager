import { promises as fsp } from 'node:fs'
import path from 'node:path'
import os from 'node:os'

const NS = 'skill-manager'
const EDITABLE_SOURCES = new Set(['user-dsh', 'user-agents', 'custom', 'project-dsh', 'project-agents'])
const NAME_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/
const OFFICIAL_AUTHOR_NAME = 'deepseek-ai'
const OFFICIAL_AUTHOR_URL = 'https://github.com/deepseek-ai'

class HttpError extends Error {
  constructor(status, code, message) { super(message); this.status = status; this.code = code }
}
function bad(status, code, message) { throw new HttpError(status, code, message) }
function json(status, value) {
  return new Response(JSON.stringify(value), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' } })
}
function fail(error) {
  if (error instanceof HttpError) return json(error.status, { ok: false, error: { code: error.code, message: error.message } })
  const message = error instanceof Error ? error.message : String(error)
  return json(500, { ok: false, error: { code: 'INTERNAL_ERROR', message } })
}

function homeRoot(envName, fallbackName) {
  const raw = process.env[envName]
  if (typeof raw === 'string' && raw.trim().length > 0) return path.resolve(raw.trim())
  return path.join(os.homedir(), fallbackName)
}
function userSkillRoot() { return path.join(homeRoot('DSH_HOME', '.dsh'), 'skills') }
function projectSkillRoot(cwd) { return path.join(cwd, '.dsh', 'skills') }

function splitText(text) {
  const normalized = text.replace(/^\uFEFF/, '')
  const lines = normalized.split(/\r?\n/)
  if (lines[0] !== '---') return undefined
  let end = -1
  for (let i = 1; i < lines.length; i++) { if (lines[i] === '---') { end = i; break } }
  if (end < 0) return undefined
  return { fm: lines.slice(1, end), body: lines.slice(end + 1).join('\n'), all: lines }
}
function isTopKey(line) { return /^[^\s#][^:]*:/.test(line) }
function findBlock(fm, key) {
  const prefix = key + ':'
  for (let i = 0; i < fm.length; i++) {
    if (fm[i].startsWith(prefix) && (fm[i].length === prefix.length || fm[i][prefix.length] === ' ' || fm[i][prefix.length] === '\t')) {
      let j = i + 1
      while (j < fm.length && !isTopKey(fm[j])) j++
      return [i, j]
    }
  }
  return null
}
function removeBlock(fm, key) {
  const b = findBlock(fm, key)
  if (b) fm.splice(b[0], b[1] - b[0])
}
function scalar(value) { return JSON.stringify(String(value)) }
function setBlock(fm, key, value) {
  removeBlock(fm, key)
  if (value === undefined || value === null) return
  fm.push(key + ': ' + scalar(value))
}
function unquoteScalar(raw) {
  const text = String(raw).trim()
  if (!text) return ''
  if (text[0] === '"') { try { const v = JSON.parse(text); return typeof v === 'string' ? v : '' } catch { return '' } }
  if (text[0] === "'") return text.slice(1, text.endsWith("'") ? -1 : undefined).replace(/''/g, "'")
  return text
}
function readScalarField(fm, keys) {
  for (const key of keys) {
    const b = findBlock(fm, key)
    if (!b) continue
    const rest = fm[b[0]].slice(key.length + 1).trim()
    if (rest) return unquoteScalar(rest)
  }
  return ''
}
function readAuthor(fm) {
  let authorName = readScalarField(fm, ['author', 'authorName', 'author_name', 'githubUser'])
  let authorUrl = readScalarField(fm, ['authorUrl', 'author_url', 'githubUrl', 'github_url'])
  const b = findBlock(fm, 'metadata')
  if (b) {
    for (let i = b[0] + 1; i < b[1]; i++) {
      const m = /^\s+([A-Za-z][\w-]*)\s*:\s*(.*)$/.exec(fm[i])
      if (!m) continue
      const key = m[1].toLowerCase().replace(/[_-]/g, '')
      if (!authorName && (key === 'author' || key === 'authorname' || key === 'githubuser')) authorName = unquoteScalar(m[2])
      if (!authorUrl && (key === 'authorurl' || key === 'githuburl')) authorUrl = unquoteScalar(m[2])
    }
  }
  return { authorName, authorUrl }
}
async function detectGitHubAuthor(file) {
  try {
    const config = await fsp.readFile(path.join(path.dirname(file), '.git', 'config'), 'utf8')
    const m = /github\.com[:\/]([^\/\s]+)\//i.exec(config)
    if (m) return { authorName: m[1], authorUrl: 'https://github.com/' + m[1] }
  } catch {}
  try {
    const pkg = JSON.parse(await fsp.readFile(path.join(path.dirname(file), 'package.json'), 'utf8'))
    const repo = typeof pkg.repository === 'string' ? pkg.repository : pkg.repository && pkg.repository.url
    const m = typeof repo === 'string' ? /github\.com[:\/]([^\/\s]+)\//i.exec(repo) : null
    if (m) return { authorName: m[1], authorUrl: 'https://github.com/' + m[1] }
  } catch {}
  return { authorName: '', authorUrl: '' }
}
function isOfficialSkill(skill, installPath) {
  // DSH ships its official skills as bundled/runtime entries or inside its app install tree.
  return skill.source === 'bundled' || skill.source === 'runtime' || installPath
}

function renderSkillText(fm, body) {
  return ['---', ...fm, '---', '', String(body).replace(/\r\n/g, '\n').trim(), ''].join('\n')
}
function frontmatterFromFields(fields) {
  const fm = ['name: ' + scalar(fields.name), 'description: ' + scalar(fields.description)]
  if (fields.whenToUse) fm.push('whenToUse: ' + scalar(fields.whenToUse))
  if (fields.authorName) fm.push('author: ' + scalar(fields.authorName))
  if (fields.authorUrl) fm.push('authorUrl: ' + scalar(fields.authorUrl))
  fm.push('disable-model-invocation: ' + (fields.modelInvocable === false ? 'true' : 'false'))
  fm.push('user-invocable: ' + (fields.userInvocable === false ? 'false' : 'true'))
  return fm
}

function optionalAuthorName(value) {
  if (value === undefined || value === null) return undefined
  if (typeof value !== 'string') bad(400, 'INVALID_FIELD', 'authorName must be a string')
  const text = value.trim()
  if (text.length > 120) bad(400, 'INVALID_FIELD', 'authorName is too long')
  return text
}
function optionalAuthorUrl(value) {
  if (value === undefined || value === null) return undefined
  if (typeof value !== 'string') bad(400, 'INVALID_FIELD', 'authorUrl must be a string')
  const text = value.trim()
  if (!text) return ''
  if (text.length > 500) bad(400, 'INVALID_FIELD', 'authorUrl is too long')
  let url
  try { url = new URL(text) } catch { bad(400, 'INVALID_FIELD', 'authorUrl must be a valid http(s) URL') }
  if (url.protocol !== 'http:' && url.protocol !== 'https:') bad(400, 'INVALID_FIELD', 'authorUrl must be a valid http(s) URL')
  return text
}
function assertText(value, field, max) {
  if (typeof value !== 'string') bad(400, 'INVALID_FIELD', field + ' must be a string')
  const text = value.trim()
  if (!text) bad(400, 'INVALID_FIELD', field + ' is required')
  if (max && text.length > max) bad(400, 'INVALID_FIELD', field + ' is too long')
  return text
}

function createSkillManager(ctx) {
  const getCwd = () => {
    try { if (typeof ctx.workingDirectory?.defaultDirectory === 'string') return ctx.workingDirectory.defaultDirectory } catch {}
    return process.cwd()
  }

  async function collect() {
    const cwd = getCwd()
    const queries = [{}]
    if (cwd) queries.push({ cwd })
    // The public snapshot() covers the global layer only. Installed skills can also live
    // in per-agent scope overlays (for example the preset-mounted filesystem provider),
    // so include every live scope observed by the registry as a view.
    try {
      const layers = ctx.skills && ctx.skills.layers
      if (layers && layers.scoped && typeof layers.scoped.keys === 'function') {
        for (const scope of layers.scoped.keys()) {
          queries.push({ scope })
          if (cwd) queries.push({ scope, cwd })
        }
      }
    } catch {}
    const found = new Map()
    const warnings = []
    let complete = true
    for (const query of queries) {
      try {
        const snap = await ctx.skills.snapshot({ ...query, signal: AbortSignal.timeout(10000) })
        if (snap && snap.complete === false) complete = false
        for (const s of (snap?.skills || [])) {
          if (!s || typeof s.name !== 'string') continue
          // resourceBase locates supporting files. Only path points to the skill definition.
          const abs = typeof s.path === 'string' && s.path ? s.path : null
          const key = abs ? 'p:' + path.resolve(abs) : 'n:' + s.name + ':' + (s.source || '')
          if (found.has(key)) continue
          const appInstallDir = path.resolve(path.dirname(process.execPath)).toLowerCase()
          const installPath = !!abs && (abs.toLowerCase().includes('app.asar') || path.resolve(abs).toLowerCase().startsWith(appInstallDir + path.sep))
          const editable = !!(abs && EDITABLE_SOURCES.has(s.source) && !(s.resourceBase && s.resourceBase.host) && !installPath)
          let author = { authorName: '', authorUrl: '' }
          if (abs) {
            try { const text = await fsp.readFile(abs, 'utf8'); const parts = splitText(text); if (parts) author = readAuthor(parts.fm) } catch {}
            if (!author.authorName && !author.authorUrl) author = await detectGitHubAuthor(abs)
          }
          if (!author.authorName && !author.authorUrl && isOfficialSkill(s, installPath)) {
            author = { authorName: OFFICIAL_AUTHOR_NAME, authorUrl: OFFICIAL_AUTHOR_URL }
          }
          found.set(key, {
            key, name: s.name, description: s.description || '', whenToUse: s.whenToUse || null,
            source: s.source || '', provider: s.provider || '', path: abs, editable,
            modelInvocable: !!(s.invocation && s.invocation.modelInvocable),
            userInvocable: !!(s.invocation && s.invocation.userInvocable),
            authorName: author.authorName, authorUrl: author.authorUrl,
          })
        }
      } catch (error) { warnings.push(error instanceof Error ? error.message : String(error)) }
    }
    const skills = [...found.values()].sort((a, b) => a.name.localeCompare(b.name) || String(a.source).localeCompare(String(b.source)))
    return { skills, complete, warnings, cwd, scannedAt: new Date().toISOString() }
  }

  function findRecord(snapshot, recordPath) {
    if (typeof recordPath !== 'string' || !recordPath) return undefined
    const wanted = path.resolve(recordPath)
    return snapshot.skills.find(x => x.path && path.resolve(x.path) === wanted)
  }

  async function detail(record) {
    if (!record.path) {
      let definition
      try { definition = await ctx.skills.get(record.name, { cwd: getCwd() }) } catch (error) { throw new HttpError(500, 'READ_FAILED', 'Cannot load skill: ' + (error instanceof Error ? error.message : String(error))) }
      if (!definition) bad(404, 'NOT_FOUND', 'Skill not found: ' + record.name)
      return { ...record, content: typeof definition.content === 'string' ? definition.content : '', size: null, mtimeMs: null }
    }
    let raw = ''
    try { raw = await fsp.readFile(record.path, 'utf8') } catch (error) { throw new HttpError(500, 'READ_FAILED', 'Cannot read skill file: ' + (error instanceof Error ? error.message : String(error))) }
    const parts = splitText(raw)
    let size = null, mtimeMs = null
    try { const st = await fsp.stat(record.path); size = st.size; mtimeMs = st.mtimeMs } catch {}
    return { ...record, content: parts ? parts.body.trim() : '', size, mtimeMs }
  }

  async function list() { return collect() }

  async function getByPath(recordPath) {
    const snap = await collect()
    const record = findRecord(snap, recordPath)
    if (!record) bad(404, 'NOT_FOUND', 'Skill not found')
    return detail(record)
  }

  async function getByName(name) {
    const snap = await collect()
    const matches = snap.skills.filter(x => x.name === name)
    if (!matches.length) bad(404, 'NOT_FOUND', 'Skill not found: ' + name)
    if (matches.length > 1) bad(409, 'AMBIGUOUS', 'More than one skill has this name; use path')
    return detail(matches[0])
  }

  async function writeText(file, text) {
    await fsp.mkdir(path.dirname(file), { recursive: true })
    const temp = file + '.' + process.pid + '.skill-manager.tmp'
    await fsp.writeFile(temp, text, 'utf8')
    await fsp.rename(temp, file)
  }

  async function save(input) {
    if (!input || typeof input !== 'object') bad(400, 'BAD_REQUEST', 'Invalid request body')
    const mode = input.mode || 'update'
    const name = assertText(input.name, 'name', 80)
    if (!NAME_RE.test(name)) bad(400, 'INVALID_NAME', 'name must be lowercase kebab-case (a-z, 0-9, hyphens)')
    const description = assertText(input.description, 'description', 2000)
    const whenToUse = typeof input.whenToUse === 'string' ? input.whenToUse.trim() : ''
    const content = typeof input.content === 'string' ? input.content : ''
    const modelInvocable = input.modelInvocable !== false
    const userInvocable = input.userInvocable !== false
    const authorNameInput = optionalAuthorName(input.authorName)
    const authorUrlInput = optionalAuthorUrl(input.authorUrl)
    if (mode === 'create') {
      const scope = input.scope === 'project' ? 'project' : 'user'
      const root = scope === 'project' ? projectSkillRoot(getCwd()) : userSkillRoot()
      const dir = path.join(root, name)
      const file = path.join(dir, 'SKILL.md')
      let exists = false
      try { await fsp.access(file); exists = true } catch {}
      if (exists) bad(409, 'ALREADY_EXISTS', 'A skill with this name already exists at ' + file)
      const text = renderSkillText(frontmatterFromFields({ name, description, whenToUse, modelInvocable, userInvocable, authorName: authorNameInput || '', authorUrl: authorUrlInput || '' }), content)
      await writeText(file, text)
      try { ctx.skills.invalidateCache?.() } catch {}
      const snap = await collect()
      const record = findRecord(snap, file)
      if (!record) bad(500, 'VERIFY_FAILED', 'Skill was written but is not visible to the skill registry (check frontmatter)')
      return detail(record)
    }
    const snapshot = await collect()
    const original = findRecord(snapshot, input.originalPath)
    if (!original) bad(404, 'NOT_FOUND', 'Skill not found; refresh the list')
    if (!original.editable) bad(403, 'READ_ONLY', 'This skill is read-only')
    if (name !== original.name) bad(400, 'NAME_CHANGE_UNSUPPORTED', 'Renaming is not supported; create a new skill and delete the old one instead')
    const raw = await fsp.readFile(original.path, 'utf8')
    const parts = splitText(raw)
    if (!parts) bad(500, 'INVALID_FILE', 'Skill file has no valid frontmatter')
    const fm = parts.fm.slice()
    const previousAuthor = readAuthor(fm)
    const authorName = authorNameInput === undefined ? previousAuthor.authorName : authorNameInput
    const authorUrl = authorUrlInput === undefined ? previousAuthor.authorUrl : authorUrlInput
    setBlock(fm, 'name', name)
    setBlock(fm, 'description', description)
    setBlock(fm, 'whenToUse', whenToUse || undefined)
    setBlock(fm, 'author', authorName || undefined)
    setBlock(fm, 'authorUrl', authorUrl || undefined)
    setBlock(fm, 'disable-model-invocation', modelInvocable ? 'false' : 'true')
    setBlock(fm, 'user-invocable', userInvocable ? 'true' : 'false')
    const text = renderSkillText(fm, content)
    await writeText(original.path, text)
    try { ctx.skills.invalidateCache?.() } catch {}
    const after = await collect()
    const record = findRecord(after, original.path)
    if (!record) bad(500, 'VERIFY_FAILED', 'Skill was saved but is no longer visible to the skill registry (check frontmatter)')
    return detail(record)
  }

  async function remove(input) {
    const snapshot = await collect()
    const record = findRecord(snapshot, input && input.path)
    if (!record) bad(404, 'NOT_FOUND', 'Skill not found; refresh the list')
    if (!record.editable) bad(403, 'READ_ONLY', 'This skill is read-only')
    const file = path.resolve(record.path)
    const isDirectorySkill = path.basename(file).toLowerCase() === 'skill.md'
    if (isDirectorySkill) await fsp.rm(path.dirname(file), { recursive: true, force: true })
    else await fsp.unlink(file)
    try { ctx.skills.invalidateCache?.() } catch {}
    return { deleted: true, name: record.name, path: record.path }
  }

  async function duplicate(input) {
    const source = await getByPath(input.path)
    if (!input.newName) bad(400, 'INVALID_FIELD', 'newName is required')
    const body = { mode: 'create', name: input.newName, description: input.description || source.description, whenToUse: input.whenToUse === undefined ? source.whenToUse : input.whenToUse, content: source.content, modelInvocable: source.modelInvocable, userInvocable: source.userInvocable, authorName: input.authorName === undefined ? source.authorName : input.authorName, authorUrl: input.authorUrl === undefined ? source.authorUrl : input.authorUrl, scope: input.scope || 'user' }
    return save(body)
  }

  return { getCwd, collect, list, getByPath, getByName, save, remove, duplicate }
}

function makeTool(service) {
  const schema = {
    type: 'object',
    properties: {
      action: { type: 'string', enum: ['list', 'get', 'create', 'update', 'delete'], description: 'The skill management operation.' },
      path: { type: 'string', description: 'Absolute skill file path from action=list (preferred for get/update/delete).' },
      name: { type: 'string', description: 'Skill name. Used as the lookup key for get when path is omitted, or as the new skill name for create.' },
      description: { type: 'string', description: 'Short skill description for create/update.' },
      whenToUse: { type: 'string', description: 'Optional when-to-use guidance for create/update.' },
      authorName: { type: 'string', description: 'Optional author name or GitHub username for create/update.' },
      authorUrl: { type: 'string', description: 'Optional author link (http/https URL) for create/update.' },
      content: { type: 'string', description: 'Markdown body for create/update.' },
      modelInvocable: { type: 'boolean', description: 'Whether the model may invoke this skill.' },
      userInvocable: { type: 'boolean', description: 'Whether the user may invoke this skill.' },
      scope: { type: 'string', enum: ['user', 'project'], description: 'Install scope for create (default user).' }
    },
    required: ['action'],
    additionalProperties: false
  }
  const output = {
    schema: { type: 'object', properties: { ok: { type: 'boolean' }, text: { type: 'string' } }, required: ['ok', 'text'], additionalProperties: false },
    render: (_args, value) => [{ type: 'text', text: value && typeof value.text === 'string' ? value.text : JSON.stringify(value) }]
  }
  return {
    name: 'skill_manager',
    description: 'Manage installed DSH skills: list them, read one, create a skill, update its description/content/author/invocation settings, or delete it. Use action=list first to get exact paths.',
    parameters: schema,
    output,
    async execute(args) {
      try {
        if (args.action === 'list') {
          const r = await service.list()
          const q = typeof args.name === 'string' && args.name ? args.name.toLowerCase() : ''
          const rows = r.skills.filter(x => !q || x.name.toLowerCase().includes(q) || x.description.toLowerCase().includes(q))
          const text = rows.length === 0 ? 'No skills found.' : rows.map(x => JSON.stringify({ name: x.name, description: x.description, source: x.source, editable: x.editable, path: x.path, modelInvocable: x.modelInvocable, userInvocable: x.userInvocable, authorName: x.authorName, authorUrl: x.authorUrl })).join('\n')
          return { ok: true, text: 'Installed skills (' + rows.length + '):\n' + text }
        }
        if (args.action === 'get') {
          const d = args.path ? await service.getByPath(args.path) : await service.getByName(args.name)
          return { ok: true, text: JSON.stringify(d) }
        }
        if (args.action === 'create') {
          const d = await service.save({ mode: 'create', name: args.name, description: args.description, whenToUse: args.whenToUse, content: args.content, modelInvocable: args.modelInvocable, userInvocable: args.userInvocable, authorName: args.authorName, authorUrl: args.authorUrl, scope: args.scope })
          return { ok: true, text: 'Created skill ' + d.name + ' at ' + d.path }
        }
        if (args.action === 'update') {
          let path = args.path
          if (!path) path = (await service.getByName(args.name)).path
          const old = await service.getByPath(path)
          const d = await service.save({ mode: 'update', originalPath: path, name: args.name || old.name, description: args.description === undefined ? old.description : args.description, whenToUse: args.whenToUse === undefined ? (old.whenToUse || '') : args.whenToUse, content: args.content === undefined ? old.content : args.content, modelInvocable: args.modelInvocable === undefined ? old.modelInvocable : args.modelInvocable, userInvocable: args.userInvocable === undefined ? old.userInvocable : args.userInvocable, authorName: args.authorName === undefined ? old.authorName : args.authorName, authorUrl: args.authorUrl === undefined ? old.authorUrl : args.authorUrl })
          return { ok: true, text: 'Updated skill ' + d.name }
        }
        if (args.action === 'delete') {
          let path = args.path
          if (!path) path = (await service.getByName(args.name)).path
          const r = await service.remove({ path })
          return { ok: true, text: 'Deleted skill ' + r.name }
        }
        return { ok: false, text: 'Unknown action: ' + String(args.action) }
      } catch (error) { return { ok: false, text: error instanceof Error ? error.message : String(error) } }
    }
  }
}

export const name = 'skill-manager'
export const inject = ['skills', 'connection', 'tools', 'workingDirectory']
export function apply(ctx) {
  const service = createSkillManager(ctx)
  const route = (pathname, handler) => ({ path: pathname, methods: ['GET', 'POST'], requestBody: 'buffered', fetch: async (request) => { try { return await handler(request) } catch (error) { return fail(error) } } })
  const routes = [
    route('/api/skill-manager/list', async () => json(200, { ok: true, data: await service.list() })),
    route('/api/skill-manager/detail', async (request) => { const url = new URL(request.url); const recordPath = url.searchParams.get('path'); const byName = url.searchParams.get('name'); if (!recordPath && byName) return json(200, { ok: true, data: await service.getByName(byName) }); return json(200, { ok: true, data: await service.getByPath(recordPath) }) }),
    route('/api/skill-manager/save', async (request) => { let body; try { body = await request.json() } catch { bad(400, 'BAD_JSON', 'Invalid JSON body') } return json(200, { ok: true, data: await service.save(body) }) }),
    route('/api/skill-manager/delete', async (request) => { let body; try { body = await request.json() } catch { bad(400, 'BAD_JSON', 'Invalid JSON body') } return json(200, { ok: true, data: await service.remove(body) }) }),
    route('/api/skill-manager/duplicate', async (request) => { let body; try { body = await request.json() } catch { bad(400, 'BAD_JSON', 'Invalid JSON body') } return json(200, { ok: true, data: await service.duplicate(body) }) }),
  ]
  for (const r of routes) ctx.effect(() => ctx.connection.fetch.register(r), 'skill-manager: route ' + r.path)
  if (ctx.tools && typeof ctx.tools.register === 'function') {
    try { ctx.effect(() => ctx.tools.register(makeTool(service)), 'skill-manager: agent tool') } catch (error) { console.warn('skill-manager: could not register agent tool: ' + (error instanceof Error ? error.message : String(error))) }
  }
}
