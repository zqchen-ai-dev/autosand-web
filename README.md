# AUTOSAND website

SvelteKit project, static-first: every page is prerendered to plain files in `build/`, served by nginx on the Oracle VPS (147.224.197.237).

## Develop

```
npm install
npm run dev
```

## Build

```
npm run build   # outputs static site to build/
```

## Deploy (from this folder, on the Mac)

```
rsync -av --exclude node_modules --exclude build --exclude .svelte-kit -e "ssh -i ~/autosand_vps_ed25519" ./ ubuntu@147.224.197.237:~/autosand-web/
ssh -i ~/autosand_vps_ed25519 ubuntu@147.224.197.237 'cd ~/autosand-web && npm install && npm run build && sudo rsync -a --delete build/ /var/www/autosand/'
```

Pages: Home, About, Services, Solutions, Platform, Features, Pricing, Contact, Support, Terms, Privacy. Copy is draft placeholder in the 2build.ai content style; replace with real AUTOSAND copy.
