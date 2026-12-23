"use strict";(self.rspackChunkpushy_site=self.rspackChunkpushy_site||[]).push([["q"],{t0(e,s,a){a.N(s);var n=a.r("X"),i=a.r("l");function r(e){let s={a:"a",code:"code",h2:"h2",h3:"h3",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",ul:"ul",...i.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(s.p,{children:"首次接入 Pushy 时，可以让 Claude Code、Cursor、Codex 等 AI 编程工具完成大部分改动：把下面的提示词发给它，它会读取本站的最新文档，再按你的工程结构修改代码。不需要安装任何插件。"}),`
`,(0,n.jsxs)(s.h2,{id:"使用步骤",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用步骤",children:"#"}),"使用步骤"]}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsx)(s.li,{children:"在 AI 编程工具中打开 React Native / Expo 项目的根目录。"}),`
`,(0,n.jsx)(s.li,{children:"复制下面的提示词发给 AI。"}),`
`,(0,n.jsxs)(s.li,{children:["用",(0,n.jsx)(s.a,{href:"#%E6%A0%A1%E5%AF%B9%E6%B8%85%E5%8D%95",children:"校对清单"}),"检查改动，再打 Release 包验证。"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"接入提示词",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#接入提示词",children:"#"}),"接入提示词"]}),`
`,(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"text",children:(0,n.jsxs)(s.code,{children:[(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:"请在当前 React Native 项目中接入 Pushy 热更新（npm 包 react-native-update）。"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:"先阅读以下文档，以文档为准，不要凭记忆写 API："})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:"- 安装配置：https://pushy.reactnative.cn/docs/getting-started.md"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:"- 代码集成：https://pushy.reactnative.cn/docs/integration.md"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:"- 发布流程：https://pushy.reactnative.cn/docs/publish.md"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:"按项目情况再读："})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:"- Expo：https://pushy.reactnative.cn/docs/expo.md"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:"- 鸿蒙：https://pushy.reactnative.cn/docs/harmony.md"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:"- 混编原生项目：https://pushy.reactnative.cn/docs/brownfield.md"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:"- 从 CodePush 迁移：https://pushy.reactnative.cn/docs/migrate-from-codepush.md"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:"读不到文档时先告诉我，不要猜。"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:"要求："})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:"1. 先检查 React Native / Expo 版本、包管理器、目标平台和原生入口文件，再列出要改的文件。"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:"2. 只做接入所需的最小改动，保留现有的导航、状态管理和目录结构。"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:"3. 使用 pushy 命令和 Pushy 客户端，不要混用国际版的 cresc 命令或 Cresc 客户端。"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:"4. 在组件外创建唯一的 Pushy 客户端，全应用只挂载一个 UpdateProvider；不要在渲染 UpdateProvider 的同一个组件里调用 useUpdate()。"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:"5. 原生入口只在 Release 构建中改用热更新的 bundle 地址，保留 Debug 行为。React Native 0.88 及以上的 iOS 模板，bundleURL() 在 SceneDelegate 中，不在 AppDelegate 中。"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:"6. 如果项目装有 expo-updates 或 react-native-code-push，先告诉我冲突和移除方案，等我确认后再移除。"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:"7. 登录、创建应用、上传原生包和发布热更新由我来执行，请给出命令，不要索要账号密码。"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:"完成后请列出：改了哪些文件、哪些改动需要重新打原生包、我接下来要执行的命令，以及没能验证的部分。"})})]})}),`
`,(0,n.jsxs)(s.h2,{id:"其他场景的提示词",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#其他场景的提示词",children:"#"}),"其他场景的提示词"]}),`
`,(0,n.jsx)(s.p,{children:"接入完成后，可以按需复制下面的提示词继续提。"}),`
`,(0,n.jsxs)(s.h3,{id:"自定义更新界面",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自定义更新界面",children:"#"}),"自定义更新界面"]}),`
`,(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"text",children:(0,n.jsxs)(s.code,{children:[(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:"先阅读以下文档："})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:"- https://pushy.reactnative.cn/docs/integration.md"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:"- https://pushy.reactnative.cn/docs/api.md"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:"关闭默认弹窗，用 useUpdate() 实现带下载进度的更新界面。"})})]})}),`
`,(0,n.jsxs)(s.h3,{id:"排查热更新不生效",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#排查热更新不生效",children:"#"}),"排查热更新不生效"]}),`
`,(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"text",children:(0,n.jsxs)(s.code,{children:[(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:"先阅读 https://pushy.reactnative.cn/docs/troubleshooting.md"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:"检查当前工程为什么在 Release 包中没有应用热更新，先给出原因再改代码。"})})]})}),`
`,(0,n.jsxs)(s.h3,{id:"接入-cicd",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#接入-cicd",children:"#"}),"接入 CI/CD"]}),`
`,(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"text",children:(0,n.jsxs)(s.code,{children:[(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:"先阅读 https://pushy.reactnative.cn/docs/cicd.md"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:"为当前仓库添加发布热更新的流水线，密钥只从环境变量读取。"})})]})}),`
`,(0,n.jsxs)(s.h3,{id:"查询线上状态",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#查询线上状态",children:"#"}),"查询线上状态"]}),`
`,(0,n.jsxs)(s.p,{children:["如果要让 AI 查询线上的发布状态、灰度比例或某台设备为什么没收到更新，请使用 ",(0,n.jsx)(s.a,{href:"/docs/mcp.html",children:"MCP 服务"}),"。"]}),`
`,(0,n.jsxs)(s.h2,{id:"校对清单",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#校对清单",children:"#"}),"校对清单"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"update.json"})," 中有每个目标平台的 ",(0,n.jsx)(s.code,{children:"appKey"}),"，并已提交到仓库；",(0,n.jsx)(s.code,{children:".update"})," 含登录信息，不能提交。"]}),`
`,(0,n.jsxs)(s.li,{children:["iOS 的 Release 分支返回 ",(0,n.jsx)(s.code,{children:"RCTPushy.bundleURL()"}),"，Android 使用 ",(0,n.jsx)(s.code,{children:"UpdateContext.getBundleUrl(...)"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["全应用只有一个 ",(0,n.jsx)(s.code,{children:"Pushy"})," 客户端和一个 ",(0,n.jsx)(s.code,{children:"UpdateProvider"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["Expo 项目没有同时安装 ",(0,n.jsx)(s.code,{children:"expo-updates"}),"。"]}),`
`,(0,n.jsx)(s.li,{children:"修改原生代码后重新打包，并把实际分发的安装包上传为原生基线。"}),`
`,(0,n.jsx)(s.li,{children:"在 Release 包中完成一次检查、下载和切换；Debug 模式不能验证应用热更新。"}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"何时直接看手动文档",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#何时直接看手动文档",children:"#"}),"何时直接看手动文档"]}),`
`,(0,n.jsxs)(s.p,{children:["工程是混编原生项目、monorepo 或目录高度定制，或者原生构建本身已经报错时，建议直接按",(0,n.jsx)(s.a,{href:"/docs/getting-started.html",children:"安装配置"}),"和",(0,n.jsx)(s.a,{href:"/docs/integration.html",children:"代码集成"}),"逐步操作。"]}),`
`,(0,n.jsxs)(s.h2,{id:"已安装-react-native-update-skill-的用户",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已安装-react-native-update-skill-的用户",children:"#"}),"已安装 react-native-update Skill 的用户"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.code,{children:"react-native-update"})," Skill 已停止维护，内容不再随 SDK 更新。建议卸载，改用上面的提示词："]}),`
`,(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,n.jsx)(s.code,{children:(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"npx"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" skills"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" remove"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" react-native-update"})]})})})]})}function d(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(r,{...e})}):r(e)}d.__RSPRESS_PAGE_META={},d.__RSPRESS_PAGE_META["docs%2Fskills.mdx"]={toc:[{id:"使用步骤",text:"使用步骤",depth:2},{id:"接入提示词",text:"接入提示词",depth:2},{id:"其他场景的提示词",text:"其他场景的提示词",depth:2},{id:"自定义更新界面",text:"自定义更新界面",depth:3},{id:"排查热更新不生效",text:"排查热更新不生效",depth:3},{id:"接入-cicd",text:"接入 CI/CD",depth:3},{id:"查询线上状态",text:"查询线上状态",depth:3},{id:"校对清单",text:"校对清单",depth:2},{id:"何时直接看手动文档",text:"何时直接看手动文档",depth:2},{id:"已安装-react-native-update-skill-的用户",text:"已安装 react-native-update Skill 的用户",depth:2}],title:"用 AI 接入 React Native 热更新",headingTitle:"",frontmatter:{order:1,title:"用 AI 接入 React Native 热更新",description:"复制一段提示词，让 Claude Code、Cursor、Codex 等 AI 编程工具读取 Pushy 最新文档，自动完成 React Native / Expo 项目的热更新接入，并附校对清单。",type:"快速开始"}},a.d(s,{},{default:d})}}]);