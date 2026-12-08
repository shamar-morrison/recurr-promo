# Recurr

Promotional site for [Recurr on Google Play](https://play.google.com/store/apps/details?id=com.horizon.recurr), built with React, TypeScript, React Router, and Framer Motion.

## Development

Run `pnpm install --frozen-lockfile`, then `pnpm dev`. To build the static site, run `pnpm build` and publish the `dist/` directory. Use `pnpm preview` to serve the production build locally.

## Social sharing

The Open Graph and X card tags are in `index.html` so crawlers can read them without JavaScript. Both use the same [1200 × 630 hero image](public/recurr-social.png), served from this public repository. To host the image on your own domain, update the two absolute image URLs in `index.html` after deploying.
