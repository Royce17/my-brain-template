import { BLOG_POSTS } from '@/app/data'
import fs from 'fs'
import path from 'path'

export const dynamic = 'force-static'

function getBlogContent(link: string): string {
  // 从构建后的 MDX 文件中提取纯文本内容
  // 由于是 static export，我们从 data.ts 的描述中构建摘要
  const slug = link.replace('/blog/', '')
  const mdxPath = path.join(
    process.cwd(),
    'app',
    'blog',
    ...slug.split('/'),
    'page.mdx',
  )

  try {
    const raw = fs.readFileSync(mdxPath, 'utf-8')
    // 移除 export const metadata 和 frontmatter
    const cleaned = raw
      .replace(/export const metadata = \{[\s\S]*?\}/g, '')
      .replace(/^---[\s\S]*?---/m, '')
      .trim()
    return cleaned
  } catch {
    return ''
  }
}

export async function GET() {
  const sections = BLOG_POSTS.map((post) => {
    const content = getBlogContent(post.link)
    return `## ${post.title}

${post.description}

${content}
`
  })

  const txt = `# 个人知识库与技术博客 (完整版)

> 记录技术思考、日常学习和项目进展的个人网站。包含项目展示、技术博客和学习笔记。

${sections.join('\n---\n\n')}

---

## 关于本站

这是一个基于 AI 的个人知识管理系统。使用 Next.js 构建，部署在 Cloudflare Pages。
内容从私有知识库（GitHub 仓库）中同步到公开网站。

## 联系

- Email: your@email.com
- GitHub: https://github.com
`

  return new Response(txt, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  })
}
