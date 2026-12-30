/**
 * Localize dynamic backend Chinese status / alert / error phrases for the non-Chinese UI locales.
 *
 * The backend itself is not localized: it stores and returns Chinese status text, task
 * `error_detail`, agent `current_step`, scheduled-job failures and similar free text. This
 * module maps the phrases the UI actually renders. Text the backend generates that is not
 * listed here (for example user-authored task titles or raw upstream error bodies) is passed
 * through unchanged.
 */

export type BackendTextLocale = 'ar' | 'en-US'

interface LocaleRules {
  exact: Record<string, string>
  patterns: Array<[RegExp, (...args: string[]) => string]>
  apiErrors: Array<[RegExp, string]>
}

const EN_EXACT: Record<string, string> = {
  '\u7b49\u5f85\u4eba\u5de5\u5ba1\u6279': 'Awaiting approval',
  '\u6b63\u5728\u5904\u7406\u4e2d': 'Processing...',
  '\u7b49\u5f85\u5904\u7406': 'Waiting...',
  '\u6b63\u5728\u601d\u8003\u56de\u590d': 'Thinking...',
  '\u5df2\u8f6c\u6d3e\uff0c\u7b49\u5f85\u65b0\u8d1f\u8d23\u4eba\u63a5\u5355': 'Reassigned — waiting for new assignee',
  '\u7b49\u5f85\u4e3b\u4eba\u9a8c\u6536\u4ea4\u4ed8': 'Awaiting owner review',
  'Muse Cookie \u5df2\u8fc7\u671f\uff0c\u8bf7\u6267\u884c\u4e91\u7aef\u91cd\u767b\u540e\u6062\u590d\u6d3e\u53d1':
    'Muse cookie expired — re-login via Cloud Login to resume dispatch',
  '\u4efb\u52a1\u6267\u884c\u5931\u8d25\uff0c\u8bf7\u524d\u5f80\u9891\u9053\u68c0\u67e5':
    'Scheduled job failed — open the channel to inspect',
  'LLM Base URL \u4e0d\u80fd\u5305\u542b\u63a7\u5236\u5b57\u7b26': 'LLM Base URL cannot contain control characters',
  'LLM Base URL \u53ea\u652f\u6301 http:// \u6216 https://': 'LLM Base URL must start with http:// or https://',
  '\u8bf7\u586b\u5199 LLM Base URL': 'Please enter an LLM Base URL',
  '\u672a\u914d\u7f6e API Base URL': 'API Base URL is not configured',
  '\u8fde\u63a5\u8d85\u65f6\uff0c\u8bf7\u68c0\u67e5 Base URL \u6216\u7f51\u7edc': 'Connection timed out — check Base URL or network',
  '\u8fde\u63a5\u5931\u8d25\uff0c\u8bf7\u68c0\u67e5 Base URL \u6216\u7f51\u7edc': 'Connection failed — check Base URL or network',
  // Seeded channel copy and scheduler hints are stored in Chinese by the backend.
  '\u9ed8\u8ba4\u9891\u9053': 'General channel',
  '\u5f53\u524d\u6ca1\u6709\u5f85\u6d3e\u4efb\u52a1': 'No tasks waiting to be dispatched',
  // Built-in playbooks.
  '\u9700\u6c42\u2192\u4e0a\u7ebf\u5168\u6d41\u7a0b': 'Request to launch, end to end',
  '\u7814\u53d1\u2192\u5ba1\u8ba1\u95ed\u73af': 'Build to audit loop',
  'Bug \u4fee\u590d\u95ed\u73af': 'Bug fix loop',
  'PR \u4ee3\u7801\u5ba1\u67e5': 'Pull request review',
  '\u91cd\u6784\u4e0e\u6027\u80fd\u4f18\u5316': 'Refactor and performance',
  '\u6df1\u5ea6\u8c03\u7814\u2192\u7ed3\u6784\u5316\u7b80\u62a5': 'Deep research to brief',
  '\u6545\u969c\u6392\u67e5\u2192\u8fd0\u7ef4\u590d\u6838': 'Incident triage and review',
}

const EN_PATTERNS: Array<[RegExp, (...args: string[]) => string]> = [
  [/^\u6392\u961f\u4e2d\uff08\u7b2c\s*(\d+)\s*\u4f4d\uff09$/, (_m, n) => `Queued (#${n})`],
  [/^(.+?)\s*\u767b\u5f55\u5df2\u5931\u6548$/, (_m, name) => `${name} session expired`],
  [/^(.+?)\s*\u989d\u5ea6\u544a\u6025$/, (_m, name) => `${name} quota critically low`],
  [
    /^\u5468\u5269\u4f59\u989d\u5ea6\u4ec5\s*([\d.]+)%\uff0c\u4e14\u6ca1\u6709\u989d\u5916\u8bcd\u5143$/,
    (_m, pct) => `Only ${pct}% weekly quota left with no extra tokens`,
  ],
  [/^\u5b9a\u65f6\u4efb\u52a1\u300c(.+?)\u300d\u6267\u884c\u5931\u8d25$/, (_m, title) => `Job "${title}" failed`],
  [/^(@\S+)\s*\u8fd0\u884c\u7591\u4f3c\u5361\u4f4f$/, (_m, handle) => `${handle} appears stalled`],
  [
    /^\u5df2\u8d85\u8fc7\s*(\d+)\s*\u79d2\u6ca1\u6709\u65b0\u8fdb\u5c55\uff0c\u5efa\u8bae\u6253\u5f00 VM \u63a5\u7ba1$/,
    (_m, sec) => `No progress for over ${sec}s — open Live VM to take over`,
  ],
  [/^API Key \u65e0\u6548\u6216\u4f59\u989d\u4e0d\u8db3 \(HTTP (\d+)\)$/, (_m, code) => `Invalid API key or insufficient balance (HTTP ${code})`],
  [/^\u4e0a\u6e38\u89e6\u53d1\u9650\u6d41 \(HTTP 429\)$/, () => 'Upstream rate limit reached (HTTP 429)'],
  [/^\u4e0a\u6e38\u670d\u52a1\u9519\u8bef \(HTTP (\d+)\)$/, (_m, code) => `Upstream service error (HTTP ${code})`],
  [/^\u4e0a\u6e38\u8bf7\u6c42\u5931\u8d25 \(HTTP (\d+)\)$/, (_m, code) => `Upstream request failed (HTTP ${code})`],
]

const EN_API_ERRORS: Array<[RegExp, string]> = [
  [/\u7528\u6237\u540d\u6216\u5bc6\u7801\u9519\u8bef/, 'Invalid username or password'],
  [/\u767b\u5f55\u8bf7\u6c42\u8fc7\u4e8e\u9891\u7e41|\u8bf7\u6c42\u8fc7\u4e8e\u9891\u7e41|\u767b\u5f55\u5931\u8d25\u6b21\u6570\u8fc7\u591a/, 'Too many requests — please try again later'],
  [/\u5f53\u524d\u4e0d\u53ef\u7528\uff0c\u65e0\u6cd5\u8f6c\u6d3e/, 'This agent is currently unavailable and cannot be reassigned'],
  [/\u9891\u9053\u5df2\u9759\u97f3/, 'Channel is muted'],
  [/\u5df2\u5728\u9891\u9053\u4e2d/, 'Agent is already in this channel'],
  [/\u5df2\u88ab\u5360\u7528/, 'Identifier is already in use'],
  [/\u6743\u9650\u4e0d\u8db3/, 'Permission denied'],
  [/\u4e0d\u5b58\u5728/, 'Resource not found'],
]

const AR_EXACT: Record<string, string> = {
  '等待人工审批': 'بانتظار الموافقة اليدوية',
  '正在处理中': 'جارٍ المعالجة...',
  '等待处理': 'بانتظار المعالجة...',
  '正在思考回复': 'يفكّر...',
  '已转派，等待新负责人接单': 'أُعيد الإسناد — بانتظار المُسنَد إليه الجديد',
  '等待主人验收交付': 'بانتظار مراجعة المالك',
  'Muse Cookie 已过期，请执行云端重登后恢复派发':
    'انتهت صلاحية Cookie في Muse — سجّل الدخول مجددًا عبر السحابة لاستئناف الإرسال',
  '任务执行失败，请前往频道检查':
    'فشلت المهمة المجدولة — افتح القناة للفحص',
  'LLM Base URL 不能包含控制字符':
    'لا يمكن أن يحتوي LLM Base URL على محارف تحكم',
  'LLM Base URL 只支持 http:// 或 https://':
    'يدعم LLM Base URL بداية http:// أو https:// فقط',
  '请填写 LLM Base URL': 'يُرجى إدخال LLM Base URL',
  '未配置 API Base URL': 'API Base URL غير مُهيّأ',
  '连接超时，请检查 Base URL 或网络':
    'انتهت مهلة الاتصال — تحقق من Base URL أو الشبكة',
  '连接失败，请检查 Base URL 或网络':
    'فشل الاتصال — تحقق من Base URL أو الشبكة',
  // Seeded channel copy and scheduler hints are stored in Chinese by the backend.
  '默认频道': 'القناة الافتراضية',
  '当前没有待派任务': 'لا مهام بانتظار الإسناد',
  // Built-in playbooks.
  '需求→上线全流程': 'من الطلب إلى الإطلاق',
  '研发→审计闭环': 'من التطوير إلى التدقيق',
  'Bug 修复闭环': 'حلقة إصلاح الأخطاء',
  'PR 代码审查': 'مراجعة طلب الدمج',
  '重构与性能优化': 'إعادة الهيكلة والأداء',
  '深度调研→结构化简报': 'بحث معمّق إلى موجز',
  '故障排查→运维复核': 'تشخيص الأعطال ومراجعتها',
}

const AR_PATTERNS: Array<[RegExp, (...args: string[]) => string]> = [
  [/^排队中（第\s*(\d+)\s*位）$/, (_m, n) => `في الانتظار (الرقم ${n})`],
  [/^(.+?)\s*登录已失效$/, (_m, name) => `انتهت جلسة ${name}`],
  [/^(.+?)\s*额度告急$/, (_m, name) => `حصة ${name} منخفضة بشدة`],
  [
    /^周剩余额度仅\s*([\d.]+)%，且没有额外词元$/,
    (_m, pct) => `متبقٍ ${pct}% فقط من الحصة الأسبوعية دون توكنات إضافية`,
  ],
  [/^定时任务「(.+?)」执行失败$/, (_m, title) => `فشلت المهمة المجدولة "${title}"`],
  [/^(@\S+)\s*运行疑似卡住$/, (_m, handle) => `${handle} يبدو متوقفًا`],
  [
    /^已超过\s*(\d+)\s*秒没有新进展，建议打开 VM 接管$/,
    (_m, sec) => `لا تقدّم منذ أكثر من ${sec} ثانية — افتح VM المباشر للتولي`,
  ],
  [/^API Key 无效或余额不足 \(HTTP (\d+)\)$/, (_m, code) => `مفتاح API غير صالح أو الرصيد غير كافٍ (HTTP ${code})`],
  [/^上游触发限流 \(HTTP 429\)$/, () => 'تم بلوغ حد المعدل في الخادم العلوي (HTTP 429)'],
  [/^上游服务错误 \(HTTP (\d+)\)$/, (_m, code) => `خطأ في الخدمة العلوية (HTTP ${code})`],
  [/^上游请求失败 \(HTTP (\d+)\)$/, (_m, code) => `فشل الطلب العلوي (HTTP ${code})`],
]

const AR_API_ERRORS: Array<[RegExp, string]> = [
  [/用户名或密码错误/, 'اسم المستخدم أو كلمة المرور غير صحيحة'],
  [/登录请求过于频繁|请求过于频繁|登录失败次数过多/, 'طلبات متكررة جدًا — يُرجى المحاولة لاحقًا'],
  [/当前不可用，无法转派/, 'هذا الوكيل غير متاح حاليًا ولا يمكن إعادة الإسناد'],
  [/频道已静音/, 'القناة مكتومة'],
  [/已在频道中/, 'الوكيل موجود بالفعل في هذه القناة'],
  [/已被占用/, 'المعرّف مستخدم بالفعل'],
  [/权限不足/, 'الصلاحية غير كافية'],
  [/不存在/, 'المورد غير موجود'],
]

const RULES: Record<BackendTextLocale, LocaleRules> = {
  'en-US': { exact: EN_EXACT, patterns: EN_PATTERNS, apiErrors: EN_API_ERRORS },
  ar: { exact: AR_EXACT, patterns: AR_PATTERNS, apiErrors: AR_API_ERRORS },
}

export function localizeBackendTextFor(text: string, currentLocale: 'ar' | 'zh-CN' | 'en-US'): string {
  if (currentLocale === 'zh-CN' || !text) return text
  const rules = RULES[currentLocale]
  if (!rules) return text
  const trimmed = text.trim()
  const exact = rules.exact[trimmed]
  if (exact) return exact
  for (const [pattern, formatter] of rules.patterns) {
    const match = trimmed.match(pattern)
    if (match) return formatter(...match)
  }
  for (const [pattern, replacement] of rules.apiErrors) {
    if (pattern.test(trimmed)) return replacement
  }
  return text
}
