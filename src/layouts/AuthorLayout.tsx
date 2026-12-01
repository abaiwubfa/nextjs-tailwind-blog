import { ReactNode } from 'react'
import Link from '@/components/Link'
import { PageSEO } from '@/components/SEO'
import { AuthorFrontMatter } from 'types/AuthorFrontMatter'

export default function AuthorLayout({
  children,
  frontMatter,
}: {
  children: ReactNode
  frontMatter: AuthorFrontMatter
}) {
  return (
    <>
      <PageSEO title="关于 · Quiet Notes" description="Quiet Notes 的作者与写作主题。" />
      <section className="qn-about">
        <header className="qn-index-head">
          <h1>关于 Quiet Notes</h1>
        </header>
        <div className="qn-about-grid">
          <div className="qn-text prose dark:prose-dark">{children}</div>
          <aside className="qn-about-author" aria-label="作者与订阅">
            <h2>作者</h2>
            <p>{frontMatter.name}</p>
            <nav aria-label="作者链接">
              {frontMatter.github && <Link href={frontMatter.github}>GitHub 主页</Link>}
              <Link href="/feed.xml">RSS 订阅</Link>
            </nav>
          </aside>
        </div>
      </section>
    </>
  )
}
