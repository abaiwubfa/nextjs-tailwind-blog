function defaultSiteUrl() {
  const url = new URL(process.env.CF_PAGES_URL || 'http://localhost:3000')
  // Pages build URLs can include a deployment ID before the project's public hostname.
  const pagesHostname = url.hostname.match(/(?:^|\.)([^.]+\.pages\.dev)$/)
  return pagesHostname ? 'https://' + pagesHostname[1] : url.origin
}

const siteMetadata = {
  title: 'Quiet Notes',
  author: 'abaiwubfa',
  headerTitle: 'Quiet Notes',
  description: '写点技术，也记些日常。关于学习、生活与细小发现的个人笔记。',
  language: 'zh-CN',
  locale: 'zh-CN',
  theme: 'light',
  siteUrl: (process.env.NEXT_PUBLIC_SITE_URL || defaultSiteUrl()).replace(/\/$/, ''),
  siteRepo: 'https://github.com/abaiwubfa/nextjs-tailwind-blog',
  siteLogo: '/static/quiet-notes.svg',
  image: '/static/quiet-notes.svg',
  socialBanner: '/static/quiet-notes-cover.svg',
  email: '',
  github: 'https://github.com/abaiwubfa',
  twitter: '',
  linkedin: '',
  juejin: '',
  zhihu: '',
  analytics: {},
  newsletter: { provider: '' },
  comment: { provider: '' },
}

module.exports = siteMetadata
