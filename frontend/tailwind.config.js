export default {
  content: ["./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        gold: {
          100: "#FFF8E1",
          300: "#FFD54F",
          500: "#F9A825",
          700: "#F57F17",
        },
        ivory: "#FAF7F0",
        parchment: "#F3EDD8",
      },
      fontFamily: {
        serif: ['"EB Garamond"', 'Georgia', 'serif'],
        sans: ['"Inter"', 'sans-serif'],
      }
    }
  }
}