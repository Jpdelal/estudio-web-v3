import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://www.managementgourmet.com',
  base: process.env.ASTRO_BASE || '/',
  output: 'static',
  vite: {
    plugins: [tailwindcss()],
  },
});
