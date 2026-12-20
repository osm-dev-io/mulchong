import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

const pagesUrl = process.env.PAGES_URL ? new URL(process.env.PAGES_URL) : undefined;

export default defineConfig({
  output: 'static',
  site: pagesUrl?.origin,
  base: pagesUrl?.pathname ?? '/',
  vite: { plugins: [tailwindcss()] },
});
