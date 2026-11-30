/**
 * Compilation du site : chaque page React est rendue en HTML statique (bon pour le référencement,
 * aucun JavaScript nécessaire pour lire le contenu), puis le CSS et le petit script d'interactions
 * sont regroupés et minifiés avec esbuild.
 *
 *   npm run build            → dist/
 *   npm run build -- --dev   → sans minification, avec rechargement automatique (utilisé par npm run dev)
 */
import { createHash } from 'node:crypto';
import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';

import { build as esbuild } from 'esbuild';

import { loadEnv } from './env';

loadEnv();

const ROOT = resolve(import.meta.dirname, '..');
const DIST = join(ROOT, 'dist');
const dev = process.argv.includes('--dev');
const quiet = process.argv.includes('--quiet');

const log = (...args: unknown[]) => {
  if (!quiet) console.log(...args);
};

async function main() {
  const started = Date.now();
  // Importés après loadEnv() : la configuration lit process.env.
  const { renderToStaticMarkup } = await import('react-dom/server');
  const { routes } = await import('../src/routes');
  const { Document } = await import('../src/components/Layout');
  const { assets } = await import('../src/lib/assets');
  const { missingReport, setCurrentPage } = await import('../src/components/ToFill');
  const { config, absoluteUrl } = await import('../src/config');

  rmSync(DIST, { recursive: true, force: true });
  mkdirSync(join(DIST, 'assets'), { recursive: true });

  // 1. Fichiers statiques
  cpSync(join(ROOT, 'public'), DIST, { recursive: true });

  // 2. CSS et JS
  const bundle = async (entry: string, ext: 'css' | 'js') => {
    const result = await esbuild({
      entryPoints: [join(ROOT, entry)],
      bundle: true,
      write: false,
      minify: !dev,
      sourcemap: dev ? 'inline' : false,
      target: ext === 'js' ? ['es2020', 'safari15'] : ['chrome100', 'safari15', 'firefox100'],
      format: ext === 'js' ? 'iife' : undefined,
      external: ext === 'css' ? ['*.woff', '*.woff2', '*.png', '*.svg'] : [],
      legalComments: 'none',
      logLevel: 'silent',
    });
    const code = result.outputFiles[0].text;
    const hash = createHash('sha256').update(code).digest('hex').slice(0, 10);
    const name = dev ? `/assets/${ext === 'css' ? 'site' : 'app'}.${ext}` : `/assets/${ext === 'css' ? 'site' : 'app'}-${hash}.${ext}`;
    writeFileSync(join(DIST, name), code);
    return { name, bytes: Buffer.byteLength(code) };
  };
  const css = await bundle('src/styles/main.css', 'css');
  const js = await bundle('src/client/main.ts', 'js');
  assets.css = css.name;
  assets.js = js.name;

  // 3. Pages
  const livereload = dev
    ? `<script>new EventSource('/__reload').onmessage=()=>location.reload()</script>`
    : '';
  for (const route of routes) {
    setCurrentPage(route.meta.path);
    const html = frenchSpacing('<!doctype html>' + renderToStaticMarkup(<Document meta={route.meta}>{route.render()}</Document>));
    const out = join(DIST, route.file);
    mkdirSync(dirname(out), { recursive: true });
    writeFileSync(out, livereload ? html.replace('</body>', `${livereload}</body>`) : html);
  }

  // 4. Référencement et hébergement
  const today = new Date().toISOString().slice(0, 10);
  const sitemap = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...routes
      .filter((r) => r.sitemap)
      .map(
        (r) =>
          `  <url><loc>${absoluteUrl(r.meta.path)}</loc><lastmod>${today}</lastmod><priority>${(r.priority ?? 0.5).toFixed(1)}</priority></url>`,
      ),
    '</urlset>',
    '',
  ].join('\n');
  writeFileSync(join(DIST, 'sitemap.xml'), sitemap);
  writeFileSync(join(DIST, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${absoluteUrl('/sitemap.xml')}\n`);
  writeFileSync(
    join(DIST, 'site.webmanifest'),
    JSON.stringify(
      {
        name: 'FINITO',
        short_name: 'FINITO',
        description: 'Sache combien tu peux dépenser aujourd’hui.',
        lang: 'fr',
        start_url: `${config.basePath}/`,
        display: 'browser',
        background_color: '#182B24',
        theme_color: '#182B24',
        icons: [
          { src: `${config.basePath}/images/icon-192.png`, sizes: '192x192', type: 'image/png' },
          { src: `${config.basePath}/images/icon-512.png`, sizes: '512x512', type: 'image/png' },
        ],
      },
      null,
      2,
    ),
  );
  // GitHub Pages : pas de traitement Jekyll, domaine personnalisé éventuel.
  writeFileSync(join(DIST, '.nojekyll'), '');
  if (config.customDomain) writeFileSync(join(DIST, 'CNAME'), `${config.customDomain}\n`);

  // 5. Rapport
  const missing = missingReport();
  log(`\n✔ Site compilé dans dist/ en ${Date.now() - started} ms`);
  log(`  ${routes.length} pages · CSS ${(css.bytes / 1024).toFixed(1)} Ko · JS ${(js.bytes / 1024).toFixed(1)} Ko`);
  log(`  Adresse publique : ${config.siteUrl}${config.basePath ? `  (sous-dossier ${config.basePath})` : ''}`);
  if (missing.length) {
    log(`\n⚠ ${missing.length} information(s) à compléter avant publication (affichées « À compléter » sur le site) :`);
    for (const item of missing) log(`  • ${item.label}  —  ${item.pages.join(', ')}`);
    log('  → voir docs/A-COMPLETER.md et le fichier .env.example\n');
  }
  mkdirSync(join(ROOT, '.build'), { recursive: true });
  writeFileSync(join(ROOT, '.build', 'missing.json'), JSON.stringify(missing, null, 2));
  if (!existsSync(join(DIST, 'index.html'))) throw new Error('index.html manquant');
}

/**
 * Typographie française : espace insécable avant « ? ! ; : » (fine pour ? ! ;) et à l'intérieur des guillemets,
 * pour qu'un signe ne se retrouve jamais seul en début de ligne. Seul le texte est modifié
 * (ni les balises, ni les scripts, ni les styles).
 */
function frenchSpacing(html: string): string {
  return html
    .split(/(<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<[^>]+>)/)
    .map((part) =>
      part.startsWith('<')
        ? part
        : part
            .replace(/ ([?!;])/g, '\u202f$1')
            .replace(/ ([:»])/g, '\u00a0$1')
            .replace(/« /g, '«\u00a0'),
    )
    .join('');
}

main().catch((error) => {
  console.error('✖ Échec de la compilation :', error);
  process.exit(1);
});
