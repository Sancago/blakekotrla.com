# bkweb

A responsive homepage for Blake Kotrla, with a portrait, active projects, and production services. Built with Vite and vanilla JavaScript, with self-hosted typography and locally optimized imagery.

This experimental design pairs the oversized type of [IT/CONF](https://itconf.framer.website/) with the stepped shapes and wireframes in [Escape Will Make Me God.](https://youtu.be/NcJ8m4UmtrM). The masthead places Blake’s charcoal-to-apricot portrait in front of an original copper mesh. The project covers keep their own artwork and colors.

## Run locally

```sh
npm install
npm run dev
```

The development server prints its local URL, normally `http://localhost:5173`.

## Production

```sh
npm run check
npm run build
```

Deploy the generated `dist/` folder to a static host. Use `npm run preview` to check the production build locally.

## Customize

- `index.html`: Blake's introduction, portrait, project links, seven services, and contact section.
- `src/content.js`: the name used in email drafts and the contact email recipient.
- `src/style.css`: page layout, palette, typography, responsive behavior, and interactions.
- `src/graphic.css`: artwork and hover treatments for the three project covers.
- `src/portrait.js` draws the mesh behind `public/images/blake-kotrla-cutout.webp`. The duotone filter applies only to the photograph. See the [portrait edit prompt](assets/portrait-treatment.md).
- `public/images/blake-kotrla.webp`: the original optimized photo, retained unchanged. Cropping is handled by CSS.
- `public/images/`: also retains the concert and camera artwork from the earlier concept. See [image generation notes](assets/image-prompts.md) for provenance and prompts.

The current projects are [Hill Country Studios](https://www.hillcountry.studio/), [New Arc Ventures](https://newarcventures.com/), and [vidiot.io](https://vidiot.io/). Each card links directly to the project website in a new tab. Project descriptions use the public websites; no specific job titles or ownership roles are assumed. The Hill Country Studios cover uses the supplied studio logo and architectural render. New Arc Ventures uses its supplied stag artwork and wordmark.

The contact form validates fields and opens an email draft; it does not send or store messages. A default email app is required for the draft to open.

## Recent content

Recent content features the three latest uploads from the New Arc Ventures YouTube channel, including specials. The static site reads the channel’s Atom feed through RSS2JSON on page load. The feed adapter in `src/recent-content.js` maps uploads to content cards with a source, date, thumbnail, description, and destination. The homepage links to `/archive/`, where visitors can browse the merged catalog newest or oldest first. Both pages render at build time from `src/new-arc-videos.json` and local thumbnails, so the catalog remains usable without the feed or JavaScript. Add future uploads to the saved catalog for permanent inclusion after they leave the live feed.

## Included interactions

Direct project links, seven native service accordions, mobile navigation, email draft composition, and subtle scroll reveals. The contact dialog supports Escape, backdrop dismissal, native focus containment, and focus restoration. Motion respects the visitor's reduced-motion preference.

Fonts are self-hosted Space Grotesk, IBM Plex Mono, Barlow Condensed, and DM Sans, distributed under their included SIL Open Font Licenses in `public/fonts/`.
