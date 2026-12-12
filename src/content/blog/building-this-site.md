---
title: Building this site with Astro and Pure
description: How a Markdown file becomes a blog post, a search result, and an RSS entry.
publishDate: 2026-12-12
tags: [Astro, Web development]
---

The first project in my portfolio is the site you’re reading. A project page shows what I built. The blog gives me room to explain decisions that aren’t obvious from the finished page.

## One file, several places

This post lives in `src/content/blog/building-this-site.md`. The title, date, and tags at the top of the file tell Astro where to put it in the archive. Changing the title here also updates the homepage and the RSS feed.

The filename does a different job: it sets the URL. That means I can rewrite the headline without breaking a link someone saved.

## Search without a server

After Astro generates the HTML, Pagefind reads the finished pages and builds a search index. When you [search this site](/search), your browser downloads the parts of that index it needs. There’s no separate database to keep in sync.

The trade-off is that publishing a correction requires a new build. For a personal blog, that’s a small price for being able to host the whole site as static files.
