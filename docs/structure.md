# Project Structure

```
my-brain/
├── brain/                        # Knowledge layer (private, not deployed)
│   ├── daily/                    # Daily journal notes
│   │   └── YYYY-MM-DD.md
│   ├── wiki/                     # Knowledge base
│   │   ├── concepts/             # Concept articles
│   │   ├── projects/             # Project notes
│   │   └── tools/                # Tool/method notes
│   ├── tasks/                    # Task management
│   │   ├── inbox.md              # Unprocessed tasks
│   │   ├── projects.md           # Tasks by project
│   │   ├── reading.md            # Reading list
│   │   └── archive.md            # Completed tasks
│   ├── raw/                      # Raw materials (clipped articles, links)
│   └── social/                   # Content creation
│       ├── drafts/               # Drafts for social platforms
│       └── published/            # Published content archive
│
├── sites/                        # All websites
│   └── personal/                 # Personal website (deployed)
│       ├── app/                  # Next.js app directory
│       │   ├── blog/             # Synced blog posts (auto-generated)
│       │   ├── data.ts           # Central data (projects, experience, etc.)
│       │   ├── page.tsx          # Homepage
│       │   ├── layout.tsx        # Root layout
│       │   ├── header.tsx        # Site header
│       │   ├── footer.tsx        # Site footer
│       │   └── ...
│       ├── components/           # React UI components
│       ├── lib/                  # Utility functions
│       ├── hooks/                # React hooks
│       ├── public/               # Static assets
│       └── package.json          # Site dependencies
│
├── scripts/                      # Utility scripts
│   ├── setup.mjs                 # Initialize brain/ for new users
│   ├── export-template.mjs       # Export clean template for sharing
│   ├── publish-sync.mjs          # Sync brain/wiki → website blog
│   ├── query-tasks.mjs           # Query and filter tasks
│   └── check-seo.mjs             # SEO quality checks
│
├── .opencode/                    # OpenCode agent config
│   └── agent/
│       ├── brain.md              # Brain/knowledge manager agent
│       └── site.md               # Website developer agent
│
├── AGENTS.md                     # AI agent operating manual
├── CLAUDE.md                     # Points to AGENTS.md
├── INSTALLATION.md               # Setup instructions
└── package.json                  # Root dependencies (scripts only)
```

## Two Layers

The repository has two distinct layers:

### 1. Knowledge Layer (`brain/`)

Private content that is **never deployed** to the website. This includes:
- Personal notes and journals
- Wiki articles (until published)
- Task lists
- Raw materials
- Social media drafts

### 2. Website Layer (`sites/personal/`)

Public content that gets deployed. This includes:
- The Next.js website
- Synced blog posts (from `brain/wiki/`)
- UI components
- Configuration files

## Data Flow

```
brain/wiki/  →  publish-sync.mjs  →  sites/personal/app/blog/
     ↓                                      ↓
  Your notes                      Published blog posts
```

When you set `publish: true` in a wiki article's frontmatter and run `node scripts/publish-sync.mjs`, the article is automatically converted to a blog post on your website.

## Adding a New Site

To add another website to your knowledge base:

1. Create a new directory under `sites/`:
   ```bash
   mkdir sites/my-new-site
   cd sites/my-new-site
   ```

2. Set up a new Next.js project:
   ```bash
   npx create-next-app@latest .
   ```

3. Reference your brain data:
   ```javascript
   // Example: read wiki articles
   import fs from 'fs'
   import path from 'path'
   import matter from 'gray-matter'

   const brainDir = path.join(process.cwd(), '../../brain/wiki')
   ```
