export interface ClientSoftware {
  slug: string;
  name: string;
  tagline: string;
  platforms: string[];
  coreEngine: string;
  protocols: string[];
  license: string;
  difficulty: '新手友好' | '中等' | '进阶技术向';
  officialUrl: string;
  hubUrl: string;
  tutorialUrl: string;
  highlights: string[];
  caution: string;
}

export const CLIENT_SOFTWARES: ClientSoftware[] = [
  {
    slug: 'clash-verge-rev',
    name: 'Clash Verge Rev',
    tagline: '基于 Tauri 与 Mihomo 内核的跨平台桌面图形客户端',
    platforms: ['Windows', 'macOS', 'Linux'],
    coreEngine: 'Mihomo (原 Clash Meta)',
    protocols: ['Shadowsocks', 'VMess', 'VLESS', 'Trojan', 'Hysteria2', 'TUIC', 'WireGuard'],
    license: '开源免费（GPL-3.0）',
    difficulty: '新手友好',
    officialUrl: 'https://github.com/clash-verge-rev/clash-verge-rev',
    hubUrl: '/clash-verge-rev/',
    tutorialUrl: '/guides/clash-verge-rev-rumen/',
    highlights: [
      '界面现代直观，内置系统代理开关与 TUN 虚拟网卡模式',
      '支持订阅一键导入、规则覆写（Merge / Script）与延迟测速',
      '社区维护活跃，兼容绝大多数机场的 Clash 订阅链接',
    ],
    caution: '请仅从官方 GitHub Releases 下载，警惕搜索引擎中的仿冒下载站。',
  },
  {
    slug: 'mihomo',
    name: 'Mihomo (原 Clash Meta)',
    tagline: '现代规则代理核心引擎，支持丰富新协议与高级路由分流',
    platforms: ['Windows', 'macOS', 'Linux', 'Android', '路由器'],
    coreEngine: 'Mihomo Core',
    protocols: ['VLESS Reality', 'Hysteria2', 'TUIC v5', 'Shadowsocks', 'Trojan', 'WireGuard'],
    license: '开源免费（GPL-3.0）',
    difficulty: '进阶技术向',
    officialUrl: 'https://github.com/MetaCubeX/mihomo',
    hubUrl: '/mihomo/',
    tutorialUrl: '/guides/mihomo-peizhi-zhinan/',
    highlights: [
      '作为底层内核驱动 Clash Verge Rev、FlClash、Clash Meta for Android 等图形端',
      '原生支持 Rule-Providers、GeoSite、Sniffer 域名嗅探与 Fake-IP',
      '适合路由器透明代理与精细化分流玩家',
    ],
    caution: '核心本身为命令行程序，普通桌面用户建议直接安装集成 Mihomo 的图形客户端。',
  },
  {
    slug: 'shadowrocket',
    name: 'Shadowrocket（小火箭）',
    tagline: 'iOS / iPadOS 平台普及度极高的轻量规则代理客户端',
    platforms: ['iOS', 'iPadOS', 'macOS (Apple Silicon)'],
    coreEngine: '自研轻量代理内核',
    protocols: ['Shadowsocks', 'VMess', 'VLESS', 'Trojan', 'Hysteria2', 'TUIC', 'WireGuard'],
    license: '付费买断（App Store 非国区约 $2.99）',
    difficulty: '新手友好',
    officialUrl: 'https://apps.apple.com/us/app/shadowrocket/id932747118',
    hubUrl: '/shadowrocket/',
    tutorialUrl: '/guides/shadowrocket-dingyue-jiaocheng/',
    highlights: [
      '支持扫码导入、URL Scheme 一键导入及机场订阅自动更新',
      '内存占用极低，适合长期后台挂载与按规则分流',
      '支持自定义模块、去广告规则与测速类型切换',
    ],
    caution: '仅在非中国大陆区 App Store 上架，请认准开发者名称，避免下载山寨应用。',
  },
  {
    slug: 'sing-box',
    name: 'sing-box',
    tagline: '新一代高性能通用代理平台，统一全平台内核与配置语法',
    platforms: ['Windows', 'macOS', 'Linux', 'Android', 'iOS', 'Apple TV'],
    coreEngine: 'sing-box Core',
    protocols: ['VLESS', 'VMess', 'Trojan', 'Shadowsocks', 'Hysteria2', 'TUIC', 'NaiveProxy', 'WireGuard'],
    license: '开源免费（GPL-3.0）',
    difficulty: '进阶技术向',
    officialUrl: 'https://sing-box.sagernet.org/',
    hubUrl: '/sing-box/',
    tutorialUrl: '/guides/sing-box-rumen/',
    highlights: [
      '单一内核原生覆盖桌面与移动端（SFA / SFI / SFM），规则引擎现代高效',
      '支持 JSON 结构化配置与新一代 Rule-Set 二进制规则集',
      '对新协议支持响应极快，适合长期技术演进',
    ],
    caution: '原生 JSON 配置门槛高于 Clash YAML，新手建议搭配支持 sing-box 订阅的图形客户端使用。',
  },
  {
    slug: 'flclash',
    name: 'FlClash',
    tagline: '基于 Flutter 与 Mihomo 的多平台统一界面代理客户端',
    platforms: ['Windows', 'macOS', 'Linux', 'Android'],
    coreEngine: 'Mihomo Core',
    protocols: ['Shadowsocks', 'VLESS', 'VMess', 'Trojan', 'Hysteria2', 'TUIC'],
    license: '开源免费（GPL-3.0）',
    difficulty: '新手友好',
    officialUrl: 'https://github.com/chen08209/FlClash',
    hubUrl: '/kehuduan/',
    tutorialUrl: '/guides/android-kehuduan-jiaocheng/',
    highlights: [
      '安卓与桌面端界面风格统一，上手学习成本低',
      '支持 WebDAV 配置同步与多订阅切换',
    ],
    caution: '请通过官方开源仓库获取安装包，核对发布版本签名。',
  },
  {
    slug: 'v2rayn',
    name: 'v2rayN',
    tagline: '老牌多内核桌面代理客户端，支持 Xray 与 sing-box 切换',
    platforms: ['Windows', 'Linux', 'macOS'],
    coreEngine: 'Xray-core / sing-box / Mihomo',
    protocols: ['VLESS Reality', 'VMess', 'Trojan', 'Shadowsocks', 'Hysteria2', 'WireGuard'],
    license: '开源免费（GPL-3.0）',
    difficulty: '中等',
    officialUrl: 'https://github.com/2dust/v2rayN',
    hubUrl: '/kehuduan/',
    tutorialUrl: '/guides/windows-kehuduan-jiaocheng/',
    highlights: [
      '自由切换 Xray 与 sing-box 内核，兼容单节点链接与订阅地址',
      '非常适合自建节点与多来源节点混合管理用户',
    ],
    caution: '界面偏工程化，初次配置系统代理与路由模式时需留意设置项。',
  },
];
