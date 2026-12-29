# VHYPE STUDIO — Next.js website

A responsive creative-studio landing page inspired by the supplied Green Hype reference, rebranded for VHYPE STUDIO. Includes a sticky floating navigation, animated marquees, project filters, film-strip portfolio rows, interactive capability accordion, scrapbook feed, octopus hover playground, live world clocks, and responsive layouts.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Build

```bash
npm run build
npm start
```

## Replace media and portfolio data

Edit `data/portfolio.ts`. Each project has `image` and optional `video` fields; replace them with your own hosted thumbnail and MP4 URLs. The current build uses remote Unsplash stills as safe visual placeholders. The hero, TV, capability, and feed images are in `app/page.tsx` and can be replaced with your own assets.

## Notes

- This is an original implementation based on the public-facing structure and visible interactions of the reference, not a source-code or asset-for-asset copy.
- The reference page exposed its rendered content and image labels, but not its private source DOM, computed CSS variables, or original animation code. This recreation uses a custom design system and responsive CSS.
- The Sound button is a UI toggle until you connect a licensed showreel MP4/audio source. Film hover currently provides a visual preview treatment; set project `video` URLs and add `<video>` playback in `FilmFrame` to enable actual clip previews.
- Replace placeholder contact/social URLs before launch.
