# Shravya Adarapu, portfolio

Next.js, React, Tailwind CSS, GSAP and three.js.

    npm install
    npm run dev      # http://localhost:3000
    npm run build

To go live, push to GitHub and import the repo on Vercel. No settings needed.

## Fill in before launch (all in `lib/content.ts`)

| What | Where |
| --- | --- |
| Final domain | `site.url` |
| Email, LinkedIn, Instagram, phone | `site.contact` (each appears once filled) |
| Portrait and behind the scenes photo | put files in `public/photos`, set the paths in `site.photos` |
| SVS and Fit Nation links, screenshots, role and story | `projects`, put images in `public/work` |
| Verified outcomes for any project | `projects[].outcomes` (hidden while empty) |

Portrait works best at 4:5, about 1200 by 1500 px, saved as WebP. The behind the scenes photo is wide, about 2000 by 1200 px.

## Map

- `lib/content.ts` every word, link and project
- `components/` one file per section
- `app/work/[slug]` a page for each project, for search and sharing
- `lib/objects.ts` the 3D objects
- `app/globals.css` colours, type and motion rules
- `DESIGN.md` the art direction
