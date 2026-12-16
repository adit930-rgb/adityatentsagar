module.exports = {
  content: ['./app/**/*.js', './components/**/*.js'],
  theme: {
    extend: {
      colors: {
        burgundy: '#650D19', maroon: '#780F20', gold: '#C69A52',
        ivory: '#FFF9F1', cream: '#F8F1E8', brown: '#3B2924'
      },
      fontFamily: {
        serif: ['var(--font-serif)', 'Georgia', 'serif'],
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif']
      }
    }
  }
};
