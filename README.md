# my-brain

Personal knowledge base + website template. Built with Next.js 15, React 19, Tailwind CSS v4, and Motion.

## Features

- **Knowledge Management**: Organize notes, wiki articles, and tasks
- **Personal Website**: Beautiful portfolio/blog site
- **Task Management**: Track tasks with structured markdown
- **AI Integration**: Built-in support for AI agents
- **Content Sync**: Automatically sync wiki articles to your blog

## Quick Start

```bash
# Clone the repo
git clone https://github.com/your-username/my-brain.git
cd my-brain

# Initialize brain/ structure
node scripts/setup.mjs

# Install dependencies
npm install
cd sites/personal && npm install

# Start development
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see your website.

## Documentation

- **[Template Usage](./docs/template.md)** - How to use this as a template
- **[Project Structure](./docs/structure.md)** - Detailed directory layout
- **[Task Management](./docs/tasks.md)** - How to manage tasks
- **[Blog Publishing](./docs/blog.md)** - How to publish articles
- **[Installation Guide](./INSTALLATION.md)** - Setup instructions

## Project Structure

```
my-brain/
├── brain/                    # Knowledge layer (private)
│   ├── daily/                # Daily journal
│   ├── wiki/                 # Knowledge base
│   ├── tasks/                # Task management
│   ├── raw/                  # Raw materials
│   └── social/               # Content creation
│
├── sites/                    # Websites
│   └── personal/             # Personal website (deployed)
│
├── scripts/                  # Utility scripts
│   ├── setup.mjs             # Initialize brain/
│   ├── export-template.mjs   # Export for sharing
│   ├── publish-sync.mjs      # Sync wiki → website
│   ├── query-tasks.mjs       # Query tasks
│   └── check-seo.mjs         # SEO checks
│
└── docs/                     # Documentation
```

## Task Management

Add tasks to `brain/tasks/inbox.md`:

```markdown
- [ ] Build a new feature
  - status: todo
  - priority: high
  - project: my-project
  - due: 2026-06-20
```

Query tasks:

```bash
node scripts/query-tasks.mjs                    # All pending
node scripts/query-tasks.mjs --priority high    # High priority
node scripts/query-tasks.mjs --project my-brain # By project
```

## Blog Publishing

1. Create wiki article in `brain/wiki/`
2. Set `publish: true` in frontmatter
3. Run `node scripts/publish-sync.mjs`
4. Article appears on your website

## Sharing as Template

```bash
# Export clean template (without private content)
node scripts/export-template.mjs --out ~/my-template

# Push to GitHub
cd ~/my-template
gh repo create my-brain-template --public --source=. --push
```

See [Template Usage Guide](./docs/template.md) for details.

## Tech Stack

- [Next.js 15](https://nextjs.org/) - React framework
- [Tailwind CSS v4](https://tailwindcss.com) - Styling
- [Motion](https://motion.dev) - Animations
- [MDX](https://mdxjs.com) - Blog content

## License

MIT
