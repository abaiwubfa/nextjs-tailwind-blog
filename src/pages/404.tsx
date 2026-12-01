import Link from '@/components/Link'
import { PageSEO } from '@/components/SEO'
export default function NotFound() {
  return (
    <>
      <PageSEO title="这一页不在这里 · Quiet Notes" description="去首页或笔记列表继续阅读。" />
      <div className="not-found">
        <span>404</span>
        <h1>这一页，暂时没有找到。</h1>
        <p>也许换了地址，也许还没写好。回去翻翻其他笔记吧。</p>
        <Link href="/" className="primary-link">
          回到首页
        </Link>
      </div>
    </>
  )
}
