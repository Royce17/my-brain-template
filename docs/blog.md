# Blog Publishing

Blog posts are created in `brain/wiki/` and synced to the website automatically.

## Creating a Article

1. Create a markdown file in `brain/wiki/` under the appropriate category:

   ```bash
   # Concept/thinking article
   brain/wiki/concepts/my-article.md

   # Project notes
   brain/wiki/projects/my-project.md

   # Tool/method documentation
   brain/wiki/tools/my-tool.md
   ```

2. Add frontmatter with `publish: true`:

   ```markdown
   ---
   title: "My Article Title"
   date: 2026-06-13
   tags: [tech, tutorial, javascript]
   publish: true
   ---

   # My Article Title

   Introduction paragraph...

   ## Section 1

   Content...
   ```

3. Sync to website:

   ```bash
   node scripts/publish-sync.mjs
   ```

4. The article appears at `/blog/concepts/my-article`

## Frontmatter Fields

| Field | Required | Description |
|-------|----------|-------------|
| `title` | Yes | Article title |
| `date` | Yes | Publication date (YYYY-MM-DD) |
| `tags` | Yes | Classification tags |
| `publish` | Yes | Set to `true` to sync to website |

## URL Structure

Articles are organized by their directory:

```
brain/wiki/concepts/ats-vs-platform.md  →  /blog/concepts/ats-vs-platform
brain/wiki/projects/my-project.md       →  /blog/projects/my-project
brain/wiki/tools/nextjs-setup.md        →  /blog/tools/nextjs-setup
```

## Sync Process

The `publish-sync.mjs` script:

1. Scans `brain/wiki/` for files with `publish: true`
2. Converts markdown to MDX pages in `sites/personal/app/blog/`
3. Updates `sites/personal/app/data.ts` with the blog post list
4. Adds metadata (title, description) for SEO

## Unpublishing

To remove an article from the website:

1. Set `publish: false` in the frontmatter
2. Run `node scripts/publish-sync.mjs`

The script will remove the synced files from the website.

## Blog Layout

Blog posts use a special layout (`sites/personal/app/blog/layout.tsx`) that includes:

- Scroll progress indicator
- Copy URL button
- JSON-LD structured data for SEO
- Prose typography styling

## SEO Optimization

Run the SEO checker to verify your blog posts:

```bash
node scripts/check-seo.mjs
```

This checks for:
- Proper metadata exports
- Title and description length
- Open Graph tags
- JSON-LD schema
- Sitemap consistency
