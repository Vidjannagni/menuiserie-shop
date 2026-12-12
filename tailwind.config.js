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
        frost: '#F3FAF1', // cartes et sections alternées
        mist: '#E7F4E4',
        line: '#D2E7CE', // bordures et séparateurs
        // Texte
        navy: '#0F3D1E', // vert forêt : texte principal, boutons pleins, pied de page
        slate: '#2D5236', // texte secondaire
        ocean: '#1E7A32', // liens et petits textes colorés (contraste 5,4:1 sur blanc)
        sky: '#2E8B3E', // grands titres colorés (contraste 4,3:1 sur blanc)
        // Décor : traits, anneaux, formes (pas pour du texte)
        blue: '#4CAF50',
        cyan: '#8CCB5E',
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
