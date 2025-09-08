// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  vite: {
    plugins: [// Tailwind CSS v4 via Vite plugin
    (await import('@tailwindcss/vite')).default(), tailwindcss()]
  }
});