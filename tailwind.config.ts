import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#ff6600',
          dark: '#e65c00',
        },
        dark: {
          DEFAULT: '#161616',
          light: '#1f1f1f',
        },
        text: {
          DEFAULT: '#333333',
          light: '#666666',
          white: '#ffffff',
        },
        'bg-light': '#f8f9fa',
        border: '#e0e0e0',
        success: '#27ae60',
        warning: '#f39c12',
        error: '#ff6600',
        'main-header': '#242424',
        'top-header-text': '#b3b3b3',
        'footer-border': '#4e4e4e',
        'footer-text': '#cccccc',
      },
    },
  },
  plugins: [],
};

export default config;
