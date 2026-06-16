module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // light palette
        lp1: '#C4DFDF',
        lp2: '#D2E9E9',
        lp3: '#E3F4F4',
        lp4: '#F8F6F4',
        // dark palette
        dp1: '#404258',
        dp2: '#474E68',
        dp3: '#50577A',
        dp4: '#6B728E',
        success: '#059669',
        danger: '#dc2626',
        warning: '#f59e0b',
      },
      fontFamily: {
        stencil: ['Saira Stencil One', 'sans-serif'],
      },
    }
  },
  plugins: []
}
