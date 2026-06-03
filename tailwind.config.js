/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'toss-primary': '#000c1e',
        'toss-secondary': '#4e5968',
        'toss-tertiary': '#6b7684',
        'toss-inverse': '#333d4b',
        'toss-surface-base': '#000000',
        'toss-surface-muted': '#ffffff',
        'toss-surface-raised': '#3182f6',
        'toss-bg-page': '#f9fafb',
      },
      spacing: {
        'toss-1': '2px',
        'toss-2': '4px',
        'toss-3': '6px',
        'toss-4': '8px',
        'toss-5': '12px',
        'toss-6': '24px',
      },
      borderRadius: {
        'toss-xs': '6px',
        'toss-sm': '8px',
      },
      transitionDuration: {
        instant: '200ms',
        fast: '300ms',
      },
      fontFamily: {
        toss: [
          "'Toss Product Sans'",
          '-apple-system',
          'system-ui',
          "'Noto Sans KR'",
          'Roboto',
          "'Helvetica Neue'",
          'Arial',
          'sans-serif',
        ],
      },
      fontSize: {
        'toss-xs': ['14px', { lineHeight: '20.3px' }],
        'toss-sm': ['15px', { lineHeight: '21.75px' }],
        'toss-md': ['16px', { lineHeight: '23.2px' }],
        'toss-lg': ['18.72px', { lineHeight: '27.14px' }],
        'toss-xl': ['24px', { lineHeight: '34.8px' }],
      },
      boxShadow: {
        toss: 'rgba(0, 0, 0, 0) 0px 0px 0px 1px inset',
      },
    },
  },
  plugins: [],
}
