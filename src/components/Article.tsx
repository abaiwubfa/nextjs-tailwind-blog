import Link from './Link'
import { categoryOf, shortDate } from '@/lib/notes'
import kebabCase from '@/lib/utils/kebabCase'
import { PostFrontMatter } from 'types/PostFrontMatter'

export default function Article(post: PostFrontMatter) {
  const date = shortDate(post.date)
  return (
    <li className="archive-entry">
      <time className="archive-date" dateTime={post.date} aria-label={date}>
        {date.slice(5)}
      </time>
      <article>
        <header className="archive-entry-header">
          <h3>
            <Link href={'/blog/' + post.slug}>{post.title}</Link>
          </h3>
          <span className="archive-category">{categoryOf(post)}</span>
        </header>
        {post.summary && <p className="archive-summary">{post.summary}</p>}
        <div className="archive-meta">
          {post.demo && <span>示例笔记</span>}
          <span>{post.readingMinutes || 1} 分钟阅读</span>
          {post.tags.map((tag) => (
            <Link key={tag} className="archive-tag" href={'/tags/' + kebabCase(tag)}>
              #{tag}
            </Link>
          ))}
        </div>
      </article>
    </li>
  )
}
