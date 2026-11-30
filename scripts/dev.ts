/**
 * Développement : compile le site, le sert sur http://localhost:5173 et recompile à chaque
 * modification dans src/ ou public/, avec rechargement automatique du navigateur.
 */
import { spawn } from 'node:child_process';
import { watch } from 'node:fs';
import type { ServerResponse } from 'node:http';

import { serve } from './server';

const clients = new Set<ServerResponse>();
let running = false;
let queued = false;

function rebuild() {
  if (running) {
    queued = true;
    return;
  }
  running = true;
  // BASE_PATH ignoré en développement : le site est servi à la racine.
  const child = spawn(process.execPath, ['--import', 'tsx', 'scripts/build.tsx', '--dev'], {
    stdio: 'inherit',
    env: { ...process.env, BASE_PATH: '' },
  });
  child.on('exit', (code) => {
    running = false;
    if (code === 0) for (const res of clients) res.write('data: reload\n\n');
    if (queued) {
      queued = false;
      rebuild();
    }
  });
}

let timer: NodeJS.Timeout | undefined;
for (const dir of ['src', 'public']) {
  watch(dir, { recursive: true }, () => {
    clearTimeout(timer);
    timer = setTimeout(rebuild, 120);
  });
}

rebuild();
serve({
  port: Number(process.env.PORT ?? 5173),
  onReloadClient: (res) => {
    clients.add(res);
    res.on('close', () => clients.delete(res));
  },
});
