import Link from '@/components/Link'
import { PageSEO } from '@/components/SEO'
import { getAllFilesFrontMatter } from '@/lib/mdx'
import kebabCase from '@/lib/utils/kebabCase'
import { GetStaticProps, InferGetStaticPropsType } from 'next'

interface TagEntry {
  label: string
  slug: string
  count: number
}

export const getStaticProps: GetStaticProps<{ tags: TagEntry[] }> = async () => {
  const posts = await getAllFilesFrontMatter('blog')
  const bySlug = new Map<string, TagEntry>()
  for (const post of posts) {
    const postTags = new Map(post.tags.map((tag) => [kebabCase(tag), tag]))
    for (const [slug, label] of postTags) {
      const entry = bySlug.get(slug)
      if (entry) entry.count += 1
      else bySlug.set(slug, { slug, label, count: 1 })
    }
  }
  const tags = [...bySlug.values()].sort(
    (a, b) => b.count - a.count || a.label.localeCompare(b.label, 'zh-CN')
  )
  return { props: { tags } }
}

export default function Tags({ tags }: InferGetStaticPropsType<typeof getStaticProps>) {
  return (
    <>
      <PageSEO
        title="标签索引 · Quiet Notes"
        description="按主题查阅 Quiet Notes 的技术分享和生活记录。"
      />
      <section className="qn-tags">
        <header className="qn-index-head">
          <h1>标签索引</h1>
          <p>{tags.length} 个标签</p>
        </header>
        {tags.length > 0 ? (
          <ul className="qn-tag-index">
            {tags.map(({ slug, label, count }) => (
              <li key={slug}>
                <Link href={'/tags/' + slug}>
                  <span>{label}</span>
                  <small>{count} 篇</small>
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <p>
            还没有带标签的笔记。<Link href="/blog">浏览全部笔记</Link>
          </p>
        )}
      </section>
    </>
  )
}
