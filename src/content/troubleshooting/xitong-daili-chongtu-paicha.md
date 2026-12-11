---
title: '关闭梯子后无法上网？系统代理残留与多客户端端口冲突排查'
description: '快速解决关闭代理软件后全机断网、浏览器代理插件冲突以及 7890/7897 端口被占用导致的客户端启动失败。'
category: '系统配置'
pillar: false
tags: ['系统代理教程', '客户端配置错误', '无法上网']
publishedAt: '2026-12-08'
updatedAt: '2026-12-08'
evidenceTier: '编辑部独立整理与核对'
readingTime: '7 分钟'
targetKeyword: 'Clash Verge Rev无法连接'
faqs:
  - q: '每次正常退出软件前需要注意什么？'
    a: '尽量通过任务栏托盘图标右键「退出」，不要直接强制结束进程，这样客户端会自动还原系统代理设置。'
relatedLinks:
  - title: '梯子使用与故障排查完整指南'
    href: '/guides/tizi-shiyong-yu-guzhang-paicha-zhinan/'
  - title: 'Windows 客户端教程'
    href: '/guides/windows-kehuduan-jiaocheng/'
  - title: 'Clash Verge Rev TUN 模式教程'
    href: '/guides/clash-verge-rev-tun-moshi/'
---

**直接结论**：关掉梯子后电脑打不开任何网页，99% 是因为 **系统代理还指向已关闭的 `127.0.0.1:7897` 本地端口**。手动关闭系统代理开关即可瞬间恢复。

## 一、快速恢复正常上网步骤

- **Windows 10 / 11**：打开「设置 → 网络和 Internet → 代理」→ 找到「手动设置代理」→ 将「使用代理服务器」设为 **关** 并保存。
- **macOS**：打开「系统设置 → 网络 → 当前 Wi-Fi/以太网 → 详细信息 → 代理」→ 关闭「网页代理 (HTTP)」「安全网页代理 (HTTPS)」「SOCKS 代理」并点击好。

## 二、排查端口与浏览器插件冲突

1. **不要同时运行两个代理客户端**（例如同时开 Clash Verge Rev 与 v2rayN），若必须并存请分别设置不同的监听端口。
2. **清理浏览器代理插件**：在 Chrome/Edge 扩展管理中禁用多余的代理或免费 VPN 扩展，避免它们劫持浏览器流量。
