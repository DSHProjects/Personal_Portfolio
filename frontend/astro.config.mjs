
// @ts-check
import { defineConfig } from 'astro/config';

import react from '@astrojs/react';
import sanity from '@sanity/astro';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://DSHProjects.github.io',
  base: '/Personal_Portfolio',

  integrations: [
    react(),
    sanity({
      projectId: import.meta.env.VITE_SANITY_PROJECT_ID,
      dataset: import.meta.env.VITE_SANITY_DATASET,
      apiVersion: import.meta.env.VITE_SANITY_API_VERSION,
      useCdn: false,
    }),
  ],

  vite: {
    plugins: [tailwindcss()],
  },
});
