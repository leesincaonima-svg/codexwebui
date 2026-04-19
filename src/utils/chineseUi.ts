const EXACT_TEXT_MAP: Record<string, string> = {
  'Codex Web': 'Codex 网页版',
  'Skills Hub': '技能中心',
  'Accounts': '账号',
  'Run `codex login`, then click reload.': '请先运行 `codex login`，然后点击重新加载。',
  'Require ⌘ + enter to send': '发送需按 ⌘ + Enter',
  'When busy, send as': '忙碌时发送为',
  'Steer': '引导',
  'Queue': '排队',
  'Appearance': '外观',
  'System': '跟随系统',
  'Dark': '深色',
  'Light': '浅色',
  'Chat width': '聊天宽度',
  'Click to toggle dictation': '点击切换听写',
  'Auto send dictation': '听写后自动发送',
  'GitHub trending projects': 'GitHub 热门项目',
  'Provider': '提供商',
  'Custom endpoint': '自定义端点',
  'OpenRouter API key': 'OpenRouter API 密钥',
  'Get API key': '获取 API 密钥',
  'Custom endpoint URL': '自定义端点 URL',
  'Backend config': '后端配置',
  'Reload backend config': '重载后端配置',
  'Reloading backend…': '正在重载后端…',
  'Backend config reloaded.': '后端配置已重载。',
  'Backend reloaded, but the current provider selection still overrides ~/.codex/config.toml.': '后端已重载，但当前提供商选择仍会覆盖 ~/.codex/config.toml。',
  'Reloads the internal app-server and re-reads ~/.codex/config.toml.': '重启内部 app-server 并重新读取 ~/.codex/config.toml。',
  'Current provider selection may override ~/.codex/config.toml provider settings.': '当前提供商选择可能覆盖 ~/.codex/config.toml 的 provider 设置。',
  'Restart the internal app-server and re-read the latest backend configuration.': '重启内部 app-server 并重新读取最新后端配置。',
  'API key': 'API 密钥',
  'Dictation language': '听写语言',
  'Telegram': 'Telegram',
  'Bot token': '机器人令牌',
  'Allowed Telegram user IDs': '允许的 Telegram 用户 ID',
  'Context': '上下文',
  'Settings': '设置',
  "Let's build": '开始构建',
  'Select folder': '选择文件夹',
  'Jump to path': '跳转到路径',
  'Paste absolute path like D:\\work\\project': '粘贴绝对路径，例如 D:\\work\\project',
  'Paste any absolute folder path to jump directly.': '可直接粘贴任意绝对文件夹路径并跳转。',
  'Browse': '浏览',
  'Browsing…': '浏览中…',
  'Cancel': '取消',
  'Current folder': '当前文件夹',
  'Enter an absolute folder path.': '请输入绝对文件夹路径。',
  'Show hidden folders': '显示隐藏文件夹',
  'New folder': '新建文件夹',
  'Retry': '重试',
  'Loading folders…': '正在加载文件夹…',
  'Open': '打开',
  'Base branch': '基准分支',
  'Local project': '本地项目',
  'uses the selected folder directly.': '直接使用所选文件夹。',
  'New worktree': '新建工作树',
  'creates an isolated Git worktree before the first prompt.': '在首次提问前创建独立的 Git 工作树。',
  'Trending GitHub projects': 'GitHub 热门项目',
  'Loading trending projects...': '正在加载 GitHub 热门项目...',
  'Trending repos are unavailable right now.': '当前无法获取热门仓库。',
  'Search threads': '搜索线程',
  'Filter threads...': '筛选线程...',
  'Clear search': '清空搜索',
  'Expand accounts': '展开账号',
  'Collapse accounts': '收起账号',
  'Reload': '重新加载',
  'Reloading…': '重新加载中…',
  'Choose the API provider for the Codex backend': '选择 Codex 后端的 API 提供商',
  'Remove custom key, use community keys': '移除自定义密钥，改用社区密钥',
  'Threads': '线程',
  'Organize': '整理',
  'By project': '按项目',
  'Chronological list': '按时间排序',
  'No matching threads': '没有匹配的线程',
  'Loading threads...': '正在加载线程...',
  'Edit name': '编辑名称',
  'Remove': '移除',
  'Project name': '项目名称',
  'No threads': '暂无线程',
  'Browse files': '浏览文件',
  'Export chat': '导出聊天',
  'Create chat fork': '创建聊天分支',
  'Rename thread': '重命名线程',
  'Delete thread': '删除线程',
  'Make it short and recognizable.': '请尽量简短且易于识别。',
  'Delete thread?': '删除线程？',
  'Delete': '删除',
  'Show less': '收起',
  'Show more': '显示更多',
  'New thread': '新建线程',
  'Automations': '自动化',
  'Skills': '技能',
  'Expand sidebar': '展开侧栏',
  'Collapse sidebar': '收起侧栏',
  'Start new thread': '开始新线程',
  'AppServer API': 'AppServer 接口',
  'Loading method catalog...': '正在加载方法目录...',
  'No matching projects': '没有匹配的项目',
  'Quick search projects': '快速搜索项目',
  'Add new project': '添加新项目',
  'Project name or absolute path': '项目名或绝对路径',
  'Continue in': '继续于',
  'No results': '无结果',
  'No skills found': '未找到技能',
  'Search skills...': '搜索技能...',
  'Edit': '编辑',
  'Send now without interrupting work': '立即发送且不中断当前工作',
  'Delete queued message': '删除排队消息',
  '(empty queued message)': '（空的排队消息）',
  'Rate limits': '速率限制',
  'Resetting now': '正在重置',
  'Unlimited credits': '额度不限',
  'Credits available': '可用额度',
  'Review': '审查',
  'Files': '文件',
  'Compare': '比较',
  'Workspace': '工作区',
  'Branch': '分支',
  'Changes': '变更',
  'Unstaged': '未暂存',
  'Staged': '已暂存',
  'Refresh': '刷新',
  'Loading review state': '正在加载审查状态',
  'This folder is not a Git repository': '该文件夹不是 Git 仓库',
  'Initialize Git to review local changes and run Codex review.': '初始化 Git 后即可查看本地变更并运行 Codex 审查。',
  'Base branch unavailable': '基准分支不可用',
  'Could not resolve `origin/HEAD`, `main`, or `master` for this repository.': '无法为此仓库解析 `origin/HEAD`、`main` 或 `master`。',
  'No changes in this scope': '此范围内没有变更',
  'Summary': '摘要',
  'No structured findings yet': '暂无结构化问题',
  'Changed files': '已变更文件',
  'Close review pane': '关闭审查面板',
  'Reviewing…': '审查中…',
  'Run review': '运行审查',
  'Initializing…': '初始化中…',
  'Initialize Git': '初始化 Git',
  'Your current workspace is clean.': '当前工作区没有变更。',
  'No merge diff found against the base branch.': '与基准分支相比未发现差异。',
  'No unified diff available.': '没有可用的统一 diff。',
  'Disabled': '已禁用',
  'Installed': '已安装',
  'View on GitHub': '在 GitHub 上查看',
  'Browse and discover skills from the OpenClaw community': '浏览并发现来自 OpenClaw 社区的技能',
  'Skills Sync (GitHub)': '技能同步（GitHub）',
  'Not connected': '未连接',
  'Manual sync': '手动同步',
  'GitHub device login': 'GitHub 设备登录',
  'and enter code:': '并输入代码：',
  'Login with GitHub': '使用 GitHub 登录',
  'Device Login': '设备登录',
  'Logout GitHub': '退出 GitHub',
  'Search': '搜索',
  'Loading skills...': '正在加载技能...',
  'Startup Sync': '启动同步',
  'Search skills... (e.g. flight, docker, react)': '搜索技能...（例如 flight、docker、react）',
  'Drop images or files': '拖放图片或文件',
  'No matching files': '没有匹配的文件',
  'Add photos & files': '添加图片和文件',
  'Add folder': '添加文件夹',
  'Take photo': '拍照',
  'In-progress send': '处理中发送方式',
  'Fast mode': '快速模式',
  'Plan mode': '计划模式',
  'Agent proposes a plan before acting': '代理在执行前会先提出一个计划',
  'Stop': '停止',
  'Send message': '发送消息',
  'Queue message': '排队消息',
  'Send': '发送',
  'Loading models for plan mode...': '正在为计划模式加载模型...',
  'No speech detected. Click again after speaking.': '未检测到语音，请说完后再点击一次。',
  'No speech detected. Hold the mic and speak.': '未检测到语音，请按住麦克风后说话。',
  'Microphone access was denied.': '麦克风访问被拒绝。',
  'Dictation failed.': '听写失败。',
  'Extra high': '超高',
  'Saving speed setting...': '正在保存速度设置...',
  'About 1.5x faster, with credits used at 2x': '速度约快 1.5 倍，但额度消耗为 2 倍',
  'Default speed with normal credit usage': '默认速度，正常额度消耗',
  'Stop dictation': '停止听写',
  'Click to dictate': '点击开始听写',
  'Hold to dictate': '按住进行听写',
  'Attaching file...': '正在附加文件...',
  'Could not attach file.': '无法附加文件。',
  'Select a thread to send a message': '请选择一个线程后再发送消息',
  'Loading messages...': '正在加载消息...',
  'No messages in this thread yet.': '此线程还没有消息。',
  'Plan': '计划',
  'Updating': '更新中',
  'Rollback': '回滚',
  'Fork': '分叉',
  'Open link': '打开链接',
  'Copy link': '复制链接',
  'Edit file': '编辑文件',
  'No diff available': '没有可用差异',
  'Loading…': '加载中…',
  'Load earlier messages': '加载更早的消息',
  '(command)': '（命令）',
  '(no output)': '（无输出）',
  'Message image preview': '消息图片预览',
  'Show all': '全部显示',
  'Hide all': '全部隐藏',
  'No types yet': '暂无类型',
  'Skip': '跳过',
  'Open authorization link': '打开授权链接',
  'Value': '值',
  'Choice': '选项',
  'Select true or false': '请选择是或否',
  'True': '是',
  'False': '否',
  'Select an option': '请选择一个选项',
  'Continue': '继续',
  'Other answer': '其他回答',
  'Fail Tool Call': '标记工具调用失败',
  'Success (Empty)': '成功（空结果）',
  'Return Empty Result': '返回空结果',
  'Reject Request': '拒绝请求',
  'Approval choices': '审批选项',
  'No, and tell Codex what to do differently': '不允许，并告诉 Codex 应如何调整',
  'Awaiting approval': '等待批准',
  'MCP server input required': '需要 MCP 服务器输入',
  'Awaiting response': '等待回应',
  'Tool call waiting for response': '工具调用正在等待回应',
  'Do you want to run this command?': '要运行这个命令吗？',
  'Do you want to make these changes?': '要应用这些变更吗？',
  'Do you want to grant these permissions?': '要授予这些权限吗？',
  'An MCP server needs your input before Codex can continue.': 'Codex 继续之前需要你为 MCP 服务器提供输入。',
  'Codex needs your answer before it can continue.': 'Codex 继续之前需要你的回答。',
  'Codex is waiting for a response before it can continue.': 'Codex 正在等待回应后才能继续。',
  'Network access': '网络访问',
  'Open current folder in Codex': '在 Codex 中打开当前文件夹',
  'Open folder in Codex': '在 Codex 中打开文件夹',
  'Back': '返回',
  'Save': '保存',
  'Saving...': '保存中...',
  'Saved': '已保存',
  'Save failed': '保存失败',
  'Back to chat': '返回聊天',
  'Redirecting to chat in 3 seconds...': '3 秒后返回聊天...',
  'Working...': '处理中...',
  'Codex Web UI Error': 'Codex 网页界面错误',
  'Password': '密码',
  'Sign in': '登录',
  'Incorrect password': '密码错误',
  'Invalid password': '密码无效',
  'Invalid request body': '请求体无效',
  'Service worker registration failed.': 'Service Worker 注册失败。',
  'Review actions are only available for workspace changes': '审查操作仅适用于工作区变更',
  'Not a Git repository': '不是 Git 仓库',
  'Failed to load review snapshot': '加载审查快照失败',
  'Failed to apply review action': '应用审查操作失败',
  'Failed to initialize Git': '初始化 Git 失败',
  'Failed to load skills': '加载技能失败',
  'Install failed': '安装失败',
  'Failed to install skill': '安装技能失败',
  'Uninstall failed': '卸载失败',
  'Failed to uninstall skill': '卸载技能失败',
  'Failed to update skill': '更新技能失败',
  'GitHub login timed out. Please retry.': 'GitHub 登录超时，请重试。',
  'GitHub login successful': 'GitHub 登录成功',
  'Failed GitHub login': 'GitHub 登录失败',
  'Failed to start GitHub login': '启动 GitHub 登录失败',
  'Failed to complete GitHub login': '完成 GitHub 登录失败',
  'Failed to login with GitHub token': '使用 GitHub 令牌登录失败',
  'Failed Firebase GitHub login': 'Firebase GitHub 登录失败',
  'Failed to pull synced skills': '拉取同步技能失败',
  'Pulled skills from private sync repo': '已从私有同步仓库拉取技能',
  'Pulled skills from upstream repo': '已从上游仓库拉取技能',
  'Failed to pull sync': '拉取同步失败',
  'Failed to push synced skills': '推送同步技能失败',
  'Pushed skills to private sync repo': '已将技能推送到私有同步仓库',
  'Failed to push sync': '推送同步失败',
  'Failed to run startup sync': '启动同步执行失败',
  'Startup sync completed': '启动同步已完成',
  'Failed startup sync': '启动同步失败',
  'Failed to logout GitHub': '退出 GitHub 失败',
  'Logged out from GitHub': '已退出 GitHub',
  'Failed to load thread groups': '加载线程分组失败',
  'Failed to load accounts': '加载账号失败',
  'Failed to refresh accounts': '刷新账号失败',
  'Failed to reload backend config': '重载后端配置失败',
  'Failed to switch account': '切换账号失败',
  'Server error': '服务器错误',
  'Network error': '网络错误',
  'Failed to start a new thread': '新建线程失败',
  'Failed to load workspace roots state': '加载工作区根目录状态失败',
  'Failed to create worktree': '创建工作树失败',
  'Failed to load branches': '加载分支失败',
  'Failed to load Git branch state': '加载 Git 分支状态失败',
  'Failed to switch branch': '切换分支失败',
  'Failed to load home directory': '加载主目录失败',
  'Failed to load local directories': '加载本地目录失败',
  'Failed to save workspace roots state': '保存工作区根目录状态失败',
  'Failed to open project root': '打开项目根目录失败',
  'Failed to create local directory': '创建本地目录失败',
  'Failed to suggest project name': '推荐项目名称失败',
  'Failed to search files': '搜索文件失败',
  'Failed to search threads': '搜索线程失败',
  'Failed to connect Telegram bot': '连接 Telegram 机器人失败',
  'Failed to load Telegram configuration': '加载 Telegram 配置失败',
  'Failed to load Telegram status': '加载 Telegram 状态失败',
  'Untitled thread': '未命名线程',
  'Forked chat': '已分叉聊天',
  'Failed to update Fast mode': '更新快速模式失败',
  'Writing response': '正在生成回复',
  'Running command': '正在运行命令',
  'Applying changes': '正在应用变更',
}

const REGEX_TEXT_RULES: Array<{ pattern: RegExp; replace: (...groups: string[]) => string }> = [
  { pattern: /^Workspace\s+(.+)$/u, replace: (id) => `工作区 ${id}` },
  { pattern: /^WT\s+(.+)\s+·\s+v(.+)$/u, replace: (name, version) => `工作树 ${name} · v${version}` },
  { pattern: /^Selected folder:\s*(.+)$/u, replace: (value) => `已选文件夹：${value}` },
  { pattern: /^Connected:\s*(.+)$/u, replace: (value) => `已连接：${value}` },
  { pattern: /^Logged in as\s+(.+)$/u, replace: (value) => `已登录为 ${value}` },
  { pattern: /^Startup:\s*(.+)$/u, replace: (value) => `启动：${value}` },
  { pattern: /^Branch:\s*(.+)$/u, replace: (value) => `分支：${value}` },
  { pattern: /^Action:\s*(.+)$/u, replace: (value) => `操作：${value}` },
  { pattern: /^Installed\s*\((\d+)\)$/u, replace: (count) => `已安装（${count}）` },
  { pattern: /^No skills found for\s+"(.+)"$/u, replace: (query) => `未找到“${query}”相关技能` },
  { pattern: /^vs\s+(.+)$/u, replace: (value) => `对比 ${value}` },
  { pattern: /^Read:\s*(.+)$/u, replace: (value) => `读取：${value}` },
  { pattern: /^Write:\s*(.+)$/u, replace: (value) => `写入：${value}` },
  { pattern: /^Resets in\s+(\d+)m$/u, replace: (value) => `${value} 分钟后重置` },
  { pattern: /^Resets in\s+(\d+)h$/u, replace: (value) => `${value} 小时后重置` },
  { pattern: /^Resets in\s+(\d+)d$/u, replace: (value) => `${value} 天后重置` },
  { pattern: /^Credits\s+(.+)$/u, replace: (value) => `额度 ${value}` },
  { pattern: /^Finding\s+(\d+)$/u, replace: (value) => `问题 ${value}` },
  { pattern: /^(\d+)\s+image$/u, replace: (value) => `${value} 张图片` },
  { pattern: /^(\d+)\s+images$/u, replace: (value) => `${value} 张图片` },
  { pattern: /^(\d+)\s+file$/u, replace: (value) => `${value} 个文件` },
  { pattern: /^(\d+)\s+files$/u, replace: (value) => `${value} 个文件` },
  { pattern: /^(\d+)\s+skill$/u, replace: (value) => `${value} 个技能` },
  { pattern: /^(\d+)\s+skills$/u, replace: (value) => `${value} 个技能` },
  { pattern: /^(\d+)\s+selected$/u, replace: (value) => `已选择 ${value} 项` },
  { pattern: /^Fast mode\s+enabled$/u, replace: () => '快速模式已开启' },
  { pattern: /^Fast mode\s+disabled$/u, replace: () => '快速模式已关闭' },
  { pattern: /^Disable plan mode$/u, replace: () => '关闭计划模式' },
  { pattern: /^Enable plan mode$/u, replace: () => '开启计划模式' },
  { pattern: /^Attaching\s+(\d+)\s+files\.\.\.$/u, replace: (value) => `正在附加 ${value} 个文件...` },
  { pattern: /^(\d+) attached, (\d+) failed\.$/u, replace: (ok, failed) => `已附加 ${ok} 个，失败 ${failed} 个。` },
  { pattern: /^Could not attach\s+(\d+)\s+files\.$/u, replace: (value) => `无法附加 ${value} 个文件。` },
  { pattern: /^Mode:\s+(.+)$/u, replace: (value) => `模式：${value}` },
  { pattern: /^Model:\s+(.+)$/u, replace: (value) => `模型：${value}` },
  { pattern: /^Reloads the internal app-server and re-reads (.+)$/u, replace: (value) => `重启内部 app-server 并重新读取 ${value}` },
  { pattern: /^Current provider selection may override (.+) provider settings\.$/u, replace: (value) => `当前提供商选择可能覆盖 ${value} 的 provider 设置。` },
  { pattern: /^Thinking:\s+(.+)$/u, replace: (value) => `思考强度：${value}` },
  { pattern: /^Speed:\s+(.+)$/u, replace: (value) => `速度：${value}` },
  { pattern: /^Worked for\s+(.+)$/u, replace: (value) => `已运行 ${value}` },
  { pattern: /^Fork:\s+(.+)$/u, replace: (value) => `分叉：${value}` },
  { pattern: /^Server:\s+(.+)$/u, replace: (value) => `服务器：${value}` },
  { pattern: /^Index of\s+(.+)$/u, replace: (value) => `目录：${value}` },
  { pattern: /^Edit\s+(.+)$/u, replace: (value) => `编辑 ${value}` },
  { pattern: /^Create\s+(.+)\s+here$/u, replace: (value) => `在此创建 ${value}` },
  { pattern: /^Creating\s+(.+)\s+in Codex\.\.\.$/u, replace: (value) => `正在 Codex 中创建 ${value}...` },
  { pattern: /^Opening folder in Codex without creating\s+(.+)\.\.\.$/u, replace: (value) => `正在 Codex 中打开文件夹（不创建 ${value}）...` },
  { pattern: /^Opening folder in Codex\.\.\.$/u, replace: () => '正在 Codex 中打开文件夹...' },
  { pattern: /^Failed to open folder or create\s+(.+)\.$/u, replace: (value) => `无法打开文件夹或创建 ${value}。` },
  { pattern: /^Failed to open folder\.$/u, replace: () => '无法打开文件夹。' },
  { pattern: /^Folder opened\. Returning to Codex\.\.\.$/u, replace: () => '文件夹已打开，正在返回 Codex...' },
]

const ATTRIBUTE_NAMES = ['placeholder', 'title', 'aria-label', 'alt', 'value'] as const
const SKIP_SELECTOR = '.message-text, .message-text-flow, .plan-card-markdown, .cmd-output, .message-inline-code, .message-file-attachments, .message-file-link, [data-no-auto-translate]'

function translateCoreText(input: string): string {
  if (EXACT_TEXT_MAP[input]) return EXACT_TEXT_MAP[input]
  for (const rule of REGEX_TEXT_RULES) {
    const match = input.match(rule.pattern)
    if (match) return rule.replace(...match.slice(1))
  }
  return input
}

function translatePreservingWhitespace(input: string): string {
  const leading = input.match(/^\s*/u)?.[0] ?? ''
  const trailing = input.match(/\s*$/u)?.[0] ?? ''
  const trimmed = input.trim()
  if (!trimmed) return input
  const translated = translateCoreText(trimmed)
  if (translated === trimmed) return input
  return `${leading}${translated}${trailing}`
}

function shouldSkipElement(element: Element | null): boolean {
  if (!element) return false
  if (element.closest(SKIP_SELECTOR)) return true
  const tagName = element.tagName.toUpperCase()
  if (['SCRIPT', 'STYLE', 'NOSCRIPT', 'CODE', 'PRE', 'TEXTAREA'].includes(tagName)) return true
  if (element instanceof HTMLElement && element.isContentEditable) return true
  return false
}

function translateAttributes(element: Element): void {
  if (shouldSkipElement(element)) return
  for (const attr of ATTRIBUTE_NAMES) {
    if (!element.hasAttribute(attr)) continue
    if (attr === 'value' && element instanceof HTMLInputElement && !['button', 'submit', 'reset'].includes(element.type)) {
      continue
    }
    const current = element.getAttribute(attr)
    if (!current) continue
    const translated = translatePreservingWhitespace(current)
    if (translated !== current) {
      element.setAttribute(attr, translated)
    }
  }
}

function translateTextNodes(root: Node): void {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT)
  let current: Node | null = walker.nextNode()
  while (current) {
    const parent = current.parentElement
    if (!shouldSkipElement(parent)) {
      const original = current.nodeValue ?? ''
      const translated = translatePreservingWhitespace(original)
      if (translated !== original) {
        current.nodeValue = translated
      }
    }
    current = walker.nextNode()
  }
}

function translateTree(root: ParentNode): void {
  if (root instanceof Element) translateAttributes(root)
  if (root instanceof Element || root instanceof Document || root instanceof DocumentFragment) {
    root.querySelectorAll('*').forEach((element) => translateAttributes(element))
  }
  translateTextNodes(root as Node)
}

export function installChineseUi(): void {
  if (typeof window === 'undefined' || typeof document === 'undefined') return

  let applying = false
  const apply = () => {
    if (applying) return
    applying = true
    window.requestAnimationFrame(() => {
      document.documentElement.lang = 'zh-CN'
      if (document.title) {
        document.title = translatePreservingWhitespace(document.title)
      }
      const appleTitle = document.querySelector('meta[name="apple-mobile-web-app-title"]')
      if (appleTitle) {
        const content = appleTitle.getAttribute('content') ?? ''
        const translated = translatePreservingWhitespace(content)
        if (translated !== content) appleTitle.setAttribute('content', translated)
      }
      if (document.body) {
        translateTree(document.body)
      }
      applying = false
    })
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', apply, { once: true })
  }
  apply()

  const observer = new MutationObserver(() => apply())
  observer.observe(document.documentElement, {
    childList: true,
    subtree: true,
    characterData: true,
    attributes: true,
    attributeFilter: [...ATTRIBUTE_NAMES],
  })
}
