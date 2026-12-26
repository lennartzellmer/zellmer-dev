import { queryCollection } from '@nuxt/content/server'

const escapeXml = (value: string) => value
  .replaceAll('&', '&amp;')
  .replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;')
  .replaceAll('"', '&quot;')

export default defineEventHandler(async (event) => {
  const { url: siteUrl } = getSiteConfig(event)
  const posts = await queryCollection(event, 'posts')
    .select('title', 'seo_description', 'slug', 'date')
    .order('date', 'DESC')
    .order('stem', 'ASC')
    .all()

  const items = posts.map((post) => {
    const link = escapeXml(new URL(`/posts/${post.slug}`, siteUrl).href)
    return `    <item>
      <title>${escapeXml(post.title)}</title>
      <link>${link}</link>
      <guid>${link}</guid>
      <pubDate>${new Date(post.date).toUTCString()}</pubDate>
      <description>${escapeXml(post.seo_description)}</description>
    </item>`
  })

  setHeader(event, 'content-type', 'application/rss+xml; charset=utf-8')
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Zellmer.dev</title>
    <link>${escapeXml(new URL('/', siteUrl).href)}</link>
    <atom:link href="${escapeXml(new URL('/rss.xml', siteUrl).href)}" rel="self" type="application/rss+xml" />
    <description>Thoughts and concepts around Product, Design and Development.</description>
    <language>en</language>
${items.join('\n')}
  </channel>
</rss>
`
})
