import Document, { Html, Head, Main, NextScript } from 'next/document'
export default class MyDocument extends Document {
  render() {
    return (
      <Html lang="zh-CN" className="scroll-smooth">
        <Head>
          <link
            rel="icon"
            type="image/svg+xml"
            href={(process.env.NEXT_PUBLIC_BASE_PATH || '') + '/static/quiet-notes.svg'}
          />
          <meta name="theme-color" content="#405b3e" />
          <link
            rel="alternate"
            type="application/rss+xml"
            title="Quiet Notes RSS"
            href={(process.env.NEXT_PUBLIC_BASE_PATH || '') + '/feed.xml'}
          />
        </Head>
        <body>
          <Main />
          <NextScript />
        </body>
      </Html>
    )
  }
}
