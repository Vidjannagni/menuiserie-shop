/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        sand:   '#E8DFD0',
        walnut: '#2C1F14',
        teak:   '#8B6343',
        ash:    '#F5F0E8',
        iron:   '#4A4035',
        grain:  '#D4C4A8',
      },
      fontFamily: {
        display: ['var(--font-playfair)', 'Georgia', 'serif'],
        sans:    ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        sm:      '2px',
        DEFAULT: '2px',
        md:      '4px',
      },
      lineHeight: {
        body: '1.65',
      },
      fontSize: {
        '2xs': '12px',
        xs:    '14px',
        sm:    '14px',
        base:  '16px',
        lg:    '20px',
        xl:    '28px',
        '2xl': '40px',
        '3xl': '56px',
        '4xl': '72px',
      },
      maxWidth: {
        content: '1280px',
      },
      spacing: {
        gutter: '24px',
      },
    },
  },
  plugins: [],
}
