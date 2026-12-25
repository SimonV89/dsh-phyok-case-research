# 熹学心理个案 · DeepSeek Harness 连接器

[English](#english) · [中文](#中文)

## 中文

将「[心理个案探究](https://www.phyok.com/research/)」MCP 服务通过原生 OAuth 安全接入 DeepSeek Harness。连接后，智能体可在你选择的个案中整理困扰、模式、关系、假设、行动与来源证据，并将新理解保留为待审建议。

### 安装

在 DeepSeek Harness 的「插件」页开启实验性插件 **Custom plugin indexes**（自定义插件索引），进入 **发现**，添加以下索引地址：

```
https://raw.githubusercontent.com/SimonV89/dsh-phyok-case-research/main/index.json
```

搜索 **熹学心理个案 / Xixue Psychological Case** 并安装。插件要求 DeepSeek Harness `0.3.0-rc.5` 或兼容的 `0.3.x` 版本。

### 连接

1. 打开「插件」→「熹学心理个案」详情，点击 **连接 PHYOK**。
2. 在运行 DSH 的电脑上用浏览器打开授权页，登录 PHYOK 并核对权限。
3. 同意后浏览器会回到本机 DSH 完成授权；连接成功后显示 **已连接**。
4. 需要更换账号或撤销连接时，可在详情页 **退出登录**。授权由 DSH 的凭据服务保存与刷新，插件包中不包含任何访问令牌。

OAuth 授权范围为 `case:read`、`case:write`、`case:review`、`case:export`、`case:delete`。工具位于 `mcp__phyok-case-research__*` 命名空间，按需加载以节约上下文。

### 数据与边界

- MCP 端点为 `https://www.phyok.com/research/mcp`；请求只会发送到 PHYOK。
- 仅处理你在 PHYOK 中明确选择并授权提供的个案材料。新节点与关系先形成待审草稿，只有你在 PHYOK 工作台审阅并确认后才写入正式图谱。
- 工具用于心理个案探究与整理，不构成诊断或治疗建议。请使用个案代称，避免提交可识别的真实来访者资料；若存在即时危险，请联系当地急救服务或可信赖的专业人员。

### 故障排查

- 若点击连接后浏览器提示客户端注册不受支持，请确认 PHYOK 的 OAuth 动态客户端注册允许 DeepSeek Harness 的本机回调地址。
- 若显示权限不足，请退出登录后重新连接并确认上述 scope。
- 若工具未加载，让智能体调用 `mcp__phyok-case-research__load_tools` 或直接说明要完成的心理个案任务。

## English

Connects the [PHYOK psychological case research](https://www.phyok.com/research/) MCP service to DeepSeek Harness through its native OAuth flow. The agent can help organize your selected case's concerns, patterns, relationships, hypotheses, actions and sources while keeping new material as reviewable suggestions.

### Install

Enable **Custom plugin indexes** under experimental plugins in DeepSeek Harness, open **Discover**, and add:

```
https://raw.githubusercontent.com/SimonV89/dsh-phyok-case-research/main/index.json
```

Search for **Xixue Psychological Case / 熹学心理个案** and install it. Requires DeepSeek Harness `0.3.0-rc.5` or a compatible `0.3.x` release.

### Connect

1. Open **Plugins → Xixue Psychological Case** and click **Connect PHYOK**.
2. In the browser on the computer running DSH, sign in to PHYOK and review the requested permissions.
3. After approval, the browser returns to the local DSH callback and the account shows **Connected**.
4. Use **Sign out** on the details page to remove the local authorization. DSH's credential store keeps and refreshes the grant; this package contains no access token.

OAuth scopes: `case:read`, `case:write`, `case:review`, `case:export`, `case:delete`. Tools live under `mcp__phyok-case-research__*` and load on demand.

### Data and boundaries

- MCP endpoint: `https://www.phyok.com/research/mcp`. Requests go to PHYOK only.
- Work only with material you select and authorize. Proposed nodes and relationships remain drafts until you review and confirm them in the PHYOK workspace.
- This is a psychological case exploration and organization tool, not diagnosis or treatment. Use a case alias and do not submit identifiable client information. In an immediate emergency, contact local emergency services or a trusted person.
