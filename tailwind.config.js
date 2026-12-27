/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          red: '#B91C1C',
          crimson: '#990B15',
          maroon: '#650B0B',
          deep: '#4A0608',
          vibrant: '#DC2626',
          gold: '#FFC107',
          premiumGold: '#F5C451',
          cream: '#FFF8EE',
          warmCream: '#FDF3E3',
          text: '#211414',
          muted: '#6B5C5C',
          border: '#EBD8C5',
        },
      },
      fontFamily: {
        heading: ['Poppins', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        trust: '0 14px 36px -8px rgba(101, 11, 11, 0.18), 0 4px 12px -2px rgba(245, 196, 81, 0.25)',
        card: '0 10px 28px -6px rgba(101, 11, 11, 0.1)',
        gold: '0 6px 20px -4px rgba(255, 193, 7, 0.45)',
      },
    },
  },
  plugins: [],
};
