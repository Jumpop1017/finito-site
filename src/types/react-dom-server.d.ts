// Types minimaux de react-dom/server (seule fonction utilisée par la compilation).
declare module 'react-dom/server' {
  import type { ReactNode } from 'react';
  export function renderToStaticMarkup(element: ReactNode): string;
}
