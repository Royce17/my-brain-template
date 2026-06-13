# my-brain - Installation Guide

## Prerequisites

- Node.js 20.x or later
- Git

## Installation Steps

1. **Clone the repository**

   ```bash
   git clone https://github.com/your-username/my-brain.git
   cd my-brain
   ```

2. **Install root dependencies** (for scripts)

   ```bash
   npm install
   ```

3. **Install site dependencies**

   ```bash
   cd sites/personal
   npm install
   ```

4. **Run the development server**

   ```bash
   cd sites/personal
   npm run dev
   ```

5. **Update the template data**

   Update the template data in the `sites/personal/app/data.ts` file.

   ```ts
   export const EMAIL = 'your@email.com'

   export const SOCIAL_LINKS = [
     {
       label: 'Github',
       link: 'your-github-url',
     },
     // Add your social links
   ]

   ...
   ```

6. **Add your blog posts**

   Create markdown files in `brain/wiki/` with `publish: true` in the frontmatter, then run the sync script:

   ```bash
   # From root directory
   node scripts/publish-sync.mjs
   ```

   This will sync your wiki posts to `sites/personal/app/blog/`.

7. **Project Structure**

   ```
   my-brain/
   ├── brain/              # Knowledge layer (private, not deployed)
   │   ├── daily/          # Daily journal
   │   ├── wiki/           # Knowledge base
   │   ├── tasks/          # Task management
   │   ├── raw/            # Raw materials
   │   └── social/         # Content creation
   ├── sites/
   │   └── personal/       # Personal website (deployed)
   ├── scripts/            # Utility scripts
   └── AGENTS.md           # AI agent instructions
   ```

8. **Additional Features**

   Want to add more animated components?
   Check out [Motion-Primitives](https://motion-primitives.com/) for additional animation components and templates.

9. **Deployment**

   You can deploy your site to any hosting platform that supports Next.js. The site is configured for Cloudflare Pages deployment.

   To build for production:

   ```bash
   cd sites/personal
   npm run build
   ```
