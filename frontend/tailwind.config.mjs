/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  darkMode: 'class',
  theme: {
    extend: {
      typography: {
        DEFAULT: {
          css: {
            maxWidth: '85ch',
            // 表格样式：清晰的分割线
            table: {
              width: '100%',
              borderCollapse: 'collapse',
              fontSize: '0.925em',
              lineHeight: '1.6',
            },
            thead: {
              borderBottomWidth: '2px',
              borderBottomColor: 'rgb(var(--color-fg) / 0.15)',
            },
            'thead th': {
              padding: '0.75rem 1rem',
              textAlign: 'left',
              fontWeight: '600',
              fontSize: '0.9em',
              color: 'rgb(var(--color-fg))',
              verticalAlign: 'bottom',
            },
            'tbody tr': {
              borderBottomWidth: '1px',
              borderBottomColor: 'rgb(var(--color-border))',
            },
            'tbody tr:last-child': {
              borderBottomWidth: '0',
            },
            'tbody td': {
              padding: '0.75rem 1rem',
              verticalAlign: 'top',
            },
            // 斑马纹
            'tbody tr:nth-child(even)': {
              backgroundColor: 'rgb(var(--color-accent-light) / 0.5)',
            },
          },
        },
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
}