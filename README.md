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

静态站点位于 `out/`。可部署到 GitHub Pages 或其他静态托管服务。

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

## 部署

`.github/workflows/deploy.yml` 在 PR 中检查构建，在合并到 main 后部署 GitHub Pages。仓库的 Pages 来源需要设为 GitHub Actions。

- `NEXT_PUBLIC_SITE_URL`：完整站点地址，用于 RSS 和分享信息。
- `NEXT_PUBLIC_BASE_PATH`：站点挂载子目录。部署到项目型 GitHub Pages 时为 `/nextjs-tailwind-blog`；部署到根域名时留空。

GitHub Pages 工作流会自动设置这两个值。本地调试不用设置 base path。更换域名后，先更新站点地址，再重新构建。

## 项目来源

框架代码基于 MIT 许可的 Tailwind Next.js Starter Blog 及其衍生项目。保留原代码许可，原作者的文章、个人介绍、视频、项目展示、推广链接与素材已移除。
