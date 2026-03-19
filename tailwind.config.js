module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./features/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}"
  ],
  theme: {
    extend: {
      colors: { primary: '#fc6b2b' }
    }
  },
  plugins: [],
  presets: [require('nativewind/tailwind/native')]
};
