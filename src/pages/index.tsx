import { GetStaticProps, InferGetStaticPropsType } from 'next'
import { getAllFilesFrontMatter } from '@/lib/mdx'
import { PageSEO } from '@/components/SEO'
import Link from '@/components/Link'
import siteMetadata from '@/data/siteMetadata'
import { categoryOf, shortDate } from '@/lib/notes'
import kebabCase from '@/lib/utils/kebabCase'
import { PostFrontMatter } from 'types/PostFrontMatter'

const sections = [
  { label: '技术分享', key: 'tech' },
  { label: '生活记录', key: 'life' },
]

export const getStaticProps: GetStaticProps<{ posts: PostFrontMatter[] }> = async () => ({
  props: { posts: await getAllFilesFrontMatter('blog') },
})

export default function Home({ posts }: InferGetStaticPropsType<typeof getStaticProps>) {
  const [latest, ...earlier] = posts
  const topics = Array.from(new Set(posts.flatMap((post) => post.tags))).slice(0, 6)

  return (
    <>
      <PageSEO title="Quiet Notes · 技术与生活笔记" description={siteMetadata.description} />
      <div className="front-grid">
        <section className="lead-story" aria-labelledby="latest-label">
          <div className="section-kicker" id="latest-label">
            <i aria-hidden="true" />
            最新笔记
          </div>
          {latest ? (
            <>
              <div className="story-meta">
                <time dateTime={latest.date}>{shortDate(latest.date)}</time>
                <span>{categoryOf(latest)}</span>
                {latest.demo && <span>示例</span>}
              </div>
              <h2>
                <Link href={'/blog/' + latest.slug}>{latest.title}</Link>
              </h2>
              <p>{latest.summary}</p>
              <Link href={'/blog/' + latest.slug} className="read-link">
                阅读全文
              </Link>
            </>
          ) : (
            <p>第一篇笔记准备中。</p>
          )}
        </section>
        <aside className="topic-index" aria-label="栏目与标签">
          <h2 className="index-label">栏目索引</h2>
          <ul>
            {sections.map((section) => (
              <li key={section.key}>
                <Link href={'/blog/?category=' + section.key}>
                  <span>{section.label}</span>
                  <small>
                    {posts.filter((post) => categoryOf(post) === section.label).length} 篇
                  </small>
                </Link>
              </li>
            ))}
          </ul>
          {topics.length > 0 && (
            <div className="topic-links">
              <h3>按标签找</h3>
              <div>
                {topics.map((tag) => (
                  <Link key={tag} href={'/tags/' + kebabCase(tag)}>
                    #{tag}
                  </Link>
                ))}
              </div>
            </div>
          )}
        </aside>
      </div>
      {earlier.length > 0 && (
        <section className="previous-notes">
          <header>
            <h2>往期笔记</h2>
            <Link href="/blog" className="plain-link">
              查看归档
            </Link>
          </header>
          <ul>
            {earlier.slice(0, 6).map((post) => (
              <li key={post.slug}>
                <time dateTime={post.date}>{shortDate(post.date)}</time>
                <div>
                  <h3>
                    <Link href={'/blog/' + post.slug}>{post.title}</Link>
                  </h3>
                  <p>{post.summary}</p>
                </div>
                <small>
                  {categoryOf(post)}
                  {post.demo && <span> · 示例</span>}
                </small>
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  )
}
