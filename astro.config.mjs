import { defineConfig, passthroughImageService } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import vercel from '@astrojs/vercel';

// https://astro.build/config
export default defineConfig({
  site: 'https://abotspot.com',
  output: 'static',
  integrations: [tailwind()],
  adapter: vercel(),
  image: {
    service: passthroughImageService(),
  },
  compressHTML: true,
  build: {
    format: 'file',
  },
});
