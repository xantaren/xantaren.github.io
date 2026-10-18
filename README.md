# Jayson Liang - Personal Site

The site is built with [Astro](https://astro.build/) and deployed as static HTML.

## Development

Use Node.js 22.22 or newer.

```sh
npm install
npm run dev
```

Build the static site into `dist/` and preview it locally with:

```sh
npm run build
npm run preview
```

## Pages

- `/` - Home
- `/now/` - Current updates
- `/blog/posts.html` - Blog listing
- `/blog/why_2024_sucks_for_junior_devs.html` - Article

Page templates live in `src/pages/` and preserve their metadata and direct URLs. `src/components/Desktop.astro` supplies the shared Aero desktop and all three apps. Desktop windows can overlap, move, resize, minimize, maximize, and close; mobile shows one focused app with a taskbar switcher. Files in `public/` are copied to the build output unchanged.

Desktop behavior lives in `public/desktop.js` and styling in `public/desktop.css`. The original `public/style.css` supplies Messenger chat styles. The Home conversation and contact form are in `src/content/home.html`; the Writer article body is in `src/content/article.html`.

The Now update is in [`src/content/now.md`](src/content/now.md). Use `## Jayson` for body sections, `## You` for question headings, and `## System` for the last-updated line. The desktop renders these sections as an email in Mail. Message text supports standard Markdown, including links, lists, bold, and italics.

## Deployment

The GitHub Actions workflow builds and deploys the site when changes are pushed to `main`. In the repository's Pages settings, set the publishing source to **GitHub Actions**. The existing `public/CNAME` keeps the custom domain in the build output.
