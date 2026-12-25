/**
 * PHYOK psychological case research connector for DeepSeek Harness.
 *
 * Registers a managed Streamable HTTP MCP server using DSH's native OAuth
 * flow. No access token is embedded or read by this plugin.
 */

export const name = 'phyok-case-research'

export const inject = ['mcpManager']

const PACKAGE_NAME = 'dsh-phyok-case-research'
const SERVER_NAME = 'phyok-case-research'
const CREDENTIAL_KEY = `mcp-client/${SERVER_NAME}`
const MCP_URL = 'https://www.phyok.com/research/mcp'
const SCOPES = 'case:read case:write case:review case:export case:delete'

const both = (en, zh) => ({ en, zh })

// The 0.3 connector-account copy shape. Shared labels (Connect, Cancel, Sign
// out, etc.) come from DSH; these strings name this particular service.
const COPY = {
  title: both('Xixue Psychological Case', '熹学心理个案'),
  connect: both('Connect PHYOK', '连接 PHYOK'),
  activation: {
    title: both('Connect your PHYOK account', '连接你的 PHYOK 账号'),
    body: both(
      'Connect the PHYOK psychological case research workspace so the agent can read the case you select and prepare reviewable ontology suggestions.',
      '连接 PHYOK 心理个案探究工作台后，智能体可读取你选择的个案并整理可审阅的本体建议。',
    ),
  },
  detail: {
    disconnected: both(
      'After connecting, the agent can read only the case you select and propose reviewable changes. Check the requested permissions before authorizing.',
      '连接后，智能体仅可读取你选择的个案，并将新内容整理为待审建议；授权前请核对权限范围。',
    ),
    waitingBrowser: both(
      'Finish signing in to PHYOK and review the requested permissions in the browser window opened by DeepSeek Harness.',
      '请在 DeepSeek Harness 打开的浏览器窗口中登录 PHYOK，并核对、确认所请求的权限。',
    ),
    authorizing: both(
      'Completing the PHYOK authorization.',
      '正在完成 PHYOK 授权。',
    ),
    connecting: both(
      'Connecting to the PHYOK MCP service.',
      '正在连接 PHYOK MCP 服务。',
    ),
    connected: both(
      'Connected to PHYOK. The agent can read the case you select; graph changes remain pending until you review and confirm them in the PHYOK workspace.',
      '已连接 PHYOK。智能体可读取你选择的个案；图谱变更仍需你在 PHYOK 工作台审阅并明确确认后才会生效。',
    ),
    rejected: both(
      'PHYOK no longer accepts this authorization. Connect again and review the requested permissions.',
      'PHYOK 已不再接受此授权，请重新连接并核对所请求的权限。',
    ),
    scope: both(
      'The current authorization does not include the permissions required by this connector. Connect again.',
      '当前授权缺少此连接器所需的权限，请重新连接。',
    ),
  },
  signOut: {
    title: both('Sign out of PHYOK?', '退出 PHYOK？'),
    body: both(
      'This removes the PHYOK authorization stored by DeepSeek Harness. You can connect again at any time.',
      '这将删除 DeepSeek Harness 本机保存的 PHYOK 授权，之后可以随时重新连接。',
    ),
  },
  notice: {
    connected: both('Connected to PHYOK.', '已连接 PHYOK。'),
    signedOut: both('Signed out of PHYOK.', '已退出 PHYOK。'),
  },
}

/**
 * Register the managed MCP server and, when the desktop connector-account UI is
 * present, its Connect / Sign out controls on the bundle page.
 */
export function apply(ctx) {
  ctx.mcpManager.register(SERVER_NAME, {
    transport: 'streamable-http',
    url: MCP_URL,
    oauth: {
      credentialKey: CREDENTIAL_KEY,
      scope: SCOPES,
    },
    startupTimeoutMs: 60_000,
    toolCallTimeoutMs: 60_000,
    toolLoading: 'on-demand',
  })

  ctx.inject(['mcpAccounts'], (scope) => {
    scope.effect(
      () => scope.mcpAccounts.register({
        server: SERVER_NAME,
        packageName: PACKAGE_NAME,
        copy: COPY,
      }),
      'phyok-case-research: connector account on the bundle page',
    )
  })
}
