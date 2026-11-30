/**
 * Contrôles qualité du code source (en plus de la vérification TypeScript) :
 * aucun secret, aucune trace de débogage, liens sûrs, images décrites.
 */
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { extname, join, relative } from 'node:path';

const ROOT = join(import.meta.dirname, '..');
const problems: string[] = [];

function walk(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? walk(path) : [path];
  });
}

const files = [...walk(join(ROOT, 'src')), ...walk(join(ROOT, 'scripts'))].filter((f) => ['.ts', '.tsx', '.css'].includes(extname(f)));

const rules: { test: RegExp; message: string; only?: RegExp }[] = [
  { test: /(sk|pk)_(live|test)_[A-Za-z0-9]{10,}/, message: 'clé d’API en clair' },
  { test: /eyJ[A-Za-z0-9_-]{20,}\.[A-Za-z0-9_-]{20,}/, message: 'jeton JWT en clair' },
  { test: /service_role[^\n]*['"][A-Za-z0-9._-]{30,}['"]/, message: 'clé Supabase service_role' },
  { test: /POWENS_CLIENT_SECRET\s*[=:]\s*['"][^'"]+['"]/, message: 'secret Powens' },
  { test: /\bconsole\.(log|debug)\(/, message: 'console.log oublié', only: /src[\\/]/ },
  { test: /\bdebugger\b/, message: 'instruction debugger' },
  { test: /href=["']http:\/\//, message: 'lien non sécurisé (http)' },
  { test: /<img(?![^>]*\balt=)[^>]*>/, message: 'image sans texte alternatif' },
  { test: /<a\b(?![^>]*\brel=)[^>]*target="_blank"/, message: 'target=_blank sans rel' },
  { test: /\b(TODO|FIXME|XXX)\b/, message: 'note TODO/FIXME restante' },
];

for (const file of files) {
  const rel = relative(ROOT, file);
  const text = readFileSync(file, 'utf8');
  text.split('\n').forEach((line, i) => {
    for (const rule of rules) {
      if (rule.only && !rule.only.test(rel)) continue;
      if (rel.endsWith('lint.ts')) continue;
      if (rule.test.test(line)) problems.push(`${rel}:${i + 1}  ${rule.message}`);
    }
  });
}

if (problems.length) {
  console.error(`✖ ${problems.length} problème(s) :\n  ${problems.join('\n  ')}`);
  process.exit(1);
}
console.log(`✔ Lint : ${files.length} fichiers contrôlés, aucun problème.`);
