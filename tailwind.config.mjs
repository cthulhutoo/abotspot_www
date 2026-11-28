/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        paper: {
          DEFAULT: '#FAF9F6',
          subtle: '#F4F3EE',
          border: '#E2E0D8',
          strong: '#CBC8BF',
        },
        lab: {
          obsidian: '#0F172A',
          slate: '#161B22',
          muted: '#475569',
          subtle: '#64748B',
        },
        signal: {
          amber: '#D97706',
          amberBright: '#F59E0B',
          emerald: '#059669',
          emeraldBright: '#10B981',
          crimson: '#B91C1C',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
    },
  },
  plugins: [],
};
