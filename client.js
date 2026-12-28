(function () {
  window.__ModuleLoader__.load({
    id: '@local/dsh-skill-manager',
    factory(require) {
      const React = require('react')
      const h = React.createElement
      const { useState, useEffect, useCallback, useMemo } = React
      const NS = 'skill-manager'
      const PANEL_ID = 'skill-manager'
      const CSS = ".sm-root{display:flex;flex-direction:column;box-sizing:border-box;height:100%;min-height:0;background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-primary);container-type:inline-size;}\n.sm-scroll{flex:1;min-height:0;overflow-y:auto;}\n.sm-inner{width:100%;max-width:1040px;margin:0 auto;padding:28px clamp(20px,3vw,44px) 64px;box-sizing:border-box;}\n.sm-top{display:flex;align-items:flex-start;justify-content:space-between;gap:20px;flex-wrap:wrap;}\n.sm-heading{display:flex;align-items:flex-start;gap:14px;}\n.sm-mark{width:42px;height:42px;flex:none;border-radius:12px;display:flex;align-items:center;justify-content:center;background:var(--dsw-alias-brand-primary);color:var(--dsw-alias-label-primary-foreground);}\n.sm-title{margin:0;font-size:27px;line-height:1.25;font-weight:650;letter-spacing:-.02em;color:var(--dsw-alias-label-primary);}\n.sm-subtitle{margin:5px 0 0;font-size:13px;line-height:1.6;color:var(--dsw-alias-label-secondary);}\n.sm-headactions{display:flex;align-items:center;gap:8px;padding-top:4px;}\n.sm-btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;height:34px;padding:0 12px;border:1px solid transparent;border-radius:9px;background:transparent;color:var(--dsw-alias-label-primary);font:inherit;font-size:13px;font-weight:500;white-space:nowrap;cursor:pointer;transition:background .12s,border-color .12s,color .12s,opacity .12s;}\n.sm-btn:hover:not(:disabled){background:var(--dsw-alias-interactive-bg-hover);}\n.sm-btn:active:not(:disabled){background:var(--dsw-alias-interactive-bg-active);}\n.sm-btn:focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:2px;}\n.sm-btn:disabled{opacity:.38;cursor:not-allowed;}\n.sm-btn-primary{background:var(--dsw-alias-button-primary-fill);color:var(--dsw-alias-label-primary-foreground);border-color:var(--dsw-alias-button-primary-fill);}\n.sm-btn-primary:hover:not(:disabled){background:var(--dsw-alias-button-primary-hover);border-color:var(--dsw-alias-button-primary-hover);}\n.sm-btn-outline{border-color:var(--dsw-alias-border-l2);background:var(--dsw-alias-bg-layer-1);}\n.sm-btn-danger{color:var(--dsw-alias-state-error-primary);}\n.sm-btn-sm{height:29px;padding:0 9px;font-size:12px;border-radius:7px;}\n.sm-iconbtn{width:34px;padding:0;}\n.sm-stats{display:flex;flex-wrap:wrap;gap:8px;margin-top:22px;}\n.sm-stat{display:inline-flex;align-items:baseline;gap:6px;padding:5px 12px;border:1px solid var(--dsw-alias-border-l1);border-radius:999px;background:var(--dsw-alias-bg-layer-1);font-size:12px;line-height:1.4;color:var(--dsw-alias-label-secondary);}\n.sm-stat b{font-size:13px;font-weight:600;color:var(--dsw-alias-label-primary);font-variant-numeric:tabular-nums;}\n.sm-toolbar{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-top:24px;}\n.sm-search{position:relative;flex:1;min-width:230px;}\n.sm-search input{box-sizing:border-box;width:100%;height:38px;padding:0 14px 0 36px;border:1px solid var(--dsw-alias-border-l2);border-radius:10px;background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary);font:inherit;font-size:13.5px;outline:none;}\n.sm-search input::placeholder{color:var(--dsw-alias-label-tertiary);}\n.sm-search input:focus{border-color:var(--dsw-alias-brand-primary);box-shadow:0 0 0 2px color-mix(in srgb,var(--dsw-alias-brand-primary) 15%,transparent);}\n.sm-search-icon{position:absolute;left:12px;top:11px;color:var(--dsw-alias-label-tertiary);pointer-events:none;}\n.sm-seg{display:flex;padding:3px;gap:2px;background:var(--dsw-alias-bg-layer-2);border:1px solid var(--dsw-alias-border-l1);border-radius:10px;}\n.sm-seg button{height:30px;padding:0 11px;border:0;border-radius:7px;background:transparent;color:var(--dsw-alias-label-secondary);font:inherit;font-size:12px;cursor:pointer;}\n.sm-seg button[aria-pressed=true]{background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary);box-shadow:0 1px 2px rgba(0,0,0,.08);}\n.sm-seg button:focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:-1px;}\n.sm-list{display:flex;flex-direction:column;gap:8px;margin:14px 0 0;padding:0;list-style:none;}\n.sm-card{display:flex;align-items:center;gap:12px;padding:9px 14px;border:1px solid var(--dsw-alias-border-l1);border-radius:12px;background:var(--dsw-alias-bg-layer-1);transition:border-color .12s,box-shadow .12s;}\n.sm-card:hover{border-color:var(--dsw-alias-border-l2);box-shadow:0 3px 14px rgba(0,0,0,.06);}\n.sm-card-icon{width:30px;height:30px;flex:none;border-radius:8px;display:flex;align-items:center;justify-content:center;background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-brand-primary);}\n.sm-card-main{flex:1;min-width:0;}\n.sm-name-row{display:flex;align-items:center;gap:5px;row-gap:3px;flex-wrap:wrap;}\n.sm-name{margin:0;font-size:14.5px;font-weight:600;line-height:1.4;color:var(--dsw-alias-label-primary);}\n.sm-desc{margin-top:1px;font-size:13px;line-height:1.45;color:var(--dsw-alias-label-secondary);overflow-wrap:anywhere;display:-webkit-box;-webkit-line-clamp:1;-webkit-box-orient:vertical;overflow:hidden;}\n.sm-chip{display:inline-flex;align-items:center;height:18px;padding:0 5px;border:1px solid var(--dsw-alias-border-l1);border-radius:5px;background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-secondary);font-size:10.5px;line-height:1;white-space:nowrap;}\n.sm-chip-ok{color:var(--dsw-alias-state-success-primary);border-color:var(--dsw-alias-state-success-tertiary);}\n.sm-chip-off{color:var(--dsw-alias-label-tertiary);}\n.sm-author{display:inline-flex;align-items:center;gap:1px;font-size:11.5px;line-height:1.4;color:var(--dsw-alias-label-tertiary);white-space:nowrap;}\n.sm-author a{color:var(--dsw-alias-label-secondary);text-decoration:none;border-bottom:1px dotted var(--dsw-alias-border-l2);}\n.sm-author a:hover{color:var(--dsw-alias-brand-primary);border-bottom-color:currentColor;}\n.sm-author-empty{opacity:.78;}\n.sm-detail-link{color:var(--dsw-alias-brand-primary);text-decoration:none;border-bottom:1px dotted currentColor;}\n.sm-card-actions{display:flex;align-items:center;gap:3px;flex:none;}\n.sm-empty{padding:44px 20px;text-align:center;border:1px dashed var(--dsw-alias-border-l2);border-radius:14px;margin-top:16px;}\n.sm-empty-title{font-size:15px;font-weight:600;}\n.sm-empty-body{margin:5px 0 14px;font-size:13px;color:var(--dsw-alias-label-secondary);}\n.sm-loading{padding:60px 20px;text-align:center;color:var(--dsw-alias-label-secondary);font-size:13px;}\n.sm-error{margin-top:16px;padding:14px 16px;border:1px solid var(--dsw-alias-state-error-secondary);border-radius:10px;color:var(--dsw-alias-state-error-primary);font-size:13px;background:var(--dsw-alias-bg-layer-1);}\n.sm-footnote{display:flex;align-items:center;gap:6px;margin-top:18px;color:var(--dsw-alias-label-tertiary);font-size:12px;line-height:1.5;}\n.sm-overlay{position:fixed;inset:0;z-index:10000;display:flex;align-items:center;justify-content:center;padding:24px;background:color-mix(in srgb,var(--dsw-alias-label-primary) 28%,transparent);}\n.sm-modal{display:flex;flex-direction:column;width:100%;max-height:calc(100vh - 48px);outline:none;border:1px solid var(--dsw-alias-border-l2);border-radius:18px;background:var(--dsw-alias-bg-layer-1);box-shadow:0 24px 80px rgba(0,0,0,.22);overflow:hidden;color:var(--dsw-alias-label-primary);}\n.sm-modal-head{display:flex;align-items:flex-start;justify-content:space-between;gap:16px;padding:20px 24px 14px;border-bottom:1px solid var(--dsw-alias-border-l1);}\n.sm-modal-title{margin:0;font-size:18px;font-weight:600;line-height:1.4;}\n.sm-modal-sub{margin:4px 0 0;font-size:12.5px;color:var(--dsw-alias-label-secondary);line-height:1.5;}\n.sm-modal-body{padding:18px 24px 20px;overflow:auto;display:flex;flex-direction:column;gap:14px;}\n.sm-modal-foot{display:flex;align-items:center;justify-content:flex-end;gap:8px;padding:14px 24px;border-top:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-layer-2);}\n.sm-field{display:flex;flex-direction:column;gap:5px;}\n.sm-field-label{font-size:12.5px;font-weight:600;color:var(--dsw-alias-label-primary);}\n.sm-field-hint{font-size:11.5px;color:var(--dsw-alias-label-tertiary);line-height:1.5;}\n.sm-input,.sm-textarea,.sm-select{box-sizing:border-box;width:100%;border:1px solid var(--dsw-alias-border-l2);border-radius:8px;background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-primary);font:inherit;font-size:13.5px;line-height:1.5;padding:8px 10px;outline:none;}\n.sm-input{height:35px;}\n.sm-textarea{resize:vertical;min-height:64px;}\n.sm-input:focus,.sm-textarea:focus,.sm-select:focus{border-color:var(--dsw-alias-brand-primary);box-shadow:0 0 0 2px color-mix(in srgb,var(--dsw-alias-brand-primary) 15%,transparent);}\n.sm-input:disabled{opacity:.6;cursor:not-allowed;}\n.sm-code{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:12.5px;}\n.sm-checkrow{display:flex;gap:22px;flex-wrap:wrap;}\n.sm-check{display:inline-flex;align-items:center;gap:6px;font-size:13px;cursor:pointer;}\n.sm-form-error{padding:8px 10px;border-radius:7px;background:var(--dsw-alias-state-error-secondary);color:var(--dsw-alias-state-error-primary);font-size:12.5px;line-height:1.5;}\n.sm-detail-grid{display:grid;grid-template-columns:92px 1fr;gap:9px 14px;font-size:13px;line-height:1.55;}\n.sm-detail-key{color:var(--dsw-alias-label-tertiary);}\n.sm-detail-val{min-width:0;overflow-wrap:anywhere;}\n.sm-pre{margin:0;padding:12px 14px;border:1px solid var(--dsw-alias-border-l1);border-radius:8px;background:var(--dsw-alias-bg-base);font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:12.5px;line-height:1.6;white-space:pre-wrap;overflow-wrap:anywhere;max-height:320px;overflow:auto;}\n.sm-toast{position:fixed;left:50%;bottom:32px;z-index:10010;transform:translateX(-50%);display:flex;align-items:center;gap:8px;padding:9px 14px;border:1px solid var(--dsw-alias-border-l2);border-radius:10px;background:var(--dsw-alias-toast-bg);color:var(--dsw-alias-toast-label);font-size:13px;box-shadow:0 8px 30px rgba(0,0,0,.18);}\n.sm-toast-error{color:var(--dsw-alias-state-error-primary);}\n.sm-toast button{padding:0;margin-left:4px;border:0;background:transparent;color:inherit;cursor:pointer;display:flex;}\n@container (max-width:720px){.sm-inner{padding:20px clamp(16px,3vw,28px) 48px}.sm-root-settings .sm-mark{width:32px;height:32px;border-radius:9px}.sm-root-settings .sm-title{font-size:22px}.sm-card{align-items:flex-start;flex-wrap:wrap}.sm-card-actions{width:100%;justify-content:flex-end}.sm-headactions{width:100%;padding-top:0}.sm-overlay{padding:10px}}"
      const MESSAGES = {"zh":{"title":"skill manager","subtitle":"查看、创建、编辑和删除已安装的 Skill。","header.new":"新建 Skill","header.refresh":"刷新","search.placeholder":"搜索 Skill 名称或描述…","filter.all":"全部","filter.editable":"可编辑","filter.readonly":"只读","stat.total":"已安装","stat.editable":"可编辑","stat.readonly":"只读","loading":"正在加载 Skill…","loadFailed":"加载失败：{message}","retry":"重试","empty.title":"没有找到 Skill","empty.body":"试试修改搜索或筛选条件。","empty.create":"新建 Skill","action.view":"查看","action.edit":"编辑","action.delete":"删除","action.cancel":"取消","action.save":"保存更改","action.saving":"保存中…","action.create":"创建 Skill","action.creating":"创建中…","action.deleting":"删除中…","action.close":"关闭","badge.modelOn":"模型可调用","badge.modelOff":"模型不可调用","badge.userOn":"用户可调用","badge.userOff":"用户不可调用","badge.readonly":"只读","source.user-dsh":"用户","source.user-agents":"用户 · Agents","source.custom":"自定义","source.project-dsh":"项目","source.project-agents":"项目 · Agents","source.bundled":"内置","source.runtime":"运行时","detail.title":"Skill 详情","detail.copy":"复制内容","detail.copied":"已复制到剪贴板","detail.emptyContent":"（无内容）","detail.noWhen":"未设置","field.name":"名称","field.nameHint":"小写字母、数字和连字符，例如 my-skill","field.description":"简单描述","field.descriptionHint":"显示在 Skill 列表里的一句话说明","field.when":"何时使用（whenToUse）","field.whenHint":"可选：告诉模型何时应该使用这个 Skill","field.content":"内容（Markdown）","field.contentHint":"SKILL.md 的正文部分","field.model":"允许模型调用","field.user":"允许用户调用","field.scope":"安装位置","scope.user":"用户级 · ~/.dsh/skills","scope.project":"项目级 · .dsh/skills","field.nameReadonly":"名称创建后不可更改。","validation.name":"名称需为小写字母、数字和连字符（例如 my-skill）","validation.description":"请填写简单描述","save.success":"已保存 {name}","save.created":"已创建 {name}","delete.title":"删除 Skill","delete.message":"确定要删除 {name} 吗？","delete.warning":"还会删除这个 Skill 的资源目录，操作不可恢复。","delete.success":"已删除 {name}","error":"操作失败：{message}","help":"用户级和项目级 Skill 可以编辑。内置 Skill 为只读。","detail.invocation":"调用权限","detail.provider":"提供方","create.title":"新建 Skill","edit.title":"编辑 Skill","detail.path":"路径","filter.label":"按可编辑性筛选","loadPartial":"部分 Skill 未能读取，列表可能不完整。","empty.noneTitle":"还没有安装 Skill","empty.noneBody":"点击「新建 Skill」创建第一个 Skill。","detail.author":"作者","detail.authorLink":"作者链接","field.authorName":"作者（GitHub 用户）","field.authorNameHint":"可选。填写作者名，例如 GitHub 用户名","field.authorUrl":"作者链接","field.authorUrlHint":"可选。GitHub 主页或仓库链接（http/https）","placeholder.authorName":"例如：kgraph57","placeholder.authorUrl":"https://github.com/kgraph57","author.label":"作者：","author.none":"未填写作者","validation.authorUrl":"作者链接需以 http:// 或 https:// 开头"},"en":{"title":"skill manager","subtitle":"View, create, edit, and delete installed skills.","header.new":"New skill","header.refresh":"Refresh","search.placeholder":"Search skill name or description…","filter.all":"All","filter.editable":"Editable","filter.readonly":"Read-only","stat.total":"Installed","stat.editable":"Editable","stat.readonly":"Read-only","loading":"Loading skills…","loadFailed":"Failed to load: {message}","retry":"Retry","empty.title":"No skills found","empty.body":"Try a different search or filter.","empty.create":"New skill","action.view":"View","action.edit":"Edit","action.delete":"Delete","action.cancel":"Cancel","action.save":"Save changes","action.saving":"Saving…","action.create":"Create skill","action.creating":"Creating…","action.deleting":"Deleting…","action.close":"Close","badge.modelOn":"Model-invocable","badge.modelOff":"Model hidden","badge.userOn":"User-invocable","badge.userOff":"User hidden","badge.readonly":"Read-only","source.user-dsh":"User","source.user-agents":"User · Agents","source.custom":"Custom","source.project-dsh":"Project","source.project-agents":"Project · Agents","source.bundled":"Built-in","source.runtime":"Runtime","detail.title":"Skill details","detail.copy":"Copy content","detail.copied":"Copied to clipboard","detail.emptyContent":"(empty)","detail.noWhen":"Not set","field.name":"Name","field.nameHint":"Lowercase letters, digits and hyphens, e.g. my-skill","field.description":"Short description","field.descriptionHint":"One line shown in the skill list","field.when":"When to use (whenToUse)","field.whenHint":"Optional guidance for when a model should use this skill","field.content":"Content (Markdown)","field.contentHint":"The body of SKILL.md","field.model":"Allow model invocation","field.user":"Allow user invocation","field.scope":"Install location","scope.user":"User · ~/.dsh/skills","scope.project":"Project · .dsh/skills","field.nameReadonly":"The name cannot be changed after creation.","validation.name":"Name must be lowercase letters, digits and hyphens (e.g. my-skill)","validation.description":"A short description is required","save.success":"Saved {name}","save.created":"Created {name}","delete.title":"Delete skill","delete.message":"Delete {name}?","delete.warning":"This also deletes the skill resource directory and cannot be undone.","delete.success":"Deleted {name}","error":"Operation failed: {message}","help":"User and project skills are editable. Built-in skills are read-only.","detail.invocation":"Invocation","detail.provider":"Provider","create.title":"Create Skill","edit.title":"Edit Skill","detail.path":"Path","filter.label":"Filter by editability","loadPartial":"Some skills could not be read; this list may be incomplete.","empty.noneTitle":"No skills installed","empty.noneBody":"Use “New skill” to create your first skill.","detail.author":"Author","detail.authorLink":"Author link","field.authorName":"Author (GitHub user)","field.authorNameHint":"Optional. Author name, e.g. a GitHub username","field.authorUrl":"Author link","field.authorUrlHint":"Optional GitHub profile or repository URL (http/https)","placeholder.authorName":"e.g. kgraph57","placeholder.authorUrl":"https://github.com/kgraph57","author.label":"Author: ","author.none":"No author","validation.authorUrl":"Author link must start with http:// or https://"}}
      const ICONS = {"search":["m21 21-4.3-4.3","M19 11a8 8 0 1 1-16 0 8 8 0 0 1 16 0Z"],"plus":["M12 5v14","M5 12h14"],"refresh":["M20 11a8 8 0 1 0-2.3 5.7","M20 4v7h-7"],"edit":["M12 20h9","M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"],"trash":["M3 6h18","M8 6V4h8v2","M19 6l-1 14H6L5 6","M10 11v6","M14 11v6"],"eye":["M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z","M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"],"x":["m18 6-12 12","m6 6 12 12"],"book":["M4 19.5A2.5 2.5 0 0 1 6.5 17H20","M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z"],"copy":["M8 8h12v12H8z","M4 16V4h12"],"check":["M20 6 9 17l-5-5"],"warn":["M12 9v4","M12 17h.01","M10.3 3.6 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.6a2 2 0 0 0-3.4 0Z"]}
      let translate = function (key) { return key }
      function t(key, params) { try { const v = translate(key, params); return v === undefined ? key : v } catch (_) { return key } }
      function sourceText(source) { const key = 'source.' + source; const v = t(key); return v === key ? source : v }

      async function apiGet(url) {
        const response = await fetch(url, { headers: { accept: 'application/json' } })
        let payload = null
        try { payload = await response.json() } catch (_) {}
        if (!response.ok || !payload || payload.ok === false) {
          throw new Error((payload && payload.error && payload.error.message) || ('HTTP ' + response.status))
        }
        return payload.data
      }
      async function apiPost(url, body) {
        const response = await fetch(url, { method: 'POST', headers: { accept: 'application/json', 'content-type': 'application/json' }, body: JSON.stringify(body) })
        let payload = null
        try { payload = await response.json() } catch (_) {}
        if (!response.ok || !payload || payload.ok === false) {
          throw new Error((payload && payload.error && payload.error.message) || ('HTTP ' + response.status))
        }
        return payload.data
      }

      function Icon(props) {
        const paths = ICONS[props.name] || []
        return h('svg', { viewBox: '0 0 24 24', width: props.size || 16, height: props.size || 16, fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': 'true' },
          paths.map(function (d) { return h('path', { key: d, d: d }) }))
      }
      function Button(props) {
        const rest = Object.assign({}, props)
        delete rest.variant; delete rest.icon; delete rest.children; delete rest.small
        return h('button', Object.assign({ type: 'button', className: 'sm-btn' + (props.variant ? ' sm-btn-' + props.variant : '') + (props.small ? ' sm-btn-sm' : '') }, rest),
          props.icon ? h(Icon, { name: props.icon, size: props.small ? 13 : 15 }) : null, props.children)
      }
      function Badge(props) { return h('span', { className: 'sm-chip' + (props.tone ? ' sm-chip-' + props.tone : '') }, props.children) }
      function Modal(props) {
        const ref = React.useRef(null)
        const openerRef = React.useRef(document.activeElement)
        const onCloseRef = React.useRef(props.onClose)
        onCloseRef.current = props.onClose
        useEffect(function () {
          const prev = openerRef.current
          const dialog = ref.current
          if (dialog && !dialog.contains(document.activeElement)) dialog.focus()
          function onKey(e) {
            if (e.key === 'Escape') { e.preventDefault(); onCloseRef.current(); return }
            if (e.key !== 'Tab' || !dialog) return
            const list = Array.prototype.slice.call(dialog.querySelectorAll('button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])')).filter(function (el) { return el.offsetParent !== null })
            if (!list.length) { e.preventDefault(); dialog.focus(); return }
            const first = list[0], last = list[list.length - 1]
            if (document.activeElement === dialog) { e.preventDefault(); (e.shiftKey ? last : first).focus(); return }
            if (!dialog.contains(document.activeElement)) { e.preventDefault(); (e.shiftKey ? last : first).focus(); return }
            if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
            else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
          }
          window.addEventListener('keydown', onKey)
          return function () { window.removeEventListener('keydown', onKey); if (prev && typeof prev.focus === 'function' && document.contains(prev)) prev.focus() }
        }, [])
        return h('div', { className: 'sm-overlay', onMouseDown: function (e) { if (e.target === e.currentTarget) props.onClose() } },
          h('div', { ref: ref, className: 'sm-modal', role: 'dialog', 'aria-modal': 'true', 'aria-label': props.title, tabIndex: -1, style: { maxWidth: props.width || 560 } },
            h('div', { className: 'sm-modal-head' },
              h('div', null, h('h2', { className: 'sm-modal-title' }, props.title), props.subtitle ? h('p', { className: 'sm-modal-sub' }, props.subtitle) : null),
              h('button', { type: 'button', className: 'sm-btn sm-iconbtn', onClick: props.onClose, 'aria-label': t('action.close'), title: t('action.close') }, h(Icon, { name: 'x', size: 18 }))),
            h('div', { className: 'sm-modal-body' }, props.children),
            props.footer ? h('div', { className: 'sm-modal-foot' }, props.footer) : null))
      }
      function Field(props) {
        return h('label', { className: 'sm-field' },
          h('span', { className: 'sm-field-label' }, props.label),
          props.children,
          props.hint ? h('span', { className: 'sm-field-hint' }, props.hint) : null)
      }

      function safeHttpUrl(value) {
        const url = typeof value === 'string' ? value.trim() : ''
        return /^https?:\/\//i.test(url) ? url : ''
      }
      function AuthorTag(props) {
        const name = typeof props.authorName === 'string' ? props.authorName.trim() : ''
        const url = safeHttpUrl(props.authorUrl)
        if (!name && !url) return h('span', { className: 'sm-author sm-author-empty' }, t('author.none'))
        return h('span', { className: 'sm-author' }, t('author.label'),
          url ? h('a', { href: url, target: '_blank', rel: 'noopener noreferrer', title: url }, (name || url) + ' ↗') : (name || url))
      }
      function SkillCard(props) {
        const s = props.skill
        const editable = !!s.editable
        const ro = editable ? '' : ' · ' + t('badge.readonly')
        return h('li', { className: 'sm-card' },
          h('div', { className: 'sm-card-icon' }, h(Icon, { name: 'book', size: 18 })),
          h('div', { className: 'sm-card-main' },
            h('div', { className: 'sm-name-row' },
              h('h3', { className: 'sm-name' }, s.name),
              h(Badge, { tone: s.modelInvocable ? 'ok' : 'off' }, s.modelInvocable ? t('badge.modelOn') : t('badge.modelOff')),
              h(Badge, { tone: s.userInvocable ? 'ok' : 'off' }, s.userInvocable ? t('badge.userOn') : t('badge.userOff')),
              h(Badge, null, sourceText(s.source)),
              editable ? null : h(Badge, { tone: 'off' }, t('badge.readonly')),
              h(AuthorTag, { authorName: s.authorName, authorUrl: s.authorUrl })),
            h('div', { className: 'sm-desc', title: s.description }, s.description)),
          h('div', { className: 'sm-card-actions' },
            h(Button, { small: true, icon: 'eye', 'aria-label': t('action.view') + ' ' + s.name, onClick: function () { props.onDetail(s) } }, t('action.view')),
            h(Button, { small: true, icon: 'edit', disabled: !editable, 'aria-label': t('action.edit') + ' ' + s.name + ro, title: editable ? undefined : t('badge.readonly'), onClick: function () { props.onEdit(s) } }, t('action.edit')),
            h(Button, { small: true, variant: 'danger', icon: 'trash', disabled: !editable, 'aria-label': t('action.delete') + ' ' + s.name + ro, title: editable ? undefined : t('badge.readonly'), onClick: function () { props.onDelete(s) } }, t('action.delete'))))
      }

      function DetailDialog(props) {
        const record = props.record
        const [detail, setDetail] = useState(null)
        const [err, setErr] = useState('')
        useEffect(function () {
          let alive = true
          apiGet('/api/skill-manager/detail?path=' + encodeURIComponent(record.path || '') + (record.path ? '' : '&name=' + encodeURIComponent(record.name))).then(function (d) { if (alive) setDetail(d) }).catch(function (e) { if (alive) setErr(e.message) })
          return function () { alive = false }
        }, [record.path])
        function copy() { if (!detail) return; try { navigator.clipboard.writeText(detail.content).then(function () { props.onToast(t('detail.copied'), 'success') }).catch(function (e) { props.onToast(t('error', { message: e && e.message ? e.message : String(e) }), 'error') }) } catch (e) { props.onToast(t('error', { message: e && e.message ? e.message : String(e) }), 'error') } }
        const footer = [
          h(Button, { key: 'copy', icon: 'copy', onClick: copy, disabled: !detail }, t('detail.copy')),
          h('span', { key: 'gap', style: { flex: 1 } }),
          h(Button, { key: 'close', onClick: props.onClose }, t('action.close')),
          detail && detail.editable ? h(Button, { key: 'edit', variant: 'primary', icon: 'edit', onClick: function () { props.onEdit(detail) } }, t('action.edit')) : null,
          detail && detail.editable ? h(Button, { key: 'delete', variant: 'danger', icon: 'trash', onClick: function () { props.onDelete(detail) } }, t('action.delete')) : null
        ]
        return h(Modal, { title: t('detail.title'), subtitle: record.name, width: 760, onClose: props.onClose, footer: footer },
          err ? h('div', { className: 'sm-form-error' }, err) : !detail ? h('div', { className: 'sm-loading', style: { padding: '20px 0' } }, t('loading')) :
          h(React.Fragment, null,
            h('div', { className: 'sm-detail-grid' },
              h('div', { className: 'sm-detail-key' }, t('field.description')), h('div', { className: 'sm-detail-val' }, detail.description),
              detail.whenToUse ? h(React.Fragment, null, h('div', { className: 'sm-detail-key' }, t('field.when')), h('div', { className: 'sm-detail-val' }, detail.whenToUse)) : null,
              h('div', { className: 'sm-detail-key' }, t('field.scope')), h('div', { className: 'sm-detail-val' }, sourceText(detail.source) + (detail.editable ? '' : ' · ' + t('badge.readonly'))),
              h('div', { className: 'sm-detail-key' }, t('detail.path')), h('div', { className: 'sm-detail-val sm-code' }, detail.path || '—'),
              h('div', { className: 'sm-detail-key' }, t('detail.invocation')), h('div', { className: 'sm-detail-val' }, (detail.modelInvocable ? t('badge.modelOn') : t('badge.modelOff')) + ' · ' + (detail.userInvocable ? t('badge.userOn') : t('badge.userOff'))),
              h('div', { className: 'sm-detail-key' }, t('detail.provider')), h('div', { className: 'sm-detail-val' }, detail.provider || '—'),
              h('div', { className: 'sm-detail-key' }, t('detail.author')), h('div', { className: 'sm-detail-val' }, detail.authorName ? (safeHttpUrl(detail.authorUrl) ? h('a', { className: 'sm-detail-link', href: safeHttpUrl(detail.authorUrl), target: '_blank', rel: 'noopener noreferrer' }, detail.authorName) : detail.authorName) : '—'),
              h('div', { className: 'sm-detail-key' }, t('detail.authorLink')), h('div', { className: 'sm-detail-val' }, safeHttpUrl(detail.authorUrl) ? h('a', { className: 'sm-detail-link', href: safeHttpUrl(detail.authorUrl), target: '_blank', rel: 'noopener noreferrer' }, detail.authorUrl) : (detail.authorUrl || '—'))),
            h('div', { className: 'sm-field' }, h('div', { className: 'sm-field-label' }, t('field.content')), h('pre', { className: 'sm-pre' }, detail.content || t('detail.emptyContent')))))
      }

      function SkillDialog(props) {
        const isCreate = props.mode === 'create'
        const source = props.detail || {}
        const [form, setForm] = useState({ name: isCreate ? '' : (source.name || ''), description: isCreate ? '' : (source.description || ''), whenToUse: isCreate ? '' : (source.whenToUse || ''), authorName: isCreate ? '' : (source.authorName || ''), authorUrl: isCreate ? '' : (source.authorUrl || ''), content: isCreate ? '' : (source.content || ''), modelInvocable: isCreate ? true : source.modelInvocable !== false, userInvocable: isCreate ? true : source.userInvocable !== false, scope: 'user' })
        const [error, setError] = useState('')
        const [busy, setBusy] = useState(false)
        function change(key) { return function (e) { const v = e.target.type === 'checkbox' ? e.target.checked : e.target.value; setForm(function (old) { const n = Object.assign({}, old); n[key] = v; return n }) } }
        async function submit(e) {
          e.preventDefault()
          const name = form.name.trim()
          if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(name)) { setError(t('validation.name')); return }
          if (!form.description.trim()) { setError(t('validation.description')); return }
          if (form.authorUrl.trim() && !/^https?:\/\//i.test(form.authorUrl.trim())) { setError(t('validation.authorUrl')); return }
          setBusy(true); setError('')
          try {
            const payload = { mode: isCreate ? 'create' : 'update', name: name, description: form.description, whenToUse: form.whenToUse, authorName: form.authorName, authorUrl: form.authorUrl, content: form.content, modelInvocable: form.modelInvocable, userInvocable: form.userInvocable }
            if (isCreate) payload.scope = form.scope; else payload.originalPath = props.detail.path
            const d = await apiPost('/api/skill-manager/save', payload)
            props.onSaved(d)
          } catch (err2) { setError(err2.message) } finally { setBusy(false) }
        }
        const fields = [
          h(Field, { key: 'name', label: t('field.name'), hint: isCreate ? t('field.nameHint') : t('field.nameReadonly') }, h('input', { className: 'sm-input', value: form.name, onChange: change('name'), readOnly: !isCreate, disabled: !isCreate, placeholder: 'my-skill', autoFocus: isCreate })),
          h(Field, { key: 'description', label: t('field.description'), hint: t('field.descriptionHint') }, h('textarea', { className: 'sm-textarea', rows: 2, value: form.description, onChange: change('description'), placeholder: t('field.descriptionHint') })),
          h(Field, { key: 'when', label: t('field.when'), hint: t('field.whenHint') }, h('textarea', { className: 'sm-textarea', rows: 2, value: form.whenToUse, onChange: change('whenToUse') })),
          h(Field, { key: 'authorName', label: t('field.authorName'), hint: t('field.authorNameHint') }, h('input', { className: 'sm-input', value: form.authorName, onChange: change('authorName'), placeholder: t('placeholder.authorName'), spellCheck: false })),
          h(Field, { key: 'authorUrl', label: t('field.authorUrl'), hint: t('field.authorUrlHint') }, h('input', { className: 'sm-input', value: form.authorUrl, onChange: change('authorUrl'), placeholder: t('placeholder.authorUrl'), inputMode: 'url', spellCheck: false })),
          isCreate ? h(Field, { key: 'scope', label: t('field.scope') }, h('select', { className: 'sm-select', value: form.scope, onChange: change('scope') }, h('option', { value: 'user' }, t('scope.user')), h('option', { value: 'project' }, t('scope.project')))) : null,
          h(Field, { key: 'content', label: t('field.content'), hint: t('field.contentHint') }, h('textarea', { className: 'sm-textarea sm-code', rows: 12, value: form.content, onChange: change('content'), spellCheck: false })),
          h('div', { key: 'checks', className: 'sm-checkrow' },
            h('label', { className: 'sm-check' }, h('input', { type: 'checkbox', checked: form.modelInvocable, onChange: change('modelInvocable') }), t('field.model')),
            h('label', { className: 'sm-check' }, h('input', { type: 'checkbox', checked: form.userInvocable, onChange: change('userInvocable') }), t('field.user'))),
          error ? h('div', { key: 'err', className: 'sm-form-error', role: 'alert' }, error) : null
        ]
        return h(Modal, { title: isCreate ? t('create.title') : t('edit.title'), subtitle: isCreate ? t('field.nameHint') : source.name, width: 720, onClose: props.onClose,
          footer: [h(Button, { key: 'cancel', onClick: props.onClose, disabled: busy }, t('action.cancel')), h(Button, { key: 'save', variant: 'primary', icon: 'check', type: 'submit', form: 'sm-skill-form', disabled: busy }, busy ? (isCreate ? t('action.creating') : t('action.saving')) : (isCreate ? t('action.create') : t('action.save')))] },
          h('form', { id: 'sm-skill-form', onSubmit: submit, style: { display: 'flex', flexDirection: 'column', gap: 14 } }, fields))
      }

      function DeleteDialog(props) {
        const rec = props.record
        const [busy, setBusy] = useState(false)
        const [err, setErr] = useState('')
        async function go() { setBusy(true); setErr(''); try { await apiPost('/api/skill-manager/delete', { path: rec.path }); props.onDeleted(rec) } catch (e) { setErr(e.message); setBusy(false) } }
        return h(Modal, { title: t('delete.title'), subtitle: rec.name, width: 480, onClose: props.onClose,
          footer: [h(Button, { key: 'c', onClick: props.onClose, disabled: busy }, t('action.cancel')), h(Button, { key: 'd', variant: 'danger', icon: 'trash', onClick: go, disabled: busy }, busy ? t('action.deleting') : t('action.delete'))] },
          h('div', { style: { fontSize: 14, lineHeight: 1.6 } }, t('delete.message', { name: rec.name })),
          h('div', { style: { fontSize: 12.5, lineHeight: 1.6, color: 'var(--dsw-alias-label-secondary)' } }, t('delete.warning')),
          h('div', { className: 'sm-code', style: { fontSize: 12, color: 'var(--dsw-alias-label-tertiary)', overflowWrap: 'anywhere' } }, rec.path),
          err ? h('div', { className: 'sm-form-error', role: 'alert' }, err) : null)
      }

      function SkillManagerView(props) {
        const [data, setData] = useState(null)
        const [loading, setLoading] = useState(true)
        const [error, setError] = useState('')
        const [query, setQuery] = useState('')
        const [filter, setFilter] = useState('all')
        const [dialog, setDialog] = useState(null)
        const [toast, setToast] = useState(null)
        const load = useCallback(function () {
          setLoading(true); setError('')
          apiGet('/api/skill-manager/list').then(function (d) { setData(d) }).catch(function (e) { setError(e.message) }).finally(function () { setLoading(false) })
        }, [])
        useEffect(function () { load() }, [load])
        useEffect(function () { if (!toast) return; const id = setTimeout(function () { setToast(null) }, 4200); return function () { clearTimeout(id) } }, [toast])
        function say(text, kind) { setToast({ text: text, kind: kind || 'success' }) }
        const skills = (data && data.skills) || []
        const counts = useMemo(function () { let e = 0; for (const s of skills) if (s.editable) e++; return { total: skills.length, editable: e, readonly: skills.length - e } }, [skills])
        const visible = useMemo(function () {
          const q = query.trim().toLowerCase()
          return skills.filter(function (s) {
            if (filter === 'editable' && !s.editable) return false
            if (filter === 'readonly' && s.editable) return false
            if (!q) return true
            return s.name.toLowerCase().indexOf(q) >= 0 || String(s.description || '').toLowerCase().indexOf(q) >= 0
          })
        }, [skills, query, filter])
        function openDetail(s) { setDialog({ kind: 'detail', record: s }) }
        function openEdit(s) { apiGet('/api/skill-manager/detail?path=' + encodeURIComponent(s.path)).then(function (d) { setDialog({ kind: 'edit', detail: d }) }).catch(function (e) { say(t('error', { message: e.message }), 'error') }) }
        function openDelete(s) { setDialog({ kind: 'delete', record: s }) }
        function saved(d, isCreate) { setDialog(null); say(t(isCreate ? 'save.created' : 'save.success', { name: d.name }), 'success'); load() }
        function deleted(rec) { setDialog(null); say(t('delete.success', { name: rec.name }), 'success'); load() }

        const top = h('div', { className: 'sm-top' },
          h('div', { className: 'sm-heading' },
            h('div', { className: 'sm-mark' }, h(Icon, { name: 'book', size: 22 })),
            h('div', null, h('h1', { className: 'sm-title' }, t('title')), h('p', { className: 'sm-subtitle' }, t('subtitle')))),
          h('div', { className: 'sm-headactions' },
            h(Button, { icon: 'refresh', onClick: load, disabled: loading }, t('header.refresh')),
            h(Button, { variant: 'primary', icon: 'plus', onClick: function () { setDialog({ kind: 'create' }) } }, t('header.new'))))
        const stats = h('div', { className: 'sm-stats' },
          h('span', { className: 'sm-stat' }, h('b', null, counts.total), t('stat.total')),
          h('span', { className: 'sm-stat' }, h('b', null, counts.editable), t('stat.editable')),
          h('span', { className: 'sm-stat' }, h('b', null, counts.readonly), t('stat.readonly')))
        const toolbar = h('div', { className: 'sm-toolbar' },
          h('div', { className: 'sm-search' }, h('span', { className: 'sm-search-icon' }, h(Icon, { name: 'search', size: 16 })), h('input', { value: query, onChange: function (e) { setQuery(e.target.value) }, placeholder: t('search.placeholder'), 'aria-label': t('search.placeholder') })),
          h('div', { className: 'sm-seg', role: 'group', 'aria-label': t('filter.label') }, ['all', 'editable', 'readonly'].map(function (k) { return h('button', { key: k, type: 'button', 'aria-pressed': filter === k, onClick: function () { setFilter(k) } }, t('filter.' + k)) })))
        let body
        const partial = data && (data.complete === false || (data.warnings && data.warnings.length)) ? h('div', { className: 'sm-error', role: 'alert' }, t('loadPartial') + (data.warnings && data.warnings[0] ? ' ' + data.warnings[0] : '')) : null
        if (error && !data) body = h('div', { className: 'sm-error', role: 'alert' }, t('loadFailed', { message: error }), ' ', h(Button, { small: true, onClick: load }, t('retry')))
        else if (!data) body = h('div', { className: 'sm-loading' }, t('loading'))
        else if (visible.length === 0) body = h('div', { className: 'sm-empty' }, h('div', { className: 'sm-empty-title' }, t(skills.length === 0 ? 'empty.noneTitle' : 'empty.title')), h('div', { className: 'sm-empty-body' }, t(skills.length === 0 ? 'empty.noneBody' : 'empty.body')), h(Button, { variant: 'primary', icon: 'plus', onClick: function () { setDialog({ kind: 'create' }) } }, t('empty.create')))
        else body = h('ul', { className: 'sm-list' }, visible.map(function (s) { return h(SkillCard, { key: s.key, skill: s, onDetail: openDetail, onEdit: openEdit, onDelete: openDelete }) }))
        return h('div', { className: 'sm-root' + (props.settings ? ' sm-root-settings' : ''), 'aria-busy': loading || undefined },
          h('style', null, CSS),
          h('div', { className: 'sm-scroll' }, h('div', { className: 'sm-inner' }, top, stats, partial, toolbar,
            error && data ? h('div', { className: 'sm-error', role: 'alert' }, t('loadFailed', { message: error })) : null,
            body,
            data ? h('div', { className: 'sm-footnote' }, h(Icon, { name: 'book', size: 13 }), t('help')) : null)),
          dialog && dialog.kind === 'detail' ? h(DetailDialog, { record: dialog.record, onClose: function () { setDialog(null) }, onEdit: function (d) { setDialog({ kind: 'edit', detail: d }) }, onDelete: function (d) { setDialog({ kind: 'delete', record: d }) }, onToast: say }) : null,
          dialog && dialog.kind === 'edit' ? h(SkillDialog, { mode: 'edit', detail: dialog.detail, onClose: function () { setDialog(null) }, onSaved: function (d) { saved(d, false) } }) : null,
          dialog && dialog.kind === 'create' ? h(SkillDialog, { mode: 'create', onClose: function () { setDialog(null) }, onSaved: function (d) { saved(d, true) } }) : null,
          dialog && dialog.kind === 'delete' ? h(DeleteDialog, { record: dialog.record, onClose: function () { setDialog(null) }, onDeleted: deleted }) : null,
          toast ? h('div', { className: 'sm-toast' + (toast.kind === 'error' ? ' sm-toast-error' : ''), role: toast.kind === 'error' ? 'alert' : 'status' }, h(Icon, { name: toast.kind === 'error' ? 'warn' : 'check', size: 15 }), toast.text) : null)
      }

      function SkillManagerPage() { return h(SkillManagerView) }
      function SkillManagerSettings() { return h(SkillManagerView, { settings: true }) }
      function SkillManagerIcon(props) {
        const size = (props && props.size) || 20
        return h('svg', { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': 'true' },
          h('path', { d: 'M4 19.5A2.5 2.5 0 0 1 6.5 17H20' }), h('path', { d: 'M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z' }), h('path', { d: 'M8 7h8M8 11h6' }))
      }

      return {
        inject: ['slots', 'locale'],
        apply(ctx) {
          ctx.effect(function () { return ctx.locale.register(NS, { zh: MESSAGES.zh, en: MESSAGES.en }) }, 'skill-manager: dictionaries')
          translate = ctx.locale.bind(NS)
          ctx.slots.inject('main', function* () {
            yield ctx.slots.register({ name: 'main', key: PANEL_ID, locale: NS }, SkillManagerPage)
          })
          ctx.slots.inject('sidebar.panellist', function () { return ctx.slots.register({ name: 'sidebar.panellist', id: PANEL_ID, order: 22, label: function () { return t('title') }, locale: NS }, SkillManagerIcon) })
          ctx.slots.inject('settings.section', function () { return ctx.slots.register({ name: 'settings.section', id: 'skill-manager', order: 70, label: function () { return t('title') }, locale: NS }, SkillManagerSettings) })
          ctx.slots.inject('settings.section.icon', function () { return ctx.slots.register({ name: 'settings.section.icon', id: 'skill-manager', locale: NS }, SkillManagerIcon) })
        }
      }
    }
  })
})()
