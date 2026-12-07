# AUTOSAND website

SvelteKit project, static-first: every page is prerendered to plain files in `build/`, served by nginx on the Oracle VPS (147.224.197.237).

Repo: https://github.com/zqchen-ai-dev/autosand-web
Flow: edit on the Mac → commit → push to GitHub → the VPS pulls from GitHub, builds, and publishes.

## Develop

```
npm install
npm run dev
```

## Build

```
npm run build   # outputs static site to build/
```

## Deploy

On the Mac, in this folder:

```
git add -A && git commit -m "describe the change" && git push
```

Then on the server (SSH: `ssh -i ~/autosand_vps_ed25519 ubuntu@147.224.197.237`):

```
cd ~/autosand-web && git pull && npm install && npm run build && sudo rsync -a --delete build/ /var/www/autosand/
```

First-time server setup (done Dec 6, 2026):

```
git clone https://github.com/zqchen-ai-dev/autosand-web.git ~/autosand-web
```

Pages: Home, About, Services, Solutions, Platform, Features, Pricing, Contact, Support, Terms, Privacy. Copy is draft placeholder in the 2build.ai content style; replace with real AUTOSAND copy.
