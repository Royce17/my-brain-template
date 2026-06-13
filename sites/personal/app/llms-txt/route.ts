import { WEBSITE_URL } from '@/lib/constants'
import { BLOG_POSTS } from '@/app/data'

export const dynamic = 'force-static'

export async function GET() {
  const blogList = BLOG_POSTS.map(
    (post) =>
      `- [${post.title}](${WEBSITE_URL}${post.link}): ${post.description}`,
  ).join('\n')

  const txt = `# 个人知识库与技术博客

> 记录技术思考、日常学习和项目进展的个人网站。包含项目展示、技术博客和学习笔记。

## 博客文章

${blogList}

## 关于

这是一个基于 AI 的个人知识管理系统。内容从私有知识库中同步，涵盖技术思考、商业模式分析、项目进展等。

## 联系

- Email: your@email.com

`

  return new Response(txt, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  })
}
