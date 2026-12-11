export interface NavChild {
  label: string;
  href: string;
  desc?: string;
  badge?: string;
}

export interface NavItem {
  code: string;
  label: string;
  href: string;
  columns?: number;
  children: NavChild[];
}

export const MAIN_NAV: NavItem[] = [
  {
    code: '01',
    label: '梯子推荐',
    href: '/tizi-tuijian/',
    columns: 2,
    children: [
      { label: '梯子排行榜', href: '/tizi-paihangbang/', desc: '2026 综合梯子与机场榜单' },
      { label: '综合推荐', href: '/tizi-tuijian/', desc: '梯子推荐总览与选购决策' },
      { label: '梯子选购', href: '/tizi-zhinan/', desc: '新手五步看懂线路与协议' },
      { label: '稳定梯子', href: '/guides/wending-tizi-tuijian/', desc: '晚高峰稳定与多入口评估' },
      { label: '便宜梯子', href: '/guides/pianyi-tizi-tuijian/', desc: '低预算入门与防跑路清单' },
    ],
  },
  {
    code: '02',
    label: '机场推荐',
    href: '/jichang-tuijian/',
    columns: 2,
    children: [
      { label: '机场排行榜', href: '/jichang-paihangbang/', desc: '12 家机场 8 大分类对比' },
      { label: '12家机场品牌库', href: '/brands/', desc: '完整机场品牌与 VPN 档案' },
      { label: '机场深度评测', href: '/jichang-pingce/', desc: '12 家机场独立深度评测' },
      { label: '套餐价格对比', href: '/jichang-taocan/', desc: '33 条月/季/年/一次性价目' },
      { label: 'IPLC机场', href: '/jichang-paihangbang/#iplc', desc: '全线 IPLC 专线机场聚合' },
      { label: 'IEPL机场', href: '/jichang-paihangbang/#iepl', desc: 'IEPL 企业级专线机场聚合' },
      { label: 'BGP机场', href: '/jichang-paihangbang/#bgp', desc: 'BGP 三网中转与混合专线' },
    ],
  },
  {
    code: '03',
    label: '机场品牌库',
    href: '/brands/',
    columns: 3,
    children: [
      { label: '01 边缘节点', href: '/airports/bianyuan-jiedian/', badge: '第一主推' },
      { label: '02 极连云', href: '/airports/jilianyun/', badge: '第二推荐' },
      { label: '03 光年梯', href: '/airports/guangnianti/', badge: '第三推荐' },
      { label: '04 速界', href: '/airports/sujie/', desc: 'IEPL 专线' },
      { label: '05 快狸', href: '/airports/kuaili/', desc: 'BGP + 专线' },
      { label: '06 可信云', href: '/airports/kexinyun/', desc: 'IEPL + VLESS' },
      { label: '07 云界线', href: '/airports/yunjiexian/', desc: 'IEPL 基础专线' },
      { label: '08 大佬云', href: '/airports/dalaoyun/', desc: '多线 IEPL' },
      { label: '09 环球梯', href: '/airports/huanqiuti/', desc: 'BGP + IEPL' },
      { label: '10 闪电鼠', href: '/airports/shandianshu/', desc: 'IEPL 双入口' },
      { label: '11 榴莲云', href: '/airports/liulianyun/', desc: 'IPLC / IEPL' },
      { label: '12 神行加速', href: '/airports/shenxingjiasu/', desc: 'IEPL 智能选路' },
    ],
  },
  {
    code: '04',
    label: 'VPN推荐',
    href: '/vpn-tuijian/',
    columns: 2,
    children: [
      { label: 'VPN排行榜', href: '/vpn-paihangbang/', desc: '开源透明度与协议核验榜' },
      { label: 'VPN品牌评测', href: '/vpn-pingce/', desc: 'Mullvad / Proton 深度资料' },
      { label: 'VPN对比', href: '/vpn-tuijian/#compare', desc: '商业 VPN 横向参数对照' },
      { label: 'VPN选择指南', href: '/guides/vpn-tuijian-yu-xuanze-zhinan/', desc: '商业 VPN 适用边界与退款' },
    ],
  },
  {
    code: '05',
    label: '软件与教程',
    href: '/tizi-ruanjian/',
    columns: 2,
    children: [
      { label: 'Clash Verge Rev', href: '/clash-verge-rev/', desc: '桌面端主流 Mihomo 客户端' },
      { label: 'Mihomo', href: '/mihomo/', desc: '核心配置语法与分流规则' },
      { label: 'Shadowrocket', href: '/shadowrocket/', desc: 'iOS 小火箭订阅与分流' },
      { label: 'sing-box', href: '/sing-box/', desc: '新一代全平台通用代理' },
      { label: 'Windows教程', href: '/guides/windows-kehuduan-jiaocheng/', desc: 'Win10/11 客户端安装配置' },
      { label: 'macOS教程', href: '/guides/macos-kehuduan-jiaocheng/', desc: 'Mac M 系列 / Intel 教程' },
      { label: 'Android教程', href: '/guides/android-kehuduan-jiaocheng/', desc: '安卓 FlClash / Clash Meta' },
      { label: 'iOS教程', href: '/guides/iphone-kehuduan-jiaocheng/', desc: 'iPhone 外区下载与配置' },
    ],
  },
  {
    code: '06',
    label: '技术与知识',
    href: '/wangluo-baike/',
    columns: 2,
    children: [
      { label: '网络技术百科', href: '/wangluo-baike/', desc: '核心代理概念与原理词典' },
      { label: '代理协议', href: '/knowledge/daili-xieyi-jichu/', desc: 'SS / Trojan / VLESS / Hysteria2' },
      { label: '线路介绍', href: '/knowledge/iplc-yu-iepl-qubie/', desc: '直连、BGP 中转与 IPLC/IEPL' },
      { label: '故障排查', href: '/guzhang-paicha/', desc: '节点超时、订阅报错与排错' },
      { label: 'AI网络指南', href: '/ai-wangluo/', desc: 'ChatGPT / Gemini / Claude 配置' },
    ],
  },
];

export const FOOTER_COLUMNS = {
  explore: [
    { label: '梯子排行榜', href: '/tizi-paihangbang/' },
    { label: '机场推荐专区', href: '/jichang-tuijian/' },
    { label: '12家机场品牌库', href: '/brands/' },
    { label: '33条套餐对比', href: '/jichang-taocan/' },
    { label: 'VPN推荐专区', href: '/vpn-tuijian/' },
    { label: '梯子软件推荐', href: '/tizi-ruanjian/' },
  ],
  knowledge: [
    { label: '边缘节点深度评测', href: '/airports/bianyuan-jiedian/' },
    { label: '极连云深度评测', href: '/airports/jilianyun/' },
    { label: '光年梯深度评测', href: '/airports/guangnianti/' },
    { label: '客户端使用教程', href: '/jiaocheng/' },
    { label: '网络技术百科', href: '/wangluo-baike/' },
    { label: '故障排查与 AI 指南', href: '/guzhang-paicha/' },
  ],
  trust: [
    { label: '关于爬梯子 PATIZI', href: '/about/' },
    { label: '推荐方法与评测标准', href: '/methodology/' },
    { label: '数据来源与更新记录', href: '/changelog/' },
    { label: '纠错与反馈', href: '/feedback/' },
    { label: '隐私政策', href: '/privacy/' },
    { label: '服务条款与免责声明', href: '/terms/' },
  ],
};
