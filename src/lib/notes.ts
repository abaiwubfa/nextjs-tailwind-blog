import { PostFrontMatter } from 'types/PostFrontMatter'

export const categories = ['全部笔记', '技术分享', '生活记录'] as const
export type NoteCategory = (typeof categories)[number]
export const categoryOf = (post: PostFrontMatter): NoteCategory =>
  post.category === '生活记录' ? '生活记录' : '技术分享'
export const shortDate = (date: string) =>
  new Date(date)
    .toLocaleDateString('zh-CN', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      timeZone: 'Asia/Shanghai',
    })
    .replace(/\//g, '.')
export const filterNotes = (posts: PostFrontMatter[], category: NoteCategory, query: string) =>
  posts.filter(
    (post) =>
      (category === '全部笔记' || categoryOf(post) === category) &&
      (post.title + ' ' + (post.summary || '') + ' ' + post.tags.join(' '))
        .toLocaleLowerCase()
        .includes(query.trim().toLocaleLowerCase())
  )
