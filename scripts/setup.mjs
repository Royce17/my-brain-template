#!/usr/bin/env node

/**
 * setup.mjs
 * 初始化 brain/ 目录结构，供新用户克隆后使用
 *
 * 用法：node scripts/setup.mjs
 */

import fs from 'fs'
import path from 'path'

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..')
const BRAIN_DIR = path.join(ROOT, 'brain')

const DIRS = [
  'brain/daily',
  'brain/wiki/concepts',
  'brain/wiki/projects',
  'brain/wiki/tools',
  'brain/tasks',
  'brain/raw',
  'brain/social/drafts',
  'brain/social/published',
]

const FILES = {
  'brain/tasks/inbox.md': `---
title: "收件箱"
updated: ${new Date().toISOString().slice(0, 10)}
---

# 收件箱

未分类的新任务都放在这里，定期整理到对应文件。

## 待处理

## 已完成
`,

  'brain/tasks/projects.md': `---
title: "项目任务"
updated: ${new Date().toISOString().slice(0, 10)}
---

# 项目任务

按项目归类的活跃任务。

## 待分配

（从 inbox 整理过来的任务放在这里）
`,

  'brain/tasks/reading.md': `---
title: "阅读清单"
updated: ${new Date().toISOString().slice(0, 10)}
---

# 阅读清单

想读的书、文章、论文等。

## 待阅读

## 已完成
`,

  'brain/tasks/archive.md': `---
title: "归档"
updated: ${new Date().toISOString().slice(0, 10)}
---

# 归档

已完成的任务定期移到这里。

## 已完成
`,
}

// --- Main ---
console.log('🧠 Initializing brain/ directory...\n')

// 创建目录
for (const dir of DIRS) {
  const full = path.join(ROOT, dir)
  if (!fs.existsSync(full)) {
    fs.mkdirSync(full, { recursive: true })
    console.log(`  📁 ${dir}`)
  }
}

// 创建文件
for (const [file, content] of Object.entries(FILES)) {
  const full = path.join(ROOT, file)
  if (!fs.existsSync(full)) {
    fs.writeFileSync(full, content, 'utf-8')
    console.log(`  📄 ${file}`)
  }
}

console.log('\n✅ Done! brain/ directory is ready.')
console.log('\nNext steps:')
console.log('  1. Edit brain/tasks/ to add your tasks')
console.log('  2. Create wiki articles in brain/wiki/')
console.log('  3. Run "cd sites/personal && npm run dev" to start the website')
