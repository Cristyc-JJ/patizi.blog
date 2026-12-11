export interface EvalDimension {
  key: string;
  name: string;
  weight: string;
  whatWeCheck: string;
  evidenceRequired: string;
}

export const EVALUATION_DIMENSIONS: EvalDimension[] = [
  {
    key: 'stability',
    name: '稳定性与可用率',
    weight: '25%',
    whatWeCheck: '工作日晚高峰（20:00–23:30）连续连通率、断流恢复速度、节点波动记录。',
    evidenceRequired: '需多时段实测日志支撑；无实测数据时标记为「待实测核验」，不打分。',
  },
  {
    key: 'speed',
    name: '网络速度与延迟',
    weight: '20%',
    whatWeCheck: '国内主流运营商（电信/联通/移动）对常用地区节点的延迟、吞吐与抖动表现。',
    evidenceRequired: '必须标注测试宽带、测试时间与测试节点，禁止使用模糊「极速」描述替代。',
  },
  {
    key: 'route',
    name: '线路结构与抗干扰',
    weight: '15%',
    whatWeCheck: '直连、公网中转或 IPLC/IEPL 专线结构，入口冗余数量及协议更新能力。',
    evidenceRequired: '区分服务商宣称与技术核验结果，不把宣传语写成已验证事实。',
  },
  {
    key: 'value',
    name: '性价比与计费透明度',
    weight: '15%',
    whatWeCheck: '月付入门门槛、流量倍率明细、折算每 GB 实际成本及续费是否涨价。',
    evidenceRequired: '核对官网实时套餐页，记录核对日期。',
  },
  {
    key: 'client',
    name: '客户端兼容性',
    weight: '10%',
    whatWeCheck: '对 Clash Verge Rev / Mihomo / Shadowrocket / sing-box 等主流客户端的适配程度。',
    evidenceRequired: '核对官方订阅格式支持列表与导入便捷度。',
  },
  {
    key: 'limits',
    name: '使用限制与风控表现',
    weight: '5%',
    whatWeCheck: '同时在线设备/IP 限制、审计规则、AI 工具（ChatGPT/Gemini）与流媒体常见可用性。',
    evidenceRequired: '以公开服务条款与实际核对为准，明确标注解锁状态可能随时变动。',
  },
  {
    key: 'support',
    name: '售后与文档支持',
    weight: '5%',
    whatWeCheck: '工单响应通道、节点状态页、客户端配置文档完整度与公告透明度。',
    evidenceRequired: '核查官网帮助中心与状态通知机制。',
  },
  {
    key: 'refund',
    name: '退款政策与试错成本',
    weight: '5%',
    whatWeCheck: '是否支持短周期月付/试用包、退款条件是否明确透明。',
    evidenceRequired: '逐条核对官方服务条款（ToS）。',
  },
];

export const EVIDENCE_TIERS = [
  {
    level: 'L1 官方公开资料',
    badge: 'badge-neutral',
    desc: '摘录自品牌官网、开源仓库或公开条款，仅代表官方声明，不代表本站实测背书。',
  },
  {
    level: 'L2 编辑部人工核对',
    badge: 'badge-sky',
    desc: '编辑部已核对官网定价页、客户端版本、协议文档与退款规则，并注明核对日期。',
  },
  {
    level: 'L3 独立环境实测',
    badge: 'badge-emerald',
    desc: '在公开测试环境、测试时间与运营商条件下完成的真实连通性与速度记录（首期尚未引入虚假分数）。',
  },
  {
    level: 'L4 编辑部独立分析',
    badge: 'badge-orange',
    desc: '基于网络技术原理与公开资料进行的优缺点拆解与适用人群建议。',
  },
];

export const CHANGELOG_ENTRIES = [
  {
    date: '2026-12-08',
    version: 'V2.0 (Phase 02)',
    category: '品牌数据库升级',
    summary: '完成 12 家机场品牌统一数据库（src/data/airports.ts）导入：本地化 12 枚真实 WebP Logo、录入 33 条公开套餐记录、生成 12 个独立 /airports/[slug]/ 品牌评测页，并升级首页三大主推、8 分类机场排行与无横向滚动套餐对比矩阵。',
  },
  {
    date: '2026-12-08',
    version: 'V1.0',
    category: '平台启动',
    summary: '爬梯子 PATIZI（patizi.blog）第一阶段门户上线：完成 6 大核心导航、公开评测方法论、结构化品牌数据库（VPN 公开资料 + 机场线路基准模型）、6 款主流客户端档案、200+ 搜索意图关键词矩阵与 40 篇知识/教程/排查文章矩阵。',
  },
  {
    date: '2026-12-08',
    version: 'V1.0-DATA',
    category: '数据透明声明',
    summary: '严格执行零伪造原则：尚未完成本地多运营商长周期实测的商业机场品牌暂不发布虚假排名与虚构测速成绩，先行提供客观线路基准与选购核验清单。',
  },
];
