/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  darkMode: 'class',
  theme: {
    extend: {
      typography: {
        DEFAULT: {
          css: {
            maxWidth: '85ch', // 合适的内容宽度
          },
        },
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
}