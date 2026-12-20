import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import { fileURLToPath } from 'node:url';

const pagesUrl = process.env.PAGES_URL ? new URL(process.env.PAGES_URL) : undefined;

export default defineConfig({
  output: 'static',
  site: pagesUrl?.origin,
  base: pagesUrl?.pathname ?? '/',
  integrations: [
    {
      name: 'local-asset-library',
      hooks: {
        'astro:config:setup'({ command, injectRoute }) {
          if (command !== 'dev') return;
          const local = (name) => fileURLToPath(new URL('./src/library/' + name, import.meta.url));
          injectRoute({ pattern: '/assets', entrypoint: local('Library.astro'), prerender: false });
          injectRoute({
            pattern: '/assets/image/[id]',
            entrypoint: local('image.ts'),
            prerender: false,
          });
        },
      },
    },
  ],
  vite: { plugins: [tailwindcss()] },
});
