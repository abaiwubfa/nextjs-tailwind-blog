const fs = require('fs')
const globby = require('globby')
const matter = require('gray-matter')
const siteMetadata = require('../data/siteMetadata')

;(async () => {
  const pages = await globby([
    'src/pages/*.tsx',
    '!src/pages/_*.tsx',
    '!src/pages/404.tsx',
    'data/blog/**/*.md',
    'data/blog/**/*.mdx',
    'public/tags/**/feed.xml',
  ])
  const urls = pages.flatMap((page) => {
    if (page.startsWith('data/blog/')) {
      const { data } = matter(fs.readFileSync(page, 'utf8'))
      if (data.draft === true || data.canonicalUrl) return []
      return ['/blog/' + page.replace('data/blog/', '').replace(/\.mdx?$/, '')]
    }
    if (page.startsWith('public/tags/'))
      return [page.replace('public', '').replace('/feed.xml', '')]
    const route = page.replace('src/pages', '').replace(/\.tsx$/, '')
    return [route === '/index' ? '' : route]
  })
  const escape = (value) =>
    value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
  const sitemap =
    '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    [...new Set(urls)]
      .map(
        (route) => '  <url><loc>' + escape(encodeURI(siteMetadata.siteUrl + route)) + '</loc></url>'
      )
      .join('\n') +
    '\n</urlset>\n'
  fs.writeFileSync('public/sitemap.xml', sitemap)
  fs.writeFileSync(
    'public/robots.txt',
    'User-agent: *\nAllow: /\n\nSitemap: ' + siteMetadata.siteUrl + '/sitemap.xml\n'
  )
})().catch((error) => {
  console.error(error)
  process.exitCode = 1
})
