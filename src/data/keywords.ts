export interface KeywordGroup {
  code: string;
  name: string;
  intent: string;
  priority?: 'P0 核心商业' | 'P1 品牌与产品' | 'P2 工具与教程' | 'P3 辅助增长';
  primaryUrl: string;
  pageType: string;
  internalEntry: string;
  keywords: string[];
}

/**
 * 爬梯子 PATIZI 300+ 搜索意图关键词矩阵（Phase 03 升级版）
 * 说明：仅整理真实搜索意图与 URL 映射，不编造搜索量或关键词难度（KD）。
 */
export const KEYWORD_MATRIX: KeywordGroup[] = [
  {
    code: 'A',
    name: '梯子推荐核心关键词',
    intent: '综合选购与榜单对比',
    primaryUrl: '/tizi-tuijian/',
    pageType: '核心支柱专题 / 排行榜',
    internalEntry: '首页 Hero + 顶部导航 01',
    keywords: [
      '梯子推荐', '梯子排行榜', '梯子哪个好', '好用的梯子', '稳定梯子推荐', '便宜梯子推荐',
      '梯子怎么选', '梯子推荐2026', '梯子软件推荐', '梯子工具推荐', '梯子品牌对比', '梯子使用指南',
      '中文梯子推荐', '国内好用的梯子', '靠谱梯子推荐', '高速梯子推荐', '长期稳定梯子', '不限速梯子',
      '电脑梯子推荐', '手机梯子推荐', '新手梯子推荐', '学生党梯子推荐', '付费梯子推荐', '按量梯子推荐',
      '梯子是什么意思', '科学上网梯子推荐', '梯子选购标准', '梯子评测2026', '梯子避坑指南', '梯子备用方案',
    ],
  },
  {
    code: 'B',
    name: '机场推荐关键词',
    intent: '代理订阅服务选购与价格对比',
    primaryUrl: '/jichang-tuijian/',
    pageType: '机场专题 / 套餐对比 / 品牌库',
    internalEntry: '顶部导航 02 + 首页机场专区',
    keywords: [
      '机场推荐', '机场排行榜', '机场评测', '机场套餐', '机场价格', '机场对比',
      '机场哪个好', '稳定机场推荐', '性价比机场推荐', '便宜机场推荐', '月付机场推荐', '年付机场推荐',
      'IPLC机场', 'IEPL机场', '机场节点', '机场流量倍率', '不限时机场', '按量计费机场',
      '中转机场推荐', '直连机场推荐', '小众稳定机场', '老牌机场怎么选', '机场订阅怎么买', '机场每GB单价',
      '机场跑路防范', '机场退款政策', '晚高峰稳定机场', '多设备机场推荐', '机场协议怎么选', '机场入口中转原理',
    ],
  },
  {
    code: 'C',
    name: 'VPN 推荐关键词',
    intent: '一键式商业 VPN 选择与对比',
    primaryUrl: '/vpn-tuijian/',
    pageType: 'VPN 专题 / 排行榜 / 评测',
    internalEntry: '顶部导航 03 + 首页 VPN 专区',
    keywords: [
      'VPN推荐', 'VPN排行榜', 'VPN哪个好', 'VPN软件推荐', 'VPN价格', 'VPN对比',
      '免费VPN', 'VPN和机场区别', '手机VPN推荐', '电脑VPN推荐', '开源VPN推荐', '隐私VPN推荐',
      'Mullvad VPN评测', 'Proton VPN评测', 'IVPN评测', 'Cloudflare WARP教程', '安全VPN推荐', '无日志VPN',
      'WireGuard VPN', '混淆协议VPN', '支持退款的VPN', '多设备VPN推荐', '海外办公VPN', 'Windows VPN推荐',
      'Mac VPN推荐', 'iPhone VPN推荐', 'Android VPN推荐', '免费VPN安全吗', 'VPN怎么选', 'VPN推荐2026',
    ],
  },
  {
    code: 'D',
    name: '梯子软件与客户端关键词',
    intent: '代理客户端下载与平台选型',
    primaryUrl: '/tizi-ruanjian/',
    pageType: '软件客户端中心 / 单软件专题',
    internalEntry: '顶部导航 04 + 首页软件推荐',
    keywords: [
      '梯子软件推荐', 'Clash Verge Rev', 'Mihomo', 'Shadowrocket', 'sing-box', 'V2Ray客户端',
      'Windows梯子软件', 'iPhone梯子软件', 'Android梯子软件', 'Mac梯子软件', 'Linux梯子软件', 'FlClash',
      'v2rayN教程', 'Clash Meta客户端', '小火箭下载', 'Clash Verge Rev下载', 'sing-box客户端', '开源代理客户端',
      '电脑代理软件', '手机代理软件', 'iOS代理软件', '安卓代理软件', 'macOS代理软件', 'Clash替代软件',
      '支持Hysteria2的客户端', '支持VLESS的客户端', '路由器代理客户端', '梯子客户端对比', '代理软件怎么选', 'Mihomo内核客户端',
    ],
  },
  {
    code: 'E',
    name: '教程与配置关键词',
    intent: '安装、订阅导入与规则配置实操',
    primaryUrl: '/jiaocheng/',
    pageType: '教程中心 / 分步指南',
    internalEntry: '顶部导航 05 + 首页设备指南',
    keywords: [
      '梯子怎么下载', '梯子怎么安装', '机场订阅怎么导入', 'Clash Verge Rev订阅教程', 'Shadowrocket订阅教程', 'Mihomo配置教程',
      'TUN模式教程', '代理规则教程', '系统代理教程', 'DNS配置教程', 'Clash Verge Rev入门', 'Clash Verge Rev规则模式',
      'Shadowrocket规则设置', 'sing-box入门教程', 'Windows客户端教程', 'macOS客户端教程', 'Android客户端教程', 'iPhone客户端教程',
      'Clash分流配置', 'Fake-IP是什么', '代理规则覆写', '外区Apple ID下载小火箭', '订阅自动更新设置', '全局模式和规则模式区别',
      '代理测速怎么看', 'URL Test延迟测试', '局域网共享代理', '多订阅合并管理', '客户端开机自启', '代理端口配置',
    ],
  },
  {
    code: 'F',
    name: '网络故障排查关键词',
    intent: '断连、超时、报错与卡顿排错',
    primaryUrl: '/guzhang-paicha/',
    pageType: '故障排查中心 / 排错文章',
    internalEntry: '顶部导航 06 + 首页故障专题',
    keywords: [
      '梯子连接失败', '梯子节点超时', '机场订阅失败', '梯子突然不能用了', 'Clash Verge Rev无法连接', '节点延迟高',
      '网络丢包', 'DNS解析失败', 'TUN无法启动', '晚高峰卡顿', '系统代理关闭后断网', '订阅更新报错',
      '节点全部超时怎么办', 'Clash服务模式安装失败', '代理端口被占用', '浏览器无法访问外网', 'Telegram连不上代理', '客户端冲突排查',
      '代理规则失效', 'DNS泄露怎么查', 'HTTPS证书报错', 'IPv6导致分流失效', '系统时间不同步导致断连', '路由器代理冲突',
      '手机锁屏断连', 'WiFi正常流量不能用', '节点测速有延迟但打不开网页', '订阅链接被墙怎么办', '机场节点全红排查', '代理重启无效解决',
    ],
  },
  {
    code: 'G',
    name: 'AI、流媒体与多场景关键词',
    intent: '特定应用与多设备网络优化',
    primaryUrl: '/ai-wangluo/',
    pageType: '场景专题 / 百科指南',
    internalEntry: '顶部导航 05 + 首页场景区',
    keywords: [
      'ChatGPT梯子', 'Gemini梯子', 'AI工具网络配置', 'YouTube网络使用指南', 'Netflix网络使用指南', 'Telegram连接问题',
      '手机梯子', '电脑梯子', '多设备网络代理', 'ChatGPT打不开排查', 'Gemini地区不支持解决', 'Claude网络配置',
      'AI工具IP纯净度', 'Netflix非自制剧解锁', 'Disney+网络配置', 'YouTube 4K缓冲慢', '开发者终端代理配置', 'Git代理配置',
      '家庭多设备共用梯子', '平板电脑梯子配置', '双平台同步订阅', '远程办公网络工具', '跨境电商网络区分', '学术科研网络工具',
      '低延迟节点选择', '不同场景梯子推荐', '节点地区怎么选', '香港节点和新加坡节点区别', '日本节点和美国节点区别', '原生IP和广播IP区别',
    ],
  },
  {
    code: 'H',
    name: '12 家机场品牌核心词矩阵（边缘节点 / 极连云 / 光年梯等）',
    intent: '品牌直达、套餐价格、评测与优惠码核对',
    priority: 'P0 核心商业',
    primaryUrl: '/brands/',
    pageType: '品牌详情页 / 深度评测 / 套餐对比',
    internalEntry: '顶部导航 03 机场品牌库 + 首页三大主推',
    keywords: [
      '边缘节点', 'EdgeNova', '边缘节点机场', '边缘节点评测', '边缘节点套餐', '边缘节点价格', '边缘节点优惠码', '边缘节点怎么样',
      '极连云', 'JiLianYun', '极连云机场', '极连云评测', '极连云套餐', '极连云价格', '极连云优惠码', '极连云不限时套餐',
      '光年梯', 'Lightyear', '光年梯机场', '光年梯评测', '光年梯套餐', '光年梯价格', '光年梯优惠码', '光年梯独享专线',
      '速界', 'SpeedWorld', '速界机场', '速界评测', '速界套餐', '速界价格', '速界优惠码', '速界IEPL专线',
      '快狸', 'KuaiLi', '快狸机场', '快狸评测', '快狸套餐', '快狸价格', '快狸优惠码', '快狸月猩小包',
      '可信云', 'Kosing Cloud', '可信云机场', '可信云评测', '可信云套餐', '可信云价格', '可信云优惠码', '可信云小流量包',
      '云界线', 'YunJieXian', '云界线机场', '云界线评测', '云界线套餐', '云界线价格', '云界线优惠码', '云界线IEPL',
      '大佬云', 'DaLaoYun', '大佬云机场', '大佬云评测', '大佬云套餐', '大佬云价格', '大佬云优惠码', '大佬云多线IEPL',
      '环球梯', 'HuanQiuTi', '环球梯机场', '环球梯评测', '环球梯套餐', '环球梯价格', '环球梯优惠码', '环球梯BGP中转',
      '闪电鼠', 'ShanDianShu', '闪电鼠机场', '闪电鼠评测', '闪电鼠套餐', '闪电鼠价格', '闪电鼠优惠码', '闪电鼠双入口专线',
      '榴莲云', 'LiuLianYun', '榴莲云机场', '榴莲云评测', '榴莲云套餐', '榴莲云价格', '榴莲云优惠码', '榴莲云IPLC组合',
      '神行加速', 'ShenXing', '神行加速机场', '神行加速评测', '神行加速套餐', '神行加速价格', '神行加速优惠码', '神行加速手机梯子',
    ],
  },
];

export const TOTAL_KEYWORDS_COUNT = KEYWORD_MATRIX.reduce(
  (sum, g) => sum + g.keywords.length,
  0
);
