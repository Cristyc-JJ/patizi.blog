---
title: 'Clash Verge Rev TUN 模式教程：虚拟网卡原理、服务模式安装与无法启动排错'
description: '详解 Clash Verge Rev TUN 模式的开启步骤：解决终端命令行、桌面软件与游戏不走系统代理的问题，并提供 Windows/macOS 权限与网卡冲突排查。'
category: '客户端教程'
pillar: false
tags: ['TUN模式教程', 'Clash Verge Rev', 'TUN无法启动']
publishedAt: '2026-12-08'
updatedAt: '2026-12-08'
evidenceTier: '编辑部独立整理与核对'
readingTime: '9 分钟'
targetKeyword: 'TUN模式教程'
faqs:
  - q: '为什么开了系统代理，Git 和终端命令还是连不上？'
    a: '系统代理只对遵循系统 HTTP/SOCKS 设置的浏览器和部分应用生效，而多数命令行工具和桌面程序会绕过系统代理。开启 TUN 虚拟网卡模式即可在网络层接管这些流量。'
  - q: '开启 TUN 模式后出现提示需要管理员权限或服务模式怎么办？'
    a: '创建虚拟网卡属于系统底层操作。在 Windows 中请先在设置页点击「服务模式」旁的小盾牌完成安装并激活，再打开 TUN 开关。'
relatedLinks:
  - title: 'Clash Verge Rev 规则模式详解'
    href: '/guides/clash-verge-rev-guize-moshi/'
  - title: 'DNS 解析与防泄露指南'
    href: '/knowledge/dns-jiexi-yu-fangxielou/'
  - title: '系统代理与端口冲突排查'
    href: '/troubleshooting/xitong-daili-chongtu-paicha/'
---

**直接结论**：**TUN 模式** 通过在操作系统中创建一块虚拟网卡，在三层网络接管本机几乎全部 TCP/UDP 流量。当你发现终端命令行（Git / npm / Python）、桌面 AI 客户端或某些游戏无视系统代理时，开启 TUN 模式是最彻底的解决方案。

## 一、Windows 开启 TUN 模式标准步骤

1. 打开 Clash Verge Rev → 进入 **设置（Settings）**。
2. 找到 **服务模式（Service Mode）**，点击右侧盾牌图标并按弹窗授予 UAC 管理员权限完成安装。
3. 确认服务模式图标变为绿色激活状态。
4. 打开 **TUN 模式（Tun Mode）** 开关；通常开启 TUN 后可关闭普通「系统代理」以避免重复接管。

## 二、macOS 开启 TUN 模式要点

在 macOS 上，进入设置开启 TUN 模式时会弹出系统密码授权框以赋予内核权限；同时建议在「设置 → TUN 设置」中保持默认栈（`system` 或 `mixed`）与自动路由开启。

## 三、TUN 模式无法启动的 4 个常见原因

1. **安全软件拦截**：部分杀毒软件或防火墙会阻止虚拟网卡驱动安装，可暂时查看拦截日志并放行。
2. **与其他 VPN / 虚拟网卡冲突**：同时运行了企业 VPN、加速器或 WireGuard 客户端，路由表冲突会导致 TUN 异常。
3. **未启用 DNS 配置**：TUN 模式高度依赖 Mihomo 内置 DNS（通常需启用 `dns.enable: true` 与 `fake-ip`），详见 [DNS 解析与防泄露指南](/knowledge/dns-jiexi-yu-fangxielou/)。
4. **旧版服务残留**：卸载并重新安装服务模式，然后重启 Clash Verge Rev 即可解决多数异常。
