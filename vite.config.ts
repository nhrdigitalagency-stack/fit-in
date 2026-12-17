import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig, type Plugin} from 'vite';
import { translations } from './src/i18n.ts';
import { PAGE_ROUTES, SITE_ORIGIN } from './src/routes.ts';

function escapeHtml(value: string) {
  return value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}

function routeMetadata(): Plugin {
  return {
    name: 'fit-in-route-metadata',
    apply: 'build',
    enforce: 'post',
    generateBundle: {
      order: 'post',
      handler(_options, bundle) {
        const entry = bundle['index.html'];
        if (entry?.type !== 'asset' || typeof entry.source !== 'string') return;

        for (const page of Object.keys(PAGE_ROUTES) as Array<keyof typeof PAGE_ROUTES>) {
          if (page === 'home') continue;

          const route = PAGE_ROUTES[page];
          const { title, description, keywords } = translations.fr.seo[page];
          const encodedTitle = escapeHtml(title);
          const encodedDescription = escapeHtml(description);
          const canonicalUrl = SITE_ORIGIN + route;
          const html = entry.source
            .replace(/<title>[^<]*<\/title>/, () => `<title>${encodedTitle}</title>`)
            .replace(/(<link rel="canonical" href=")[^"]*/, (_, prefix) => prefix + canonicalUrl)
            .replace(/(<meta\s+name="keywords"\s+content=")[^"]*/, (_, prefix) => prefix + escapeHtml(keywords))
            .replace(/(<meta\s+(?:name|property)="(?:og|twitter):title"\s+content=")[^"]*/g, (_, prefix) => prefix + encodedTitle)
            .replace(/(<meta\s+(?:name|property)="(?:(?:og|twitter):)?description"\s+content=")[^"]*/g, (_, prefix) => prefix + encodedDescription)
            .replace(/(<meta\s+property="og:url"\s+content=")[^"]*/, (_, prefix) => prefix + canonicalUrl);

          this.emitFile({ type: 'asset', fileName: `${route.slice(1)}.html`, source: html });
        }
      },
    },
  };
}

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      routeMetadata(),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(import.meta.dirname, 'dist');
          const srcAssets = path.resolve(import.meta.dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': import.meta.dirname,
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
