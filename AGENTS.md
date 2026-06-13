# my-brain -- AI Agent 操作手册

## 项目结构

```
my-brain/
├── brain/                    # 知识层（私密，不部署）
│   ├── daily/                # 每日笔记
│   │   └── YYYY-MM-DD.md
│   ├── wiki/                 # 知识库
│   │   ├── concepts/         # 概念和思考
│   │   ├── projects/         # 项目笔记
│   │   └── tools/            # 工具和方法
│   ├── tasks/                # 待办管理
│   │   ├── inbox.md          # 收件箱
│   │   ├── projects.md       # 按项目归类
│   │   ├── reading.md        # 阅读清单
│   │   └── archive.md        # 已完成归档
│   ├── raw/                  # 原始材料
│   └── social/               # 内容创作
│       ├── drafts/           # 草稿
│       └── published/        # 已发布归档
│
├── sites/                    # 所有网站
│   └── personal/             # 个人网站（公开，部署到 Cloudflare Pages）
│       ├── app/              # Next.js app 目录
│       ├── components/       # React 组件
│       ├── lib/              # 工具函数
│       ├── hooks/            # React hooks
│       ├── public/           # 静态资源
│       └── package.json      # 站点独立依赖
│
├── scripts/                  # 工具脚本
│   ├── publish-sync.mjs      # 同步 brain/wiki → sites/personal/app/blog
│   ├── query-tasks.mjs       # 查询 brain/tasks
│   └── check-seo.mjs         # SEO 检查
│
└── AGENTS.md                 # 本文件
```

## 数据合约

**私密层（AI 读写，不部署）：** `brain/` 目录下的所有内容
**公开层（部署到网站）：** `sites/personal/app/` 目录下的内容

**规则：**
- 永远不要在 `sites/personal/app/` 里手动创建博客文章。博客内容从 `brain/wiki/` 同步。
- 每个站点独立管理自己的依赖和配置。

## 知识库操作

### 记录每日笔记
写入 `brain/daily/YYYY-MM-DD.md`，格式：
```markdown
---
date: YYYY-MM-DD
tags: [daily]
---

# M月D日 周X

## 今天做了什么
- ...

## 学到的问题
- ...

## 技术思考
- ...
```

### 创建知识页面
写入 `brain/wiki/{category}/{slug}.md`，格式：
```markdown
---
title: "标题"
date: YYYY-MM-DD
tags: [tag1, tag2]
publish: true    # 加这行会同步到网站
---

# 标题

正文内容...
```

### 发布到网站
在 wiki 文件的 frontmatter 中加 `publish: true`，然后运行 `npm run sync`。
同步脚本会把 `publish: true` 的文件复制到 `sites/personal/app/blog/` 并更新 `sites/personal/app/data.ts`。

## 任务管理

### 任务文件格式
任务存储在 `brain/tasks/` 目录下，每个文件用 markdown checkbox + 缩进元数据：

```markdown
- [ ] 任务标题
  - status: inbox
  - priority: high
  - project: my-brain
  - due: 2026-06-20
  - tags: [tag1, tag2]
```

### 任务状态
- `inbox` - 未分类（新任务默认）
- `todo` - 待处理
- `in-progress` - 进行中
- `done` - 已完成

### 查询任务
```bash
node scripts/query-tasks.mjs                    # 列出所有待处理任务
node scripts/query-tasks.mjs --status done      # 已完成的任务
node scripts/query-tasks.mjs --priority high    # 高优先级任务
node scripts/query-tasks.mjs --project my-brain # 按项目筛选
node scripts/query-tasks.mjs --all              # 包括已完成的任务
```

## 网站操作

### 添加博客文章
1. 在 `brain/wiki/` 中写好文章，加 `publish: true`
2. 运行 `npm run sync`
3. 文章自动出现在网站博客列表

### 添加项目
编辑 `sites/personal/app/data.ts` 中的 `PROJECTS` 数组。

### 修改个人信息
编辑 `sites/personal/app/data.ts`（社交链接、邮箱）和 `sites/personal/app/header.tsx`（名字、副标题）。

## 常用命令

```bash
# 在 sites/personal/ 目录下运行
cd sites/personal
npm run dev          # 本地开发
npm run build        # 构建（自动先 sync）
npm run lint         # 代码检查

# 在根目录运行
node scripts/publish-sync.mjs    # 同步 wiki → 网站
node scripts/query-tasks.mjs     # 查询任务
node scripts/check-seo.mjs       # SEO 检查
```

## 新增站点

在 `sites/` 下创建新目录，独立搭建 Next.js 项目：

```bash
mkdir sites/{site-name}
cd sites/{site-name}
# 搭建 Next.js 项目
# 通过 ../../brain/ 引用知识库数据
```

## 文档维护

**每次对仓库做结构性或功能性变动时，必须同步更新 `docs/` 下的相关文档。**

具体规则：
- 目录结构变动 → 更新 `docs/structure.md`
- 任务管理相关变动 → 更新 `docs/tasks.md`
- 博客发布相关变动 → 更新 `docs/blog.md`
- 模板/分享相关变动 → 更新 `docs/template.md`
- 安装流程变动 → 更新 `INSTALLATION.md`
- 新增脚本或命令 → 更新对应文档的命令示例

判断标准：如果一个改动会让 AGENTS.md 或 README.md 中的描述过时，那么 `docs/` 中对应的文档也需要更新。
