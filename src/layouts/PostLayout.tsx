import { ReactNode } from 'react'
import Link from '@/components/Link'
import { BlogSEO } from '@/components/SEO'
import TOCInline from '@/components/TOCInline'
import siteMetadata from '@/data/siteMetadata'
import { categoryOf, shortDate } from '@/lib/notes'
import kebabCase from '@/lib/utils/kebabCase'
import { PostFrontMatter } from 'types/PostFrontMatter'
import { AuthorFrontMatter } from 'types/AuthorFrontMatter'
import { Toc } from 'types/Toc'

interface Props {
  toc: Toc
  frontMatter: PostFrontMatter
  authorDetails: AuthorFrontMatter[]
  next?: { slug: string; title: string }
  prev?: { slug: string; title: string }
  children: ReactNode
}

export default function PostLayout({
  toc,
  frontMatter,
  authorDetails,
  next,
  prev,
  children,
}: Props) {
  const { slug, title, date, summary, tags, demo, readingMinutes } = frontMatter
  const showContents = toc?.some(({ depth }) => depth === 2 || depth === 3)
  return (
    <>
      <BlogSEO
        url={siteMetadata.siteUrl + '/blog/' + slug}
        authorDetails={authorDetails}
        {...frontMatter}
      />
      <article className="qn-article">
        <header className="qn-article-head">
          <div className="qn-article-trail">
            <Link href="/blog">全部笔记</Link>
            <span aria-hidden="true">/</span>
            <span>{categoryOf(frontMatter)}</span>
          </div>
          <h1>{title}</h1>
          {summary && <p className="qn-article-summary">{summary}</p>}
          <div className="qn-article-credit">
            <time dateTime={date}>{shortDate(date)}</time>
            <span>{authorDetails.map((author) => author.name).join('、')}</span>
            <span>{readingMinutes || 1} 分钟阅读</span>
            {demo && <span className="qn-article-demo">示例笔记</span>}
          </div>
        </header>
        <div className="qn-article-grid">
          <div className="qn-article-main">
            <div className="qn-text prose dark:prose-dark">{children}</div>
            <footer className="qn-article-foot">
              {tags?.length > 0 && (
                <nav className="qn-article-tags" aria-label="文章标签">
                  {tags.map((tag) => (
                    <Link key={tag} href={'/tags/' + kebabCase(tag)}>
                      #{tag}
                    </Link>
                  ))}
                </nav>
              )}
              {(prev || next) && (
                <nav className="qn-adjacent" aria-label="相邻笔记">
                  {prev && (
                    <Link href={'/blog/' + prev.slug}>
                      <small>上一篇</small>
                      {prev.title}
                    </Link>
                  )}
                  {next && (
                    <Link href={'/blog/' + next.slug}>
                      <small>下一篇</small>
                      {next.title}
                    </Link>
                  )}
                </nav>
              )}
            </footer>
          </div>
          {showContents && (
            <aside className="qn-contents" aria-label="文章目录">
              <h2>本文目录</h2>
              <TOCInline toc={toc} asDisclosure={false} fromHeading={2} toHeading={3} />
            </aside>
          )}
        </div>
      </article>
    </>
  )
}
