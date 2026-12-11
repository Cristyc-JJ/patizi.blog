export type BrandType = 'airport' | 'vpn';

export type VerificationLevel =
  | 'official-docs'
  | 'editorial-verified'
  | 'lab-tested'
  | 'benchmark-template';

export interface BrandPlan {
  name: string;
  price: string;
  traffic: string;
  cycle: string;
  pricePerGB: string;
}

export interface BrandItem {
  slug: string;
  name: string;
  englishName: string;
  type: BrandType;
  isBenchmark?: boolean;
  logoText: string;
  logoColor: string;
  officialUrl: string;
  summary: string;
  verificationLevel: VerificationLevel;
  verificationLabel: string;
  testStatus: string;
  plans: BrandPlan[];
  lineType: string;
  protocols: string[];
  devices: string[];
  deviceLimit: string;
  promoInfo: string;
  refundPolicy: string;
  dataSource: string;
  verifiedAt: string;
  reviewSlug?: string;
  pros: string[];
  limitations: string[];
  suitableFor: string[];
}

export const VPN_BRANDS: BrandItem[] = [
  {
    slug: 'mullvad-vpn',
    name: 'Mullvad VPN',
    englishName: 'Mullvad',
    type: 'vpn',
    logoText: 'MV',
    logoColor: '#1E3A5F',
    officialUrl: 'https://mullvad.net/',
    summary:
      '总部位于瑞典的隐私导向型商业 VPN，以匿名数字账号、统一固定月费（无续费涨价套路）及定期公开第三方安全审计著称。',
    verificationLevel: 'official-docs',
    verificationLabel: '官方公开资料核对',
    testStatus: '未包含中国大陆本地测速，仅整理公开技术规格与政策',
    plans: [
      {
        name: '统一标准订阅',
        price: '€5 / 月（以官网实时汇率为准）',
        traffic: '不限流量（官方说明）',
        cycle: '月付 / 按月充值',
        pricePerGB: '不限流量计费',
      },
    ],
    lineType: '商业 VPN 节点网络（支持 WireGuard 多跳与 DAITA 流量分析防护）',
    protocols: ['WireGuard', 'OpenVPN（计划逐步由 WireGuard 替代）'],
    devices: ['Windows', 'macOS', 'Linux', 'Android', 'iOS'],
    deviceLimit: '官方标注最多 5 台设备',
    promoInfo: '官方长期实行统一固定价格，通常不设促销折扣',
    refundPolicy: '官方提供 30 天退款政策（现金支付方式除外，以官网条款为准）',
    dataSource: 'Mullvad 官方网站公开文档与隐私政策',
    verifiedAt: '2026-12-08',
    reviewSlug: '/reviews/mullvad-vpn-ziliao-pingce/',
    pros: [
      '无需邮箱即可生成随机数字账号，隐私架构透明',
      '客户端开源且多次公开第三方安全审计报告',
      '统一月费无长周期绑定套路，适合短期按需使用',
    ],
    limitations: [
      '在中国大陆复杂网络环境下直连可用性受运营商封锁策略影响，需自行验证混淆配置',
      '并非以流媒体区域解锁为核心卖点',
    ],
    suitableFor: ['重视隐私透明度与开源客户端的用户', '海外办公与公共 Wi-Fi 安全加密'],
  },
  {
    slug: 'proton-vpn',
    name: 'Proton VPN',
    englishName: 'Proton',
    type: 'vpn',
    logoText: 'PV',
    logoColor: '#4F46E5',
    officialUrl: 'https://protonvpn.com/',
    summary:
      '由瑞士 Proton 团队推出的跨平台 VPN，提供公开透明的免费层级与付费 Plus 套餐，客户端全面开源并支持 Stealth 混淆协议。',
    verificationLevel: 'official-docs',
    verificationLabel: '官方公开资料核对',
    testStatus: '未包含中国大陆本地测速，仅整理公开技术规格与政策',
    plans: [
      {
        name: 'Free 免费版',
        price: '免费（功能与节点受限）',
        traffic: '官方标注不限流量',
        cycle: '免费层级',
        pricePerGB: '免费层级',
      },
      {
        name: 'VPN Plus',
        price: '以官网实时月付/年付报价为准',
        traffic: '不限流量',
        cycle: '月付 / 年付 / 两年付',
        pricePerGB: '不限流量计费',
      },
    ],
    lineType: '瑞士隐私管辖区商业 VPN 网络，支持 Secure Core 多跳与 Stealth 协议',
    protocols: ['WireGuard', 'OpenVPN', 'Stealth'],
    devices: ['Windows', 'macOS', 'Linux', 'Android', 'iOS', '浏览器扩展'],
    deviceLimit: 'Free 版 1 台 / Plus 版最多 10 台（以官网最新说明为准）',
    promoInfo: '长周期订阅通常较月付有折扣，以官网实时页面为准',
    refundPolicy: '官方标注提供 30 天退款保障（具体渠道条款以官网为准）',
    dataSource: 'Proton VPN 官方网站公开说明',
    verifiedAt: '2026-12-08',
    reviewSlug: '/reviews/proton-vpn-ziliao-pingce/',
    pros: [
      '客户端开源，提供无广告的公开免费体验层级',
      '支持 Stealth 混淆协议与 NetShield 广告/追踪拦截',
      '覆盖桌面与移动全平台，生态成熟',
    ],
    limitations: [
      '国内环境注册与下载官网可能受限，需注意获取渠道安全',
      '不同地区运营商对 Stealth / WireGuard 的连通表现差异较大，未做本地实测不做保证',
    ],
    suitableFor: ['寻找正规大厂开源 VPN 的用户', '需要多平台一键客户端与多设备覆盖的场景'],
  },
  {
    slug: 'ivpn',
    name: 'IVPN',
    englishName: 'IVPN',
    type: 'vpn',
    logoText: 'IV',
    logoColor: '#0F766E',
    officialUrl: 'https://www.ivpn.net/',
    summary:
      '主打极简透明与无追踪承诺的商业 VPN，提供 Standard 与 Pro 两档方案，支持短周期（周付/月付）购买与 WireGuard 多跳。',
    verificationLevel: 'official-docs',
    verificationLabel: '官方公开资料核对',
    testStatus: '未包含中国大陆本地测速，仅整理公开技术规格与政策',
    plans: [
      {
        name: 'IVPN Standard',
        price: '以官网实时定价为准（支持周付/月付/年付）',
        traffic: '不限流量',
        cycle: '周付 / 月付 / 年付',
        pricePerGB: '不限流量计费',
      },
      {
        name: 'IVPN Pro',
        price: '以官网实时定价为准（含多跳与更多设备）',
        traffic: '不限流量',
        cycle: '周付 / 月付 / 年付',
        pricePerGB: '不限流量计费',
      },
    ],
    lineType: '商业隐私 VPN 网络（Pro 档支持 Multi-hop 多跳路由）',
    protocols: ['WireGuard', 'OpenVPN'],
    devices: ['Windows', 'macOS', 'Linux', 'Android', 'iOS'],
    deviceLimit: 'Standard 2 台 / Pro 7 台（以官网最新说明为准）',
    promoInfo: '支持低门槛短期周付试错',
    refundPolicy: '官方标注 30 天退款保障（详见官网条款）',
    dataSource: 'IVPN 官方网站公开文档',
    verifiedAt: '2026-12-08',
    pros: [
      '官网明确披露技术局限，不夸大匿名承诺',
      '提供周付选项，试错成本低',
      '开源客户端与公开审计报告齐全',
    ],
    limitations: [
      '节点规模较头部商业 VPN 小',
      '不针对流媒体区域解锁优化，国内直连需实测确认',
    ],
    suitableFor: ['看重透明度与短期灵活付费的技术用户'],
  },
  {
    slug: 'cloudflare-warp',
    name: 'Cloudflare WARP',
    englishName: 'WARP',
    type: 'vpn',
    logoText: 'CF',
    logoColor: '#EA580C',
    officialUrl: 'https://one.one.one.one/',
    summary:
      '由 Cloudflare 提供的现代网络加密与路由优化工具，基于 WireGuard / MASQUE 架构，侧重加密最后一公里链路而非传统区域切换 VPN。',
    verificationLevel: 'official-docs',
    verificationLabel: '官方公开资料核对',
    testStatus: '公开技术文档核对（非传统翻墙解锁工具）',
    plans: [
      {
        name: 'WARP 基础免费版',
        price: '免费',
        traffic: '免费使用',
        cycle: '免费',
        pricePerGB: '免费',
      },
      {
        name: 'WARP+',
        price: '以移动端应用内实时定价为准',
        traffic: '基于 Argo 路由优化',
        cycle: '月付',
        pricePerGB: '不按单 GB 计费',
      },
    ],
    lineType: 'Cloudflare 全球边缘 Anycast 网络',
    protocols: ['WireGuard (BoringTun)', 'MASQUE'],
    devices: ['Windows', 'macOS', 'Linux', 'Android', 'iOS'],
    deviceLimit: '支持多端登录（Zero Trust / 1.1.1.1 客户端）',
    promoInfo: '基础版免费',
    refundPolicy: '应用商店订阅遵循对应平台退款规则',
    dataSource: 'Cloudflare 官方技术文档',
    verifiedAt: '2026-12-08',
    pros: [
      '大厂基础设施背书，基础加密完全免费',
      '常被技术用户用于配合代理链作为出口补充或公共 Wi-Fi 加密',
    ],
    limitations: [
      '不能自由选择国家/地区出口，并非传统意义上的翻墙 VPN',
      '中国大陆部分运营商网络下默认 Endpoint 可能无法直接握手',
    ],
    suitableFor: ['公共 Wi-Fi 流量加密', '作为进阶网络代理架构中的辅助出口'],
  },
];

export const AIRPORT_BRANDS: BrandItem[] = [
  {
    slug: 'airport-iplc-iepl-benchmark',
    name: 'IPLC / IEPL 专线型机场（基准档案）',
    englishName: 'IPLC / IEPL Benchmark',
    type: 'airport',
    isBenchmark: true,
    logoText: '专线',
    logoColor: '#F05A22',
    officialUrl: '/methodology/',
    summary:
      '【爬梯子线路基准模型，非具体商业品牌】用于说明 IPLC/IEPL 跨境专线机场的典型架构特征、成本构成与核验要点。具体商业机场品牌将在完成独立核验后逐一上架。',
    verificationLevel: 'benchmark-template',
    verificationLabel: '线路基准模型（待品牌核验上架）',
    testStatus: '基准参考模板：爬梯子拒绝在未独立核验前编造机场测速与排名',
    plans: [
      {
        name: '常见月付档位特征',
        price: '价格通常高于直连/普通中转（以实测核验品牌官网为准）',
        traffic: '常见 100GB–300GB / 月',
        cycle: '月付 / 季付 / 年付',
        pricePerGB: '按「套餐价 ÷ (标称流量 ÷ 实际倍率)」核验',
      },
    ],
    lineType: '国内入口 + 跨境内网专线（IPLC/IEPL）+ 海外落地节点',
    protocols: ['Shadowsocks', 'Trojan', 'VLESS', 'Clash / Mihomo 订阅', 'sing-box'],
    devices: ['Windows', 'macOS', 'Android', 'iOS', 'Linux', '路由器'],
    deviceLimit: '视具体服务商而定（需核查同时在线 IP 数限制）',
    promoInfo: '不采信夸张永久折扣宣传，优先核对月付试错门槛',
    refundPolicy: '多数机场不支持无条件退款，选购前必须先核对服务条款',
    dataSource: '爬梯子 PATIZI 编辑部网络架构研究资料',
    verifiedAt: '2026-12-08',
    reviewSlug: '/knowledge/iplc-yu-iepl-qubie/',
    pros: [
      '跨境段不经过拥堵公网国际出口，晚高峰丢包率通常更低',
      '适合对延迟与连接稳定度要求较高的 AI 工具、远程办公与高频浏览',
    ],
    limitations: [
      '专线带宽成本高，需警惕低价却宣称「全专线不限速」的虚假宣传',
      '仍需关注落地 IP 质量（是否容易触发 AI 风控或验证码）',
    ],
    suitableFor: ['晚高峰高频使用者', 'ChatGPT / Gemini 与日常办公主力需求'],
  },
  {
    slug: 'airport-transit-balanced-benchmark',
    name: '公网中转均衡型机场（基准档案）',
    englishName: 'Public Transit Benchmark',
    type: 'airport',
    isBenchmark: true,
    logoText: '中转',
    logoColor: '#0EA5E9',
    officialUrl: '/methodology/',
    summary:
      '【爬梯子线路基准模型，非具体商业品牌】通过国内 BGP 入口转发至海外优化线路（如 CN2 GIA / CMI / 9929 等），在成本与日常体验之间寻求平衡。',
    verificationLevel: 'benchmark-template',
    verificationLabel: '线路基准模型（待品牌核验上架）',
    testStatus: '基准参考模板：具体商业品牌将按核验队列逐步公开',
    plans: [
      {
        name: '常见均衡月付特征',
        price: '中等预算区间（以核验后实际品牌官网为准）',
        traffic: '常见 100GB–500GB / 月',
        cycle: '月付 / 季付 / 年付 / 按量不限时',
        pricePerGB: '需同时核验 1x 与高倍率节点占比',
      },
    ],
    lineType: '国内多线 BGP 入口 + 优化公网跨境链路 + 多地区落地',
    protocols: ['Shadowsocks', 'Trojan', 'VMess', 'Hysteria2', 'Mihomo / sing-box'],
    devices: ['Windows', 'macOS', 'Android', 'iOS', 'Linux'],
    deviceLimit: '核验项：是否限制在线设备数或仅限制并发 IP 数',
    promoInfo: '优先建议先月付 1 个月实测所在地区运营商表现',
    refundPolicy: '核验项：是否提供试用流量包或短周期退款规则',
    dataSource: '爬梯子 PATIZI 编辑部网络架构研究资料',
    verifiedAt: '2026-12-08',
    reviewSlug: '/jichang-taocan/',
    pros: [
      '相比纯专线价格更有弹性，大流量档位每 GB 成本更易控制',
      '适配电信、联通、移动不同宽带时通常具备多入口容灾能力',
    ],
    limitations: [
      '极端晚高峰或国际出口波动期，稳定性弱于高质量专线',
      '不同运营商（电信/联通/移动）实际体感差异明显',
    ],
    suitableFor: ['注重性价比的日常浏览、YouTube 观看与多设备用户'],
  },
  {
    slug: 'airport-direct-entry-benchmark',
    name: '直连入门型机场（基准档案）',
    englishName: 'Direct Route Benchmark',
    type: 'airport',
    isBenchmark: true,
    logoText: '直连',
    logoColor: '#06B6D4',
    officialUrl: '/methodology/',
    summary:
      '【爬梯子线路基准模型，非具体商业品牌】用户设备直接连接海外落地服务器，成本最低，常作为低预算入门或主力线路之外的备用订阅。',
    verificationLevel: 'benchmark-template',
    verificationLabel: '线路基准模型（待品牌核验上架）',
    testStatus: '基准参考模板：重点提示晚高峰波动与封锁风险',
    plans: [
      {
        name: '常见低价/按量特征',
        price: '入门低价档位（以核验后实际品牌官网为准）',
        traffic: '常见 50GB–200GB 或按量包',
        cycle: '月付 / 按量不限时',
        pricePerGB: '单价偏低，但需关注实际可用率',
      },
    ],
    lineType: '本地宽带直连海外服务器（部分配合 Hysteria2 / VLESS Reality）',
    protocols: ['VLESS Reality', 'Hysteria2', 'Shadowsocks', 'Trojan'],
    devices: ['Windows', 'macOS', 'Android', 'iOS', 'Linux'],
    deviceLimit: '常见不限设备数或宽松并发策略',
    promoInfo: '切勿因超低年付价格一次性投入大额费用',
    refundPolicy: '低价套餐通常不支持退款，务必先小额月付测试',
    dataSource: '爬梯子 PATIZI 编辑部网络架构研究资料',
    verifiedAt: '2026-12-08',
    reviewSlug: '/guides/pianyi-tizi-tuijian/',
    pros: [
      '入门门槛低，适合轻度查阅资料或作为第二条备用订阅',
      '搭配 Hysteria2 等拥塞控制协议在非高峰期仍有不错速度',
    ],
    limitations: [
      '晚高峰跨境公网拥堵时易出现高延迟、丢包甚至断连',
      '遇到运营商 QoS 或敏感时期稳定性波动较大',
    ],
    suitableFor: ['轻度查阅文档、作为主力线路外的低成本备用订阅'],
  },
];

export const ALL_BRANDS: BrandItem[] = [...VPN_BRANDS, ...AIRPORT_BRANDS];

export function getBrandBySlug(slug: string): BrandItem | undefined {
  return ALL_BRANDS.find((b) => b.slug === slug);
}
