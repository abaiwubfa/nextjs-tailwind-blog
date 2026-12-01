---
title: 用 Markdown，把一篇笔记写清楚
date: '2026-11-30'
tags: [Markdown, 写作工具]
category: 技术分享
demo: true
summary: 从标题、代码块到引用，一份够用就好的 Markdown 写作清单，让注意力回到内容本身。
authors: [default]
layout: PostLayout
---

## 先搭骨架，再补内容

Markdown 的好处是可以用很少的符号组织文字。写作时，先列出两三个二级标题，比一直面对空白页更容易开始。

```markdown
# 文章标题

## 遇到了什么问题

## 尝试了哪些方法

## 最后学到了什么
```

标题的层级表达内容之间的关系，不需要为了让字变大而跳过层级。

## 把代码和解释放在一起

代码块可以写上语言名称，方便阅读器进行语法高亮。先说明这段代码解决什么问题，再给出例子，最后解释关键部分。

```javascript
function createNote(title, content) {
  return {
    title: title.trim(),
    content,
    createdAt: new Date().toISOString(),
  }
}

const note = createNote('第一篇笔记', '从一个小小的发现开始。')
```

这里用对象保存笔记的三个字段。标题做了去除首尾空格的处理，时间采用 ISO 字符串，便于后续存储和排序。

## 让格式服务于阅读

- 一段文字只表达一个主要意思。
- 只有确实需要强调的词才使用 **加粗**。
- 并列的信息用列表，连续的解释用段落。
- 链接写清目的，方便以后回看。

> 排版是为了让文字更好读，不是为了让页面更热闹。

掌握这些基本写法，就足够开始积累自己的笔记了。
