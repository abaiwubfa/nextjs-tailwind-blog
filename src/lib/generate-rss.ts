import { escape } from '@/lib/utils/htmlEscaper'
import siteMetadata from '@/data/siteMetadata'
import { PostFrontMatter } from 'types/PostFrontMatter'

export default function generateRss(posts: PostFrontMatter[], page = 'feed.xml') {
  const url = (slug: string) => escape(encodeURI(siteMetadata.siteUrl + '/blog/' + slug))
  const items = posts
    .filter((post) => post.draft !== true)
    .map(
      (post) =>
        '<item><guid>' +
        url(post.slug) +
        '</guid><title>' +
        escape(post.title) +
        '</title><link>' +
        url(post.slug) +
        '</link><description>' +
        escape(post.summary || '') +
        '</description><pubDate>' +
        new Date(post.date).toUTCString() +
        '</pubDate><dc:creator>' +
        escape(siteMetadata.author) +
        '</dc:creator>' +
        post.tags.map((tag) => '<category>' + escape(tag) + '</category>').join('') +
        '</item>'
    )
    .join('\n')
  return (
    '<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/"><channel><title>' +
    escape(siteMetadata.title) +
    '</title><link>' +
    escape(siteMetadata.siteUrl) +
    '</link><description>' +
    escape(siteMetadata.description) +
    '</description><language>zh-CN</language><atom:link href="' +
    escape(siteMetadata.siteUrl + '/' + page) +
    '" rel="self" type="application/rss+xml" />' +
    items +
    '</channel></rss>'
  )
}
