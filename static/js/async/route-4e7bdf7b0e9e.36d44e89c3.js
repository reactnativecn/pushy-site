"use strict";(self.rspackChunkpushy_site=self.rspackChunkpushy_site||[]).push([["i"],{Qv(e,s,r){r.N(s);var n=r.r("X"),i=r.r("l"),l=r.r("y");function a(e){let s={a:"a",code:"code",h1:"h1",h2:"h2",h3:"h3",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...i.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"api-key",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#api-key",children:"#"}),"API Key"]}),`
`,(0,n.jsxs)(s.p,{children:["API Key 是一种用于在 CI/CD 流程或自动化脚本中调用 ",(0,n.jsx)(s.a,{href:"https://update.reactnative.cn/api/openapi",rel:"noopener noreferrer",target:"_blank",children:"Pushy API"})," 的认证方式。相比直接使用账号密码，API Key 更加安全且便于管理。"]}),`
`,(0,n.jsxs)(s.h2,{id:"使用场景",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用场景",children:"#"}),"使用场景"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"持续集成/持续部署 (CI/CD)"}),"：在 GitHub Actions、GitLab CI、Jenkins 等平台中自动发布热更新"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"自动化脚本"}),"：编写脚本批量管理应用、版本或原生包"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"第三方工具集成"}),"：将 Pushy 与其他开发工具集成"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"创建-api-key",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#创建-api-key",children:"#"}),"创建 API Key"]}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["登录 ",(0,n.jsx)(s.a,{href:"https://pushy-admin.reactnative.cn",rel:"noopener noreferrer",target:"_blank",children:"Pushy 管理后台"})]}),`
`,(0,n.jsx)(s.li,{children:"在左侧菜单中点击「API Key」"}),`
`,(0,n.jsx)(s.li,{children:"点击「创建 API Key」按钮"}),`
`,(0,n.jsx)(s.li,{children:"填写 API Key 名称（如：CI/CD Pipeline）"}),`
`,(0,n.jsx)(s.li,{children:"选择所需权限"}),`
`,(0,n.jsx)(s.li,{children:"可选设置过期时间"}),`
`,(0,n.jsxs)(s.li,{children:["点击创建后，",(0,n.jsx)(s.strong,{children:"立即复制并安全保存 API Key"})]}),`
`]}),`
`,(0,n.jsx)(l.P,{type:"warning",title:"Warning",children:(0,n.jsx)(s.p,{children:`
API Key 只会在创建时显示一次，之后无法再次查看。请务必在创建后立即复制保存！`})}),`
`,(0,n.jsxs)(s.h2,{id:"权限说明",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#权限说明",children:"#"}),"权限说明"]}),`
`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"权限"}),(0,n.jsx)(s.th,{children:"说明"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.strong,{children:"读取 (read)"})}),(0,n.jsx)(s.td,{children:"查看应用、版本、原生包信息"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.strong,{children:"写入 (write)"})}),(0,n.jsx)(s.td,{children:"创建和更新应用、发布版本、上传原生包"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.strong,{children:"删除 (delete)"})}),(0,n.jsx)(s.td,{children:"删除应用、版本、原生包"})]})]})]}),`
`,(0,n.jsx)(l.P,{type:"info",title:"Info",children:(0,n.jsx)(s.p,{children:`
创建 API Key 时至少需要选择一个权限。根据实际需求选择最小必要权限是最佳实践。`})}),`
`,(0,n.jsxs)(s.h2,{id:"使用-api-key-调用-api",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用-api-key-调用-api",children:"#"}),"使用 API Key 调用 API"]}),`
`,(0,n.jsx)(s.p,{children:"在调用 Pushy API 时，将 API Key 添加到请求头中："}),`
`,(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"curl"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" -X"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" GET"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "https://update.reactnative.cn/api/app/list"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  -H"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "x-api-token: YOUR_API_TOKEN"'})]})]})}),`
`,(0,n.jsx)(l.P,{type:"info",title:"Info",children:(0,n.jsxs)(s.p,{children:[`
请求头 `,(0,n.jsx)(s.code,{children:"x-api-token"})," 与环境变量 ",(0,n.jsx)(s.code,{children:"PUSHY_API_TOKEN"})," 是接口层面的名字，为兼容既有集成保持不变；页面与文档中统称 API Key，两者指的是同一样东西。"]})}),`
`,(0,n.jsxs)(s.h3,{id:"在命令行工具中使用",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在命令行工具中使用",children:"#"}),"在命令行工具中使用"]}),`
`,(0,n.jsxs)(s.p,{children:["如果使用 ",(0,n.jsx)(s.code,{children:"react-native-update-cli"})," 命令行工具（需 v2.7.0+），可以通过环境变量设置 API Key："]}),`
`,(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"export"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" PUSHY_API_TOKEN"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"your_api_token_here"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"pushy"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" bundle"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" --platform"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" android"})]})]})}),`
`,(0,n.jsxs)(s.h3,{id:"在-cicd-中使用",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-cicd-中使用",children:"#"}),"在 CI/CD 中使用"]}),`
`,(0,n.jsx)(s.p,{children:"以 GitHub Actions 为例："}),`
`,(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"# .github/workflows/publish.yml"})}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"name"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" Publish Hot Update"})]}),`
`,(0,n.jsx)(s.span,{className:"line"}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:"on"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  push"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    branches"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" ["}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"main"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"]"})]}),`
`,(0,n.jsx)(s.span,{className:"line"}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"jobs"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  publish"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    runs-on"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" ubuntu-latest"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    strategy"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      matrix"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        platform"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" ["}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"ios"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" android"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"]"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    steps"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"uses"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" actions/checkout@v6"})]}),`
`,(0,n.jsx)(s.span,{className:"line"}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"name"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" Setup Node.js"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        uses"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" actions/setup-node@v6"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        with"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"          node-version"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 22"})]}),`
`,(0,n.jsx)(s.span,{className:"line"}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"name"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" Install dependencies"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        run"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" npm ci && npm i -g react-native-update-cli"})]}),`
`,(0,n.jsx)(s.span,{className:"line"}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"name"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" Bundle, publish and bind"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        env"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"          PUSHY_API_TOKEN"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" ${{ secrets.PUSHY_API_TOKEN }}"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        run"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"          pushy bundle --platform ${{ matrix.platform }} \\"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'            --name "${GITHUB_SHA::7}" \\'})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'            --description "OTA ${GITHUB_SHA::7}" \\'})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'            --packageVersionRange ">=1.0.0 <2.0.0" \\'})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"            --rollout 10"})})]})}),`
`,(0,n.jsx)(l.P,{type:"warning",title:"Warning",children:(0,n.jsxs)(s.p,{children:[`
CI 环境没有交互终端，命令行工具会以非交互模式运行，跳过“是否发布”“是否绑定”的提问。不传 `,(0,n.jsx)(s.code,{children:"--name"})," 时只会打包；不传绑定参数（",(0,n.jsx)(s.code,{children:"--packageVersionRange"}),"、",(0,n.jsx)(s.code,{children:"--packageVersion"}),"、",(0,n.jsx)(s.code,{children:"--packageId"}),"、",(0,n.jsx)(s.code,{children:"--minPackageVersion"})," 或 ",(0,n.jsx)(s.code,{children:"--maxPackageVersion"}),"）时版本虽然发布了，但",(0,n.jsx)(s.strong,{children:"不会有任何用户收到"}),"。请提交 ",(0,n.jsx)(s.code,{children:"update.json"})," 以便 CI 识别应用，并用 ",(0,n.jsx)(s.code,{children:"--packageVersionRange"})," 指定要接收此次更新的原生版本范围。",(0,n.jsx)(s.code,{children:"--rollout"})," 可选（1–100，默认 100）。参见",(0,n.jsx)(s.a,{href:"/docs/cli.html#pushy-bundle",children:"命令行工具"}),"与 ",(0,n.jsx)(s.a,{href:"/docs/cicd.html",children:"CI/CD 自动发布实战指南"}),"（含 GitHub Actions、GitLab CI、Jenkins 与 Fastlane 完整模板）。"]})}),`
`,(0,n.jsx)(l.P,{type:"tip",title:"Tip",children:(0,n.jsx)(s.p,{children:`
在 CI/CD 环境中，建议将 API Key 存储在密钥管理中（如 GitHub Secrets），而不是直接写入代码。`})}),`
`,(0,n.jsxs)(s.h2,{id:"管理-api-key",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#管理-api-key",children:"#"}),"管理 API Key"]}),`
`,(0,n.jsxs)(s.h3,{id:"查看-api-key-列表",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#查看-api-key-列表",children:"#"}),"查看 API Key 列表"]}),`
`,(0,n.jsx)(s.p,{children:"在「API Key」页面可以看到所有已创建的 API Key，包括："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"API Key 名称"}),`
`,(0,n.jsx)(s.li,{children:"权限"}),`
`,(0,n.jsx)(s.li,{children:"过期时间"}),`
`,(0,n.jsx)(s.li,{children:"最后使用时间"}),`
`,(0,n.jsx)(s.li,{children:"状态（正常/已过期/已撤销）"}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"撤销-api-key",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#撤销-api-key",children:"#"}),"撤销 API Key"]}),`
`,(0,n.jsx)(s.p,{children:"如果 API Key 泄露或不再需要，可以随时撤销："}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsx)(s.li,{children:"在 API Key 列表中找到目标 API Key"}),`
`,(0,n.jsx)(s.li,{children:"点击「撤销」按钮"}),`
`,(0,n.jsx)(s.li,{children:"确认撤销"}),`
`]}),`
`,(0,n.jsx)(l.P,{type:"warning",title:"Warning",children:(0,n.jsx)(s.p,{children:`
API Key 撤销后立即生效，使用该 API Key 的所有请求将被拒绝。请确保在撤销前更新相关的 CI/CD 配置。`})}),`
`,(0,n.jsxs)(s.h2,{id:"安全建议",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#安全建议",children:"#"}),"安全建议"]}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"最小权限原则"}),"：只授予 API Key 必要的权限"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"设置过期时间"}),"：为临时使用的 API Key 设置合理的过期时间"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"定期轮换"}),"：定期撤销旧 API Key 并创建新 API Key"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"安全存储"}),"：不要将 API Key 提交到代码仓库，使用环境变量或密钥管理工具"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"监控使用"}),"：定期检查 API Key 的最后使用时间，及时清理不再使用的 API Key"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"限制",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#限制",children:"#"}),"限制"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["每个用户最多可创建 ",(0,n.jsx)(s.strong,{children:"10 个"})," API Key"]}),`
`,(0,n.jsx)(s.li,{children:"如需创建更多，请先撤销不再使用的 API Key"}),`
`]})]})}function c(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(a,{...e})}):a(e)}c.__RSPRESS_PAGE_META={},c.__RSPRESS_PAGE_META["docs%2Fapi-token.mdx"]={toc:[{id:"使用场景",text:"使用场景",depth:2},{id:"创建-api-key",text:"创建 API Key",depth:2},{id:"权限说明",text:"权限说明",depth:2},{id:"使用-api-key-调用-api",text:"使用 API Key 调用 API",depth:2},{id:"在命令行工具中使用",text:"在命令行工具中使用",depth:3},{id:"在-cicd-中使用",text:"在 CI/CD 中使用",depth:3},{id:"管理-api-key",text:"管理 API Key",depth:2},{id:"查看-api-key-列表",text:"查看 API Key 列表",depth:3},{id:"撤销-api-key",text:"撤销 API Key",depth:3},{id:"安全建议",text:"安全建议",depth:2},{id:"限制",text:"限制",depth:2}],title:"API Key",headingTitle:"API Key",frontmatter:{order:12,title:"API Key",description:"创建和使用 Pushy API Key，在 GitHub Actions、GitLab CI、Jenkins 等 CI/CD 流程或自动化脚本中安全地发布热更新。",type:"开发指南"}},r.d(s,{},{default:c})}}]);