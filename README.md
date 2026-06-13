# my-brain

Personal knowledge base + website template. Built with Next.js 15, React 19, Tailwind CSS v4, and Motion.

## Quick Start

1. **Clone the repository**

   ```bash
   git clone https://github.com/YOUR_USERNAME/my-brain.git
   cd my-brain
   ```

2. **Initialize your brain**

   ```bash
   node scripts/setup.mjs
   ```

   This creates the `brain/` directory structure for your personal notes, tasks, and wiki.

3. **Install dependencies**

   ```bash
   # Root dependencies (for scripts)
   npm install

   # Website dependencies
   cd sites/personal
   npm install
   ```

4. **Start development**

   ```bash
   cd sites/personal
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) to see your website.

## Project Structure

```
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
```

## Features

- **Knowledge Management**: Organize notes, wiki articles, and tasks in `brain/`
- **Personal Website**: Beautiful portfolio/blog site powered by Next.js
- **AI Integration**: Built-in support for AI agents (Claude, etc.)
- **Task Management**: Track tasks with structured markdown files
- **Content Sync**: Automatically sync wiki articles to your blog

## Task Management

Add tasks to `brain/tasks/inbox.md`:

```markdown
- [ ] Build a new feature
  - status: todo
  - priority: high
  - project: my-project
  - due: 2026-06-20
  - tags: [feature, important]
```

Query tasks:

```bash
node scripts/query-tasks.mjs                    # All pending tasks
node scripts/query-tasks.mjs --priority high    # High priority only
node scripts/query-tasks.mjs --project my-brain # By project
```

## Publishing Blog Posts

1. Create a wiki article in `brain/wiki/`:

   ```markdown
   ---
   title: "My Article"
   date: 2026-06-13
   tags: [tech, writing]
   publish: true
   ---

   # My Article

   Content here...
   ```

2. Sync to website:

   ```bash
   node scripts/publish-sync.mjs
   ```

3. The article appears on your website at `/blog/concepts/my-article`

## Deployment

Build for production:

```bash
cd sites/personal
npm run build
```

Deploy to Cloudflare Pages, Vercel, or any Next.js-compatible platform.

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS v4](https://tailwindcss.com)
- [Motion (Framer Motion)](https://motion.dev)

## License

MIT
