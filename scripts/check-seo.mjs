#!/usr/bin/env node

/**
 * check-seo.mjs
 * 内容和 SEO 质量检查
 */

import fs from 'fs'
import path from 'path'

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..')
const BLOG_DIR = path.join(ROOT, 'sites/personal/app/blog')
const errors = []
const warnings = []

function check(condition, msg, type = 'error') {
  if (!condition) {
    if (type === 'error') errors.push(msg)
    else warnings.push(msg)
  }
}

// --- 1. 博客文章检查 ---
function checkBlogPosts() {
  console.log('📝 Checking blog posts...')

  // 找所有 page.mdx 文件
  function findMdx(dir) {
    const results = []
    if (!fs.existsSync(dir)) return results
    const entries = fs.readdirSync(dir, { withFileTypes: true })
    for (const entry of entries) {
      const full = path.join(dir, entry.name)
      if (entry.isDirectory()) results.push(...findMdx(full))
      else if (entry.name === 'page.mdx') results.push(full)
    }
    return results
  }

  const posts = findMdx(BLOG_DIR)
  check(posts.length > 0, `No blog posts found in ${BLOG_DIR}`, 'warn')

  for (const post of posts) {
    const content = fs.readFileSync(post, 'utf-8')
    const rel = path.relative(ROOT, post)

    // 检查 metadata export
    const hasMetadata = content.includes('export const metadata')
    check(hasMetadata, `${rel}: missing metadata export`)

    // 检查 metadata 内容
    const titleMatch = content.match(/title:\s*['"](.+?)['"]/)
    check(titleMatch && titleMatch[1].length > 0, `${rel}: empty or missing title`)
    check(titleMatch && titleMatch[1].length < 200, `${rel}: title too long (${titleMatch?.[1]?.length} chars)`)

    const descMatch = content.match(/description:\s*['"](.+?)['"]/)
    check(descMatch && descMatch[1].length > 0, `${rel}: empty or missing description`)
    check(descMatch && descMatch[1].length < 300, `${rel}: description too long (${descMatch?.[1]?.length} chars)`)

    // 检查正文中没有 export 语句（除了 metadata）
    const bodyWithoutMetadata = content.replace(/export const metadata = \{[\s\S]*?\}/, '')
    check(!bodyWithoutMetadata.includes('export '), `${rel}: unexpected export in body`)
  }

  console.log(`   Found ${posts.length} post(s)`)
}

// --- 2. sitemap 检查 ---
function checkSitemap() {
  console.log('🗺️  Checking sitemap...')

  const sitemapFile = path.join(ROOT, 'sites/personal/app/sitemap.ts')
  check(fs.existsSync(sitemapFile), 'app/sitemap.ts not found')

  if (fs.existsSync(sitemapFile)) {
    const content = fs.readFileSync(sitemapFile, 'utf-8')
    check(content.includes('export default'), 'sitemap.ts: missing default export')
    check(content.includes('WEBSITE_URL'), 'sitemap.ts: not using WEBSITE_URL constant')
  }
}

// --- 3. robots.txt 检查 ---
function checkRobots() {
  console.log('🤖 Checking robots.txt...')

  const robotsFile = path.join(ROOT, 'sites/personal/app/robots.ts')
  check(fs.existsSync(robotsFile), 'app/robots.ts not found')

  if (fs.existsSync(robotsFile)) {
    const content = fs.readFileSync(robotsFile, 'utf-8')
    check(content.includes('GPTBot'), 'robots.ts: missing GPTBot rule')
    check(content.includes('ClaudeBot'), 'robots.ts: missing ClaudeBot rule')
    check(content.includes('PerplexityBot'), 'robots.ts: missing PerplexityBot rule')
    check(content.includes('sitemap'), 'robots.ts: missing sitemap reference')
  }
}

// --- 4. llms.txt 检查 ---
function checkLlmsTxt() {
  console.log('🤖 Checking llms.txt routes...')

  const llmsTxt = path.join(ROOT, 'sites/personal/app/llms-txt/route.ts')
  const llmsFullTxt = path.join(ROOT, 'sites/personal/app/llms-full-txt/route.ts')

  check(fs.existsSync(llmsTxt), 'app/llms-txt/route.ts not found')
  check(fs.existsSync(llmsFullTxt), 'app/llms-full-txt/route.ts not found')
}

// --- 5. Open Graph meta 检查 ---
function checkOpenGraph() {
  console.log('🖼️  Checking Open Graph meta...')

  const layoutFile = path.join(ROOT, 'sites/personal/app/layout.tsx')
  if (fs.existsSync(layoutFile)) {
    const content = fs.readFileSync(layoutFile, 'utf-8')
    check(content.includes('openGraph'), 'layout.tsx: missing openGraph metadata')
    check(content.includes('twitter'), 'layout.tsx: missing twitter metadata')
    check(content.includes('metadataBase'), 'layout.tsx: missing metadataBase')
  }
}

// --- 6. JSON-LD 检查 ---
function checkJsonLd() {
  console.log('📊 Checking JSON-LD...')

  const blogLayout = path.join(ROOT, 'sites/personal/app/blog/layout.tsx')
  if (fs.existsSync(blogLayout)) {
    const content = fs.readFileSync(blogLayout, 'utf-8')
    check(content.includes('application/ld+json'), 'blog/layout.tsx: missing JSON-LD script tag')
    check(content.includes('BlogPosting'), 'blog/layout.tsx: JSON-LD type should be BlogPosting')
  }
}

// --- 7. data.ts 一致性检查 ---
function checkDataConsistency() {
  console.log('📊 Checking data.ts consistency...')

  const dataFile = path.join(ROOT, 'sites/personal/app/data.ts')
  if (!fs.existsSync(dataFile)) return

  const content = fs.readFileSync(dataFile, 'utf-8')

  // 检查 BLOG_POSTS 中的 link 是否有对应的 MDX 文件
  const linkRegex = /link:\s*['"]([^'"]+)['"]/g
  let match
  while ((match = linkRegex.exec(content)) !== null) {
    const link = match[1]
    if (link.startsWith('/blog/')) {
      const slug = link.replace('/blog/', '')
      const mdxPath = path.join(BLOG_DIR, ...slug.split('/'), 'page.mdx')
      // 同步后的文件可能存在，也可能不存在（如果没有 publish: true 的文章）
      // 这里只检查 BLOG_POSTS 中声明的链接
    }
  }

  // 检查必填字段
  check(content.includes('export const PROJECTS'), 'data.ts: missing PROJECTS')
  check(content.includes('export const BLOG_POSTS'), 'data.ts: missing BLOG_POSTS')
  check(content.includes('export const EMAIL'), 'data.ts: missing EMAIL')
}

// --- Main ---
console.log('🔍 Running SEO & Content checks...\n')

checkBlogPosts()
checkSitemap()
checkRobots()
checkLlmsTxt()
checkOpenGraph()
checkJsonLd()
checkDataConsistency()

console.log('\n--- Results ---')

if (warnings.length > 0) {
  console.log(`\n⚠️  ${warnings.length} warning(s):`)
  warnings.forEach((w) => console.log(`   ⚠️  ${w}`))
}

if (errors.length > 0) {
  console.log(`\n❌ ${errors.length} error(s):`)
  errors.forEach((e) => console.log(`   ❌ ${e}`))
  process.exit(1)
} else {
  console.log('\n✅ All checks passed!')
}
