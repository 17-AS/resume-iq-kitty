const templates = {
  tech: {
    name: "林启明 · 前端工程师",
    contact: "上海 | 138-0000-0000 | liming@example.com | GitHub: /lin-qiming",
    summary:
      "6 年互联网产品研发经验，聚焦复杂业务系统、性能优化和前端工程化。熟悉 React、TypeScript、数据可视化与跨团队协作，能够将业务目标拆解为稳定可交付的技术方案。",
    education: "华东理工大学 | 计算机科学与技术 | 本科 | 2014 - 2018\n核心课程：数据结构、操作系统、数据库系统、软件工程",
    experience:
      "高级前端工程师 | 某 SaaS 平台 | 2021 - 至今\n- 主导 B 端数据工作台重构，将核心页面首屏加载时间从 4.2s 降至 1.8s。\n- 建立组件规范和自动化测试流程，覆盖 40+ 高频业务组件，减少重复缺陷。\n- 与产品、设计、后端协作交付权限、审计、报表等关键模块。\n\n前端工程师 | 某电商平台 | 2018 - 2021\n- 负责活动页搭建系统与营销数据看板，支持千万级活动访问。\n- 优化埋点和 A/B 实验流程，帮助运营团队提升活动转化率。",
    skills:
      "React, TypeScript, JavaScript, Vite, Webpack, Node.js, 数据可视化, 性能优化, 前端工程化, 单元测试, CI/CD, 跨团队沟通"
  },
  finance: {
    name: "陈若溪 · 风控策略分析师",
    contact: "北京 | 139-0000-0000 | ruoxi@example.com",
    summary:
      "5 年金融科技风控经验，擅长信贷策略、数据分析、评分卡建模和反欺诈规则迭代。能够基于业务风险指标设计监控体系并推动策略上线。",
    education: "中央财经大学 | 金融工程 | 硕士 | 2016 - 2019",
    experience:
      "风控策略分析师 | 某消费金融公司 | 2020 - 至今\n- 负责贷前准入、额度和定价策略，推动逾期率下降 12%。\n- 搭建风险监控看板，覆盖通过率、坏账率、Vintage 等核心指标。\n- 与模型团队协同评估特征稳定性和模型效果。\n\n数据分析师 | 某银行信用卡中心 | 2019 - 2020\n- 支持用户分层、授信策略回溯和经营分析报告。",
    skills: "SQL, Python, SAS, 评分卡, 反欺诈, 信贷风控, Vintage 分析, A/B 测试, 指标体系, 策略监控"
  },
  marketing: {
    name: "周予安 · 增长营销经理",
    contact: "广州 | 137-0000-0000 | yuan@example.com",
    summary:
      "7 年消费品牌与互联网增长经验，擅长用户洞察、内容策略、投放优化和增长实验。能够结合品牌定位和数据反馈持续提升获客效率。",
    education: "暨南大学 | 市场营销 | 本科 | 2013 - 2017",
    experience:
      "增长营销经理 | 某新消费品牌 | 2021 - 至今\n- 负责全渠道增长策略，搭建从种草、转化到复购的运营链路。\n- 通过素材迭代和人群分层将投放 ROI 提升 28%。\n- 管理 6 人内容和投放团队，建立周度复盘机制。\n\n市场专员 | 某互联网平台 | 2017 - 2021\n- 策划会员增长活动和社群运营，提升用户活跃与留存。",
    skills: "增长策略, 用户分层, 内容营销, 信息流投放, 数据分析, A/B 测试, CRM, 项目管理, 预算管理"
  },
  consulting: {
    name: "王景澜 · 管理咨询顾问",
    contact: "深圳 | 136-0000-0000 | jinglan@example.com",
    summary:
      "4 年战略与运营咨询经验，服务制造、零售和科技客户。擅长行业研究、访谈诊断、财务测算、流程优化与高质量交付材料制作。",
    education: "上海交通大学 | 工商管理 | 硕士 | 2018 - 2020",
    experience:
      "高级咨询顾问 | 某咨询公司 | 2022 - 至今\n- 参与大型制造企业数字化转型项目，梳理 20+ 核心业务流程。\n- 建立经营指标体系和实施路线图，支持客户管理层决策。\n\n咨询顾问 | 某精品咨询公司 | 2020 - 2022\n- 完成行业研究、竞品分析、访谈纪要和商业计划书撰写。",
    skills: "战略规划, 运营优化, 行业研究, 访谈诊断, 财务建模, PPT, Excel, 项目管理, 高管汇报"
  }
};

const sampleJob = `高级前端工程师
岗位职责：
1. 负责企业级 SaaS 产品的前端架构设计、核心模块开发和性能优化。
2. 使用 React、TypeScript、Vite 等技术栈构建稳定、可维护的业务系统。
3. 推动组件库、自动化测试、代码规范和工程化效率提升。
4. 与产品经理、设计师、后端工程师协作，交付数据看板、权限管理、审计日志等复杂功能。

任职资格：
1. 5 年以上前端开发经验，熟悉现代浏览器、网络性能和前端安全。
2. 熟练掌握 React、TypeScript、JavaScript、CSS，具备大型项目工程化经验。
3. 有数据可视化、B 端产品、SaaS、CI/CD、单元测试经验优先。
4. 具备良好的业务理解能力、问题拆解能力和跨团队沟通能力。`;

const roleProfiles = {
  frontend: {
    title: "前端工程师",
    positioning:
      "连接产品体验、工程质量和业务交付的技术岗位。成熟岗位不只写页面，更需要理解业务流程、组件体系、性能指标、稳定性和多人协作效率。",
    hard: [
      ["核心语言", "JavaScript、TypeScript、HTML、CSS，以及现代浏览器渲染、网络请求、缓存和安全基础。"],
      ["框架工程", "React/Vue、状态管理、路由、Vite/Webpack、组件库、微前端或低代码搭建体系。"],
      ["质量与性能", "首屏性能、可访问性、埋点监控、单元测试、端到端测试、CI/CD 和线上问题定位。"]
    ],
    soft: [
      ["业务拆解", "能把权限、流程、表单、看板等复杂需求拆成可复用模块。"],
      ["协作沟通", "与产品、设计、后端对齐边界，推动接口、交互和验收标准落地。"],
      ["工程判断", "在交付速度、可维护性、技术债和用户体验之间做取舍。"]
    ],
    tools: [
      ["工程工具", "Git、Vite/Webpack、ESLint、Playwright/Cypress、Jest/Vitest、监控平台。"],
      ["作品证明", "复杂业务系统截图、组件库文档、性能优化前后指标、项目复盘。"]
    ],
    prospects: [
      ["发展方向", "可走资深前端、前端架构师、全栈工程师、低代码/平台工程、数据可视化方向。"],
      ["市场前景", "普通页面开发竞争加剧，但懂业务、工程化、AI 辅助研发和复杂 B 端场景的人才仍有稳定需求。"],
      ["简历重点", "突出项目复杂度、性能指标、组件复用、跨团队推进和业务结果。"]
    ]
  },
  data: {
    title: "数据分析师",
    positioning:
      "用数据解释业务、发现问题并推动决策的岗位。核心价值不在报表本身，而在指标体系、分析方法、业务洞察和落地建议。",
    hard: [
      ["数据处理", "SQL、Excel、Python/R、数据清洗、口径管理、数据建模和可视化。"],
      ["分析方法", "漏斗分析、留存分析、 cohort、A/B 测试、归因分析、预测和异常监控。"],
      ["指标体系", "能围绕增长、转化、留存、收入、成本或风险建立可追踪指标。"]
    ],
    soft: [
      ["业务理解", "理解业务链路和决策场景，避免只交付孤立数据。"],
      ["问题定义", "把模糊问题转成可验证假设、数据口径和分析路径。"],
      ["表达影响", "用清晰结论、图表和建议推动产品、运营或管理动作。"]
    ],
    tools: [
      ["常用工具", "SQL、Python、Tableau/Power BI、FineBI、Excel、埋点平台、数仓工具。"],
      ["作品证明", "分析报告、指标看板、实验复盘、业务提升案例。"]
    ],
    prospects: [
      ["发展方向", "可走业务分析专家、数据产品、增长分析、算法策略、经营分析或数据负责人。"],
      ["市场前景", "企业对数据驱动仍有需求，但岗位更看重业务闭环和自动化分析能力。"],
      ["简历重点", "写清问题背景、分析方法、关键发现、推动动作和量化收益。"]
    ]
  },
  product: {
    title: "产品经理",
    positioning:
      "负责定义问题、设计方案并协调资源交付业务价值的岗位。优秀产品经理需要兼具用户洞察、数据判断、交互设计和项目推进能力。",
    hard: [
      ["产品方法", "需求分析、用户研究、竞品分析、PRD、流程图、原型设计和验收标准。"],
      ["数据能力", "指标拆解、漏斗分析、A/B 测试、埋点设计和效果复盘。"],
      ["业务建模", "能理解商业模式、用户路径、供需关系、效率提升或收入增长逻辑。"]
    ],
    soft: [
      ["优先级判断", "在用户价值、业务收益、开发成本和风险之间排序。"],
      ["跨团队推进", "协调设计、研发、运营、销售或客服，处理依赖和冲突。"],
      ["结构化表达", "把复杂需求讲清楚，让团队对目标和边界形成共识。"]
    ],
    tools: [
      ["常用工具", "Axure/Figma、墨刀、Jira、飞书/Notion、SQL、数据看板。"],
      ["作品证明", "PRD、原型、增长实验、上线复盘、用户研究摘要。"]
    ],
    prospects: [
      ["发展方向", "可走高级产品、产品负责人、增长产品、商业化产品、AI 产品或行业解决方案。"],
      ["市场前景", "泛产品岗位趋于理性，懂行业、懂数据、能落地 AI 或商业化闭环的人更有优势。"],
      ["简历重点", "避免只写功能清单，要写清产品目标、决策依据、上线结果和团队协作。"]
    ]
  },
  risk: {
    title: "风控策略分析师",
    positioning:
      "在风险、增长和收益之间寻找平衡的策略岗位。核心价值是识别风险、制定规则、监控效果并持续迭代。",
    hard: [
      ["策略能力", "准入、额度、定价、反欺诈、贷后策略、规则引擎和策略回溯。"],
      ["数据建模", "SQL、Python/SAS、评分卡、特征分析、模型评估、Vintage 和迁徙率分析。"],
      ["监控体系", "通过率、坏账率、逾期率、欺诈率、收益风险比和策略稳定性监控。"]
    ],
    soft: [
      ["风险意识", "理解监管、合规、客群质量和业务增长之间的约束。"],
      ["业务协同", "与模型、产品、运营、合规、催收团队协同推进策略上线。"],
      ["复盘迭代", "能基于线上表现快速定位问题并调整策略。"]
    ],
    tools: [
      ["常用工具", "SQL、Python、SAS、Excel、规则引擎、BI 看板、实验平台。"],
      ["作品证明", "策略优化案例、风险指标改善、规则上线复盘、监控看板。"]
    ],
    prospects: [
      ["发展方向", "可走高级策略、模型策略、反欺诈专家、风险产品、风控负责人。"],
      ["市场前景", "金融科技和信贷业务更重视精细化经营，合规与模型解释能力会持续加分。"],
      ["简历重点", "突出风险指标变化、策略覆盖范围、上线流程和跨团队合作。"]
    ]
  },
  growth: {
    title: "增长营销经理",
    positioning:
      "围绕获客、转化、留存和复购设计增长动作的岗位。需要把内容、投放、渠道、数据和用户运营组合起来。",
    hard: [
      ["增长方法", "用户分层、渠道投放、内容策略、转化漏斗、CRM、私域运营和活动策划。"],
      ["数据能力", "ROI、CAC、LTV、留存、复购、A/B 测试、素材分析和预算分配。"],
      ["渠道理解", "信息流、搜索、社媒、达人、社群、会员体系和自动化营销。"]
    ],
    soft: [
      ["用户洞察", "理解目标人群动机、消费心理和触点偏好。"],
      ["资源整合", "协调内容、设计、投放、销售、产品和数据团队。"],
      ["快速迭代", "用小实验验证增长假设，再扩大有效动作。"]
    ],
    tools: [
      ["常用工具", "巨量/腾讯/小红书投放后台、GA、GrowingIO、CRM、BI、Excel。"],
      ["作品证明", "增长实验复盘、投放优化案例、用户分层策略、活动 ROI。"]
    ],
    prospects: [
      ["发展方向", "可走增长负责人、品牌增长、商业化运营、用户运营负责人或市场负责人。"],
      ["市场前景", "流量成本上升后，企业更需要精细化增长和可验证 ROI 的复合型人才。"],
      ["简历重点", "用预算、转化率、ROI、留存、复购等指标证明增长能力。"]
    ]
  },
  consulting: {
    title: "管理咨询顾问",
    positioning:
      "为企业提供诊断、方案和落地路径的专业服务岗位。核心能力是结构化分析、行业理解、沟通访谈和高质量交付。",
    hard: [
      ["研究分析", "行业研究、竞品分析、财务测算、流程诊断、组织分析和商业建模。"],
      ["交付能力", "访谈提纲、问题树、PPT 故事线、Excel 模型、实施路线图。"],
      ["项目方法", "项目计划、里程碑管理、风险识别、客户汇报和变革推进。"]
    ],
    soft: [
      ["结构化思维", "把复杂问题拆成互斥且穷尽的分析框架。"],
      ["客户沟通", "通过访谈、汇报和工作坊建立信任并推动共识。"],
      ["抗压交付", "在紧周期和高标准下保持材料质量与项目节奏。"]
    ],
    tools: [
      ["常用工具", "PowerPoint、Excel、Power BI、访谈纪要模板、项目管理工具。"],
      ["作品证明", "项目摘要、研究框架、测算模型、流程优化成果和客户反馈。"]
    ],
    prospects: [
      ["发展方向", "可走项目经理、行业专家、企业战略/运营岗位、数字化转型或投资研究。"],
      ["市场前景", "传统战略咨询竞争激烈，但数字化、出海、降本增效和行业解决方案需求仍在。"],
      ["简历重点", "强调客户类型、项目规模、分析框架、方案落地和可量化影响。"]
    ]
  },
  general: {
    title: "通用岗位",
    positioning:
      "围绕岗位职责、行业场景和可证明成果进行匹配的通用方向。适用于销售、行政、人事、财务、教育、医疗、设计、供应链、客服等非技术岗位。",
    hard: [
      ["岗位职责", "从 JD 中提取核心任务、服务对象、流程要求、工具系统和交付标准。"],
      ["专业能力", "突出行业知识、业务流程、工具熟练度、规范意识和结果交付能力。"],
      ["成果证明", "用业绩、效率、满意度、成本、质量、规模、周期等指标呈现价值。"]
    ],
    soft: [
      ["沟通协作", "体现跨部门沟通、客户沟通、向上汇报、资源协调和问题闭环。"],
      ["执行推进", "强调计划制定、优先级管理、细节把控和按时交付。"],
      ["学习适应", "展示快速熟悉行业、流程、系统和团队节奏的能力。"]
    ],
    tools: [
      ["常用工具", "Excel、PPT、企业微信/飞书、CRM/ERP/OA、行业相关业务系统。"],
      ["作品证明", "项目复盘、业务报表、流程优化案例、客户反馈、活动或交付成果。"]
    ],
    prospects: [
      ["发展方向", "可向高级专员、主管、业务负责人、项目负责人或行业专家发展。"],
      ["市场前景", "非技术岗位更看重行业经验、稳定交付和可迁移能力，能用数据证明结果的人更有优势。"],
      ["简历重点", "把职责写成场景和成果，避免只罗列日常工作。"]
    ]
  }
};

const fields = ["name", "contact", "summary", "education", "experience", "skills"];
const state = {
  resume: { ...templates.tech },
  idPhoto: "",
  jobText: "",
  jobIntel: { keywords: [], skills: [], qualifications: [] },
  roleProfile: null,
  selectedRole: "auto",
  optimizedResume: null,
  analysis: { score: 72, matched: [], missing: [], suggestions: [] },
  versions: []
};

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => Array.from(document.querySelectorAll(selector));

function normalizeText(text) {
  return (text || "").toLowerCase().replace(/\s+/g, " ");
}

function unique(items) {
  return [...new Set(items.filter(Boolean))];
}

function extractTerms(text) {
  const dictionary = [
    "React", "Vue", "TypeScript", "JavaScript", "Node.js", "Vite", "Webpack", "CSS",
    "Python", "SQL", "SAS", "Excel", "PPT", "数据可视化", "性能优化", "前端工程化",
    "组件库", "自动化测试", "单元测试", "CI/CD", "SaaS", "B 端", "权限管理",
    "审计日志", "风控", "反欺诈", "评分卡", "增长策略", "A/B 测试", "CRM",
    "项目管理", "跨团队沟通", "业务理解", "问题拆解", "战略规划", "行业研究",
    "销售", "客户开发", "大客户", "渠道管理", "商务谈判", "回款", "业绩目标",
    "运营", "用户运营", "内容运营", "活动策划", "社群运营", "直播运营", "电商运营",
    "市场", "品牌", "公关", "媒介", "广告投放", "短视频", "小红书", "抖音",
    "人力资源", "招聘", "培训", "绩效", "薪酬", "员工关系", "组织发展",
    "行政", "办公室管理", "档案管理", "会议组织", "采购", "资产管理",
    "财务", "会计", "预算", "成本控制", "税务", "审计", "应收应付", "报表",
    "法务", "合同审核", "合规", "知识产权", "诉讼", "风险控制",
    "设计", "视觉设计", "平面设计", "UI", "品牌设计", "海报", "包装设计", "Figma",
    "教育", "教学", "课程设计", "教研", "班级管理", "家校沟通", "培训交付",
    "医疗", "护理", "临床", "药品", "患者沟通", "病历", "质控",
    "供应链", "物流", "仓储", "库存", "采购管理", "供应商管理", "交付", "生产计划",
    "质量管理", "客户服务", "售后", "投诉处理", "服务流程", "满意度",
    "门店管理", "零售", "陈列", "导购", "会员管理", "转化率"
  ];
  const lower = normalizeText(text);
  const matched = dictionary.filter((term) => lower.includes(term.toLowerCase()));
  const chinesePhrases = (text.match(/[\u4e00-\u9fa5A-Za-z0-9/+.-]{2,18}/g) || [])
    .filter((word) => /(经验|能力|熟悉|掌握|负责|优化|协作|架构|分析|管理|测试|安全|数据)/.test(word))
    .slice(0, 16);
  return unique([...matched, ...chinesePhrases]).slice(0, 24);
}

function extractJobIntel(text) {
  const lines = text.split(/\n+/).map((line) => line.trim()).filter(Boolean);
  const keywords = extractTerms(text);
  const skills = keywords.filter((term) =>
    /react|vue|type|java|node|vite|webpack|css|python|sql|sas|excel|测试|工程化|可视化|ci|cd|组件|风控|增长|crm/i.test(term)
  );
  const qualifications = lines
    .filter((line) => /(任职|资格|经验|熟悉|掌握|能力|优先|年以上|协作)/.test(line))
    .slice(0, 8);
  return { keywords, skills: unique(skills), qualifications };
}

function inferRole(text) {
  const lower = normalizeText(text);
  const scores = {
    frontend: scoreText(lower, ["前端", "react", "vue", "typescript", "javascript", "组件", "浏览器", "vite", "webpack", "css"]),
    data: scoreText(lower, ["数据分析", "sql", "python", "指标", "看板", "ab测试", "a/b", "留存", "转化", "tableau", "power bi"]),
    product: scoreText(lower, ["产品经理", "prd", "原型", "需求", "用户研究", "竞品", "产品设计", "迭代", "验收"]),
    risk: scoreText(lower, ["风控", "反欺诈", "信贷", "评分卡", "逾期", "坏账", "准入", "额度", "定价"]),
    growth: scoreText(lower, ["增长", "投放", "roi", "获客", "留存", "复购", "crm", "渠道", "私域", "内容营销"]),
    consulting: scoreText(lower, ["咨询", "战略", "行业研究", "访谈", "流程优化", "财务建模", "高管汇报", "路线图"])
  };
  const best = Object.entries(scores).sort((a, b) => b[1] - a[1])[0];
  return best[1] > 0 ? best[0] : "general";
}

function scoreText(text, terms) {
  return terms.reduce((total, term) => total + (text.includes(term.toLowerCase()) ? 1 : 0), 0);
}

function buildRoleProfile(text, selectedRole = "auto") {
  const roleKey = selectedRole === "auto" ? inferRole(text || state.jobText || state.resume.skills) : selectedRole;
  const base = roleProfiles[roleKey] || roleProfiles.frontend;
  const intel = extractJobIntel(text || "");
  const jdSkills = unique([...intel.skills, ...intel.keywords]).slice(0, 10);
  const customHard = jdSkills.length
    ? [["JD 明确提到", `本岗位文本中高频出现：${jdSkills.join("、")}。这些词建议进入技能区或最近项目经历。`]]
    : [];
  const customSoft = intel.qualifications.length
    ? [["任职资格信号", intel.qualifications.slice(0, 2).join("；")]]
    : [];
  return {
    key: roleKey,
    title: base.title,
    positioning: base.positioning,
    hard: [...customHard, ...base.hard],
    soft: [...customSoft, ...base.soft],
    tools: base.tools,
    prospects: base.prospects
  };
}

function analyzeMatch() {
  const resumeText = fields.map((field) => state.resume[field]).join("\n");
  const resumeLower = normalizeText(resumeText);
  const requirements = unique([...state.jobIntel.keywords, ...state.jobIntel.skills]);
  const matched = requirements.filter((term) => resumeLower.includes(term.toLowerCase()));
  const missing = requirements.filter((term) => !resumeLower.includes(term.toLowerCase()));
  const densityScore = requirements.length ? Math.round((matched.length / requirements.length) * 58) : 34;
  const hasNumbers = /\d+%|\d+\s*(年|个|万|次|人|s|ms)/i.test(resumeText) ? 14 : 4;
  const hasAction = /(主导|负责|推动|搭建|优化|交付|提升|降低|协同|设计)/.test(resumeText) ? 14 : 6;
  const hasJD = state.jobText.length > 60 ? 14 : 6;
  const score = Math.min(96, Math.max(38, densityScore + hasNumbers + hasAction + hasJD));
  const suggestions = buildSuggestions(matched, missing, score);
  state.analysis = { score, matched, missing, suggestions };
  state.roleProfile = buildRoleProfile(state.jobText, state.selectedRole);
}

function buildSuggestions(matched, missing, score) {
  const topMissing = missing.slice(0, 8);
  const suggestions = [];
  if (topMissing.length) {
    suggestions.push({
      title: "关键词强化",
      body: `建议在个人摘要、技能特长或最近一段工作经历中自然补充：${topMissing.join("、")}。避免堆砌关键词，优先绑定具体项目、指标和职责。`
    });
  }
  suggestions.push({
    title: "经历突出展示",
    body: "把最接近目标岗位的经历提前，并用“动作 + 技术/方法 + 业务结果”的结构重写要点，例如“主导性能优化，将首屏加载时间降低 35%”。"
  });
  suggestions.push({
    title: "技能匹配调整",
    body: matched.length
      ? `已命中的 ${matched.slice(0, 6).join("、")} 可以保留在技能区前半段，并在项目经历里给出使用场景。`
      : "当前简历与岗位技能交集较少，建议先补充岗位要求中最高频的工具、方法和业务场景。"
  });
  if (score < 70) {
    suggestions.push({
      title: "任职资格补强",
      body: "匹配度偏低时，优先补齐硬性资格：年限、行业背景、核心工具和岗位职责关键词；软技能放在项目协作成果中体现。"
    });
  }
  suggestions.push({
    title: "版本策略",
    body: "为每个公司保存独立版本，版本名包含公司、岗位和语言，避免覆盖通用简历。"
  });
  return suggestions;
}

function generateOptimizedResume() {
  const jobText = $("#jobText").value.trim() || state.jobText || sampleJob;
  state.jobText = jobText;
  state.jobIntel = extractJobIntel(jobText);
  state.roleProfile = buildRoleProfile(jobText, state.selectedRole);
  analyzeMatch();

  const resume = state.resume;
  const jobTerms = unique([...state.jobIntel.skills, ...state.jobIntel.keywords]).slice(0, 14);
  const missingTerms = state.analysis.missing.slice(0, 8);
  const roleTitle = state.roleProfile?.title || inferReadableRole(jobText);
  const oldSummary = resume.summary.replace(/\s+/g, " ").trim();
  const topTerms = jobTerms.slice(0, 7).join("、") || "岗位核心能力";
  const summary = [
    oldSummary,
    `面向${roleTitle}岗位，重点强化${topTerms}等能力表达，能够结合岗位目标拆解任务、推进协作并交付可衡量结果。`,
    missingTerms.length ? `后续简历呈现中建议补充${missingTerms.join("、")}相关经历或项目证据。` : "当前关键词覆盖较好，可继续强化成果数据和项目复杂度。"
  ].join("\n");

  const experience = optimizeExperience(resume.experience, jobTerms, roleTitle);
  const skills = optimizeSkills(resume.skills, jobTerms);
  state.optimizedResume = {
    ...resume,
    summary,
    experience,
    skills
  };
  renderOptimizedResume();
  persist();
  return state.optimizedResume;
}

function inferReadableRole(text) {
  const line = text.split(/\n+/).map((item) => item.trim()).find(Boolean);
  if (line && line.length <= 28) return line.replace(/[：:]/g, "");
  return "目标";
}

function optimizeExperience(experience, jobTerms, roleTitle) {
  const terms = jobTerms.slice(0, 8);
  const lines = experience.split("\n");
  let termIndex = 0;
  const optimized = lines.map((line) => {
    const trimmed = line.trim();
    if (!trimmed.startsWith("-")) return line;
    const term = terms[termIndex % Math.max(terms.length, 1)];
    termIndex += 1;
    const clean = trimmed.replace(/^-\s*/, "");
    const hasTerm = term && normalizeText(clean).includes(term.toLowerCase());
    const prefix = hasTerm ? clean : `${clean}，围绕${term || roleTitle}要求补充职责场景`;
    const hasMetric = /\d+%|\d+\s*(年|个|万|次|人|小时|天|周|月|元|单|家)/.test(prefix);
    return `- ${prefix}${hasMetric ? "" : "，建议进一步补充规模、效率、转化、成本或满意度等量化结果"}。`;
  });
  if (!optimized.some((line) => line.includes("岗位匹配补充"))) {
    optimized.push("");
    optimized.push(`岗位匹配补充：针对${roleTitle}岗位，可优先展示与${terms.slice(0, 5).join("、") || "核心职责"}相关的项目、案例或成果。`);
  }
  return optimized.join("\n").replace(/。。/g, "。");
}

function optimizeSkills(skills, jobTerms) {
  const current = skills.split(/[,，、\n]/).map((item) => item.trim()).filter(Boolean);
  const reordered = unique([...jobTerms, ...current]).slice(0, 28);
  const grouped = {
    "岗位高相关": reordered.slice(0, 10),
    "专业工具/方法": reordered.slice(10, 20),
    "协作与通用能力": unique(["项目管理", "跨团队沟通", "问题拆解", "结果复盘", ...reordered.slice(20)]).slice(0, 8)
  };
  return Object.entries(grouped)
    .filter(([, values]) => values.length)
    .map(([title, values]) => `${title}：${values.join("、")}`)
    .join("\n");
}

function renderResumeForm() {
  fields.forEach((field) => {
    const input = $(`#${field}`);
    input.value = state.resume[field] || "";
  });
  renderIdPhotoUpload();
}

function renderPreview() {
  const photoHtml = state.idPhoto
    ? `<img src="${state.idPhoto}" alt="证件照" />`
    : `<span>证件照</span>`;
  $("#resumePreview").innerHTML = `
    <span class="preview-label">实时简历预览</span>
    <div class="preview-header">
      <div>
        <h3>${escapeHtml(state.resume.name)}</h3>
        <p>${escapeHtml(state.resume.contact)}</p>
      </div>
      <div class="preview-id-photo">${photoHtml}</div>
    </div>
    <h4>个人摘要</h4>
    <p>${escapeHtml(state.resume.summary)}</p>
    <h4>教育背景</h4>
    <p>${escapeHtml(state.resume.education)}</p>
    <h4>工作经历</h4>
    <p>${escapeHtml(state.resume.experience)}</p>
    <h4>技能特长</h4>
    <p>${escapeHtml(state.resume.skills)}</p>
  `;
}

function renderIdPhotoUpload() {
  const preview = $("#idPhotoPreview");
  if (!preview) return;
  preview.innerHTML = state.idPhoto ? `<img src="${state.idPhoto}" alt="证件照预览" />` : `<span>证件照</span>`;
}

function renderAnalysis() {
  const { score, matched, missing, suggestions } = state.analysis;
  $("#matchScore").textContent = `${score}%`;
  $("#scoreValue").textContent = `${score}%`;
  $("#scoreRing").style.setProperty("--score", score);
  $("#keywordCount").textContent = matched.length;
  $("#todoCount").textContent = missing.length;
  $("#scoreSummary").textContent =
    score >= 85
      ? "简历与岗位高度匹配，建议微调关键词顺序和结果量化表达。"
      : score >= 70
        ? "简历基础匹配良好，仍有若干岗位关键词和项目表达可进一步强化。"
        : "当前版本与目标岗位存在明显差距，建议围绕硬技能、业务场景和成果指标重写。";
  renderTags("#keywordTags", state.jobIntel.keywords, missing);
  renderTags("#skillTags", state.jobIntel.skills, missing);
  $("#suggestions").innerHTML = suggestions
    .map((item) => `<div class="suggestion"><strong>${escapeHtml(item.title)}</strong>${escapeHtml(item.body)}</div>`)
    .join("");
  renderRoleProfile();
  renderOptimizedResume();
}

function renderTags(selector, tags, missing) {
  const fallback = `<span class="tag">等待岗位分析</span>`;
  $(selector).innerHTML = tags.length
    ? tags.map((tag) => `<span class="tag ${missing.includes(tag) ? "missing" : ""}">${escapeHtml(tag)}</span>`).join("")
    : fallback;
}

function renderRoleProfile() {
  const profile = state.roleProfile || buildRoleProfile(state.jobText, state.selectedRole);
  state.roleProfile = profile;
  $("#rolePositioning").textContent = `${profile.title}：${profile.positioning}`;
  renderSkillItems("#hardSkillList", profile.hard);
  renderSkillItems("#softSkillList", profile.soft);
  renderSkillItems("#toolList", profile.tools);
  $("#prospectList").innerHTML = profile.prospects
    .map((item) => `<div class="prospect-item"><strong>${escapeHtml(item[0])}</strong>${escapeHtml(item[1])}</div>`)
    .join("");
}

function renderSkillItems(selector, items) {
  $(selector).innerHTML = items
    .slice(0, 5)
    .map((item) => `<div class="skill-item"><strong>${escapeHtml(item[0])}</strong>${escapeHtml(item[1])}</div>`)
    .join("");
}

function renderOptimizedResume() {
  const draft = state.optimizedResume;
  if (!draft) {
    $("#optimizedSummary").textContent = "点击“一键生成优化版简历”后，这里会生成更贴合岗位的摘要。";
    $("#optimizedExperience").textContent = "系统会根据岗位要求重排关键词、强化职责表达和成果呈现。";
    $("#optimizedSkills").textContent = "技能会按岗位相关性重新排序，并补充 JD 中高频要求。";
    return;
  }
  $("#optimizedSummary").textContent = draft.summary;
  $("#optimizedExperience").textContent = draft.experience;
  $("#optimizedSkills").textContent = draft.skills;
}

function runQualityCheck() {
  const resumeText = fields.map((field) => state.resume[field] || "").join("\n");
  const todos = [];
  let score = 100;
  const checks = [
    [state.resume.name?.trim(), 8, "补充姓名与求职定位。"],
    [state.resume.contact?.trim(), 10, "补充电话、邮箱、城市等联系方式。"],
    [state.resume.summary?.trim().length >= 40, 14, "个人摘要建议写到 40 字以上，并包含岗位相关能力。"],
    [state.resume.education?.trim().length >= 20, 10, "教育背景建议补充学校、专业、学历、时间或核心课程。"],
    [state.resume.experience?.trim().length >= 80, 18, "工作经历或项目经历偏少，建议补充职责、动作和成果。"],
    [state.resume.skills?.trim().length >= 25, 10, "技能特长建议按岗位相关性列出工具、方法和业务能力。"],
    [state.idPhoto, 6, "如目标行业需要形象展示，可上传规范证件照。"],
    [/\d+%|\d+\s*(年|个|万|次|人|小时|天|周|月|元|单|家)/.test(resumeText), 14, "经历中缺少量化成果，建议补充规模、效率、业绩或质量指标。"],
    [state.jobText?.trim().length > 30, 10, "建议粘贴目标岗位 JD，再生成匹配建议和优化版简历。"]
  ];
  checks.forEach(([passed, weight, message]) => {
    if (!passed) {
      score -= weight;
      todos.push(message);
    }
  });
  score = Math.max(0, score);
  $("#qualityScore").textContent = `${score}%`;
  $("#qualitySummary").textContent =
    score >= 85 ? "简历基础完整，可以进入岗位定制优化。" : score >= 70 ? "简历可用，但仍有几处影响投递质量。" : "简历信息缺口较多，建议先补齐核心内容。";
  $("#qualityTodos").innerHTML = todos.length
    ? todos.map((todo) => `<div class="suggestion"><strong>待补充</strong>${escapeHtml(todo)}</div>`).join("")
    : `<div class="suggestion"><strong>状态良好</strong>核心信息完整，可以保存版本或导出投递。</div>`;
  setStatus("已完成简历完整度与投递检查");
}

function renderVersions() {
  $("#versionCount").textContent = state.versions.length;
  $("#versionList").innerHTML = state.versions.length
    ? state.versions
        .map(
          (version) => `
            <div class="version-item">
              <div>
                <strong>${escapeHtml(version.name)}</strong>
                <small>${new Date(version.createdAt).toLocaleString("zh-CN")} · 匹配度 ${version.analysis.score}%</small>
              </div>
              <button type="button" data-load-version="${version.id}">载入</button>
              <button type="button" data-delete-version="${version.id}">删除</button>
            </div>
          `
        )
        .join("")
    : `<div class="version-item"><div><strong>暂无版本</strong><small>保存后可针对不同公司和岗位快速切换。</small></div></div>`;
}

function persist() {
  localStorage.setItem("resumeiq-state", JSON.stringify({
    resume: state.resume,
    idPhoto: state.idPhoto,
    jobText: state.jobText,
    jobIntel: state.jobIntel,
    roleProfile: state.roleProfile,
    selectedRole: state.selectedRole,
    optimizedResume: state.optimizedResume,
    analysis: state.analysis,
    versions: state.versions
  }));
}

function restore() {
  const saved = localStorage.getItem("resumeiq-state");
  if (!saved) return;
  try {
    const parsed = JSON.parse(saved);
    Object.assign(state, parsed);
  } catch {
    localStorage.removeItem("resumeiq-state");
  }
}

function escapeHtml(value) {
  return String(value || "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function setStatus(message) {
  const status = $("#actionStatus");
  if (status) status.textContent = message;
}

function initEvents() {
  $$("button").forEach((button) => {
    if (!button.getAttribute("type")) button.setAttribute("type", "button");
  });

  $("#idPhotoInput").addEventListener("change", (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      state.idPhoto = reader.result;
      renderIdPhotoUpload();
      renderPreview();
      persist();
      setStatus("证件照已上传，并显示到简历预览顶部");
    };
    reader.readAsDataURL(file);
  });

  $("#removeIdPhoto").addEventListener("click", () => {
    state.idPhoto = "";
    $("#idPhotoInput").value = "";
    renderIdPhotoUpload();
    renderPreview();
    persist();
    setStatus("已移除证件照");
  });

  fields.forEach((field) => {
    $(`#${field}`).addEventListener("input", (event) => {
      state.resume[field] = event.target.value;
      analyzeMatch();
      renderPreview();
      renderAnalysis();
      persist();
      setStatus("已更新简历内容，匹配分析同步刷新");
    });
  });

  $$(".template-tab").forEach((button) => {
    button.addEventListener("click", () => {
      $$(".template-tab").forEach((item) => item.classList.remove("active"));
      button.classList.add("active");
      state.resume = { ...templates[button.dataset.template] };
      renderResumeForm();
      analyzeMatch();
      renderPreview();
      renderAnalysis();
      persist();
      setStatus(`已切换到「${button.textContent.trim()}」模板`);
    });
  });

  $$("[data-scroll-target]").forEach((button) => {
    button.addEventListener("click", () => {
      document.getElementById(button.dataset.scrollTarget).scrollIntoView({ behavior: "smooth" });
    });
  });

  $("#loadSampleJob").addEventListener("click", () => {
    $("#jobText").value = sampleJob;
    state.jobText = sampleJob;
    state.jobIntel = extractJobIntel(sampleJob);
    state.roleProfile = buildRoleProfile(sampleJob, state.selectedRole);
    analyzeMatch();
    renderAnalysis();
    persist();
    setStatus("已填入示例岗位，并完成技能与匹配分析");
  });

  $("#analyzeJob").addEventListener("click", () => {
    state.jobText = $("#jobText").value.trim();
    state.jobIntel = extractJobIntel(state.jobText);
    state.roleProfile = buildRoleProfile(state.jobText, state.selectedRole);
    analyzeMatch();
    renderAnalysis();
    persist();
    setStatus("已提取岗位关键要求，并刷新岗位技能画像");
  });

  $("#analyzeRole").addEventListener("click", () => {
    state.jobText = $("#jobText").value.trim();
    state.selectedRole = $("#roleSelect").value;
    state.jobIntel = extractJobIntel(state.jobText);
    state.roleProfile = buildRoleProfile(state.jobText, state.selectedRole);
    analyzeMatch();
    renderAnalysis();
    persist();
    setStatus("已生成岗位技能、发展方向和前景分析");
    document.getElementById("role-analysis").scrollIntoView({ behavior: "smooth" });
  });

  $("#roleSelect").addEventListener("change", (event) => {
    state.selectedRole = event.target.value;
    state.roleProfile = buildRoleProfile($("#jobText").value.trim() || state.jobText, state.selectedRole);
    renderRoleProfile();
    persist();
    setStatus("已按选择的岗位方向刷新分析");
  });

  $("#optimizeResume").addEventListener("click", () => {
    state.jobText = $("#jobText").value.trim();
    state.jobIntel = extractJobIntel(state.jobText);
    state.roleProfile = buildRoleProfile(state.jobText, state.selectedRole);
    analyzeMatch();
    renderAnalysis();
    persist();
    setStatus("已生成简历优化建议");
    document.getElementById("optimizer").scrollIntoView({ behavior: "smooth" });
  });

  $("#generateOptimizedResume").addEventListener("click", () => {
    generateOptimizedResume();
    renderAnalysis();
    setStatus("已生成优化版简历草稿，可应用到编辑区或保存为新版本");
    document.getElementById("optimizedDraftPanel").scrollIntoView({ behavior: "smooth" });
  });

  $("#applyOptimizedResume").addEventListener("click", () => {
    if (!state.optimizedResume) generateOptimizedResume();
    state.resume = { ...state.optimizedResume };
    analyzeMatch();
    renderResumeForm();
    renderPreview();
    renderAnalysis();
    persist();
    setStatus("已将优化版简历应用到编辑区");
  });

  $("#saveOptimizedVersion").addEventListener("click", () => {
    if (!state.optimizedResume) generateOptimizedResume();
    const baseName = state.resume.name.split("·")[0].trim() || "简历";
    const version = {
      id: crypto.randomUUID(),
      name: `${baseName} · 优化版简历`,
      createdAt: new Date().toISOString(),
      resume: { ...state.optimizedResume },
      idPhoto: state.idPhoto,
      jobText: state.jobText,
      jobIntel: { ...state.jobIntel },
      roleProfile: state.roleProfile,
      selectedRole: state.selectedRole,
      optimizedResume: state.optimizedResume,
      analysis: { ...state.analysis }
    };
    state.versions.unshift(version);
    renderVersions();
    persist();
    setStatus(`已保存「${version.name}」`);
  });

  $("#saveVersion").addEventListener("click", () => {
    const name = $("#versionName").value.trim() || `${state.resume.name.split("·")[0].trim()} · 定制简历`;
    const version = {
      id: crypto.randomUUID(),
      name,
      createdAt: new Date().toISOString(),
      resume: { ...state.resume },
      idPhoto: state.idPhoto,
      jobText: state.jobText,
      jobIntel: { ...state.jobIntel },
      roleProfile: state.roleProfile,
      selectedRole: state.selectedRole,
      optimizedResume: state.optimizedResume,
      analysis: { ...state.analysis }
    };
    state.versions.unshift(version);
    $("#versionName").value = "";
    renderVersions();
    persist();
    setStatus(`已保存版本「${name}」`);
  });

  $("#versionList").addEventListener("click", (event) => {
    const loadId = event.target.dataset.loadVersion;
    const deleteId = event.target.dataset.deleteVersion;
    if (loadId) {
      const version = state.versions.find((item) => item.id === loadId);
      if (!version) return;
      state.resume = { ...version.resume };
      state.idPhoto = version.idPhoto || "";
      state.jobText = version.jobText || "";
      state.jobIntel = version.jobIntel || extractJobIntel(state.jobText);
      state.selectedRole = version.selectedRole || "auto";
      state.roleProfile = version.roleProfile || buildRoleProfile(state.jobText, state.selectedRole);
      state.optimizedResume = version.optimizedResume || null;
      state.analysis = version.analysis || state.analysis;
      $("#jobText").value = state.jobText;
      $("#roleSelect").value = state.selectedRole;
      renderResumeForm();
      renderPreview();
      renderAnalysis();
      persist();
      setStatus(`已载入版本「${version.name}」`);
    }
    if (deleteId) {
      state.versions = state.versions.filter((item) => item.id !== deleteId);
      renderVersions();
      persist();
      setStatus("已删除该简历版本");
    }
  });

  $("#exportVersion").addEventListener("click", () => {
    const payload = JSON.stringify(state, null, 2);
    const blob = new Blob([payload], { type: "application/json;charset=utf-8" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `resumeiq-${new Date().toISOString().slice(0, 10)}.json`;
    link.click();
    URL.revokeObjectURL(link.href);
    setStatus("已导出当前工作台数据 JSON");
  });

  $("#printResume").addEventListener("click", () => {
    window.print();
    setStatus("已打开打印窗口，可选择另存为 PDF");
  });

  $("#clearData").addEventListener("click", () => {
    localStorage.removeItem("resumeiq-state");
    state.resume = { ...templates.tech };
    state.idPhoto = "";
    state.jobText = "";
    state.jobIntel = { keywords: [], skills: [], qualifications: [] };
    state.roleProfile = null;
    state.selectedRole = "auto";
    state.optimizedResume = null;
    state.analysis = { score: 72, matched: [], missing: [], suggestions: [] };
    state.versions = [];
    $("#jobText").value = "";
    $("#idPhotoInput").value = "";
    $("#roleSelect").value = "auto";
    renderResumeForm();
    renderPreview();
    renderAnalysis();
    renderVersions();
    renderOptimizedResume();
    setStatus("已清除本地保存的简历版本与岗位缓存");
  });

  $("#runQualityCheck").addEventListener("click", runQualityCheck);

  setupUpload();
}

function setupUpload() {
  const zone = $("#uploadZone");
  const input = $("#screenshotInput");
  const preview = $("#screenshotPreview");
  ["dragenter", "dragover"].forEach((eventName) => {
    zone.addEventListener(eventName, (event) => {
      event.preventDefault();
      zone.classList.add("dragover");
    });
  });
  ["dragleave", "drop"].forEach((eventName) => {
    zone.addEventListener(eventName, (event) => {
      event.preventDefault();
      zone.classList.remove("dragover");
    });
  });
  zone.addEventListener("drop", (event) => {
    const file = event.dataTransfer.files[0];
    if (file) handleImage(file);
  });
  input.addEventListener("change", () => {
    if (input.files[0]) handleImage(input.files[0]);
  });
  $("#runOcr").addEventListener("click", runOcr);

  function handleImage(file) {
    const url = URL.createObjectURL(file);
    preview.src = url;
    preview.hidden = false;
    preview.dataset.fileUrl = url;
    $("#ocrStatus").textContent = "截图已载入，可开始识别";
    setStatus("截图已载入，可以点击识别截图文字");
  }
}

async function runOcr() {
  const preview = $("#screenshotPreview");
  if (!preview.src) {
    $("#ocrStatus").textContent = "请先上传岗位截图";
    setStatus("请先上传岗位截图");
    return;
  }
  if (!window.Tesseract) {
    $("#ocrStatus").textContent = "OCR 脚本未加载，可直接粘贴岗位文本后分析";
    setStatus("OCR 脚本未加载，可粘贴岗位文本后点击分析");
    return;
  }
  $("#ocrStatus").textContent = "正在识别文字，请稍候";
  try {
    const result = await Tesseract.recognize(preview.src, "chi_sim+eng", {
      logger: (message) => {
        if (message.status === "recognizing text") {
          $("#ocrStatus").textContent = `正在识别文字 ${Math.round(message.progress * 100)}%`;
        }
      }
    });
    const text = result.data.text.trim();
    $("#jobText").value = text;
    state.jobText = text;
    state.jobIntel = extractJobIntel(text);
    state.roleProfile = buildRoleProfile(text, state.selectedRole);
    analyzeMatch();
    renderAnalysis();
    persist();
    $("#ocrStatus").textContent = text ? "识别完成，已提取岗位要求" : "未识别到清晰文字，请粘贴 JD 文本";
    setStatus(text ? "OCR 识别完成，岗位分析已刷新" : "未识别到清晰文字，请粘贴 JD 文本");
  } catch {
    $("#ocrStatus").textContent = "OCR 识别失败，请粘贴岗位文本后分析";
    setStatus("OCR 识别失败，请粘贴岗位文本后分析");
  }
}

function boot() {
  restore();
  state.selectedRole = state.selectedRole || "auto";
  renderResumeForm();
  $("#jobText").value = state.jobText || sampleJob;
  $("#roleSelect").value = state.selectedRole || "auto";
  if (!state.jobText) {
    state.jobText = sampleJob;
    state.jobIntel = extractJobIntel(sampleJob);
  }
  state.roleProfile = state.roleProfile || buildRoleProfile(state.jobText, state.selectedRole);
  analyzeMatch();
  renderPreview();
  renderAnalysis();
  renderVersions();
  renderOptimizedResume();
  initEvents();
}

boot();
