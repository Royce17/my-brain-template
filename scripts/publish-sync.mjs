#!/usr/bin/env node

/**
 * publish-sync.mjs
 * 从 brain/wiki/ 中扫描 publish: true 的文件，同步到 sites/personal/app/blog/ 作为 MDX 页面
 * 同时更新 sites/personal/app/data.ts 中的 BLOG_POSTS 数组
 */

import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..')
const WIKI_DIR = path.join(ROOT, 'brain/wiki')
const BLOG_DIR = path.join(ROOT, 'sites/personal/app/blog')
const DATA_FILE = path.join(ROOT, 'sites/personal/app/data.ts')
const SYNCED_MARKER = '.synced-from-wiki'

function ensureDir(dir) {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true })
  }
}

function scanWiki(dir) {
  const results = []
  if (!fs.existsSync(dir)) return results

  const entries = fs.readdirSync(dir, { withFileTypes: true })
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      results.push(...scanWiki(fullPath))
    } else if (entry.name.endsWith('.md')) {
      const raw = fs.readFileSync(fullPath, 'utf-8')
      const { data, content } = matter(raw)
      if (data.publish === true) {
        const relativePath = path.relative(WIKI_DIR, fullPath)
        const slug = relativePath.replace(/\.md$/, '').replace(/\\/g, '/')
        results.push({
          slug,
          title: data.title || slug.split('/').pop(),
          date: data.date || new Date().toISOString().slice(0, 10),
          tags: data.tags || [],
          content,
          sourcePath: fullPath,
        })
      }
    }
  }
  return results
}

function cleanSyncedPosts() {
  // 找到所有带 .synced-from-wiki 标记的目录并删除
  if (!fs.existsSync(BLOG_DIR)) return

  const entries = fs.readdirSync(BLOG_DIR, { withFileTypes: true })
  for (const entry of entries) {
    if (entry.isDirectory()) {
      const markerPath = path.join(BLOG_DIR, entry.name, SYNCED_MARKER)
      if (fs.existsSync(markerPath)) {
        fs.rmSync(path.join(BLOG_DIR, entry.name), { recursive: true })
      }
    }
  }
}

function syncFiles(published) {
  cleanSyncedPosts()

  for (const post of published) {
    const targetDir = path.join(BLOG_DIR, post.slug)
    ensureDir(targetDir)

    // 写 MDX 文件（保留 frontmatter 作为 export const metadata）
    const mdxContent = `export const metadata = {
  title: '${post.title.replace(/'/g, "\\'")}',
  description: '${post.content.split('\n').find(l => l.trim() && !l.startsWith('#'))?.trim().slice(0, 100).replace(/'/g, "\\'") || ''}',
}

${post.content}`

    fs.writeFileSync(path.join(targetDir, 'page.mdx'), mdxContent, 'utf-8')

    // 写标记文件
    fs.writeFileSync(path.join(targetDir, SYNCED_MARKER), post.sourcePath, 'utf-8')
  }
}

function updateDataTS(published) {
  let data = fs.readFileSync(DATA_FILE, 'utf-8')

  const posts = published
    .sort((a, b) => b.date.localeCompare(a.date))
    .map((post, i) => {
      const description = post.content.split('\n').find(l => l.trim() && !l.startsWith('#'))?.trim() || ''
      return `  {
    title: '${post.title.replace(/'/g, "\\'")}',
    description: '${description.slice(0, 100).replace(/'/g, "\\'")}',
    link: '/blog/${post.slug}',
    uid: 'blog-${i + 1}',
  }`
    })

  const newBlock = `export const BLOG_POSTS: BlogPost[] = [\n${posts.join(',\n')},\n]`

  data = data.replace(
    /export const BLOG_POSTS: BlogPost\[?\]? = \[[\s\S]*?\]/,
    newBlock
  )

  fs.writeFileSync(DATA_FILE, data, 'utf-8')
}

// --- Main ---
console.log('🔄 Syncing wiki → site...')

const published = scanWiki(WIKI_DIR)
console.log(`   Found ${published.length} published post(s)`)

if (published.length > 0) {
  syncFiles(published)
  updateDataTS(published)
  console.log(`   Synced to sites/personal/app/blog/`)
  console.log(`   Updated sites/personal/app/data.ts`)
} else {
  cleanSyncedPosts()
  // 重置 BLOG_POSTS 为空
  let data = fs.readFileSync(DATA_FILE, 'utf-8')
  data = data.replace(
    /export const BLOG_POSTS: BlogPost\[?\]? = \[[\s\S]*?\]/,
    'export const BLOG_POSTS: BlogPost[] = []'
  )
  fs.writeFileSync(DATA_FILE, data, 'utf-8')
  console.log('   No published posts. Cleared BLOG_POSTS.')
}

console.log('✅ Done')
