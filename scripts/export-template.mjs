#!/usr/bin/env node

/**
 * export-template.mjs
 * 导出干净的模板仓库（不含私人内容）
 *
 * 用法：
 *   node scripts/export-template.mjs                    # 导出到 /tmp/my-brain-template
 *   node scripts/export-template.mjs --out ~/my-template # 导出到指定目录
 */

import fs from 'fs'
import path from 'path'
import { execSync } from 'child_process'

// 解析参数
const args = process.argv.slice(2)
let outDir = path.join('/tmp', 'my-brain-template')
for (let i = 0; i < args.length; i++) {
  if (args[i] === '--out' && args[i + 1]) {
    outDir = path.resolve(args[i + 1])
    i++
  }
}

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..')

// 需要排除的目录和文件
const EXCLUDE_DIRS = [
  '.git',
  'node_modules',
  '.next',
  'brain',           // 私人内容，不导出
  'sites/personal/node_modules',
  'sites/personal/.next',
]

// 需要包含的 brain/ 占位结构（不含实际内容）
const BRAIN_PLACEHOLDER_DIRS = [
  'brain/daily',
  'brain/wiki/concepts',
  'brain/wiki/projects',
  'brain/wiki/tools',
  'brain/tasks',
  'brain/raw',
  'brain/social/drafts',
  'brain/social/published',
]

function ensureDir(dir) {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true })
  }
}

function shouldExclude(filePath) {
  const rel = path.relative(ROOT, filePath)
  return EXCLUDE_DIRS.some(ex => rel === ex || rel.startsWith(ex + '/'))
}

function copyDir(src, dest) {
  if (!fs.existsSync(src)) return
  const entries = fs.readdirSync(src, { withFileTypes: true })

  for (const entry of entries) {
    const srcPath = path.join(src, entry.name)
    const destPath = path.join(dest, entry.name)

    if (shouldExclude(srcPath)) continue

    if (entry.isDirectory()) {
      ensureDir(destPath)
      copyDir(srcPath, destPath)
    } else {
      fs.copyFileSync(srcPath, destPath)
    }
  }
}

// --- Main ---
console.log('📦 Exporting template...\n')
console.log(`   Source: ${ROOT}`)
console.log(`   Output: ${outDir}\n`)

// 清理输出目录
if (fs.existsSync(outDir)) {
  fs.rmSync(outDir, { recursive: true })
}
ensureDir(outDir)

// 复制文件（排除 .git, node_modules, brain/ 等）
console.log('   Copying files...')
copyDir(ROOT, outDir)

// 创建 brain/ 占位目录（不含实际内容）
console.log('   Creating brain/ placeholder...')
for (const dir of BRAIN_PLACEHOLDER_DIRS) {
  ensureDir(path.join(outDir, dir))
}

// 复制 setup.mjs（确保它被包含）
const setupSrc = path.join(ROOT, 'scripts', 'setup.mjs')
const setupDest = path.join(outDir, 'scripts', 'setup.mjs')
if (!fs.existsSync(setupDest) && fs.existsSync(setupSrc)) {
  ensureDir(path.join(outDir, 'scripts'))
  fs.copyFileSync(setupSrc, setupDest)
}

// 更新 .gitignore（添加 brain/ 排除规则）
console.log('   Updating .gitignore...')
const gitignorePath = path.join(outDir, '.gitignore')
let gitignore = fs.readFileSync(gitignorePath, 'utf-8')

// 在 .gitignore 末尾添加 brain/ 规则（如果还没有）
if (!gitignore.includes('# Private knowledge base (do not commit)')) {
  gitignore += `\n# Private knowledge base (do not commit)\nbrain/\n`
  fs.writeFileSync(gitignorePath, gitignore, 'utf-8')
}

// 创建 README.md
console.log('   Creating README.md...')
const readme = `# my-brain

Personal knowledge base + website template. Built with Next.js 15, React 19, Tailwind CSS v4, and Motion.

## Quick Start

1. **Clone the repository**

   \`\`\`bash
   git clone https://github.com/YOUR_USERNAME/my-brain.git
   cd my-brain
   \`\`\`

2. **Initialize your brain**

   \`\`\`bash
   node scripts/setup.mjs
   \`\`\`

   This creates the \`brain/\` directory structure for your personal notes, tasks, and wiki.

3. **Install dependencies**

   \`\`\`bash
   # Root dependencies (for scripts)
   npm install

   # Website dependencies
   cd sites/personal
   npm install
   \`\`\`

4. **Start development**

   \`\`\`bash
   cd sites/personal
   npm run dev
   \`\`\`

   Open [http://localhost:3000](http://localhost:3000) to see your website.

## Project Structure

\`\`\`
my-brain/
├── brain/                    # Your personal knowledge base (private)
│   ├── daily/                # Daily journal notes
│   ├── wiki/                 # Knowledge base articles
│   ├── tasks/                # Task management
│   ├── raw/                  # Raw materials
│   └── social/               # Content creation
│
├── sites/                    # Websites
│   └── personal/             # Personal website (deployed)
│       ├── app/              # Next.js app
│       ├── components/       # React components
│       └── ...
│
├── scripts/                  # Utility scripts
│   ├── setup.mjs             # Initialize brain/
│   ├── publish-sync.mjs      # Sync wiki → website
│   ├── query-tasks.mjs       # Query tasks
│   └── check-seo.mjs         # SEO checks
│
└── AGENTS.md                 # AI agent instructions
\`\`\`

## Features

- **Knowledge Management**: Organize notes, wiki articles, and tasks in \`brain/\`
- **Personal Website**: Beautiful portfolio/blog site powered by Next.js
- **AI Integration**: Built-in support for AI agents (Claude, etc.)
- **Task Management**: Track tasks with structured markdown files
- **Content Sync**: Automatically sync wiki articles to your blog

## Task Management

Add tasks to \`brain/tasks/inbox.md\`:

\`\`\`markdown
- [ ] Build a new feature
  - status: todo
  - priority: high
  - project: my-project
  - due: 2026-06-20
  - tags: [feature, important]
\`\`\`

Query tasks:

\`\`\`bash
node scripts/query-tasks.mjs                    # All pending tasks
node scripts/query-tasks.mjs --priority high    # High priority only
node scripts/query-tasks.mjs --project my-brain # By project
\`\`\`

## Publishing Blog Posts

1. Create a wiki article in \`brain/wiki/\`:

   \`\`\`markdown
   ---
   title: "My Article"
   date: 2026-06-13
   tags: [tech, writing]
   publish: true
   ---

   # My Article

   Content here...
   \`\`\`

2. Sync to website:

   \`\`\`bash
   node scripts/publish-sync.mjs
   \`\`\`

3. The article appears on your website at \`/blog/concepts/my-article\`

## Deployment

Build for production:

\`\`\`bash
cd sites/personal
npm run build
\`\`\`

Deploy to Cloudflare Pages, Vercel, or any Next.js-compatible platform.

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS v4](https://tailwindcss.com)
- [Motion (Framer Motion)](https://motion.dev)

## License

MIT
`

fs.writeFileSync(path.join(outDir, 'README.md'), readme, 'utf-8')

// 初始化 git
console.log('   Initializing git...')
execSync('git init', { cwd: outDir, stdio: 'ignore' })
execSync('git add -A', { cwd: outDir, stdio: 'ignore' })
execSync('git commit -m "init: my-brain template"', { cwd: outDir, stdio: 'ignore' })

console.log(`\n✅ Template exported to: ${outDir}`)
console.log('\nNext steps:')
console.log(`  1. cd ${outDir}`)
console.log('  2. Create a new GitHub repo')
console.log('  3. git remote add origin <repo-url>')
console.log('  4. git push -u origin main')
