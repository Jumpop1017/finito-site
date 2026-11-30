/**
 * Contrôles de la version compilée (dist/) : pages, liens internes, métadonnées,
 * accessibilité de base, SEO et absence d'éléments interdits.
 * Lancés par `npm test`, après la compilation.
 */
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';

const DIST = join(import.meta.dirname, '..', 'dist');
const PAGES = [
  '/',
  '/fonctionnalites/',
  '/securite/',
  '/faq/',
  '/contact/',
  '/politique-de-confidentialite/',
  '/cgu/',
  '/mentions-legales/',
];

// Sous-dossier éventuel (GitHub Pages sans domaine) : retiré des liens avant de les vérifier.
const BASE = (process.env.BASE_PATH ?? '').replace(/\/+$/, '').replace(/^(?!\/)(.+)/, '/$1');
const stripBase = (link: string) => (BASE && link.startsWith(BASE) ? link.slice(BASE.length) || '/' : link);

const read = (path: string) => readFileSync(join(DIST, path.endsWith('/') ? `${path}index.html` : path), 'utf8');
const all = (html: string, re: RegExp) => [...html.matchAll(re)].map((m) => m[1]);

function files(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    return statSync(p).isDirectory() ? files(p) : [p];
  });
}

test('toutes les pages existent, avec la page 404', () => {
  for (const page of PAGES) assert.ok(existsSync(join(DIST, page, 'index.html')), page);
  assert.ok(existsSync(join(DIST, '404.html')));
});

for (const page of PAGES) {
  test(`${page} : structure, SEO et accessibilité`, () => {
    const html = read(page);
    assert.match(html, /^<!doctype html><html lang="fr">/);
    assert.equal(all(html, /<h1[\s>]/g).length, 1, 'un seul h1');
    const title = html.match(/<title>([^<]+)<\/title>/)?.[1] ?? '';
    assert.ok(title.length >= 10 && title.length <= 70, `title de ${title.length} caractères`);
    const description = html.match(/<meta name="description" content="([^"]+)"/)?.[1] ?? '';
    assert.ok(description.length >= 50 && description.length <= 170, `description de ${description.length} caractères`);
    assert.match(html, /<link rel="canonical" href="https:\/\//);
    assert.match(html, /<meta property="og:image" content="https:\/\//);
    assert.match(html, /<meta name="twitter:card" content="summary_large_image"/);
    assert.match(html, /<a class="skip-link" href="#contenu">/);
    assert.match(html, /<main id="contenu"/);
    // Images décrites
    for (const img of html.match(/<img\b[^>]*>/g) ?? []) assert.match(img, /\balt="/, img);
    // Champs de formulaire étiquetés
    for (const id of all(html, /<(?:input|textarea|select)\b[^>]*\bid="([^"]+)"/g)) {
      assert.match(html, new RegExp(`<label[^>]*for="${id}"`), `label pour #${id}`);
    }
    // Titres sans saut de niveau
    const levels = all(html, /<h([1-6])[\s>]/g).map(Number);
    levels.forEach((level, i) => {
      if (i > 0) assert.ok(level <= levels[i - 1] + 1, `saut de h${levels[i - 1]} à h${level}`);
    });
    // Données structurées valides
    for (const json of all(html, /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) JSON.parse(json);
  });
}

test('liens internes et ancres valides', () => {
  const ids = new Map(PAGES.map((p) => [p, new Set(all(read(p), /\sid="([^"]+)"/g))]));
  for (const page of [...PAGES, '404.html']) {
    const html = read(page);
    for (const link of all(html, /href="(\/[^"]*)"/g).map(stripBase)) {
      const [path, hash] = link.split('#');
      const target = path || page;
      if (/\.(png|css|js|webmanifest|woff2?|xml|txt)$/.test(path)) {
        assert.ok(existsSync(join(DIST, path)), `${page} → ${link}`);
        continue;
      }
      assert.ok(PAGES.includes(target), `${page} → page inconnue ${link}`);
      if (hash) assert.ok(ids.get(target)?.has(hash), `${page} → ancre manquante ${link}`);
    }
    for (const anchor of all(html, /href="#([^"]+)"/g)) {
      assert.ok(new RegExp(`\\sid="${anchor}"`).test(html), `${page} → #${anchor}`);
    }
  }
});

test('sitemap, robots et manifeste', () => {
  const sitemap = readFileSync(join(DIST, 'sitemap.xml'), 'utf8');
  assert.equal((sitemap.match(/<url>/g) ?? []).length, PAGES.length);
  assert.match(readFileSync(join(DIST, 'robots.txt'), 'utf8'), /Sitemap: https:\/\/.+\/sitemap\.xml/);
  JSON.parse(readFileSync(join(DIST, 'site.webmanifest'), 'utf8'));
  assert.ok(existsSync(join(DIST, '.nojekyll')));
  assert.ok(existsSync(join(DIST, 'images', 'og-finito.png')));
});

test('aucun traceur, aucune ressource tierce, aucun secret', () => {
  for (const file of files(DIST).filter((f) => /\.(html|js|css)$/.test(f))) {
    const text = readFileSync(file, 'utf8');
    assert.doesNotMatch(text, /google-analytics|googletagmanager|gtag\(|facebook\.net|hotjar|matomo|plausible/i, file);
    assert.doesNotMatch(text, /fonts\.googleapis|fonts\.gstatic|cdn\.jsdelivr|unpkg\.com/i, file);
    assert.doesNotMatch(text, /(sk|pk)_(live|test)_|service_role|POWENS_CLIENT_SECRET|eyJ[A-Za-z0-9_-]{20,}\./, file);
    assert.doesNotMatch(text, /document\.cookie|localStorage/, file);
  }
});

test('le formulaire ne prétend jamais avoir envoyé un message sans réponse du service', () => {
  const js = files(join(DIST, 'assets')).find((f) => f.endsWith('.js'))!;
  const code = readFileSync(js, 'utf8');
  // Le message de succès n'existe qu'après une réponse HTTP positive.
  const success = code.indexOf('Message envoy');
  const okCheck = code.search(/\.ok\b/);
  assert.ok(success > 0 && okCheck > 0 && okCheck < success);
});
