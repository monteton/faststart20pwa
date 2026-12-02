// Общая палитра Tailwind в стиле startpit (фиолетово-зелёная тема из assets/base.css)
tailwind.config = {
  theme: {
    extend: {
      fontFamily: { sans: ['Manrope', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'] },
      colors: {
        'app-bg': '#f4f0fa',
        'card-bg': '#ffffff',
        'dark-charcoal': '#241b35',
        'text-secondary': '#6e6780',
        'accent-purple': '#EEE9F8',
        'accent-green': '#E8F2D2',
        'accent-beige': '#EEE9F8',
        'accent-blue': '#EEE9F8',
        'accent-pink': '#EEE9F8',
      },
      borderRadius: { '4xl': '28px', '5xl': '2.5rem' },
    },
  },
};
