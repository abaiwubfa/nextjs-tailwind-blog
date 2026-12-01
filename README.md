# Quiet Notes

写点技术，也记些日常。基于现有 Next.js Pages Router + Tailwind CSS 项目整理的中文个人博客。

## 本地运行

```bash
yarn install --frozen-lockfile
yarn dev
```

## 检查与静态导出

```bash
yarn tsc --noEmit
yarn build
yarn export
```

静态站点位于 `out/`。

## 写一篇笔记

在 `data/blog/` 新建 Markdown 文件：

```yaml
---
title: 你的标题
date: '2026-12-01'
category: 技术分享
tags: [学习笔记]
summary: 用一两句话介绍这篇笔记。
authors: [default]
layout: PostLayout
---
```

`category` 支持「技术分享」或「生活记录」。正文使用 Markdown；不写 `draft` 时默认发布，`draft: true` 不会进入列表、标签或文章路由。新笔记会自动获得阅读时长和目录。

目前的三篇文章均为新编写的示例笔记，带有 `demo: true` 标记。正式写作时可以替换或删除示例文章。

## 个人信息

- 网站名称、描述及 GitHub：`data/siteMetadata.js`
- 关于页面：`data/authors/default.md`
- 导航：`data/headerNavLinks.ts`
- 视觉样式：`src/css/quiet-notes.css`

## 部署到 Cloudflare Pages

在 Cloudflare Pages 导入本仓库，保存以下构建设置。

| 设置               | 值                          |
| ------------------ | --------------------------- |
| 生产分支           | `main`                      |
| 框架预设           | `None`                      |
| 根目录             | 仓库根目录                  |
| 构建命令           | `yarn build && yarn export` |
| 输出目录           | `out`                       |
| 生产与预览环境变量 | `YARN_VERSION=1.22.22`      |

更新 `main` 后，Cloudflare 会自动发布。RSS、规范网址和站点地图自动使用项目的正式 `pages.dev` 域名。以后绑定自定义域名时，把 `NEXT_PUBLIC_SITE_URL` 设为该域名的完整 HTTPS 地址并重新构建。`NEXT_PUBLIC_BASE_PATH` 留空。

## 项目来源

框架代码基于 MIT 许可的 Tailwind Next.js Starter Blog 及其衍生项目。保留原代码许可，原作者的文章、个人介绍、视频、项目展示、推广链接与素材已移除。
