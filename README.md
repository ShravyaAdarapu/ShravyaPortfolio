# Shravya Adarapu, portfolio

Next.js, React, Tailwind CSS, GSAP and three.js.

    npm install
    npm run dev      # http://localhost:3000
    npm run build

Every push to `main` goes live on Vercel. No settings needed: the live address is picked up on its own, including a custom domain if one is added later.

To undo an update, run `git revert <commit>` and push.

## Fill in before launch (all in `lib/content.ts`)

| What | Where |
| --- | --- |
| Instagram and phone, if you want them shown | `site.contact` (each appears once filled) |
| Your exact role on SVS, Fit Nation and Altus | `projects[].role` |
| Verified outcomes for any project | `projects[].outcomes` (hidden while empty) |

Photos live in `public/photos`. To swap one, replace the file or change its path in `lib/content.ts`.

## Map

- `lib/content.ts` every word, link and project
- `components/` one file per section
- `app/work/[slug]` a page for each project, for search and sharing
- `lib/objects.ts` the 3D objects
- `app/globals.css` colours, type and motion rules
- `DESIGN.md` the art direction
