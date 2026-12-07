---
title: "Building autosand.com in one evening: VPS, GitHub, and a static-first site"
date: "2026-12-06"
tags: ["engineering", "devops", "sveltekit"]
description: "How this site went from an empty cloud server to a live HTTPS website with a GitHub-based deploy pipeline, in a single evening."
---

On the evening of December 6, 2026, autosand.com went from nothing to a live website. Here is the pipeline we ended up with, and why.

## The shape of it

- **Server** — a small Arm-based cloud VPS (2 cores, 12 GB RAM) running Ubuntu and nginx.
- **Site** — built with SvelteKit, but *static-first*: every page is pre-rendered to plain HTML files at build time, so nginx just serves files. No application server to babysit.
- **Flow** — write on a laptop, commit, push to GitHub; the server pulls from GitHub, builds, and publishes.

## Why static-first

A content site is mostly fixed pages. Pre-rendering them gives the speed and reliability of static files, and the framework is still there if the site later needs live features — switching to a server-rendered setup is a small step from the same codebase.

## The blog you are reading

Posts are Markdown files with a little frontmatter (title, date, tags), compiled into the site at build time — the same pattern used by the Urara SvelteKit blog starter. Writing a post is just adding a file.
