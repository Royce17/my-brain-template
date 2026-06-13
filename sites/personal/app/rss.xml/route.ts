import { WEBSITE_URL } from '@/lib/constants'
import { BLOG_POSTS } from '@/app/data'

export const dynamic = 'force-static'

export async function GET() {
  const items = BLOG_POSTS.map(
    (post) => `    <item>
      <title>${post.title}</title>
      <description>${post.description}</description>
      <link>${WEBSITE_URL}${post.link}</link>
      <guid>${WEBSITE_URL}${post.link}</guid>
      <pubDate>${new Date().toUTCString()}</pubDate>
    </item>`,
  ).join('\n')

  const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>个人知识库与技术博客</title>
    <link>${WEBSITE_URL}</link>
    <description>记录技术思考、日常学习和项目进展</description>
    <language>zh-CN</language>
    <atom:link href="${WEBSITE_URL}/rss.xml" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>`

  return new Response(rss, {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
    },
  })
}
