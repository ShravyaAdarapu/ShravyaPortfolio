# Art direction

**Idea.** Shravya means "worth hearing". The site is a radio you tune by scrolling.

**Colour.** Rani `#D60F72`, Genda `#FFB020`, Lilac `#CDB8F8`, Pista `#C5E294`, Blush `#FFC6D5`, on Malai `#FDF3E7` with Jamun `#360A30` for text. Every section owns one full colour field.

**Type.** Anybody (variable width, 50 to 150 percent) for display. Words swell and squeeze like sound. Instrument Sans for reading.

**Motion.** Things stretch, rise like equaliser bars, or follow your hand. Nothing fades up just to fade up.
1. Name: letters trade width with each other and play notes when sound is on (`components/Elastic.tsx`).
2. About: she leans on one label while job titles are squeezed and stretched to fit it. Only her name sits right.
3. Seams: sections meet as rising equaliser bars.
4. Dial: the navigation needle glides between stations as you scroll.
5. Flagship: the browser tips up into view, then scroll drives the page inside it.
6. Reduced motion: every loop stops and stills replace the live 3D.

**Objects.** Ten 3D objects, all modelled in `lib/objects.ts`. Run `python3 tools/render-objects.py` to render them again.
