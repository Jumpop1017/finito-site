/** Aperçu de la version compilée : npm run build, puis npm run preview. */
import { existsSync } from 'node:fs';

import { loadEnv } from './env';
import { serve } from './server';

loadEnv();
if (!existsSync('dist/index.html')) {
  console.error('Aucune version compilée : lance d’abord « npm run build ».');
  process.exit(1);
}
const basePath = (process.env.BASE_PATH ?? '').replace(/\/+$/, '').replace(/^(?!\/)(.+)/, '/$1');
serve({ port: Number(process.env.PORT ?? 4173), basePath });
