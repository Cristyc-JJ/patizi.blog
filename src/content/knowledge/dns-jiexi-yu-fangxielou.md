---
title: 'DNS 解析原理、DNS 污染与 Fake-IP 防泄露完整指南'
description: '讲透代理环境下的 DNS 工作机制：为什么会遇到 DNS 解析失败与泄露，Fake-IP 和 Redir-Host 有何区别，以及如何安全配置 DoH/DoT。'
category: 'DNS 与安全'
pillar: false
tags: ['DNS解析失败', 'DNS配置教程', 'Fake-IP']
publishedAt: '2026-12-08'
updatedAt: '2026-12-08'
evidenceTier: '编辑部独立整理与核对'
readingTime: '9 分钟'
targetKeyword: 'DNS解析失败'
faqs:
  - q: 'Fake-IP 模式下的 198.18.x.x 是我的真实 IP 吗？'
    a: '不是。198.18.0.0/15 是 RFC 保留的基准测试网段，Mihomo 用它作为虚拟映射地址，从而在本地零等待完成 DNS 响应并把真实域名交由远程节点解析，既提速又能有效防止 DNS 污染。'
relatedLinks:
  - title: 'Mihomo 配置指南'
    href: '/guides/mihomo-peizhi-zhinan/'
  - title: 'Clash Verge Rev TUN 模式教程'
    href: '/guides/clash-verge-rev-tun-moshi/'
  - title: '故障排查中心'
    href: '/guzhang-paicha/'
---

**直接结论**：代理环境下最常见的「节点能通但网页打不开」或「AI 依然识别出国内位置」，往往源于 **DNS 污染或 DNS 泄露**。在 Mihomo / Clash Verge Rev 中正确启用 **Fake-IP 模式 + 加密 DNS（DoH/DoT）**，可以同时解决解析污染、加速首屏响应并降低泄露风险。

## 一、Fake-IP 与 Redir-Host 对比

| 机制 | 工作方式 | 优点 | 注意事项 |
| :--- | :--- | :--- | :--- |
| **Fake-IP** | 本地立刻返回一个 `198.18.x.x` 虚拟 IP，由代理核心还原真实域名再转发 | 响应极快、天然规避本地 DNS 污染、适合 TUN 模式 | 极少数局域网工具或特殊域名需加入 `fake-ip-filter` 排除列表 |
| **Redir-Host** | 先在本地完成真实域名解析得到 IP，再匹配规则 | 兼容性直观 | 若本地 DNS 被污染，可能导致错误分流 |

## 二、常见 DNS 问题快速排查

1. 电脑网卡手动填过失效的第三方 DNS → 尝试改为自动获取或可靠的加密 DoH。
2. 浏览器开启了「安全 DNS（DoH）」导致绕过客户端规则 → 在排错时可暂时关闭浏览器内置 DoH，统一交由代理客户端处理。
