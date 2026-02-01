import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        molten: {
          50: '#FFF5F0',
          100: '#FFE6D9',
          200: '#FFCCB3',
          300: '#FFB38C',
          400: '#FF9966',
          500: '#FF6B35',
          600: '#FF4500',
          700: '#CC3700',
          800: '#992900',
          900: '#661B00',
        },
        cyber: {
          50: '#E6FEFF',
          100: '#B3FBFF',
          200: '#80F8FF',
          300: '#4DF5FF',
          400: '#1AF2FF',
          500: '#00D9FF',
          600: '#00A8CC',
          700: '#007799',
          800: '#004666',
          900: '#001533',
        },
        steel: {
          50: '#F7F9FA',
          100: '#E8ECEF',
          200: '#D1D9DF',
          300: '#BAC6CF',
          400: '#A3B3BF',
          500: '#34495E',
          600: '#2C3E50',
          700: '#233140',
          800: '#1A2430',
          900: '#0A0E27',
        },
      },
      fontFamily: {
        orbitron: ['Orbitron', 'sans-serif'],
        space: ['Space Grotesk', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
      },
      animation: {
        'spark-rise': 'sparkRise 2s ease-out infinite',
        'molten-pulse': 'moltenPulse 3s ease-in-out infinite',
        'glow-pulse': 'glowPulse 2s ease-in-out infinite',
      },
      keyframes: {
        sparkRise: {
          '0%': { transform: 'translateY(0) scale(1)', opacity: '1' },
          '100%': { transform: 'translateY(-100px) scale(0)', opacity: '0' },
        },
        moltenPulse: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(255, 107, 53, 0.5)' },
          '50%': { boxShadow: '0 0 40px rgba(255, 107, 53, 0.8)' },
        },
        glowPulse: {
          '0%, 100%': { filter: 'brightness(1)' },
          '50%': { filter: 'brightness(1.3)' },
        },
      },
    },
  },
  plugins: [],
}
export default config
