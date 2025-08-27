import type { Config } from 'tailwindcss'
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./styles/**/*.{css}"],
  theme: {
    extend: {
      colors: {
        khaki: '#b2a571',
        deepgreen: '#1b3a2f',
        beige: '#f4efe6',
        charcoal: '#2b2b2b',
        offwhite: '#faf8f3',
      }
    },
  },
  plugins: [],
}
export default config
