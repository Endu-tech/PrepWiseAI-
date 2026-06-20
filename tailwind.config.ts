import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        void: '#11141C',
        surface: '#181C26',
        surfacealt: '#1F2430',
        edge: '#2A2F3D',
        text: '#F2F4F8',
        subtext: '#9AA3B5',
        coral: '#FF6B57',
        amber: '#FF9F45',
        teal: '#3FD8C0',
        indigo: '#7C8CFF',
      },
      fontFamily: {
        display: ['var(--font-display)', 'system-ui', 'sans-serif'],
        sans: ['var(--font-body)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'monospace'],
      },
    },
  },
  plugins: [],
};

export default config;
