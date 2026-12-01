import Link from './Link'
import siteMetadata from '@/data/siteMetadata'

export default function Footer() {
  return (
    <footer className="site-footer">
      <Link href="/" className="footer-brand">
        Quiet <em>Notes</em>.
      </Link>
      <div>
        <Link href={siteMetadata.github}>GitHub</Link>
        <Link href="/feed.xml">RSS 订阅</Link>
      </div>
    </footer>
  )
}
