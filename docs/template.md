# Template Usage Guide

This repository can be used as a template to create your own personal knowledge base + website.

## Quick Start

1. **Use the template**

   Click "Use this template" on GitHub, or clone the repo:

   ```bash
   git clone https://github.com/YOUR_USERNAME/my-brain-template.git
   cd my-brain-template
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

## What's Included

- **Personal Website**: Beautiful portfolio/blog site built with Next.js 15
- **Knowledge Base**: Organize notes, wiki articles, and tasks
- **Task Management**: Track tasks with structured markdown files
- **AI Support**: Built-in instructions for AI agents (Claude, etc.)

## Customization

### Personal Information

Edit `sites/personal/app/data.ts` to update:
- Your name and subtitle (`app/header.tsx`)
- Projects (PROJECTS array)
- Work experience (WORK_EXPERIENCE array)
- Social links (SOCIAL_LINKS array)
- Email (EMAIL constant)

### Website Design

- `sites/personal/app/globals.css` - Global styles and theme
- `sites/personal/app/layout.tsx` - Root layout (fonts, metadata)
- `sites/personal/components/` - Reusable UI components

## Documentation

- [Project Structure](./structure.md) - Detailed directory layout
- [Task Management](./tasks.md) - How to manage tasks
- [Blog Publishing](./blog.md) - How to publish articles

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS v4](https://tailwindcss.com)
- [Motion (Framer Motion)](https://motion.dev)
