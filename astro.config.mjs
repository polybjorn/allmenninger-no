// @ts-check
import { createHash } from 'node:crypto';
import { readdirSync, readFileSync } from 'node:fs';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { locales, defaultLocale } from './src/i18n/locales.js';
import { rehypeNbsp } from './src/plugins/rehype-nbsp.mjs';

// Preview deployment on GitHub Pages. At launch the default below becomes
// 'https://allmenninger.no' and nothing else here changes: `base` follows the
// site, so the launched site has none. Preview builds also skip the sitemap and
// carry a noindex meta (Layout.astro), both keyed on this check, so the preview
// never competes with the live Netlify site.
// LAUNCH_SITE builds the launch state ahead of time, so tools/site-compare can
// check the sitemap and indexing the preview leaves out.
const site = process.env.LAUNCH_SITE ?? 'https://polybjorn.github.io';
const isPreview = !site.includes('allmenninger.no');

// Astro caches rendered markdown by the markdown alone, so a plugin edit needs
// a changed config to reach the pages; a digest of their source is that change.
const plugins = new URL('./src/plugins/', import.meta.url);
const pluginsDigest = createHash('sha256')
  .update(readdirSync(plugins).sort().map((f) => readFileSync(new URL(f, plugins), 'utf8')).join('\0'))
  .digest('hex');

export default defineConfig({
  site,
  // The Pages preview sits under the repo name; the site on its own domain sits
  // at the root. A branch preview on the fleet's site-preview server lands on
  // a subpath of its own; scripts/build-preview.mjs sets this to match.
  base: process.env.PREVIEW_BASE ?? (isPreview ? '/allmenninger-no' : '/'),
  integrations: isPreview ? [] : [
    sitemap({
      i18n: {
        defaultLocale,
        locales: Object.fromEntries(locales.map((l) => [l.code, l.intl])),
      },
    }),
  ],
  markdown: {
    // Page copy is Lene's own text, kept verbatim. Leave its punctuation
    // alone rather than letting smart quotes rewrite it.
    smartypants: false,
    rehypePlugins: [[rehypeNbsp, { digest: pluginsDigest }]],
  },
  compressHTML: true,
  vite: {
    // Astro inlines small hoisted scripts into the HTML, which the CSP in
    // Layout.astro (script-src 'self') then blocks. Keep every script an
    // external file.
    build: { assetsInlineLimit: 0 },
  },
});
