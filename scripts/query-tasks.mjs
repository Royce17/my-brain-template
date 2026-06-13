#!/usr/bin/env node

/**
 * query-tasks.mjs
 * 查询 brain/tasks/ 中的任务
 *
 * 用法：
 *   node scripts/query-tasks.mjs                    # 列出所有待处理任务
 *   node scripts/query-tasks.mjs --status done      # 已完成的任务
 *   node scripts/query-tasks.mjs --priority high    # 高优先级任务
 *   node scripts/query-tasks.mjs --project my-brain # 按项目筛选
 *   node scripts/query-tasks.mjs --all              # 包括已完成的任务
 */

import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..')
const TASKS_DIR = path.join(ROOT, 'brain/tasks')

// 解析命令行参数
const args = process.argv.slice(2)
const flags = {}
for (let i = 0; i < args.length; i++) {
  if (args[i].startsWith('--')) {
    const key = args[i].slice(2)
    const value = args[i + 1] && !args[i + 1].startsWith('--') ? args[i + 1] : true
    flags[key] = value
    if (value !== true) i++
  }
}

// 解析单个任务（checkbox 行 + 缩进元数据）
function parseTask(lines, startIndex) {
  const checkboxLine = lines[startIndex]
  const checkboxMatch = checkboxLine.match(/^- \[([ x])\]\s+(.+)/)
  if (!checkboxMatch) return null

  const done = checkboxMatch[1] === 'x'
  const title = checkboxMatch[2].trim()

  // 收集缩进的元数据行
  const metadata = {}
  let i = startIndex + 1
  while (i < lines.length) {
    const line = lines[i]
    // 元数据行：以空格开头，格式为 "- key: value"
    const metaMatch = line.match(/^\s+- (\w+):\s*(.+)/)
    if (metaMatch) {
      const key = metaMatch[1]
      let value = metaMatch[2].trim()
      // 解析列表值（如 tags: [a, b]）
      if (value.startsWith('[') && value.endsWith(']')) {
        value = value.slice(1, -1).split(',').map(v => v.trim())
      }
      metadata[key] = value
      i++
    } else {
      break
    }
  }

  return { title, done, metadata, lineCount: i - startIndex }
}

// 扫描所有任务文件
function scanTasks() {
  const results = []
  if (!fs.existsSync(TASKS_DIR)) return results

  const files = fs.readdirSync(TASKS_DIR).filter(f => f.endsWith('.md'))
  for (const file of files) {
    const filePath = path.join(TASKS_DIR, file)
    const raw = fs.readFileSync(filePath, 'utf-8')
    const { data: frontmatter, content } = matter(raw)

    const lines = content.split('\n')
    const tasks = []

    for (let i = 0; i < lines.length; i++) {
      if (lines[i].match(/^- \[[ x]\]/)) {
        const task = parseTask(lines, i)
        if (task) {
          tasks.push({
            ...task,
            file,
            source: frontmatter.title || file,
          })
          i += task.lineCount - 1 // 跳过已处理的元数据行
        }
      }
    }

    results.push({ file, frontmatter, tasks })
  }

  return results
}

// 过滤任务
function filterTasks(allFiles, flags) {
  const filtered = []

  for (const { file, frontmatter, tasks } of allFiles) {
    const filteredTasks = tasks.filter(task => {
      // 默认不显示已完成的任务（除非 --all 或 --status done）
      if (task.done && !flags.all && flags.status !== 'done') return false
      if (!task.done && flags.status === 'done') return false

      // 状态过滤
      if (flags.status && task.metadata.status !== flags.status) return false

      // 优先级过滤
      if (flags.priority && task.metadata.priority !== flags.priority) return false

      // 项目过滤
      if (flags.project && task.metadata.project !== flags.project) return false

      // 标签过滤
      if (flags.tag) {
        const taskTags = task.metadata.tags || []
        if (!taskTags.includes(flags.tag)) return false
      }

      return true
    })

    if (filteredTasks.length > 0) {
      filtered.push({ file, frontmatter, tasks: filteredTasks })
    }
  }

  return filtered
}

// 格式化输出
function formatOutput(files) {
  if (files.length === 0) {
    console.log('没有匹配的任务。')
    return
  }

  for (const { file, frontmatter, tasks } of files) {
    console.log(`\n📄 ${frontmatter.title || file}`)
    console.log('─'.repeat(40))

    for (const task of tasks) {
      const checkbox = task.done ? '✅' : '⬜'
      const priority = task.metadata.priority ? ` [${task.metadata.priority}]` : ''
      const project = task.metadata.project ? ` (${task.metadata.project})` : ''
      const due = task.metadata.due ? ` ⏰ ${task.metadata.due}` : ''
      const status = task.metadata.status ? ` · ${task.metadata.status}` : ''

      console.log(`${checkbox} ${task.title}${priority}${project}${due}${status}`)
    }
  }

  // 统计
  const totalTasks = files.reduce((sum, f) => sum + f.tasks.length, 0)
  const doneTasks = files.reduce((sum, f) => sum + f.tasks.filter(t => t.done).length, 0)
  console.log(`\n📊 共 ${totalTasks} 个任务，${doneTasks} 个已完成`)
}

// --- Main ---
const allFiles = scanTasks()
const filtered = filterTasks(allFiles, flags)
formatOutput(filtered)
