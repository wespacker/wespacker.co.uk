# wespacker.co.uk

Website for Wes Packer: Guerrilla Training on the homepage (informal, hands-on help with good, mostly open-source tools), consultancy for bigger jobs at /bigger-jobs/, with a blog and a personal "Beyond work" page. Built with Eleventy and deployed to Cloudflare Workers (static assets) via Workers Builds. The site is static and uses no tracking, ads, or cookies.

## Local development

```sh
npm install
npm start      # dev server at http://localhost:8080
npm run build  # outputs to _site/
npm test       # builds, then checks links, contrast and the no-scripts rule
```

## Writing a post

Add a Markdown file to `src/posts/` named `YYYY-MM-DD-slug.md`:

```md
---
title: My post title
---
Post body here.
```

The date comes from the filename. The post shows up on /blog/ automatically.

## The look

A hand-printed café poster. Colours are set at the top of `src/style.css`, with a dark version just below. Drawings are SVGs in `src/_includes/art/`. Fonts are self-hosted in `src/fonts/` under the SIL Open Font License.

Photos are in `src/images/`. To change the profile picture, replace `wes.webp` with another square image; it is used on the homepage and Bigger jobs.

## Cloudflare Workers Builds settings

| Setting                | Value           |
| ---------------------- | --------------- |
| Build command          | `npm run build` |
| Deploy command         | `npx wrangler deploy` |
| Build output directory | `_site`         |

Worker settings (name, assets folder, 404 page, branch previews) live in `wrangler.jsonc`.
| Production branch      | `main`          |

Node 22 comes from `.nvmrc`. Security headers live in `src/_headers`.

## Never commit secrets

Keys, `.env` files and similar are blocked in `.gitignore`. Put API tokens in Cloudflare's environment variables instead.
