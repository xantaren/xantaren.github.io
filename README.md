# Jayson Liang — Personal Site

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

- `/` — Home
- `/now/` — Current updates
- `/blog/posts.html` — Blog listing
- `/blog/why_2024_sucks_for_junior_devs.html` — Article

Page templates live in `src/pages/`. Files in `public/` are copied to the build output unchanged.

The Now page conversation is in [`src/content/now.md`](src/content/now.md). Add a `## Jayson`, `## You`, or `## System` heading for each message. Message text supports standard Markdown, including links, lists, bold, and italics.

## Deployment

The GitHub Actions workflow builds and deploys the site when changes are pushed to `main`. In the repository's Pages settings, set the publishing source to **GitHub Actions**. The existing `public/CNAME` keeps the custom domain in the build output.
