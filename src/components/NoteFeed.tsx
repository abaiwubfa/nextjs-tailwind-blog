import { useRouter } from 'next/router'
import { useState } from 'react'
import Article from './Article'
import Link from './Link'
import { categories, categoryOf, filterNotes, NoteCategory, shortDate } from '@/lib/notes'
import { PostFrontMatter } from 'types/PostFrontMatter'

interface FeedProps {
  posts: PostFrontMatter[]
  initialDisplayPosts?: PostFrontMatter[]
  pagination?: { currentPage: number; totalPages: number }
}

const categoryCodes: Record<NoteCategory, string> = {
  全部笔记: '',
  技术分享: 'tech',
  生活记录: 'life',
}

function groupByYear(posts: PostFrontMatter[]) {
  const groups = new Map<string, PostFrontMatter[]>()
  for (const post of posts) {
    const year = shortDate(post.date).slice(0, 4)
    const group = groups.get(year)
    if (group) group.push(post)
    else groups.set(year, [post])
  }
  return Array.from(groups)
}

function pageHref(page: number) {
  return page === 1 ? '/blog' : '/blog/page/' + page
}

export default function NoteFeed({ posts, initialDisplayPosts, pagination }: FeedProps) {
  const router = useRouter()
  const [query, setQuery] = useState('')
  const category =
    categories.find((item) => categoryCodes[item] === router.query.category) || '全部笔记'
  const filtering = Boolean(query.trim()) || category !== '全部笔记'
  const matches = filterNotes(posts, category, query)
  const visible = filtering ? matches : initialDisplayPosts ?? posts
  const groups = groupByYear(visible)

  function selectCategory(value: NoteCategory) {
    const nextQuery = { ...router.query }
    if (value === '全部笔记') delete nextQuery.category
    else nextQuery.category = categoryCodes[value]
    void router.replace({ pathname: router.pathname, query: nextQuery }, undefined, {
      shallow: true,
      scroll: false,
    })
  }

  return (
    <>
      <div className="archive-controls">
        <div role="group" aria-label="按分类筛选" className="archive-filters">
          {categories.map((item) => (
            <button
              type="button"
              key={item}
              aria-pressed={category === item}
              onClick={() => selectCategory(item)}
            >
              {item === '全部笔记' ? '全部' : item}
              <span className="archive-filter-count">
                {item === '全部笔记'
                  ? posts.length
                  : posts.filter((post) => categoryOf(post) === item).length}
              </span>
            </button>
          ))}
        </div>
        <div className="archive-search">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            aria-hidden="true"
          >
            <circle cx="10.5" cy="10.5" r="6.3" />
            <path d="m15.4 15.4 4.6 4.6" />
          </svg>
          <label className="sr-only" htmlFor="archive-search">
            搜索标题、摘要或标签
          </label>
          <input
            id="archive-search"
            type="search"
            placeholder="搜索笔记"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </div>
      </div>
      <p className={filtering ? 'archive-status' : 'sr-only'} role="status">
        找到 {matches.length} 篇笔记
      </p>
      {groups.map(([year, items]) => (
        <section className="archive-year-group" key={year} aria-labelledby={'archive-year-' + year}>
          <h2 className="archive-year" id={'archive-year-' + year}>
            {year}
          </h2>
          <ul className="archive-list">
            {items.map((post) => (
              <Article {...post} key={post.slug} />
            ))}
          </ul>
        </section>
      ))}
      {!groups.length && (
        <div className="archive-empty">
          {filtering ? (
            <>
              <p>没有符合条件的笔记。</p>
              <button
                type="button"
                onClick={() => {
                  setQuery('')
                  selectCategory('全部笔记')
                }}
              >
                清除筛选
              </button>
            </>
          ) : (
            <p>这里还没有笔记。</p>
          )}
        </div>
      )}
      {!filtering && pagination && pagination.totalPages > 1 && (
        <nav className="archive-pagination" aria-label="文章分页">
          {pagination.currentPage > 1 && (
            <Link href={pageHref(pagination.currentPage - 1)} rel="prev">
              上一页
            </Link>
          )}
          <span>
            第 {pagination.currentPage} 页，共 {pagination.totalPages} 页
          </span>
          {pagination.currentPage < pagination.totalPages && (
            <Link href={pageHref(pagination.currentPage + 1)} rel="next">
              下一页
            </Link>
          )}
        </nav>
      )}
    </>
  )
}
