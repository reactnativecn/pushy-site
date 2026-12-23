> For AI agents: the complete documentation index is available at https://pushy.reactnative.cn/llms.txt, the full documentation bundle is available at https://pushy.reactnative.cn/llms-full.txt.

# 用 AI 接入 React Native 热更新

首次接入 Pushy 时，可以让 Claude Code、Cursor、Codex 等 AI 编程工具完成大部分改动：把下面的提示词发给它，它会读取本站的最新文档，再按你的工程结构修改代码。不需要安装任何插件。

## 使用步骤

1. 在 AI 编程工具中打开 React Native / Expo 项目的根目录。
2. 复制下面的提示词发给 AI。
3. 用[校对清单](#校对清单)检查改动，再打 Release 包验证。

## 接入提示词

```text
请在当前 React Native 项目中接入 Pushy 热更新（npm 包 react-native-update）。

先阅读以下文档，以文档为准，不要凭记忆写 API：
- 安装配置：https://pushy.reactnative.cn/docs/getting-started.md
- 代码集成：https://pushy.reactnative.cn/docs/integration.md
- 发布流程：https://pushy.reactnative.cn/docs/publish.md
按项目情况再读：
- Expo：https://pushy.reactnative.cn/docs/expo.md
- 鸿蒙：https://pushy.reactnative.cn/docs/harmony.md
- 混编原生项目：https://pushy.reactnative.cn/docs/brownfield.md
- 从 CodePush 迁移：https://pushy.reactnative.cn/docs/migrate-from-codepush.md
读不到文档时先告诉我，不要猜。

要求：
1. 先检查 React Native / Expo 版本、包管理器、目标平台和原生入口文件，再列出要改的文件。
2. 只做接入所需的最小改动，保留现有的导航、状态管理和目录结构。
3. 使用 pushy 命令和 Pushy 客户端，不要混用国际版的 cresc 命令或 Cresc 客户端。
4. 在组件外创建唯一的 Pushy 客户端，全应用只挂载一个 UpdateProvider；不要在渲染 UpdateProvider 的同一个组件里调用 useUpdate()。
5. 原生入口只在 Release 构建中改用热更新的 bundle 地址，保留 Debug 行为。React Native 0.88 及以上的 iOS 模板，bundleURL() 在 SceneDelegate 中，不在 AppDelegate 中。
6. 如果项目装有 expo-updates 或 react-native-code-push，先告诉我冲突和移除方案，等我确认后再移除。
7. 登录、创建应用、上传原生包和发布热更新由我来执行，请给出命令，不要索要账号密码。

完成后请列出：改了哪些文件、哪些改动需要重新打原生包、我接下来要执行的命令，以及没能验证的部分。
```

## 其他场景的提示词

接入完成后，可以继续这样提：

- **自定义更新界面**：“阅读 [https://pushy.reactnative.cn/docs/integration.md](https://pushy.reactnative.cn/docs/integration.md) 和 [https://pushy.reactnative.cn/docs/api.md](https://pushy.reactnative.cn/docs/api.md) ，关闭默认弹窗，用 `useUpdate()` 实现带下载进度的更新界面。”
- **排查热更新不生效**：“阅读 [https://pushy.reactnative.cn/docs/troubleshooting.md](https://pushy.reactnative.cn/docs/troubleshooting.md) ，检查当前工程为什么在 Release 包中没有应用热更新，先给出原因再改代码。”
- **接入 CI/CD**：“阅读 [https://pushy.reactnative.cn/docs/cicd.md](https://pushy.reactnative.cn/docs/cicd.md) ，为当前仓库添加发布热更新的流水线，密钥只从环境变量读取。”

如果要让 AI 查询线上的发布状态、灰度比例或某台设备为什么没收到更新，请使用 [MCP 服务](https://pushy.reactnative.cn/docs/mcp.md)。

## 校对清单

- `update.json` 中有每个目标平台的 `appKey`，并已提交到仓库；`.update` 含登录信息，不能提交。
- iOS 的 Release 分支返回 `RCTPushy.bundleURL()`，Android 使用 `UpdateContext.getBundleUrl(...)`。
- 全应用只有一个 `Pushy` 客户端和一个 `UpdateProvider`。
- Expo 项目没有同时安装 `expo-updates`。
- 修改原生代码后重新打包，并把实际分发的安装包上传为原生基线。
- 在 Release 包中完成一次检查、下载和切换；Debug 模式不能验证应用热更新。

## 何时直接看手动文档

工程是混编原生项目、monorepo 或目录高度定制，或者原生构建本身已经报错时，建议直接按[安装配置](https://pushy.reactnative.cn/docs/getting-started.md)和[代码集成](https://pushy.reactnative.cn/docs/integration.md)逐步操作。

## 已安装 react-native-update Skill 的用户

`react-native-update` Skill 已停止维护，内容不再随 SDK 更新。建议卸载，改用上面的提示词：

```bash
npx skills remove react-native-update
```
