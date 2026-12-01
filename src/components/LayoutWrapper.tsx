import { ReactNode } from 'react'
import { useRouter } from 'next/router'
import Link from './Link'
import Footer from './Footer'
import ThemeSwitch from './ThemeSwitch'
import headerNavLinks from '@/data/headerNavLinks'

export default function LayoutWrapper({ children }: { children: ReactNode }) {
  const { pathname } = useRouter()
  const home = pathname === '/'
  const Title = home ? 'h1' : 'div'
  return (
    <div className={'site-shell' + (home ? ' front-page' : '')}>
      <a className="skip-link" href="#main-content">
        跳到正文
      </a>
      <header className="site-header">
        <div className="masthead">
          <Title className="wordmark">
            <Link href="/" aria-label="Quiet Notes 首页">
              Quiet <em>Notes</em>
              <b aria-hidden="true">.</b>
            </Link>
          </Title>
          <div className="mast-meta">
            <span>技术与生活的个人笔记</span>
            <Link href="/about">by abaiwubfa</Link>
          </div>
        </div>
        <div className="nav-strip">
          <nav aria-label="主导航">
            {headerNavLinks.map((link) => {
              const current = link.href === '/' ? home : pathname.startsWith(link.href)
              return (
                <Link key={link.href} href={link.href} aria-current={current ? 'page' : undefined}>
                  {link.title}
                </Link>
              )
            })}
          </nav>
          <ThemeSwitch />
        </div>
      </header>
      <main id="main-content" tabIndex={-1}>
        {children}
      </main>
      <Footer />
    </div>
  )
}
