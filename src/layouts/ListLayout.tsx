import { ComponentProps } from 'react'
import Link from '@/components/Link'
import NoteFeed from '@/components/NoteFeed'

type Props = ComponentProps<typeof NoteFeed> & { title: string }

export default function ListLayout({ title, posts, pagination, initialDisplayPosts }: Props) {
  const isTagPage = pagination === undefined
  return (
    <div className="archive">
      <header className="archive-header">
        {isTagPage && (
          <Link className="archive-breadcrumb" href="/tags">
            全部标签
          </Link>
        )}
        <div className="archive-heading">
          <h1>{isTagPage ? '#' + title : '笔记归档'}</h1>
          <span>共 {posts.length} 篇</span>
        </div>
      </header>
      <NoteFeed
        key={title + '-' + (pagination?.currentPage || 1)}
        posts={posts}
        initialDisplayPosts={initialDisplayPosts}
        pagination={pagination}
      />
    </div>
  )
}
