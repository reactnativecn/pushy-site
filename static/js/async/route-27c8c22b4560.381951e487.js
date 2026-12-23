"use strict";(self.rspackChunkpushy_site=self.rspackChunkpushy_site||[]).push([["h"],{h5(e,s,i){i.N(s);var r=i.r("X"),n=i.r("l");function a(e){let s={a:"a",code:"code",h2:"h2",h3:"h3",hr:"hr",li:"li",p:"p",pre:"pre",span:"span",ul:"ul",...n.R(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(s.p,{children:["Pushy 命令行工具（npm 包名 ",(0,r.jsx)(s.code,{children:"react-native-update-cli"}),"）提供全局 ",(0,r.jsx)(s.code,{children:"pushy"})," 命令，用于在终端或 CI/CD 流水线中创建应用、上传原生基准包、打包发布 React Native 热更新，以及按版本范围与灰度比例管理下发关系。"]}),`
`,(0,r.jsxs)(s.p,{children:["如果你正在把 App Center CLI 脚本迁移到 Pushy，请参阅",(0,r.jsx)(s.a,{href:"/docs/migrate-from-codepush.html#%E5%91%BD%E4%BB%A4%E8%A1%8C",children:"从 CodePush 迁移中的命令行对照"}),"；无人值守流水线配置请参阅 ",(0,r.jsx)(s.a,{href:"/docs/cicd.html",children:"CI/CD 自动发布热更新"}),"。"]}),`
`,(0,r.jsxs)(s.h2,{id:"安装",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#安装",children:"#"}),"安装"]}),`
`,(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsx)(s.code,{children:(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"$"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" npm"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" install"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" -g"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" react-native-update-cli"})]})})}),`
`,(0,r.jsxs)(s.h2,{id:"典型发布工作流",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#典型发布工作流",children:"#"}),"典型发布工作流"]}),`
`,(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsxs)(s.code,{children:[(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"# 1. 首次初始化：登录并绑定（或创建）平台应用"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"pushy"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" login"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"pushy"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" createApp"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --platform"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" android"})]}),`
`,(0,r.jsx)(s.span,{className:"line"}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"# 2. 每次发布新原生包时登记基准包"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"pushy"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" uploadApk"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" android/app/build/outputs/apk/release/app-release.apk"})]}),`
`,(0,r.jsx)(s.span,{className:"line"}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"# 3. 打包热更新并按 10% 灰度下发给指定原生版本范围"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"pushy"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" bundle"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --platform"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" android"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  --sourcemap"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  --name"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "1.0.1"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  --description"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "修复结算页异常"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  --packageVersionRange"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' ">=1.0.0 <2.0.0"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  --rollout"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 10"})]})]})}),`
`,(0,r.jsxs)(s.p,{children:["完整操作指引请参阅",(0,r.jsx)(s.a,{href:"/docs/publish.html",children:"发布热更新"}),"。"]}),`
`,(0,r.jsxs)(s.h2,{id:"命令",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#命令",children:"#"}),"命令"]}),`
`,(0,r.jsxs)(s.h3,{id:"pushy-bundle",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#pushy-bundle",children:"#"}),"pushy bundle"]}),`
`,(0,r.jsxs)(s.p,{children:["生成热更资源包。会自动探测项目中是否使用了 expo、taro 等框架并自动调用对应的命令行打包。如果探测不准确或使用对应命令行打包时报错，可尝试使用 ",(0,r.jsx)(s.code,{children:"--rncli"})," 参数来指定官方命令行打包。"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"platform: ios|android|harmony 对应的平台"}),`
`,(0,r.jsx)(s.li,{children:"entryFile: 入口脚本文件"}),`
`,(0,r.jsx)(s.li,{children:"intermediaDir: 临时文件输出目录"}),`
`,(0,r.jsx)(s.li,{children:"output: 最终 ppk 文件输出路径"}),`
`,(0,r.jsx)(s.li,{children:"dev: 是否打包开发版本"}),`
`,(0,r.jsx)(s.li,{children:"sourcemap: 是否生成 sourcemap(需 cli 版本 1.11.0+)"}),`
`,(0,r.jsx)(s.li,{children:"no-interactive: 不进行交互式提示"}),`
`,(0,r.jsx)(s.li,{children:"rncli: 指定使用官方命令行打包 (需 cli 版本 1.40.0+)"}),`
`,(0,r.jsx)(s.li,{children:"expo: 指定使用 expo 的命令行打包 (需 cli 版本 1.40.0+)"}),`
`,(0,r.jsx)(s.li,{children:"taro: 指定使用 taro 的命令行打包 (需 cli 版本 1.40.0+)"}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["从 v1.44.2 版本开始，新增了以下直接上传发布的参数（等同于打包完成后连续调用 ",(0,r.jsx)(s.code,{children:"pushy publish"})," 命令）："]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"name: 指定热更新版本的名字(热更自身的版本号)"}),`
`,(0,r.jsx)(s.li,{children:"description: 指定热更新版本的描述信息，可以对用户进行展示"}),`
`,(0,r.jsxs)(s.li,{children:["metaInfo: 指定热更新版本的元信息，可以用来保存一些额外信息，具体用法可参考",(0,r.jsx)(s.a,{href:"/docs/bestpractice.html#%E5%85%83%E4%BF%A1%E6%81%AFmeta-info%E7%9A%84%E4%BD%BF%E7%94%A8",children:"场景实践"}),"。"]}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["从 v1.46.1 版本开始，在传入 ",(0,r.jsx)(s.code,{children:"name"}),"， ",(0,r.jsx)(s.code,{children:"description"}),"， ",(0,r.jsx)(s.code,{children:"metaInfo"})," 参数的同时，可继续叠加以下参数（等同于在调用",(0,r.jsx)(s.code,{children:"pushy publish"})," 命令后，再连续调用 ",(0,r.jsx)(s.code,{children:"pushy update"})," 命令）："]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"packageId: 要绑定的原生包 ID （多选一）"}),`
`,(0,r.jsx)(s.li,{children:"packageVersion: 要绑定的原生包版本名（多选一）"}),`
`,(0,r.jsx)(s.li,{children:"minPackageVersion: 要绑定的最低原生包版本，大于等于此版本的将逐个绑定（多选一）"}),`
`,(0,r.jsx)(s.li,{children:"maxPackageVersion: 要绑定的最高原生包版本，小于等于此版本的将逐个绑定（多选一）"}),`
`,(0,r.jsxs)(s.li,{children:["packageVersionRange: 要绑定的原生包版本范围（多选一），范围格式遵循 semver 的语法，可参考 ",(0,r.jsx)(s.a,{href:"https://quickref.cnxiaobai.com/docs/semver.html",rel:"noopener noreferrer",target:"_blank",children:"https://quickref.cnxiaobai.com/docs/semver.html"})," 或 ",(0,r.jsx)(s.a,{href:"https://devhints.io/semver",rel:"noopener noreferrer",target:"_blank",children:"https://devhints.io/semver"})]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:"示例："}),`
`,(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsx)(s.code,{children:(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"pushy"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" bundle"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --platform"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" android"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --name"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "1.0.0"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --description"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "热更新版本 1.0.0"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --metaInfo"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' \'{"key": "value"}\''}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --packageVersionRange"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' ">=1.0 <3.0"'})]})})}),`
`,(0,r.jsx)(s.hr,{}),`
`,(0,r.jsxs)(s.h3,{id:"pushy-cache-clean",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#pushy-cache-clean",children:"#"}),"pushy cache [clean]"]}),`
`,(0,r.jsxs)(s.p,{children:["查看本地 bundle 缓存（Hermes delta 模式的 base 与上传过的 bundle，按 sha256 命名）的占用；",(0,r.jsx)(s.code,{children:"pushy cache clean"})," 清空缓存。"]}),`
`,(0,r.jsxs)(s.h3,{id:"pushy-parseipa-ipafile",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#pushy-parseipa-ipafile",children:"#"}),"pushy parseIpa [ipaFile]"]}),`
`,(0,r.jsx)(s.p,{children:"解析 ipa 文件并输出一些相关信息，如版本号，编译时间戳等。"}),`
`,(0,r.jsx)(s.hr,{}),`
`,(0,r.jsxs)(s.h3,{id:"pushy-parseapk-apkfile",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#pushy-parseapk-apkfile",children:"#"}),"pushy parseApk [apkFile]"]}),`
`,(0,r.jsx)(s.p,{children:"解析 apk 文件并输出一些相关信息，如版本号，编译时间戳等。"}),`
`,(0,r.jsx)(s.hr,{}),`
`,(0,r.jsxs)(s.h3,{id:"pushy-parseapp-appfile",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#pushy-parseapp-appfile",children:"#"}),"pushy parseApp [appFile]"]}),`
`,(0,r.jsx)(s.p,{children:"解析 app 文件并输出一些相关信息，如版本号，编译时间戳等。"}),`
`,(0,r.jsx)(s.hr,{}),`
`,(0,r.jsxs)(s.h3,{id:"pushy-parseaab-aabfile",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#pushy-parseaab-aabfile",children:"#"}),"pushy parseAab [aabFile]"]}),`
`,(0,r.jsx)(s.p,{children:"解析 aab 文件并输出一些相关信息，如版本号，编译时间戳等。"}),`
`,(0,r.jsx)(s.hr,{}),`
`,(0,r.jsxs)(s.h3,{id:"pushy-diff-originnext",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#pushy-diff-originnext",children:"#"}),"pushy diff [origin][next]"]}),`
`,(0,r.jsx)(s.p,{children:"提供两个 ppk 文件，生成从 origin 到 next 版本的差异更新包。"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"output: diff 文件输出路径"}),`
`]}),`
`,(0,r.jsx)(s.hr,{}),`
`,(0,r.jsxs)(s.h3,{id:"pushy-difffromapk-apkfilenext",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#pushy-difffromapk-apkfilenext",children:"#"}),"pushy diffFromApk [apkFile][next]"]}),`
`,(0,r.jsx)(s.p,{children:"提供一个 apk 文件和一个 ppk 文件，生成从 apk 文件到 next 版本的差异更新包。"}),`
`,(0,r.jsx)(s.p,{children:"如果使用热更新开放平台，你不需要自己执行此命令。"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"output: diff 文件输出路径"}),`
`]}),`
`,(0,r.jsx)(s.hr,{}),`
`,(0,r.jsxs)(s.h3,{id:"pushy-difffromapp-appfilenext",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#pushy-difffromapp-appfilenext",children:"#"}),"pushy diffFromApp [appFile][next]"]}),`
`,(0,r.jsx)(s.p,{children:"提供一个 app 文件和一个 ppk 文件，生成从 app 文件到 next 版本的差异更新包。"}),`
`,(0,r.jsx)(s.p,{children:"如果使用热更新开放平台，你不需要自己执行此命令。"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"output: diff 文件输出路径"}),`
`]}),`
`,(0,r.jsx)(s.hr,{}),`
`,(0,r.jsxs)(s.h3,{id:"pushy-difffromipa-ipafilenext",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#pushy-difffromipa-ipafilenext",children:"#"}),"pushy diffFromIpa [ipaFile][next]"]}),`
`,(0,r.jsx)(s.p,{children:"提供一个 ipa 文件和一个 ppk 文件，生成从 ipa 文件到 next 版本的差异更新包。"}),`
`,(0,r.jsx)(s.p,{children:"如果使用热更新开放平台，你不需要自己执行此命令。"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"output: diff 文件输出路径"}),`
`]}),`
`,(0,r.jsx)(s.hr,{}),`
`,(0,r.jsxs)(s.h3,{id:"pushy-login-emailpwd",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#pushy-login-emailpwd",children:"#"}),"pushy login [email][pwd]"]}),`
`,(0,r.jsx)(s.p,{children:"登录热更新开放平台。你需要先登录才能使用下面的命令。"}),`
`,(0,r.jsx)(s.hr,{}),`
`,(0,r.jsxs)(s.h3,{id:"pushy-logout",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#pushy-logout",children:"#"}),"pushy logout"]}),`
`,(0,r.jsx)(s.p,{children:"登出并清除本地的登录信息"}),`
`,(0,r.jsx)(s.hr,{}),`
`,(0,r.jsxs)(s.h3,{id:"pushy-me",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#pushy-me",children:"#"}),"pushy me"]}),`
`,(0,r.jsx)(s.p,{children:"查看自己是否已经登录，以及昵称等信息。"}),`
`,(0,r.jsx)(s.hr,{}),`
`,(0,r.jsxs)(s.h3,{id:"pushy-createapp",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#pushy-createapp",children:"#"}),"pushy createApp"]}),`
`,(0,r.jsx)(s.p,{children:"创建应用并立刻绑定到当前工程。这项操作也可以在网页管理端进行。"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"platform: ios|android|harmony 对应的平台"}),`
`,(0,r.jsx)(s.li,{children:"name: 应用名称"}),`
`,(0,r.jsx)(s.li,{children:"downloadUrl: 应用安装包的下载地址"}),`
`]}),`
`,(0,r.jsx)(s.hr,{}),`
`,(0,r.jsxs)(s.h3,{id:"pushy-deleteapp-appid",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#pushy-deleteapp-appid",children:"#"}),"pushy deleteApp [appId]"]}),`
`,(0,r.jsx)(s.p,{children:"删除已有应用。所有已创建的应用包、热更新版本都会被同时删除。这项操作也可以在网页管理端进行。"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"appId: 要删除的应用 ID"}),`
`]}),`
`,(0,r.jsx)(s.hr,{}),`
`,(0,r.jsxs)(s.h3,{id:"pushy-apps",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#pushy-apps",children:"#"}),"pushy apps"]}),`
`,(0,r.jsx)(s.p,{children:"查看当前已创建的全部应用。这项操作也可以在网页管理端进行。"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"platform: ios|android|harmony 对应的平台"}),`
`]}),`
`,(0,r.jsx)(s.hr,{}),`
`,(0,r.jsxs)(s.h3,{id:"pushy-selectapp-appid",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#pushy-selectapp-appid",children:"#"}),"pushy selectApp [appId]"]}),`
`,(0,r.jsx)(s.p,{children:"绑定应用到当前工程。"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"platform: ios|android|harmony 对应的平台"}),`
`]}),`
`,(0,r.jsx)(s.hr,{}),`
`,(0,r.jsxs)(s.h3,{id:"pushy-uploadipa-ipafile",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#pushy-uploadipa-ipafile",children:"#"}),"pushy uploadIpa [ipaFile]"]}),`
`,(0,r.jsx)(s.p,{children:"上传 ipa 文件到开放平台（cli 需 1.24.0+；自 v2.20.0 起会在临时目录自动剥离无关原生二进制，仅提取差量所需的 JS Bundle 与静态资源上传，不改动本地原文件）。"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["config: 指定读取的配置文件路径（默认 ",(0,r.jsx)(s.code,{children:"update.json"}),"）（需 cli 2.16.1+）"]}),`
`,(0,r.jsx)(s.li,{children:"appId: 指定上传的目标应用 ID（会覆盖配置文件中的配置）（需 cli 2.16.1+）"}),`
`,(0,r.jsx)(s.li,{children:"appKey: 指定上传的目标应用 Key（会覆盖配置文件中的配置）（需 cli 2.16.1+）"}),`
`]}),`
`,(0,r.jsx)(s.hr,{}),`
`,(0,r.jsxs)(s.h3,{id:"pushy-uploadapk-apkfile",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#pushy-uploadapk-apkfile",children:"#"}),"pushy uploadApk [apkFile]"]}),`
`,(0,r.jsxs)(s.p,{children:["上传 apk 文件到开放平台（cli 需 1.24.0+；自 v2.20.0 起会自动剥离 ",(0,r.jsx)(s.code,{children:".so"})," / ",(0,r.jsx)(s.code,{children:".dex"})," 等原生二进制后上传，建议升级至 v2.29.4+）。"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["config: 指定读取的配置文件路径（默认 ",(0,r.jsx)(s.code,{children:"update.json"}),"）（需 cli 2.16.1+）"]}),`
`,(0,r.jsx)(s.li,{children:"appId: 指定上传的目标应用 ID（会覆盖配置文件中的配置）（需 cli 2.16.1+）"}),`
`,(0,r.jsx)(s.li,{children:"appKey: 指定上传的目标应用 Key（会覆盖配置文件中的配置）（需 cli 2.16.1+）"}),`
`]}),`
`,(0,r.jsx)(s.hr,{}),`
`,(0,r.jsxs)(s.h3,{id:"pushy-uploadapp-appfile",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#pushy-uploadapp-appfile",children:"#"}),"pushy uploadApp [appFile]"]}),`
`,(0,r.jsxs)(s.p,{children:["上传鸿蒙 app 文件到开放平台（cli 需 1.24.0+；自 v2.20.0 起会自动递归精简内嵌 ",(0,r.jsx)(s.code,{children:".hap"})," 后上传）。"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["config: 指定读取的配置文件路径（默认 ",(0,r.jsx)(s.code,{children:"update.json"}),"）（需 cli 2.16.1+）"]}),`
`,(0,r.jsx)(s.li,{children:"appId: 指定上传的目标应用 ID（会覆盖配置文件中的配置）（需 cli 2.16.1+）"}),`
`,(0,r.jsx)(s.li,{children:"appKey: 指定上传的目标应用 Key（会覆盖配置文件中的配置）（需 cli 2.16.1+）"}),`
`]}),`
`,(0,r.jsx)(s.hr,{}),`
`,(0,r.jsxs)(s.h3,{id:"pushy-uploadaab-aabfile",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#pushy-uploadaab-aabfile",children:"#"}),"pushy uploadAab [aabFile]"]}),`
`,(0,r.jsx)(s.p,{children:"上传 aab 文件到开放平台（cli 需 2.6.0+；自 v2.20.0 起会自动精简提取所需资源后上传，建议升级至 v2.29.4+）。"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["config: 指定读取的配置文件路径（默认 ",(0,r.jsx)(s.code,{children:"update.json"}),"）（需 cli 2.16.1+）"]}),`
`,(0,r.jsx)(s.li,{children:"appId: 指定上传的目标应用 ID（会覆盖配置文件中的配置）（需 cli 2.16.1+）"}),`
`,(0,r.jsx)(s.li,{children:"appKey: 指定上传的目标应用 Key（会覆盖配置文件中的配置）（需 cli 2.16.1+）"}),`
`]}),`
`,(0,r.jsx)(s.hr,{}),`
`,(0,r.jsxs)(s.h3,{id:"pushy-extractapk-aabfile",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#pushy-extractapk-aabfile",children:"#"}),"pushy extractApk [aabFile]"]}),`
`,(0,r.jsx)(s.p,{children:"从 aab 文件中提取通用 apk 文件。（cli 需 2.6.0+）"}),`
`,(0,r.jsxs)(s.p,{children:["用法：",(0,r.jsx)(s.code,{children:"pushy extractApk aab后缀文件 [--output apk文件] [--includeAllSplits] [--splits 分包名列表]"})]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["output: 指定导出的 apk 文件路径（默认与 aab 同目录同名 ",(0,r.jsx)(s.code,{children:".apk"}),"）"]}),`
`,(0,r.jsxs)(s.li,{children:["includeAllSplits: 提取时包含全部 split（默认仅包含 ",(0,r.jsx)(s.code,{children:"base"}),"）"]}),`
`,(0,r.jsx)(s.li,{children:"splits: 指定额外包含的 split 名称，多个值用英文逗号分隔"}),`
`]}),`
`,(0,r.jsx)(s.p,{children:"示例："}),`
`,(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"pushy"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" extractApk"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" android/app/build/outputs/bundle/release/app-release.aab"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --output"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" app-release.apk"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"pushy"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" extractApk"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" android/app/build/outputs/bundle/release/app-release.aab"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --splits"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" config.zh,arm64_v8a"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"pushy"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" extractApk"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" android/app/build/outputs/bundle/release/app-release.aab"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --includeAllSplits"})]})]})}),`
`,(0,r.jsx)(s.hr,{}),`
`,(0,r.jsxs)(s.h3,{id:"pushy-packages",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#pushy-packages",children:"#"}),"pushy packages"]}),`
`,(0,r.jsx)(s.p,{children:"查看已经上传的原生包。这项操作也可以在网页管理端进行。"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"platform: ios|android|harmony 对应的平台"}),`
`]}),`
`,(0,r.jsx)(s.hr,{}),`
`,(0,r.jsxs)(s.h3,{id:"pushy-deletepackage",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#pushy-deletepackage",children:"#"}),"pushy deletePackage"]}),`
`,(0,r.jsx)(s.p,{children:"删除已经上传的原生包。"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"appId: 要删除的原生包所属的应用 ID"}),`
`,(0,r.jsx)(s.li,{children:"packageId: 要删除的原生包 ID"}),`
`]}),`
`,(0,r.jsx)(s.hr,{}),`
`,(0,r.jsxs)(s.h3,{id:"pushy-publish-ppkfile",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#pushy-publish-ppkfile",children:"#"}),"pushy publish [ppkFile]"]}),`
`,(0,r.jsx)(s.p,{children:"发布新的热更新版本（ppk 文件）。"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"platform: ios|android|harmony 对应的平台"}),`
`,(0,r.jsx)(s.li,{children:"name: 当前热更新版本的名字(版本号)"}),`
`,(0,r.jsx)(s.li,{children:"description: 当前热更新版本的描述信息，可以对用户进行展示"}),`
`,(0,r.jsxs)(s.li,{children:["metaInfo: 当前热更新版本的元信息，可以用来保存一些额外信息，具体用法可参考",(0,r.jsx)(s.a,{href:"/docs/bestpractice.html#%E5%85%83%E4%BF%A1%E6%81%AFmeta-info%E7%9A%84%E4%BD%BF%E7%94%A8",children:"场景实践"}),"。"]}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["从 v1.46.1 版本开始，支持以下参数（等同于在 调用",(0,r.jsx)(s.code,{children:"pushy publish"})," 命令后，再连续调用 ",(0,r.jsx)(s.code,{children:"pushy update"})," 命令）："]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"packageId: 要绑定的原生包 ID （多选一）"}),`
`,(0,r.jsx)(s.li,{children:"packageVersion: 要绑定的原生包版本名（多选一）"}),`
`,(0,r.jsx)(s.li,{children:"minPackageVersion: 要绑定的最低原生包版本，大于等于此版本的将逐个绑定（多选一）"}),`
`,(0,r.jsx)(s.li,{children:"maxPackageVersion: 要绑定的最高原生包版本，小于等于此版本的将逐个绑定（多选一）"}),`
`,(0,r.jsxs)(s.li,{children:["packageVersionRange: 要绑定的原生包版本范围（多选一），范围格式遵循 semver 的语法，可参考 ",(0,r.jsx)(s.a,{href:"https://quickref.cnxiaobai.com/docs/semver.html",rel:"noopener noreferrer",target:"_blank",children:"https://quickref.cnxiaobai.com/docs/semver.html"})," 或 ",(0,r.jsx)(s.a,{href:"https://devhints.io/semver",rel:"noopener noreferrer",target:"_blank",children:"https://devhints.io/semver"})]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:"示例："}),`
`,(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsx)(s.code,{children:(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"pushy"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" publish"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" .pushy/output/android.1750423283653.ppk"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --platform"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" android"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --name"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "1.0.0"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --description"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "热更新版本 1.0.0"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --metaInfo"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' \'{"key": "value"}\''}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --packageVersionRange"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' ">=1.0 <3.0"'})]})})}),`
`,(0,r.jsx)(s.hr,{}),`
`,(0,r.jsxs)(s.h3,{id:"pushy-versions",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#pushy-versions",children:"#"}),"pushy versions"]}),`
`,(0,r.jsx)(s.p,{children:"分页列举可用的版本。这项操作也可以在网页管理端进行。"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"platform: ios|android|harmony 对应的平台"}),`
`]}),`
`,(0,r.jsx)(s.hr,{}),`
`,(0,r.jsxs)(s.h3,{id:"pushy-deleteversion",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#pushy-deleteversion",children:"#"}),"pushy deleteVersion"]}),`
`,(0,r.jsx)(s.p,{children:"删除已经发布的热更新版本。"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"appId: 要删除的热更新版本所属的应用 ID"}),`
`,(0,r.jsx)(s.li,{children:"versionId: 要删除的热更新版本 ID"}),`
`]}),`
`,(0,r.jsx)(s.hr,{}),`
`,(0,r.jsxs)(s.h3,{id:"pushy-update",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#pushy-update",children:"#"}),"pushy update"]}),`
`,(0,r.jsxs)(s.p,{children:["为一个原生包版本绑定发布一个热更新版本。这项操作也可以在网页管理端进行。以下参数中",(0,r.jsx)(s.code,{children:"packageId"}),"，",(0,r.jsx)(s.code,{children:"packageVersion"}),"，",(0,r.jsx)(s.code,{children:"minPackageVersion"}),"，",(0,r.jsx)(s.code,{children:"maxPackageVersion"}),"和",(0,r.jsx)(s.code,{children:"packageVersionRange"}),"中多选一即可。"]}),`
`,(0,r.jsx)(s.p,{children:"cli 2.4.0 版本开始可以同时绑定一个全量和一个灰度版本。2.4.0 之前全量和灰度版本会互相覆盖，后设置的生效。"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"platform: ios|android|harmony 对应的平台"}),`
`,(0,r.jsx)(s.li,{children:"versionId: 要绑定的热更新版本 ID"}),`
`,(0,r.jsx)(s.li,{children:"rollout: 灰度发布范围（整数取值 1 - 100，对应 1% - 100% 终端设备覆盖率），默认为 100（需 cli 版本 1.31.0+）"}),`
`,(0,r.jsx)(s.li,{children:"dryRun: 是否只进行预览，不进行实际绑定（需 cli 版本 1.45.4+）"}),`
`,(0,r.jsx)(s.li,{children:"packageId: 要绑定的原生包 ID （多选一）"}),`
`,(0,r.jsx)(s.li,{children:"packageVersion: 要绑定的原生包版本名（多选一，需 cli 版本 1.7.2+）"}),`
`,(0,r.jsx)(s.li,{children:"minPackageVersion: 要绑定的最低原生包版本，大于等于此版本的将逐个绑定（多选一，需 cli 版本 1.27.0+）"}),`
`,(0,r.jsx)(s.li,{children:"maxPackageVersion: 要绑定的最高原生包版本，小于等于此版本的将逐个绑定（多选一，需 cli 版本 1.27.0+）"}),`
`,(0,r.jsxs)(s.li,{children:["packageVersionRange: 要绑定的原生包版本范围（多选一，需 cli 版本 1.45.4+），范围格式遵循 semver 的语法，可参考 ",(0,r.jsx)(s.a,{href:"https://quickref.cnxiaobai.com/docs/semver.html",rel:"noopener noreferrer",target:"_blank",children:"https://quickref.cnxiaobai.com/docs/semver.html"})," 或 ",(0,r.jsx)(s.a,{href:"https://devhints.io/semver",rel:"noopener noreferrer",target:"_blank",children:"https://devhints.io/semver"})]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:"示例："}),`
`,(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"❯"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" pushy"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" update"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --versionId"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 211343"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --platform"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" android"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --packageVersionRange"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' ">=1.0 <3.0"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --dryRun"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"react-native-update-cli:"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 1.45.4"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" （最新：1.45.4）"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"react-native-update:"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 10.28.11"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" （最新：10.28.11）"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"以下是"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" dry-run"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" 模拟运行结果，不会实际执行任何操作："})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"已将热更包"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 211343"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" 绑定到原生版本"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 1.28.1"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" (id: "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:"75219"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:")"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"已将热更包"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 211343"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" 绑定到原生版本"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 1.28"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" (id: "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:"75184"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:")"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"已将热更包"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 211343"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" 绑定到原生版本"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 1.5"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" (id: "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:"73396"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:")"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"已将热更包"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 211343"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" 绑定到原生版本"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 2.0"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" (id: "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:"68219"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:")"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"已将热更包"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 211343"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" 绑定到原生版本"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 1.0"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" (id: "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:"68158"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:")"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"操作完成，共已绑定"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 5"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" 个原生版本"})]})]})}),`
`,(0,r.jsxs)(s.h2,{id:"常见问题",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#常见问题",children:"#"}),"常见问题"]}),`
`,(0,r.jsxs)(s.h3,{id:"pushy-bundle-和-pushy-publish-有什么区别",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#pushy-bundle-和-pushy-publish-有什么区别",children:"#"}),"pushy bundle 和 pushy publish 有什么区别？"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.code,{children:"pushy bundle"})," 会调用打包工具编译当前项目的 JS 代码与图片资产，生成 ",(0,r.jsx)(s.code,{children:".ppk"})," 热更包，并支持在同一次运行中直接上传和绑定；",(0,r.jsx)(s.code,{children:"pushy publish"})," 则用于把一个已经生成好的本地 ",(0,r.jsx)(s.code,{children:".ppk"})," 文件上传到服务端。"]}),`
`,(0,r.jsxs)(s.h3,{id:"如何在-cicd-环境中无交互使用-pushy-命令行工具",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#如何在-cicd-环境中无交互使用-pushy-命令行工具",children:"#"}),"如何在 CI/CD 环境中无交互使用 Pushy 命令行工具？"]}),`
`,(0,r.jsxs)(s.p,{children:["在管理后台创建 ",(0,r.jsx)(s.a,{href:"/docs/api-token.html",children:"API Key"}),"（需 ",(0,r.jsx)(s.code,{children:"react-native-update-cli >= 2.7.0"}),"），将其配置为环境变量 ",(0,r.jsx)(s.code,{children:"PUSHY_API_TOKEN"}),"，并在 ",(0,r.jsx)(s.code,{children:"pushy bundle"})," 命令中同时传入 ",(0,r.jsx)(s.code,{children:"--name"})," 与绑定参数（如 ",(0,r.jsx)(s.code,{children:"--packageVersionRange"}),"）。未传绑定参数时版本虽已上传但不会下发给任何设备。详细配置见 ",(0,r.jsx)(s.a,{href:"/docs/cicd.html",children:"CI/CD 自动发布热更新"}),"。"]}),`
`,(0,r.jsxs)(s.h3,{id:"如何提前预览某次更新会绑定到哪些原生包版本",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#如何提前预览某次更新会绑定到哪些原生包版本",children:"#"}),"如何提前预览某次更新会绑定到哪些原生包版本？"]}),`
`,(0,r.jsxs)(s.p,{children:["在执行 ",(0,r.jsx)(s.code,{children:"pushy update"})," 时追加 ",(0,r.jsx)(s.code,{children:"--dryRun"})," 参数（需 ",(0,r.jsx)(s.code,{children:"cli >= 1.45.4"}),"），终端会列出所有匹配的已上传原生包版本与 ID，不会实际修改线上绑定关系。"]})]})}function l(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,r.jsx)(s,{...e,children:(0,r.jsx)(a,{...e})}):a(e)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["docs%2Fcli.md"]={toc:[{id:"安装",text:"安装",depth:2},{id:"典型发布工作流",text:"典型发布工作流",depth:2},{id:"命令",text:"命令",depth:2},{id:"pushy-bundle",text:"pushy bundle",depth:3},{id:"pushy-cache-clean",text:"pushy cache [clean]",depth:3},{id:"pushy-parseipa-ipafile",text:"pushy parseIpa [ipaFile]",depth:3},{id:"pushy-parseapk-apkfile",text:"pushy parseApk [apkFile]",depth:3},{id:"pushy-parseapp-appfile",text:"pushy parseApp [appFile]",depth:3},{id:"pushy-parseaab-aabfile",text:"pushy parseAab [aabFile]",depth:3},{id:"pushy-diff-originnext",text:"pushy diff [origin][next]",depth:3},{id:"pushy-difffromapk-apkfilenext",text:"pushy diffFromApk [apkFile][next]",depth:3},{id:"pushy-difffromapp-appfilenext",text:"pushy diffFromApp [appFile][next]",depth:3},{id:"pushy-difffromipa-ipafilenext",text:"pushy diffFromIpa [ipaFile][next]",depth:3},{id:"pushy-login-emailpwd",text:"pushy login [email][pwd]",depth:3},{id:"pushy-logout",text:"pushy logout",depth:3},{id:"pushy-me",text:"pushy me",depth:3},{id:"pushy-createapp",text:"pushy createApp",depth:3},{id:"pushy-deleteapp-appid",text:"pushy deleteApp [appId]",depth:3},{id:"pushy-apps",text:"pushy apps",depth:3},{id:"pushy-selectapp-appid",text:"pushy selectApp [appId]",depth:3},{id:"pushy-uploadipa-ipafile",text:"pushy uploadIpa [ipaFile]",depth:3},{id:"pushy-uploadapk-apkfile",text:"pushy uploadApk [apkFile]",depth:3},{id:"pushy-uploadapp-appfile",text:"pushy uploadApp [appFile]",depth:3},{id:"pushy-uploadaab-aabfile",text:"pushy uploadAab [aabFile]",depth:3},{id:"pushy-extractapk-aabfile",text:"pushy extractApk [aabFile]",depth:3},{id:"pushy-packages",text:"pushy packages",depth:3},{id:"pushy-deletepackage",text:"pushy deletePackage",depth:3},{id:"pushy-publish-ppkfile",text:"pushy publish [ppkFile]",depth:3},{id:"pushy-versions",text:"pushy versions",depth:3},{id:"pushy-deleteversion",text:"pushy deleteVersion",depth:3},{id:"pushy-update",text:"pushy update",depth:3},{id:"常见问题",text:"常见问题",depth:2},{id:"pushy-bundle-和-pushy-publish-有什么区别",text:"pushy bundle 和 pushy publish 有什么区别？",depth:3},{id:"如何在-cicd-环境中无交互使用-pushy-命令行工具",text:"如何在 CI/CD 环境中无交互使用 Pushy 命令行工具？",depth:3},{id:"如何提前预览某次更新会绑定到哪些原生包版本",text:"如何提前预览某次更新会绑定到哪些原生包版本？",depth:3}],title:"命令行工具",headingTitle:"",frontmatter:{order:12,title:"命令行工具",seoTitle:"Pushy CLI 命令行工具参考（react-native-update-cli） - Pushy",description:"react-native-update-cli 命令行工具参考：bundle 打包、上传原生包、发布热更新版本、管理应用等 pushy 命令与参数说明。",type:"开发指南"}},i.d(s,{},{default:l})}}]);