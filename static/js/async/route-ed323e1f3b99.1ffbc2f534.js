"use strict";(self.rspackChunkpushy_site=self.rspackChunkpushy_site||[]).push([[6],{rN(s,e,n){n.N(e);var r=n.r("X"),i=n.r("l"),l=n.r("y");function a(s){let e={a:"a",blockquote:"blockquote",code:"code",h1:"h1",h2:"h2",h3:"h3",li:"li",p:"p",pre:"pre",span:"span",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...i.R(),...s.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(e.h1,{id:"mcp-服务",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#mcp-服务",children:"#"}),"MCP 服务"]}),`
`,(0,r.jsx)(e.p,{children:"把 Pushy 接进你的 AI 客户端（Claude Desktop、IDE、自建 Agent 等），让它直接查你的发布状态，再结合 GitHub、Sentry、CI 一起排查问题。全程只读，不会改动任何发布数据。"}),`
`,(0,r.jsx)(l.P,{type:"tip",title:"AI 模型服务",children:(0,r.jsxs)(e.p,{children:[`
本站同时提供 `,(0,r.jsx)(e.a,{href:"https://ai.cresc.dev/model-plaza",rel:"noopener noreferrer",target:"_blank",children:"AI 模型转发服务"}),"：提供纯正官方 GPT 和 Claude 最前沿模型，价格实惠、服务稳定、绝不掺水、数据安全。"]})}),`
`,(0,r.jsxs)(e.h2,{id:"典型场景",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#典型场景",children:"#"}),"典型场景"]}),`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.strong,{children:"排查某台设备为什么没收到更新"})}),`
`,(0,r.jsxs)(e.blockquote,{children:[`
`,(0,r.jsx)(e.p,{children:"我的应用（testApp）1.2.0 这个原生包，有台安卓设备一直没拿到更新，帮我看看"}),`
`]}),`
`,(0,r.jsx)(e.p,{children:"AI 会查出这个包当前绑定的版本、重放一次更新判定、检查增量产物是否就绪，然后告诉你卡在哪一步 —— 灰度没命中、包被暂停，还是补丁还没生成完。"}),`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.strong,{children:"发版前后确认状态"})}),`
`,(0,r.jsxs)(e.blockquote,{children:[`
`,(0,r.jsx)(e.p,{children:"看下 1.2.0 现在发的哪个版本，灰度比例是多少"}),`
`]}),`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.strong,{children:"发版后看新版本稳不稳"})}),`
`,(0,r.jsxs)(e.blockquote,{children:[`
`,(0,r.jsx)(e.p,{children:"昨天发的 1.2.4 有没有回滚？看下这个版本的 JS 报错，最多的那个还原到源码是哪一行"}),`
`]}),`
`,(0,r.jsxs)(e.p,{children:["AI 会汇总这个版本的下发、下载失败、patch 失败、激活与回滚次数，列出该版本上报的 JS 报错，并用发布时归档的 sourcemap 把堆栈还原到源码位置（需开启 ",(0,r.jsx)(e.code,{children:"pushy:health:read"}),"，见下文）。"]}),`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.strong,{children:"结合其他工具定位问题"})}),`
`,(0,r.jsxs)(e.blockquote,{children:[`
`,(0,r.jsx)(e.p,{children:"这个版本昨天开始报错变多，对比一下 Sentry 上的异常和 Pushy 上的发布记录"}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"快速开始",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#快速开始",children:"#"}),"快速开始"]}),`
`,(0,r.jsxs)(e.h3,{id:"1-创建令牌",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#1-创建令牌",children:"#"}),"1. 创建令牌"]}),`
`,(0,r.jsxs)(e.p,{children:["在 ",(0,r.jsx)(e.a,{href:"https://pushy-admin.reactnative.cn",rel:"noopener noreferrer",target:"_blank",children:"Pushy 管理后台"})," 打开「MCP 服务」，填写名称与客户端名称，",(0,r.jsx)(e.strong,{children:"勾选允许访问的应用"}),"，创建后立即复制令牌（只显示一次）。"]}),`
`,(0,r.jsxs)(e.p,{children:["授权范围默认包含 ",(0,r.jsx)(e.code,{children:"pushy:apps:read"})," 与 ",(0,r.jsx)(e.code,{children:"pushy:diagnose"}),"，足够排查更新下发问题。如果还想让 AI 查看版本健康度与 JS 报错，需要额外勾选 ",(0,r.jsx)(e.code,{children:"pushy:health:read"}),"；已创建的令牌不会自动获得这项权限，需要重新创建。"]}),`
`,(0,r.jsxs)(e.h3,{id:"2-让-ai-自己装推荐",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#2-让-ai-自己装推荐",children:"#"}),"2. 让 AI 自己装（推荐）"]}),`
`,(0,r.jsxs)(e.p,{children:["把下面这段整段复制给你的 AI 助手（Claude Code、Cursor、Codex、Gemini CLI 等都可以），",(0,r.jsx)(e.strong,{children:"先把里面的令牌换成你自己的"}),"，它会自己找到配置位置并完成安装与验证："]}),`
`,(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"text",children:(0,r.jsxs)(e.code,{children:[(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:"请帮我在当前客户端里安装 Pushy 热更新的 MCP 服务。"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:"服务信息（固定，不要改动）："})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:"- 名称：pushy"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:"- 传输方式：HTTP（Streamable HTTP，不是 stdio、不是 SSE）"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:"- 地址：https://update.reactnative.cn/api/mcp"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:"- 鉴权：请求头 Authorization: Bearer <令牌>"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:"- 我的令牌：pushy_mcp_xxxxxxxx   ← 复制后把这里换成后台生成的令牌"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:"请按下面的步骤执行："})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:"1. 先确认我正在用哪个客户端（Claude Code / Claude Desktop / Cursor / VS Code /"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:"   Codex / Cline / Gemini CLI 等），找到它对应的 MCP 配置文件或命令行。"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:"   判断不出来就先问我，不要随便猜一个写进去。"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:"2. 用该客户端的官方方式添加。有官方 CLI（如 claude mcp add、codex mcp add、"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:"   gemini mcp add）就优先用 CLI；否则手改配置文件：改之前先备份，保留文件里"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:"   已有的其他 MCP 服务，不要整个覆盖。"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:"3. 如果这个客户端只支持 stdio，不支持远程 HTTP，就改用代理方式："})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:'   npx -y mcp-remote https://update.reactnative.cn/api/mcp --header "Authorization: Bearer <令牌>"'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:"4. 令牌等同密钥：优先写进用户级（全局）配置，不要写进会被 git 提交的项目文件。"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:"   如果只能写在项目里，先确认该文件已在 .gitignore 中，并提醒我。"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:"5. 装完做一次验证：列出 pushy 提供的工具，并调用一个只读查询（例如列出我有"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:"   权限的应用），把结果贴给我。如果返回 401/403，说明令牌无效或没有勾选应用"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:"   权限，告诉我去后台重新创建令牌，不要反复重试。"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:"6. 最后一句话总结：改了哪个文件 / 执行了什么命令，以及需不需要重启客户端。"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:"补充：这个 MCP 是只读的，只会查询发布状态，不会发版、不会改配置。"})})]})}),`
`,(0,r.jsxs)(e.h3,{id:"3-或者手动配置",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#3-或者手动配置",children:"#"}),"3. 或者手动配置"]}),`
`,(0,r.jsx)(e.p,{children:"以 Claude Desktop 为例："}),`
`,(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,r.jsxs)(e.code,{children:[(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "mcpServers"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "pushy"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "type"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "http"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "url"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "https://update.reactnative.cn/api/mcp"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "headers"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'        "Authorization"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Bearer pushy_mcp_你的令牌"'})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      }"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"    }"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  }"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})}),`
`,(0,r.jsxs)(e.h3,{id:"4-直接提问",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#4-直接提问",children:"#"}),"4. 直接提问"]}),`
`,(0,r.jsx)(e.p,{children:"连上之后按上面的场景提问即可，不需要记工具名。"}),`
`,(0,r.jsxs)(e.h2,{id:"能查到什么",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#能查到什么",children:"#"}),"能查到什么"]}),`
`,(0,r.jsxs)(e.table,{children:[(0,r.jsx)(e.thead,{children:(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.th,{children:"能力"}),(0,r.jsx)(e.th,{children:"说明"})]})}),(0,r.jsxs)(e.tbody,{children:[(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:"应用列表"}),(0,r.jsx)(e.td,{children:"令牌授权范围内的应用"})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:"发布拓扑"}),(0,r.jsx)(e.td,{children:"每个原生包当前绑定的版本、灰度版本与灰度比例"})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:"更新判定"}),(0,r.jsx)(e.td,{children:"用一组客户端参数重放判定，给出结论与原因"})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:"产物状态"}),(0,r.jsx)(e.td,{children:"增量补丁是否生成、生成任务是否失败"})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:"请求观测"}),(0,r.jsx)(e.td,{children:"近期真实请求按原生包版本汇总：上报的编译时间戳 / 内容指纹、客户端 SDK 版本，并与已登记的原生包逐一对照"})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:"版本健康度"}),(0,r.jsxs)(e.td,{children:["每个热更版本的下发方式，客户端上报的下载失败、patch 失败、激活与回滚次数，以及累计观测到的设备数（需 ",(0,r.jsx)(e.code,{children:"pushy:health:read"}),"，客户端 v10.47.0+）"]})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:"JS 报错"}),(0,r.jsxs)(e.td,{children:["按指纹聚合的报错列表与详情，有归档 sourcemap 时把堆栈还原到源码位置（需 ",(0,r.jsx)(e.code,{children:"pushy:health:read"}),"，客户端 v10.55.0+，见 ",(0,r.jsx)(e.a,{href:"/docs/errors.html",children:"JS 报错监控"}),"）"]})]})]})]}),`
`,(0,r.jsxs)(e.h2,{id:"注意事项",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#注意事项",children:"#"}),"注意事项"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"只读"}),"：不会发布版本、不会暂停应用、不会修改任何配置；"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"按应用授权"}),"：建议只勾选需要排查的应用；令牌可随时在后台撤销，立即生效；"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"数据去向"}),"：查询结果会返回给你授权的 AI 客户端，它可能继续发送给你选择的模型供应商 —— Pushy 不控制该客户端与供应商的数据处理策略；"]}),`
`,(0,r.jsx)(e.li,{children:"返回内容不含邮箱、IP、设备标识、密钥与支付信息；"}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"报错数据"}),"：报错消息、堆栈与源码片段来自你自己的应用代码，已去除 URL 参数、邮箱、IP 与形如 ",(0,r.jsx)(e.code,{children:"token="})," 的密钥，但仍可能包含业务上下文；",(0,r.jsx)(e.code,{children:"captureException"})," 传入的自定义上下文只返回字段名，不返回值；"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"限流"}),"：首次把某个报错还原到源码需要下载 sourcemap，按账号限制为每 10 分钟 30 次，超出时返回原始堆栈，已还原过的报错不受影响。"]}),`
`]})]})}function d(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...i.R(),...s.components};return e?(0,r.jsx)(e,{...s,children:(0,r.jsx)(a,{...s})}):a(s)}d.__RSPRESS_PAGE_META={},d.__RSPRESS_PAGE_META["docs%2Fmcp.mdx"]={toc:[{id:"典型场景",text:"典型场景",depth:2},{id:"快速开始",text:"快速开始",depth:2},{id:"1-创建令牌",text:"1. 创建令牌",depth:3},{id:"2-让-ai-自己装推荐",text:"2. 让 AI 自己装（推荐）",depth:3},{id:"3-或者手动配置",text:"3. 或者手动配置",depth:3},{id:"4-直接提问",text:"4. 直接提问",depth:3},{id:"能查到什么",text:"能查到什么",depth:2},{id:"注意事项",text:"注意事项",depth:2}],title:"MCP 服务",headingTitle:"MCP 服务",frontmatter:{order:14,title:"MCP 服务",description:"通过 MCP 把 Pushy 接入 Claude、IDE 或自建 Agent，只读查询发布状态、灰度比例、版本健康度与 JS 报错，辅助排查热更新问题。",type:"开发指南"}},n.d(e,{},{default:d})}}]);