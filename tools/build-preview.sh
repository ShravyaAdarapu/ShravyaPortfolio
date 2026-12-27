#!/bin/sh
# Builds a single page static copy into preview-dist, with relative paths, for sharing a preview link.
set -e
rm -rf preview-dist && mkdir -p preview-dist
npx esbuild preview-src/entry.tsx --bundle --splitting --format=esm --minify --outdir=preview-dist/js --jsx=automatic --alias:@=. \
  --define:process.env.NODE_ENV='"production"' --define:process.env.NEXT_PUBLIC_ASSET_BASE='""' --define:process.env.NEXT_PUBLIC_PREVIEW='"1"' --define:process.env.SMALL='"{}"' --log-level=error
npx tailwindcss -i app/globals.css -o preview-dist/site.css --minify 2>/dev/null
mkdir -p preview-dist/fonts
cp app/fonts/*.woff2 preview-dist/fonts/
cp -r public/obj public/work preview-dist/
[ -d public/photos ] && cp -r public/photos preview-dist/ || true
cp preview-src/index.html preview-dist/index.html
