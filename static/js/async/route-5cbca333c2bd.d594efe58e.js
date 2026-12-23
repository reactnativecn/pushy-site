"use strict";(self.rspackChunkpushy_site=self.rspackChunkpushy_site||[]).push([[8],{E(e,d,r){r.N(d);var h=r.r("X"),s=r.r("l"),i=r.r("y");function c(e){let d={a:"a",blockquote:"blockquote",br:"br",code:"code",h2:"h2",h3:"h3",hr:"hr",li:"li",ol:"ol",p:"p",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...s.R(),...e.components};return(0,h.jsxs)(h.Fragment,{children:[(0,h.jsxs)(d.p,{children:["如果本页面没能回答您的疑问，您可以去",(0,h.jsx)(d.a,{href:"https://github.com/reactnativecn/react-native-update/issues",rel:"noopener noreferrer",target:"_blank",children:"issues 区"}),"或 QQ 群 729013783 提问，或给我们发",(0,h.jsx)(d.a,{href:"mailto:hi@charmlot.com",children:"邮件"}),"。"]}),`
`,(0,h.jsxs)(d.h2,{id:"关于-pushy",children:[(0,h.jsx)(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#关于-pushy",children:"#"}),"关于 Pushy"]}),`
`,(0,h.jsxs)(d.h3,{id:"pushy-是什么",children:[(0,h.jsx)(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#pushy-是什么",children:"#"}),"Pushy 是什么？"]}),`
`,(0,h.jsxs)(d.p,{children:["Pushy（npm 包名 ",(0,h.jsx)(d.code,{children:"react-native-update"}),"）是专为 React Native 应用打造的热更新服务，由 React Native 中文网自 2016 年起运营。修改 JS 代码或图片等资源后，用一条命令即可把更新下发到用户手机，无需重新提交应用商店审核。下发的是 bsdiff/hdiff 增量包，通常只有几十 KB；国内走阿里云 CDN、海外走 Cloudflare；新版本启动崩溃会自动回滚。详见",(0,h.jsx)(d.a,{href:"/docs/intro.html",children:"产品简介"}),"。"]}),`
`,(0,h.jsx)(d.hr,{}),`
`,(0,h.jsxs)(d.h3,{id:"react-native-有哪些热更新方案pushy-和-codepushexpo-updates-有什么区别",children:[(0,h.jsx)(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#react-native-有哪些热更新方案pushy-和-codepushexpo-updates-有什么区别",children:"#"}),"React Native 有哪些热更新方案？Pushy 和 CodePush、Expo Updates 有什么区别？"]}),`
`,(0,h.jsxs)(d.p,{children:["常见方案有三类：Microsoft CodePush（App Center）、Expo 官方的 EAS Update（",(0,h.jsx)(d.code,{children:"expo-updates"}),"），以及 Pushy 这类第三方热更新服务。主要区别："]}),`
`,(0,h.jsxs)(d.ul,{children:[`
`,(0,h.jsxs)(d.li,{children:[(0,h.jsx)(d.strong,{children:"CodePush"}),"：已于 2025 年 3 月 31 日随 App Center 停止服务，现有用户需要迁移。"]}),`
`,(0,h.jsxs)(d.li,{children:[(0,h.jsx)(d.strong,{children:"EAS Update"}),"：SDK 55 起支持 bsdiff 增量（56 起默认开启），补丁不够小时仍下发完整 bundle，基于安装包内置 bundle 的增量需 SDK 58+ 配合 EAS Build；服务器在海外，国内访问较慢，不支持鸿蒙，超出额度的流量另行计费。"]}),`
`,(0,h.jsxs)(d.li,{children:[(0,h.jsx)(d.strong,{children:"Pushy"}),"：下发增量包（通常几十 KB，针对 Hermes 字节码优化后一行改动可小至 3.4 KB），国内外均有 CDN 节点且流量不单独计费，第一方支持 iOS、Android 和鸿蒙，同时兼容 Expo 项目。"]}),`
`]}),`
`,(0,h.jsxs)(d.p,{children:["详细对比见",(0,h.jsx)(d.a,{href:"/docs/intro.html#-%E6%80%A7%E4%BB%B7%E6%AF%94%E4%B9%8B%E9%80%89",children:"产品简介中的性价比对比"}),"、",(0,h.jsx)(d.a,{href:"/react-native-ota-updates.html",children:"React Native 热更新全面指南"}),"、",(0,h.jsx)(d.a,{href:"/codepush-alternative.html",children:"CodePush 停服替代方案对比"}),"以及 ",(0,h.jsx)(d.a,{href:"/docs/expo.html",children:"Expo 项目热更新"}),"。"]}),`
`,(0,h.jsx)(d.hr,{}),`
`,(0,h.jsxs)(d.h3,{id:"codepush-停服了用什么替代如何迁移到-pushy",children:[(0,h.jsx)(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#codepush-停服了用什么替代如何迁移到-pushy",children:"#"}),"CodePush 停服了，用什么替代？如何迁移到 Pushy？"]}),`
`,(0,h.jsx)(d.p,{children:"Microsoft App Center（含 CodePush）已于 2025 年 3 月 31 日停止服务，可以改用 Pushy。迁移步骤："}),`
`,(0,h.jsxs)(d.ol,{children:[`
`,(0,h.jsxs)(d.li,{children:["从项目中移除 ",(0,h.jsx)(d.code,{children:"react-native-code-push"})," 及其原生配置；"]}),`
`,(0,h.jsxs)(d.li,{children:["按",(0,h.jsx)(d.a,{href:"/docs/getting-started.html",children:"安装配置"}),"安装 ",(0,h.jsx)(d.code,{children:"react-native-update"}),"，并完成 iOS、Android（及鸿蒙）的原生配置；"]}),`
`,(0,h.jsxs)(d.li,{children:["按",(0,h.jsx)(d.a,{href:"/docs/integration.html",children:"代码集成"}),"用 ",(0,h.jsx)(d.code,{children:"UpdateProvider"})," 包裹根组件；"]}),`
`,(0,h.jsxs)(d.li,{children:["重新打包原生包并上传到 Pushy，之后即可按",(0,h.jsx)(d.a,{href:"/docs/publish.html",children:"发布流程"}),"发布热更新。"]}),`
`]}),`
`,(0,h.jsxs)(d.p,{children:["完整的概念、命令与 API 对照见",(0,h.jsx)(d.a,{href:"/docs/migrate-from-codepush.html",children:"从 CodePush 迁移"}),"。"]}),`
`,(0,h.jsxs)(d.p,{children:["如果使用 AI 编程工具，可以复制",(0,h.jsx)(d.a,{href:"/docs/skills.html",children:"AI 接入提示词"}),"，让 AI 完成大部分改动。"]}),`
`,(0,h.jsx)(d.hr,{}),`
`,(0,h.jsxs)(d.h3,{id:"pushy-支持-expo鸿蒙和-react-native-新架构吗",children:[(0,h.jsx)(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#pushy-支持-expo鸿蒙和-react-native-新架构吗",children:"#"}),"Pushy 支持 Expo、鸿蒙和 React Native 新架构吗？"]}),`
`,(0,h.jsx)(d.p,{children:"都支持。"}),`
`,(0,h.jsxs)(d.ul,{children:[`
`,(0,h.jsxs)(d.li,{children:[(0,h.jsx)(d.strong,{children:"Expo"}),"：要求 Expo 50 或更高版本，通过 ",(0,h.jsx)(d.code,{children:"npx expo prebuild"})," 预构建后接入；请勿同时安装 ",(0,h.jsx)(d.code,{children:"expo-updates"}),"。使用新架构时建议 Expo 51 及以上。"]}),`
`,(0,h.jsxs)(d.li,{children:[(0,h.jsx)(d.strong,{children:"鸿蒙（HarmonyOS）"}),"：第一方支持，原生配置见",(0,h.jsx)(d.a,{href:"/docs/getting-started.html",children:"安装配置"}),"中的 Harmony 部分与",(0,h.jsx)(d.a,{href:"/docs/harmony.html",children:"鸿蒙接入指南"}),"。"]}),`
`,(0,h.jsxs)(d.li,{children:[(0,h.jsx)(d.strong,{children:"新架构与 Hermes"}),"：均已支持，并针对 Hermes 字节码做了专门的增量优化，详见 ",(0,h.jsx)(d.a,{href:"/docs/new-architecture.html",children:"React Native 新架构热更新"}),"。"]}),`
`]}),`
`,(0,h.jsx)(d.hr,{}),`
`,(0,h.jsxs)(d.h3,{id:"pushy-免费吗",children:[(0,h.jsx)(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#pushy-免费吗",children:"#"}),"Pushy 免费吗？"]}),`
`,(0,h.jsxs)(d.p,{children:["有免费版：可创建 3 个应用，每个应用可上传 30 个原生包和 30 个热更包，所有应用每天累计 1000 次更新检查，CDN 流量不额外收费。付费版从标准版 960 元/年起，新用户注册验证后自动获得 7 天专业版试用。具体配额以",(0,h.jsx)(d.a,{href:"/pricing.html",children:"价格页"}),"为准。"]}),`
`,(0,h.jsx)(d.hr,{}),`
`,(0,h.jsxs)(d.h3,{id:"pushy-是开源的吗",children:[(0,h.jsx)(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#pushy-是开源的吗",children:"#"}),"Pushy 是开源的吗？"]}),`
`,(0,h.jsxs)(d.p,{children:["集成进应用的客户端 SDK 和管理界面代码在 ",(0,h.jsx)(d.a,{href:"https://github.com/reactnativecn",rel:"noopener noreferrer",target:"_blank",children:"GitHub"})," 上开源，接受社区审计。命令行工具 ",(0,h.jsx)(d.code,{children:"react-native-update-cli"})," 通过 npm 免费提供，不开源。"]}),`
`,(0,h.jsx)(d.hr,{}),`
`,(0,h.jsxs)(d.h2,{id:"业务问题",children:[(0,h.jsx)(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#业务问题",children:"#"}),"业务问题"]}),`
`,(0,h.jsxs)(d.h3,{id:"热更新会被苹果拒审吗能否上架-app-store",children:[(0,h.jsx)(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#热更新会被苹果拒审吗能否上架-app-store",children:"#"}),"热更新会被苹果拒审吗？能否上架 App Store？"]}),`
`,(0,h.jsx)(d.p,{children:"通常不会，可以正常上架。大量实践表明，接入热更新的应用能够顺利上架 App Store 和国内各大应用市场。唯一需要注意的是：在审核期间不要发布热更新，不要让审核人员看到更新相关的提示和弹窗。"}),`
`,(0,h.jsx)(d.hr,{}),`
`,(0,h.jsxs)(d.h3,{id:"是否可以在海外使用",children:[(0,h.jsx)(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#是否可以在海外使用",children:"#"}),"是否可以在海外使用？"]}),`
`,(0,h.jsx)(d.p,{children:"可以。Pushy 本身在国内外都部署有可用的 CDN 节点，能够满足大多数出海应用的热更新分发要求。"}),`
`,(0,h.jsxs)(d.p,{children:["如果您的项目对海外合规、数据存放位置、运营主体隔离等方面还有额外要求，则可以考虑使用由不同公司实体独立运营的全球服务 ",(0,h.jsx)(d.a,{href:"https://cresc.dev/",rel:"noopener noreferrer",target:"_blank",children:"Cresc"}),"。"]}),`
`,(0,h.jsx)(d.hr,{}),`
`,(0,h.jsxs)(d.h3,{id:"哪些修改可以热更新哪些不能",children:[(0,h.jsx)(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#哪些修改可以热更新哪些不能",children:"#"}),"哪些修改可以热更新？哪些不能？"]}),`
`,(0,h.jsx)(d.p,{children:"我们把对应用的修改分为两类："}),`
`,(0,h.jsxs)(d.ul,{children:[`
`,(0,h.jsxs)(d.li,{children:[`
`,(0,h.jsxs)(d.p,{children:["不可热更新 —— 原生修改，即所有需要",(0,h.jsx)(d.code,{children:"编译"}),"后才能生效的修改："]}),`
`,(0,h.jsxs)(d.ul,{children:[`
`,(0,h.jsx)(d.li,{children:"任何在 iOS 或者 Android 目录中的修改、增删。"}),`
`,(0,h.jsx)(d.li,{children:"任何含有原生代码的第三方组件的更新、修改。"}),`
`]}),`
`]}),`
`,(0,h.jsxs)(d.li,{children:[`
`,(0,h.jsxs)(d.p,{children:["可以热更新 —— 非原生修改，即所有",(0,h.jsx)(d.code,{children:"无需编译"}),"，刷新即可生效的修改："]}),`
`,(0,h.jsxs)(d.ul,{children:[`
`,(0,h.jsx)(d.li,{children:"js 代码修改，包括第三方纯 js 组件的更新、修改。"}),`
`,(0,h.jsx)(d.li,{children:"可以在 js 代码中 require/import 的资源文件，例如图片。"}),`
`]}),`
`]}),`
`]}),`
`,(0,h.jsxs)(d.p,{children:["需要注意的是，即便资源文件可以热更新，但这些热更新后的资源文件会以",(0,h.jsx)(d.code,{children:"file://"}),"协议的形式提供访问，某些读取资源文件的第三方可能并不支持",(0,h.jsx)(d.code,{children:"file://"}),"协议。"]}),`
`,(0,h.jsx)(d.hr,{}),`
`,(0,h.jsxs)(d.h3,{id:"热更新成功完成但是重启后又回滚了是怎么回事",children:[(0,h.jsx)(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#热更新成功完成但是重启后又回滚了是怎么回事",children:"#"}),"热更新成功完成，但是重启后又回滚了是怎么回事？"]}),`
`,(0,h.jsx)(d.p,{children:"可以正常更新，但是重启后回滚，一般有两种可能的情况："}),`
`,(0,h.jsxs)(d.ul,{children:[`
`,(0,h.jsxs)(d.li,{children:["没有正确",(0,h.jsx)(d.a,{href:"/docs/getting-started.html#%E9%85%8D%E7%BD%AE-bundle-url",children:"配置 bundleUrl"}),"（特别注意 RN 0.88 升级 ",(0,h.jsx)(d.code,{children:"SceneDelegate"})," 或 RN 0.82+ Android ",(0,h.jsx)(d.code,{children:"ReactHost"})," 的配置位置）"]}),`
`,(0,h.jsxs)(d.li,{children:["新热更版本在首屏初始化阶段抛出了未捕获异常触发了崩溃保护回滚（可在后台",(0,h.jsx)(d.a,{href:"/docs/errors.html",children:"JS 报错监控"}),"查看源码堆栈）"]}),`
`,(0,h.jsxs)(d.li,{children:["（仅有 v10 以下版本存在此可能性，v10 及更高版本不存在此情况）没有正确",(0,h.jsx)(d.a,{href:"https://v9--pushy-site.netlify.app/docs/integration#%E9%A6%96%E6%AC%A1%E5%90%AF%E5%8A%A8%E5%9B%9E%E6%BB%9A",rel:"noopener noreferrer",target:"_blank",children:"调用 markSuccess"})]}),`
`]}),`
`,(0,h.jsxs)(d.p,{children:["更完整的分阶段诊断清单请查阅",(0,h.jsx)(d.a,{href:"/docs/troubleshooting.html",children:"热更新不生效与回滚排查"}),"。如果你确定上述步骤都正确无误，请在",(0,h.jsx)(d.a,{href:"https://github.com/reactnativecn/react-native-update/issues",rel:"noopener noreferrer",target:"_blank",children:"issues 区"}),"给我们留言反馈。"]}),`
`,(0,h.jsx)(d.hr,{}),`
`,(0,h.jsxs)(d.h3,{id:"热更新报错热更新已暂停原因编译时间戳与服务器记录不一致",children:[(0,h.jsx)(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#热更新报错热更新已暂停原因编译时间戳与服务器记录不一致",children:"#"}),"热更新报错：“热更新已暂停，原因：编译时间戳与服务器记录不一致。”"]}),`
`,(0,h.jsxs)(d.p,{children:["当您每次编译产生一个原生包时，其中都会记录一个编译时间戳",(0,h.jsx)(d.code,{children:"buildTime"}),"(可以使用",(0,h.jsx)(d.code,{children:"pushy parseIpa a.ipa"}),"或是",(0,h.jsx)(d.code,{children:"pushy parseApk a.apk"}),"命令来查看)。如果您需要把这个包发给客户并希望使用热更新功能，那么就需要使用 upload 命令来上传到我们的服务器，而服务器端会记录这个包的版本号和编译时间戳以便后续比对记录。"]}),`
`,(0,h.jsxs)(d.p,{children:["举例来说，假如我已经上传了一个 1.0 版本原生包（",(0,h.jsx)(d.code,{children:"1A包"}),"），但后来由于种种原因我又重新打包了（",(0,h.jsx)(d.code,{children:"1B包"}),"）但没有上传，这两个包有相同的版本号，但会有不同的编译时间戳。此时有几种可能的情况："]}),`
`,(0,h.jsxs)(d.ol,{children:[`
`,(0,h.jsxs)(d.li,{children:["我忘记上传过",(0,h.jsx)(d.code,{children:"1A包"}),"，",(0,h.jsx)(d.code,{children:"1B包"}),"没有实质更改且还没有客户安装。此时应当放弃",(0,h.jsx)(d.code,{children:"1B包"}),"，只让客户下载安装",(0,h.jsx)(d.code,{children:"1A包"}),"。"]}),`
`,(0,h.jsxs)(d.li,{children:["我忘记上传过",(0,h.jsx)(d.code,{children:"1A包"}),"，又生成了",(0,h.jsx)(d.code,{children:"1B包"}),"且已有客户安装。此时",(0,h.jsx)(d.code,{children:"1A包"}),"客户可以获取热更新，",(0,h.jsx)(d.code,{children:"1B包"}),"客户无法获取热更新。要使两批客户都能获取热更新，要么想办法通知",(0,h.jsx)(d.code,{children:"1B包"}),"客户装回",(0,h.jsx)(d.code,{children:"1A包"}),"，要么重新发布一个",(0,h.jsx)(d.code,{children:"高于1.0"}),"版本的原生包且上传到 pushy 服务器，并删除",(0,h.jsx)(d.code,{children:"1.0"}),"版本的记录，此时",(0,h.jsx)(d.code,{children:"1A包"}),"和",(0,h.jsx)(d.code,{children:"1B包"}),"的客户都会收到版本过期需要下载新版本的通知。"]}),`
`,(0,h.jsxs)(d.li,{children:["我知道上传过",(0,h.jsx)(d.code,{children:"1A包"}),"，但我有原生方面的修改需要打了一个新的",(0,h.jsx)(d.code,{children:"1B包"}),"。此时若将",(0,h.jsx)(d.code,{children:"1B包"}),"上传到 pushy 服务器会提示版本验证错误，因为已经存在有相同的",(0,h.jsx)(d.code,{children:"1.0"}),"版本。所以需要首先更改原生版本号再次打包，并",(0,h.jsx)(d.code,{children:"首先"}),"将此新版本上传到服务器，",(0,h.jsx)(d.code,{children:"然后"}),"分发给客户。这样",(0,h.jsx)(d.code,{children:"1.0版本"}),"和",(0,h.jsx)(d.code,{children:"新版本"}),"可以并存且都可以获得热更新。"]}),`
`]}),`
`,(0,h.jsx)(d.p,{children:"请谨记，任何时候生成原生包，请 1)先修改原生版本号，2)并上传到 pushy 服务器，才可以正常获得热更新。"}),`
`,(0,h.jsxs)(d.p,{children:["为什么对不上就拿不到差量，可以看",(0,h.jsx)(d.a,{href:"/docs/publish.html#%E4%B8%BA%E4%BB%80%E4%B9%88%E9%87%8D%E6%96%B0%E6%89%93%E5%8C%85%E5%90%8E%E8%A6%81%E5%85%88%E4%B8%8A%E4%BC%A0",children:"发布流程中的演示"}),"；安卓多渠道与 Google Play AAB 双格式构建的最佳实践见 ",(0,h.jsx)(d.a,{href:"/docs/android-channels-and-aab.html",children:"Android 多渠道打包与 AAB 热更新"}),"。"]}),`
`,(0,h.jsx)(i.P,{type:"info",title:"Info",children:(0,h.jsxs)(d.p,{children:[`
如果您是`,(0,h.jsx)(d.code,{children:"高级版"}),"、",(0,h.jsx)(d.code,{children:"专业版"}),"或",(0,h.jsx)(d.code,{children:"大客户VIP版"}),"客户，也可以考虑在管理后台的应用设置中启用",(0,h.jsx)(d.code,{children:"忽略编译时间戳"}),"。此选项仅对比版本号，不校验时间戳，可提供更宽容的热更策略，但可能消耗更多流量，适合需要管理多个分发渠道的客户。"]})}),`
`,(0,h.jsx)(d.hr,{}),`
`,(0,h.jsxs)(d.h3,{id:"后台已经显示了原生包的内容指纹为什么还是提示编译时间戳不匹配",children:[(0,h.jsx)(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#后台已经显示了原生包的内容指纹为什么还是提示编译时间戳不匹配",children:"#"}),"后台已经显示了原生包的「内容指纹」，为什么还是提示编译时间戳不匹配？"]}),`
`,(0,h.jsx)(d.p,{children:"服务端记录的每个原生包有两个身份信息："}),`
`,(0,h.jsxs)(d.ul,{children:[`
`,(0,h.jsxs)(d.li,{children:[(0,h.jsx)(d.strong,{children:"编译时间戳（buildTime）"}),"：打包时写入二进制，",(0,h.jsx)(d.code,{children:"pushy uploadApk"})," / ",(0,h.jsx)(d.code,{children:"uploadIpa"})," / ",(0,h.jsx)(d.code,{children:"uploadApp"})," 上传时记录。"]}),`
`,(0,h.jsxs)(d.li,{children:[(0,h.jsx)(d.strong,{children:"内容指纹（bundleHash）"}),"：上传原生包时，CLI（",(0,h.jsx)(d.code,{children:"react-native-update-cli"})," ≥ 2.8.5）从包内提取内嵌的 JS bundle 计算出的 sha256。它描述的是「这个包里的 JS 是哪一份」，与 App 内集成的 SDK 版本无关。"]}),`
`]}),`
`,(0,h.jsxs)(d.p,{children:["检查更新时，服务端只有在",(0,h.jsx)(d.strong,{children:"两边都有指纹"}),"时才用指纹代替时间戳做判定："]}),`
`,(0,h.jsxs)(d.ol,{children:[`
`,(0,h.jsx)(d.li,{children:"服务端记录的原生包带有内容指纹（用 ≥ 2.8.5 的 CLI 上传）；"}),`
`,(0,h.jsxs)(d.li,{children:["客户端在请求中上报了 bundleHash——App 内集成的 ",(0,h.jsx)(d.code,{children:"react-native-update"})," ",(0,h.jsx)(d.strong,{children:"≥ 10.49.0"})," 才会上报。"]}),`
`]}),`
`,(0,h.jsx)(d.p,{children:"两者缺一，就退回编译时间戳的严格比对。所以「后台有指纹却仍提示时间戳不匹配」几乎总是因为 App 里打包的 SDK 低于 10.49.0：指纹是 CLI 算出来的，旧版 SDK 并不知道它的存在。把 SDK 升级到 10.49.0 以上并重新打包发布后，同一份 JS 的重复打包会按指纹放行，不再被时间戳拦截。"}),`
`,(0,h.jsxs)(d.p,{children:["排查方法：在管理后台的「实时数据」里，或用 MCP 的 ",(0,h.jsx)(d.code,{children:"pushy.check_update.observed"})," 工具，查看该应用近期请求是记录在 ",(0,h.jsx)(d.code,{children:"packageVersion_buildTime"}),"（未上报指纹）还是 ",(0,h.jsx)(d.code,{children:"packageVersion_bundleHash"}),"（已上报指纹）维度下，并对照客户端 SDK 版本分布。",(0,h.jsx)(d.code,{children:"pushy.check_update.diagnose"})," 在判定被拦截时也会给出 ",(0,h.jsx)(d.code,{children:"BUNDLE_HASH_NOT_REPORTED"})," 提示。"]}),`
`,(0,h.jsx)(d.hr,{}),`
`,(0,h.jsxs)(d.h2,{id:"付费问题",children:[(0,h.jsx)(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#付费问题",children:"#"}),"付费问题"]}),`
`,(0,h.jsxs)(d.h3,{id:"我应该选择哪个业务版本呢",children:[(0,h.jsx)(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#我应该选择哪个业务版本呢",children:"#"}),"我应该选择哪个业务版本呢？"]}),`
`,(0,h.jsxs)(d.p,{children:["其实完全无需考虑，先从最高配额的",(0,h.jsx)(d.code,{children:"专业版"}),"开始体验（新用户注册验证通过后，将自动获得 7 天",(0,h.jsx)(d.code,{children:"专业版"}),"试用），各个版本的使用流程完全一致！当试用时间到期后，若当前版本的配额不能满足需求，可随时补差价升级到更高配额的版本。升级自动按天数计算差价，绝无额外费用。"]}),`
`,(0,h.jsxs)(d.p,{children:["目前仅有一项额外的付费专用功能，即",(0,h.jsx)(d.code,{children:"忽略编译时间戳"}),"设置（在管理后台的应用设置中），此选项仅对比版本号，不校验时间戳，可提供更宽容的热更策略，但可能消耗更多流量，适合需要管理多个分发渠道的客户。此功能目前仅支持",(0,h.jsx)(d.code,{children:"高级版"}),"、",(0,h.jsx)(d.code,{children:"专业版"}),"和",(0,h.jsx)(d.code,{children:"大客户VIP版"}),"。"]}),`
`,(0,h.jsx)(d.hr,{}),`
`,(0,h.jsxs)(d.h3,{id:"年付赠送的-token-如何领取",children:[(0,h.jsx)(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#年付赠送的-token-如何领取",children:"#"}),"年付赠送的 Token 如何领取？"]}),`
`,(0,h.jsxs)(d.p,{children:["年付购买（含续费）",(0,h.jsx)(d.code,{children:"标准版"}),"、",(0,h.jsx)(d.code,{children:"高级版"}),"、",(0,h.jsx)(d.code,{children:"专业版"}),"，分别赠送 $30、$100、$360 的 Token，可用于 GPT、Claude、DeepSeek、GLM、Kimi 等主流模型，官方直连、按量计费。领取步骤："]}),`
`,(0,h.jsxs)(d.ol,{children:[`
`,(0,h.jsxs)(d.li,{children:["前往 ",(0,h.jsx)(d.a,{href:"https://36k.ai",rel:"noopener noreferrer",target:"_blank",children:"36k.ai"})," 注册账号；"]}),`
`,(0,h.jsxs)(d.li,{children:["发送邮件至 ",(0,h.jsx)(d.a,{href:"mailto:hi@charmlot.com",children:"hi@charmlot.com"})," 告知注册邮箱，或联系微信客服 ",(0,h.jsx)(d.code,{children:"sunnylqm"}),"；"]}),`
`,(0,h.jsx)(d.li,{children:"我们核对订单后将额度充入您的 AI 账户。"}),`
`]}),`
`,(0,h.jsx)(d.p,{children:"规则说明：仅整单年付赠送，月付、升级补差价、加购更新查询额度、试用均不赠送。额度充入后永久有效，仅限平台内使用，不可提现或转让。大客户方案请与商务另行约定。"}),`
`,(0,h.jsxs)(d.blockquote,{children:[`
`,(0,h.jsx)(d.p,{children:"GPT、Claude 等模型计价参考官方美元挂牌价，但充值和消费时 1 元人民币等值 1 美元。"}),`
`]}),`
`,(0,h.jsx)(d.hr,{}),`
`,(0,h.jsxs)(d.h3,{id:"我可以试用付费版本先评估一下效果吗",children:[(0,h.jsx)(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#我可以试用付费版本先评估一下效果吗",children:"#"}),"我可以试用付费版本先评估一下效果吗？"]}),`
`,(0,h.jsxs)(d.p,{children:["新用户注册验证通过后，将自动获得 7 天",(0,h.jsx)(d.code,{children:"专业版"}),"试用。如您需要更长的评估时间，可将注册用户名、邮箱、公司（或个人）名称发送至 ",(0,h.jsx)(d.a,{href:"mailto:hi@charmlot.com",children:"hi@charmlot.com"}),` ，标题注明“pushy 评估试用延长”，我们会为您酌情延长评估时间。
试用期间只能选择续费专业版或升级到更高版本，如需购买其他版本，请等待试用期过期，或者联系客服去除试用。`]}),`
`,(0,h.jsx)(d.hr,{}),`
`,(0,h.jsxs)(d.h3,{id:"配额具体如何计算",children:[(0,h.jsx)(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配额具体如何计算",children:"#"}),"配额具体如何计算？"]}),`
`,(0,h.jsx)(d.p,{children:"配额主要分为 4 种："}),`
`,(0,h.jsxs)(d.ol,{children:[`
`,(0,h.jsx)(d.li,{children:"可创建的应用数量，注意 iOS 和 Android 版本记做不同的应用。"}),`
`,(0,h.jsxs)(d.li,{children:["原生包数量及大小，不同应用分开计算。原生包指通过",(0,h.jsx)(d.code,{children:"pushy uploadIpa/uploadApk/uploadAab/uploadApp"}),"命令上传到 Pushy 服务器上作为热更新起始版本的基准包。新版 ",(0,h.jsx)(d.code,{children:"react-native-update-cli"}),"（v2.20.0+，建议保持最新）在上传时会自动剥离 ",(0,h.jsx)(d.code,{children:".so"}),"、",(0,h.jsx)(d.code,{children:"Frameworks"}),"、",(0,h.jsx)(d.code,{children:".dex"})," 等无关原生二进制，仅提取差量计算所需的 JS Bundle 与静态资源上传，因此实际计入配额的体积通常只有几 MB，远小于本地完整安装包大小。"]}),`
`,(0,h.jsxs)(d.li,{children:["热更包数量及大小，不同应用分开计算。热更包指通过",(0,h.jsx)(d.code,{children:"pushy bundle"}),"所命令生成的 ppk 文件。注意这不是用户实际下载的更新文件，用户下载的是通过比对生成的增量 diff 文件（比 ppk 文件要小得多）。"]}),`
`,(0,h.jsx)(d.li,{children:"每日总热更查询次数，所有应用累加计算。每次用户打开应用时，会向服务器查询是否有新的热更新。这个查询次数会被计入每日总热更查询次数。当日超过限额次数后，接口将不再返回新的热更新信息，直到次日重置。"}),`
`]}),`
`,(0,h.jsxs)(d.blockquote,{children:[`
`,(0,h.jsxs)(d.p,{children:["这里有一些对",(0,h.jsx)(d.a,{href:"/docs/bestpractice.html#%E4%BC%98%E5%8C%96%E5%8E%9F%E7%94%9F%E5%92%8C%E7%83%AD%E6%9B%B4%E5%8C%85%E4%BD%93%E7%A7%AF",children:"包大小的优化建议"}),"可供参考。"]}),`
`]}),`
`,(0,h.jsxs)(d.p,{children:["以上 2、3 条为账户下每个应用单独计算，第 4 条为账户下所有应用累加计算。具体配额和费用由于运营成本可能会有调整，请以",(0,h.jsx)(d.a,{href:"/pricing.html",children:"价格表"}),"页面为准。已购买的用户在续费前不受调整影响。"]}),`
`,(0,h.jsx)(d.hr,{}),`
`,(0,h.jsxs)(d.h3,{id:"达到配额后还可以正常使用吗",children:[(0,h.jsx)(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#达到配额后还可以正常使用吗",children:"#"}),"达到配额后还可以正常使用吗？"]}),`
`,(0,h.jsxs)(d.p,{children:["当应用、原生包、热更包数量达到配额限制后，您将无法执行相应的新增操作。但用户端仍可正常检查更新，下载已发布的更新。您可选择升级到更高配额，或是通过删除已不再使用的应用、原生包、热更包来使数量降低到配额以内，以便继续执行新增操作。",(0,h.jsx)(d.br,{}),`
`,"若原生包、热更包大小超过限额，则会导致上传失败。遇到原生包超限时，请先升级 ",(0,h.jsx)(d.code,{children:"react-native-update-cli"})," 到最新版本（会自动精简剥离原生二进制后再上传），也可以选择升级到更高配额，或参考",(0,h.jsx)(d.a,{href:"/docs/bestpractice.html#%E4%BC%98%E5%8C%96%E5%8E%9F%E7%94%9F%E5%92%8C%E7%83%AD%E6%9B%B4%E5%8C%85%E4%BD%93%E7%A7%AF",children:"包大小的优化建议"}),`精简静态资源。
若当日热更检查次数超过限额，则会导致接口返回空数据。您可以选择升级到更高配额，或是优化热更策略，减少用户端检查更新的频率。`]}),`
`,(0,h.jsx)(d.hr,{}),`
`,(0,h.jsxs)(d.h3,{id:"我可以单独升级某项配额吗",children:[(0,h.jsx)(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#我可以单独升级某项配额吗",children:"#"}),"我可以单独升级某项配额吗？"]}),`
`,(0,h.jsxs)(d.p,{children:["如果您需要单独升级某些配额（需要达到高级版以上），请通过邮件 ",(0,h.jsx)(d.a,{href:"mailto:hi@charmlot.com",children:"hi@charmlot.com"})," 或 QQ 34731408 与我们联系，我们将根据您的个性化需求为您定制方案和报价。"]}),`
`,(0,h.jsx)(d.hr,{}),`
`,(0,h.jsxs)(d.h3,{id:"付费业务到期后不续费现有应用还能否正常使用",children:[(0,h.jsx)(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#付费业务到期后不续费现有应用还能否正常使用",children:"#"}),"付费业务到期后不续费，现有应用还能否正常使用？"]}),`
`,(0,h.jsx)(d.p,{children:"到期后按免费版额度执行。如您现有应用已超出配额，则必须通过删除操作降低到配额以内，方可执行新的操作（如创建应用，上传热更等），但不影响用户获取之前已发布的热更。"}),`
`,(0,h.jsx)(d.hr,{}),`
`,(0,h.jsxs)(d.h3,{id:"如何获取付费的专人技术支持",children:[(0,h.jsx)(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#如何获取付费的专人技术支持",children:"#"}),"如何获取付费的专人技术支持？"]}),`
`,(0,h.jsxs)(d.p,{children:["请将您的用户名和订单截图发送至 ",(0,h.jsx)(d.a,{href:"mailto:hi@charmlot.com",children:"hi@charmlot.com"})," ，同时提供您希望的技术联系方式（QQ、微信等），核实后会有技术专员添加您为好友。"]}),`
`,(0,h.jsx)(d.hr,{}),`
`,(0,h.jsxs)(d.h3,{id:"如何开具发票",children:[(0,h.jsx)(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#如何开具发票",children:"#"}),"如何开具发票？"]}),`
`,(0,h.jsxs)(d.p,{children:["请将具体开票需求发送至 ",(0,h.jsx)(d.a,{href:"mailto:hi@charmlot.com",children:"hi@charmlot.com"})," ，并附上注册邮箱和订单截图。我们默认会回复普通电子发票到",(0,h.jsx)(d.code,{children:"注册邮箱"}),"，类目为软件服务。如需指定接受邮箱或手机，请在",(0,h.jsx)(d.code,{children:"邮件正文"}),`中注明。如需要邮寄纸质发票请注明邮寄地址，邮费为到付。
如邮件发送后三个工作日内未收到回复，请联系 QQ 客服 34731408。`]}),`
`,(0,h.jsx)(d.hr,{}),`
`,(0,h.jsxs)(d.h3,{id:"可以使用银行转账付款吗",children:[(0,h.jsx)(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#可以使用银行转账付款吗",children:"#"}),"可以使用银行转账付款吗？"]}),`
`,(0,h.jsxs)(d.p,{children:["可以的。请对照",(0,h.jsx)(d.a,{href:"/pricing.html",children:"价格表"}),"，将对应版本的款项转账至："]}),`
`,(0,h.jsxs)(d.table,{children:[(0,h.jsx)(d.thead,{children:(0,h.jsxs)(d.tr,{children:[(0,h.jsx)(d.th,{children:"公司名称"}),(0,h.jsx)(d.th,{children:"武汉青罗网络科技有限公司"})]})}),(0,h.jsxs)(d.tbody,{children:[(0,h.jsxs)(d.tr,{children:[(0,h.jsx)(d.td,{children:"账号"}),(0,h.jsx)(d.td,{children:"8888888048825564"})]}),(0,h.jsxs)(d.tr,{children:[(0,h.jsx)(d.td,{children:"开户行名称"}),(0,h.jsx)(d.td,{children:"浙江网商银行"})]}),(0,h.jsxs)(d.tr,{children:[(0,h.jsx)(d.td,{children:"开户地区"}),(0,h.jsx)(d.td,{children:"浙江省杭州市"})]}),(0,h.jsxs)(d.tr,{children:[(0,h.jsx)(d.td,{children:"支行名称"}),(0,h.jsx)(d.td,{children:"浙江网商银行股份有限公司"})]}),(0,h.jsxs)(d.tr,{children:[(0,h.jsx)(d.td,{children:"联行号"}),(0,h.jsx)(d.td,{children:"323331000001"})]})]})]}),`
`,(0,h.jsxs)(d.p,{children:["转账完成后请截图发送至 ",(0,h.jsx)(d.a,{href:"mailto:hi@charmlot.com",children:"hi@charmlot.com"})," ，并写明注册邮箱，我们将在一个工作日内开通对应服务。"]}),`
`,(0,h.jsx)(d.p,{children:"请不要使用私人账户对公转账。转账有任何疑问，请联系 QQ 客服 34731408。"}),`
`,(0,h.jsx)(d.hr,{}),`
`,(0,h.jsxs)(d.h3,{id:"可以按月付款吗",children:[(0,h.jsx)(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#可以按月付款吗",children:"#"}),"可以按月付款吗？"]}),`
`,(0,h.jsxs)(d.p,{children:[`需要月付的客户请联系 QQ 客服 34731408，月付价格为年付价格 / 8。如标准版当前价格为 960 元每年，则月付价格为 120 元每月。
月付客户需累计支付满 500 元后才能开具发票。`,(0,h.jsx)(d.code,{children:"大客户VIP版"}),"不支持月付。"]}),`
`,(0,h.jsx)(d.p,{children:"如仅需增加检查额度，高级版及以上用户可以在管理后台单独购买检查额度。每 10 万次 / 日检查额度为 100 元每月，购买后账号会自动转为定制版，并支持自行续费。"}),`
`,(0,h.jsx)(d.hr,{}),`
`,(0,h.jsxs)(d.h3,{id:"大客户方案",children:[(0,h.jsx)(d.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#大客户方案",children:"#"}),"大客户方案"]}),`
`,(0,h.jsxs)(d.p,{children:["如果您的应用有大规模的活跃用户，日均所有应用累计总查询次数超过 100 万次，则建议选择我们专门针对大规模应用优化的",(0,h.jsx)(d.code,{children:"大客户VIP版"}),`。
`,(0,h.jsx)(d.code,{children:"大客户VIP版"}),"在应用数量、原生包数量、热更包数量等方面配额与",(0,h.jsx)(d.code,{children:"专业版"}),"相同。"]}),`
`,(0,h.jsx)(d.p,{children:"当前价格如下表："}),`
`,(0,h.jsxs)(d.table,{children:[(0,h.jsx)(d.thead,{children:(0,h.jsxs)(d.tr,{children:[(0,h.jsx)(d.th,{children:"服务版本"}),(0,h.jsx)(d.th,{children:"日均总热更查询次数"}),(0,h.jsx)(d.th,{children:"价格（元/年）"})]})}),(0,h.jsxs)(d.tbody,{children:[(0,h.jsxs)(d.tr,{children:[(0,h.jsx)(d.td,{children:"VIP1"}),(0,h.jsx)(d.td,{children:"1000 万次"}),(0,h.jsx)(d.td,{children:"30000"})]}),(0,h.jsxs)(d.tr,{children:[(0,h.jsx)(d.td,{children:"VIP2"}),(0,h.jsx)(d.td,{children:"5000 万次"}),(0,h.jsx)(d.td,{children:"60000"})]}),(0,h.jsxs)(d.tr,{children:[(0,h.jsx)(d.td,{children:"VIP3"}),(0,h.jsx)(d.td,{children:"1 亿次"}),(0,h.jsx)(d.td,{children:"120000"})]}),(0,h.jsxs)(d.tr,{children:[(0,h.jsx)(d.td,{children:"VIP4"}),(0,h.jsx)(d.td,{children:"1 亿次以上"}),(0,h.jsx)(d.td,{children:"请联系客服"})]})]})]}),`
`,(0,h.jsx)(d.p,{children:"具体试用和对接请联系 QQ 客服 34731408"})]})}function n(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:d}={...s.R(),...e.components};return d?(0,h.jsx)(d,{...e,children:(0,h.jsx)(c,{...e})}):c(e)}n.__RSPRESS_PAGE_META={},n.__RSPRESS_PAGE_META["docs%2Ffaq.mdx"]={toc:[{id:"关于-pushy",text:"关于 Pushy",depth:2},{id:"pushy-是什么",text:"Pushy 是什么？",depth:3},{id:"react-native-有哪些热更新方案pushy-和-codepushexpo-updates-有什么区别",text:"React Native 有哪些热更新方案？Pushy 和 CodePush、Expo Updates 有什么区别？",depth:3},{id:"codepush-停服了用什么替代如何迁移到-pushy",text:"CodePush 停服了，用什么替代？如何迁移到 Pushy？",depth:3},{id:"pushy-支持-expo鸿蒙和-react-native-新架构吗",text:"Pushy 支持 Expo、鸿蒙和 React Native 新架构吗？",depth:3},{id:"pushy-免费吗",text:"Pushy 免费吗？",depth:3},{id:"pushy-是开源的吗",text:"Pushy 是开源的吗？",depth:3},{id:"业务问题",text:"业务问题",depth:2},{id:"热更新会被苹果拒审吗能否上架-app-store",text:"热更新会被苹果拒审吗？能否上架 App Store？",depth:3},{id:"是否可以在海外使用",text:"是否可以在海外使用？",depth:3},{id:"哪些修改可以热更新哪些不能",text:"哪些修改可以热更新？哪些不能？",depth:3},{id:"热更新成功完成但是重启后又回滚了是怎么回事",text:"热更新成功完成，但是重启后又回滚了是怎么回事？",depth:3},{id:"热更新报错热更新已暂停原因编译时间戳与服务器记录不一致",text:"热更新报错：“热更新已暂停，原因：编译时间戳与服务器记录不一致。”",depth:3},{id:"后台已经显示了原生包的内容指纹为什么还是提示编译时间戳不匹配",text:"后台已经显示了原生包的「内容指纹」，为什么还是提示编译时间戳不匹配？",depth:3},{id:"付费问题",text:"付费问题",depth:2},{id:"我应该选择哪个业务版本呢",text:"我应该选择哪个业务版本呢？",depth:3},{id:"年付赠送的-token-如何领取",text:"年付赠送的 Token 如何领取？",depth:3},{id:"我可以试用付费版本先评估一下效果吗",text:"我可以试用付费版本先评估一下效果吗？",depth:3},{id:"配额具体如何计算",text:"配额具体如何计算？",depth:3},{id:"达到配额后还可以正常使用吗",text:"达到配额后还可以正常使用吗？",depth:3},{id:"我可以单独升级某项配额吗",text:"我可以单独升级某项配额吗？",depth:3},{id:"付费业务到期后不续费现有应用还能否正常使用",text:"付费业务到期后不续费，现有应用还能否正常使用？",depth:3},{id:"如何获取付费的专人技术支持",text:"如何获取付费的专人技术支持？",depth:3},{id:"如何开具发票",text:"如何开具发票？",depth:3},{id:"可以使用银行转账付款吗",text:"可以使用银行转账付款吗？",depth:3},{id:"可以按月付款吗",text:"可以按月付款吗？",depth:3},{id:"大客户方案",text:"大客户方案",depth:3}],title:"常见问题",headingTitle:"",frontmatter:{order:23,title:"常见问题",description:"Pushy 热更新常见问题：能否上架 App Store、海外能否使用、哪些修改可以热更新、回滚原因排查，以及配额、付费与发票等问题解答。",type:"其他"}},r.d(d,{},{default:n})}}]);