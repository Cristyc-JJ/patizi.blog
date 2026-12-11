---
title: 'Shadowrocket 规则设置指南：配置分流、测速方法与 AI 节点固定策略'
description: '深入讲解 Shadowrocket 的全局路由四种模式、远程分流配置文件导入、场景与规则优先级以及连通性测试设置，让 iOS 代理更省电精准。'
category: '客户端教程'
pillar: false
tags: ['Shadowrocket规则设置', 'Shadowrocket', 'iOS分流']
publishedAt: '2026-12-08'
updatedAt: '2026-12-08'
evidenceTier: '编辑部独立整理与核对'
readingTime: '8 分钟'
targetKeyword: 'Shadowrocket规则设置'
faqs:
  - q: 'Shadowrocket 的全局路由「配置」和「代理」有什么区别？'
    a: '「配置」即规则分流模式（国内直连、海外走节点），适合日常长期使用；「代理」即全局模式，所有流量都走节点，仅建议临时排错。'
relatedLinks:
  - title: 'Shadowrocket 订阅导入教程'
    href: '/guides/shadowrocket-dingyue-jiaocheng/'
  - title: 'ChatGPT 网络使用指南'
    href: '/guides/chatgpt-wangluo-shiyong-zhinan/'
  - title: '手机梯子推荐与省电技巧'
    href: '/guides/shouji-tizi-tuijian/'
---

**直接结论**：Shadowrocket 的分流核心位于底部 **配置（Config）** 标签页与首页的 **全局路由（Global Routing）**。日常务必选择 **配置** 路由，并配合规则文件或策略组将国内域名设为 `DIRECT`、海外默认走 `PROXY`。

## 一、四种全局路由模式对比

| 路由模式 | 作用说明 | 适用场景 |
| :--- | :--- | :--- |
| **配置（Config）** | 严格按当前启用的 `.conf` 规则分流 | 日常主力（强烈推荐） |
| **代理（Proxy）** | 所有流量强制走当前选定节点 | 临时排查某网站是否漏规则 |
| **直连（Direct）** | 全部流量直连，不经远程节点 | 临时关闭代理但保留日志抓包 |
| **场景（Scene）** | 按不同 Wi-Fi / 蜂窝网络自动切换路由 | 办公网与家庭网差异化配置 |

## 二、测速设置优化

默认 TCP Ping 只能测到节点入口延迟，有时会出现「有数字但实际不通」。建议进入 **设置 → 延迟测试方法**，切换为 **CONNECT**（真实代理连通测试），测出的延迟更能反映实际网页打开速度。

## 三、常用排错小贴士

如果国内 App 变慢，请检查是否误选了「代理」模式，或远程规则文件过旧；如需更多 iOS 排错，参见 [故障排查中心](/guzhang-paicha/)。
