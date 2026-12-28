# Recurr

Promotional site for [Recurr on Google Play](https://play.google.com/store/apps/details?id=com.horizon.recurr), built with React, TypeScript, React Router, and Framer Motion. Live at <https://recurr.shamar.online>.

## Development

Run `pnpm install --frozen-lockfile`, then `pnpm dev`. To build the static site, run `pnpm build`. Use `pnpm preview` to serve the build on the local Workers runtime, and `pnpm run deploy` to build and deploy it to Cloudflare Workers.

## Pages and SEO

Pages are listed in `src/routes.tsx`, each with its title, meta description and structured data (JSON-LD). `pnpm build` pre-renders every page to static HTML (`scripts/prerender.mjs`), so crawlers get the full content without running JavaScript. It also writes `dist/sitemap.xml` from the same list; when a page's content changes in a meaningful way, set its `updated` date there so the sitemap's `lastmod` is right. To add a page, add a component under `src/pages/` and an entry in `routes`; link to it from the footer in `src/components.tsx`.

The home page and the calculator also exist in Spanish, Portuguese (Brazilian wording), French, German and Italian. All languages share the same components; the text is in `src/text/`. `languages`, `homePaths` and `calculatorPaths` in `src/site.ts` list the languages and their URLs, and the hreflang tags, sitemap and language menu come from them. In translated text, link with `PageLink`: it labels links to pages that only exist in English, for example "(en inglés)".

To add a language, add it to those three lists, to `src/text/common.tsx`, and as a new `src/text/<lang>.tsx` like `pt.tsx`, then add its routes in `src/routes.tsx`. Its lists must follow the order of the English ones, which supply the icons and links; the build fails if they don't match. The number format is in `src/pages/Calculator.tsx`.

`pnpm test` checks how the calculator reads typed prices, with decimal commas and points.

Pages are written as `<path>.html`, which Workers Static Assets serves at `/<path>` with no trailing slash. Unknown URLs get `404.html` with a real 404 status (`not_found_handling: "404-page"` in `wrangler.jsonc`).

`public/robots.txt` points crawlers to the sitemap. Cloudflare adds its managed AI-crawler rules above it.

## Screenshots

The site serves WebP copies from `images/webp/`, 400 and 576 pixels wide, made from the original captures in `images/` with `cwebp -q 82 -sharp_yuv -resize <width> 0 <in>.jpg -o <out>.webp`.

## Social sharing

The Open Graph and X card tags are in `index.html` and, per page, in `headTags()` in `src/site.ts`. Every page uses the same [1200 × 630 image](public/recurr-social.png), served from this domain.
