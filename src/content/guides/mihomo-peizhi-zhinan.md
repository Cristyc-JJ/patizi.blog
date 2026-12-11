---
title: 'Mihomo 配置指南：从内核架构、DNS Fake-IP 到 Rule-Providers 分流实战'
description: '全面解析 Mihomo（原 Clash Meta）核心配置结构：讲解 mixed-port、sniffer 域名嗅探、Fake-IP DNS 与 Rule-Providers 规则集最佳实践。'
category: '客户端教程'
pillar: false
tags: ['Mihomo', 'Mihomo配置教程', '代理规则']
publishedAt: '2026-12-08'
updatedAt: '2026-12-08'
evidenceTier: '编辑部独立整理与核对'
readingTime: '10 分钟'
targetKeyword: 'Mihomo配置教程'
faqs:
  - q: 'Mihomo 和以前的 Clash 内核兼容吗？'
    a: '基本向下兼容绝大多数 Clash YAML 语法，同时大幅扩展了 VLESS Reality、Hysteria2、TUIC v5、Sniffer 嗅探与新规则集语法。'
relatedLinks:
  - title: 'Mihomo 专题中心'
    href: '/mihomo/'
  - title: 'Clash Verge Rev 入门教程'
    href: '/guides/clash-verge-rev-rumen/'
  - title: 'DNS 解析与 Fake-IP 原理'
    href: '/knowledge/dns-jiexi-yu-fangxielou/'
---

**直接结论**：**Mihomo**（原 Clash Meta）是目前中文代理生态中最主流的规则代理核心。理解其配置只需抓住五大模块：**基础端口（mixed-port）、DNS 与 Fake-IP、域名嗅探（sniffer）、代理节点与策略组（proxies / proxy-groups）、规则与规则集（rules / rule-providers）**。

## 一、Mihomo 核心配置结构速览

```yaml
mixed-port: 7897
allow-lan: false
mode: rule
unified-delay: true

sniffer:
  enable: true
  sniff:
    TLS:
      ports: [443, 8443]
    HTTP:
      ports: [80, 8080-8880]

dns:
  enable: true
  enhanced-mode: fake-ip
  fake-ip-range: 198.18.0.1/16
  nameserver:
    - https://223.5.5.5/dns-query
    - https://doh.pub/dns-query
```

## 二、三个提升稳定性的关键参数

1. **`unified-delay: true`**：采用更贴近真实访问体验的统一延迟测速逻辑，避免传统单一握手测速失真。
2. **`sniffer.enable: true`**：开启 TLS/HTTP 域名嗅探，即使客户端只拿到 IP 连接也能反推出真实域名并正确匹配分流规则，极大改善 Telegram 与部分 App 分流。
3. **`rule-providers` 外部规则集**：把庞大的广告拦截、国内直连与 AI 域名列表托管为远程 MRS/YAML 规则集，既减小主配置体积，又便于定期自动更新。

更多图形端配合方法请查看 [Clash Verge Rev 专题](/clash-verge-rev/) 与 [sing-box 入门](/guides/sing-box-rumen/)。
