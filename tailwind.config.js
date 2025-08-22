/** @type {import('tailwindcss').Config} */
export const content = [
  './app/**/*.{js,jsx,ts,tsx,mdx}',
  './pages/**/*.{js,jsx,ts,tsx,mdx}',
  './components/**/*.{js,jsx,ts,tsx,mdx}'
];
export const theme = {
  extend: {},
};
export const plugins = [require('daisyui')];
export const daisyui = {
  themes: ['light', 'dark'],
  darkTheme: 'dark',
};
