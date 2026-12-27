# Mayank Kumar | Engineering portfolio

A React + Vite portfolio with a static Markdown publication. No account, database or API keys are required to run it.

## Run locally

Use Node.js 22.12+ and npm. From this directory:

```sh
npm ci
npm run dev
```

Open the local URL Vite prints. For a production preview, run `npm run build` followed by `npm run preview`. Deploy the contents of `dist` at the site root and configure the host to serve `index.html` for client routes such as `/blog/<slug>` (not for missing assets).

Copy `.env.example` to `.env.local` and set `VITE_SITE_URL` to your public origin before the production build. The build writes crawlable HTML summaries, canonical links, homepage profile structured data, and a sitemap for the homepage, blog index, and published articles. Full interactive pages load with React. No domain is assumed in local development.

After deployment, verify the portfolio URL prefix in Google Search Console, submit `sitemap.xml` under that prefix, and use URL Inspection to request indexing for the homepage. Link to the canonical portfolio URL from public professional profiles. Indexing and rankings are not guaranteed.

## Free deployment with GitHub Actions (GitHub Pages)

This project includes a ready workflow at `.github/workflows/deploy-pages.yml`.

1. Push this project to GitHub.
2. In your repository, open **Settings → Pages**.
3. Set **Build and deployment** source to **GitHub Actions**.
4. Push to `main` (or run the workflow manually from **Actions**).

The workflow builds with the correct Vite base path for both:
- `https://<user>.github.io/` (user/organization site repo), and
- `https://<user>.github.io/<repo>/` (project site repo).

## Count visits from LinkedIn

1. Create a hosted site at [GoatCounter](https://www.goatcounter.com/). If your dashboard is `https://example.goatcounter.com`, your public site code is `example`.
2. Under **GitHub repository Settings → Secrets and variables → Actions → Variables**, add `VITE_GOATCOUNTER_CODE` with that code. Run the Pages deployment again. With no code set, the portfolio loads no analytics script.
3. Share `https://mkyk55.github.io/portfolio/?utm_source=linkedin&utm_campaign=portfolio` on LinkedIn (substitute your own portfolio URL if using a custom domain).
4. Open **Campaigns** in your GoatCounter dashboard and look for `portfolio` with source `linkedin`. These are measured site visits, not LinkedIn impressions or an exact count of clicks. Blocked analytics and visits before activation are not counted. Section expansions do not create extra hits.

## Project structure

```text
index.html, package.json, package-lock.json, vite.config.js
.env.example, .gitignore, README.md
public/                 mark.svg, robots.txt; put the real resume.pdf here
scripts/                build-sitemap.js
src/
  main.jsx, App.jsx, styles.css
  assets/images/        profile.jpg, banner.jpg
  components/           Hero.jsx, Navigation.jsx, Contact.jsx,
                        PortfolioSections.jsx, portfolio-sections.css
  pages/                BlogPage.jsx, BlogDetailPage.jsx, blog.css
  data/                 profile.js, socialLinks.js, skills.js, approach.js,
                        experience.js, projects.js, education.js, blogs.js, categories.js
  blogs/                publicationPlugin.js, understanding-rag.md,
                        python-best-practices.md, getting-started-with-ai-agents.md
    covers/             agents.svg, python.svg, retrieval.svg
```

## Update the portfolio

- **Profile:** Edit `src/data/profile.js` for the headline, intro, location, availability, and toolkit. Replace the JPEGs in `src/assets/images` or update the two imports to use new filenames. The portrait and banner are separate so they can keep their own aspect ratios.
- **Contact:** Edit `src/data/socialLinks.js` for LinkedIn, email, phone, and optional GitHub. By default the form prepares a draft and offers Gmail, Outlook.com, or the visitor's mail app; the visitor sends the message there. To enable delivery, implement a server endpoint that validates `name`, `email`, `subject`, and `message`, applies abuse controls, and returns a successful status only after acceptance. Set `VITE_CONTACT_ENDPOINT` and configure CORS for the site origin. Never put mail credentials in `VITE_*` variables.
- **Resume:** Put the actual document in `public/resume.pdf` and set `profile.resume` to `/resume.pdf`. The navigation and hero will then offer downloads. Until then neither links to a nonexistent file.
- **Skills:** Add a name to the appropriate category in `src/data/skills.js`. Use its `overrides` map to hide a skill or set a verified proficiency or description; the generated ID starts with the category ID. Do not assign invented proficiency levels.
- **Projects:** Copy an existing record in `src/data/projects.js`, assign a unique ID, choose a category, and fill in the description, detail and stack. Set `thumbnail` to a cover imported from `src/assets/projects/` or to a custom image URL. Repository and demo links are optional.
- **Experience:** Maintain the resume-backed career timeline in `src/data/experience.js`, newest role first. Each record includes the company, title, period and location. Optional fields include `employmentType`, `logo`, `responsibilities`, `contributions`, `achievements`, and `technologies`.
- **Education:** Add verified items to the corresponding `items` arrays in `src/data/education.js`; empty groups are hidden. Edit `src/data/approach.js` for the biography and leadership principles.
- **Appearance:** First-time visitors see the light theme. The header toggle remembers a light or dark choice on the device. Both palettes, syntax colors and card styling tokens live in `src/styles.css`; section and article styles use those shared tokens.

## Create and publish an article

1. Create a Markdown file in `src/blogs`. Use one article title in the catalog, then `##` and `###` headings in the body for navigation. Fenced code blocks take a language name. GFM tables and standard Markdown images are supported.
2. Add an original cover under `src/blogs/covers`. For inline images, use a stable public URL; anything in `public` is publicly accessible.
3. Copy one entry in `src/data/blogs.js`. Set a unique ID and URL-safe slug, title, subtitle, excerpt, category, author, tags, keywords, ISO dates and reading time. Set `contentPath` and `coverImage` to the new `/src/blogs/...` paths. Categories are maintained in `src/data/categories.js`.
4. Set `published: false` while drafting. Mark original work `demo: false`; the three starter articles are explicitly samples. Set `featured: true` to nominate a published article for the featured spot.
5. To review locally, temporarily set `published: true`, open `/blog/<slug>` and check search, formatting, and mobile layout. Restore `false` before building if it is not ready for publication.
6. To release, set `published: true`, build and redeploy. Set it back to `false` and redeploy to unpublish. The build plugin includes only published metadata, Markdown and covers in the production catalog. Do not publish the development server or store confidential material in the source repository.

Optionally start the Markdown file with YAML front matter to override any of the following catalog fields:

```yaml
---
title: Designing a streaming import
description: Process large inputs without loading the entire file into memory.
date: 2026-05-20
category: Python Development
tags: [Python, Streaming]
coverImage: /src/blogs/covers/python.svg
featured: true
---
```

`description` sets the excerpt and search/social preview; `date` sets the publication date (`YYYY-MM-DD`). Omitted fields keep their catalog values. The catalog alone controls slugs and publication status: neither an unlisted file nor front matter can publish a draft. Front matter is stripped before rendering. Static article summaries, Open Graph previews, `BlogPosting` JSON-LD and the sitemap use the same published catalog as the app. For a subdirectory deployment, set `SITE_BASE` to the same path passed to Vite’s `--base` (the Pages workflow sets both).

## Future CMS or API

Replace the published catalog and article loader behind `virtual:published-blog` with a read-only published-content adapter. Keep slugs and metadata stable so existing links continue to work, and update sitemap generation to use the same catalog. A Django/FastAPI backend or CMS can manage authenticated editing, media uploads, previews and publication separately; enforce draft access on the server. No admin login or frontend write credentials are included here.
