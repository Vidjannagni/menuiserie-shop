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
        // Fonds
        paper: '#FFFFFF',
        frost: '#F4FAFF', // cartes et sections alternées
        mist: '#EAF5FC',
        line: '#D8EAF6', // bordures et séparateurs
        // Texte
        navy: '#071B59', // texte principal, boutons pleins, pied de page
        slate: '#2A3B73', // texte secondaire
        ocean: '#066AA3', // liens et petits textes colorés (contraste 5,8:1 sur blanc)
        sky: '#0687C8', // grands titres colorés (contraste 4:1 sur blanc)
        // Décor : traits, anneaux, formes (pas pour du texte)
        blue: '#079FE5',
        cyan: '#16C1E8',
      },
      fontFamily: {
        display: ['Georgia', '"Times New Roman"', 'serif'],
        sans: ['Arial', 'Helvetica', 'sans-serif'],
        script: ['"Brush Script MT"', '"Segoe Script"', 'cursive'],
      },
      borderRadius: {
        sm: '6px',
        DEFAULT: '10px',
        md: '12px',
        lg: '16px',
      },
      lineHeight: {
        body: '1.65',
      },
      fontSize: {
        '2xs': '12px',
        xs: '14px',
        sm: '14px',
        base: '16px',
        lg: '20px',
        xl: '28px',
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
