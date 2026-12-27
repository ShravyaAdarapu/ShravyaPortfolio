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
| Instagram username and WhatsApp number | `site.contact` (each block appears once filled) |
| Your exact role on SVS, Fit Nation and Altus | `projects[].role` |
| Verified outcomes for any project | `projects[].outcomes` (hidden while empty) |

## The letter in Contact

Letters are delivered to `site.contact.email` by [FormSubmit](https://formsubmit.co). It needs one click, once: send yourself a letter from the live site, then press Activate in the email that arrives. Until then FormSubmit holds the letters, the page says so, and visitors are offered their own email with their words already filled in. Waiting letters are delivered once you activate. If the site moves to a new address, FormSubmit may ask for that click again.

Photos live in `public/photos`. To swap one, replace the file or change its path in `lib/content.ts`.

## Map

- `lib/content.ts` every word, link and project
- `components/` one file per section
- `app/work/[slug]` a page for each project, for search and sharing
- `lib/objects.ts` the 3D objects
- `components/Letter.tsx` and `lib/post.ts` the letter, its checks and its delivery
- `app/globals.css` colours, type and motion rules
- `DESIGN.md` the art direction
