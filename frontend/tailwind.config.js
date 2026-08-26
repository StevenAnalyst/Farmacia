
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Rajdhani"', 'system-ui', 'sans-serif'],
        display: ['"Orbitron"', 'system-ui', 'sans-serif'],
        mono: ['"Share Tech Mono"', 'ui-monospace', 'monospace'],
      },
      colors: {
        'primary-50': '#0d2b35',
        'primary-100': '#123846',
        'primary-200': '#17495a',
        'primary-300': '#146a80',
        'primary-400': '#22d3ee',
        'primary-500': '#00e5ff',
        'primary-600': '#38f2ff',
        'primary-700': '#8ff8ff',
        'primary-800': '#c4fbff',
        'primary-900': '#eafeff',
        'farmacia-green': '#00ff9d',
        'farmacia-red': '#ff2d55',
        'farmacia-yellow': '#ffd60a',
        'accent-cyan': '#00e5ff',
        'accent-violet': '#b026ff',
        'accent-fuchsia': '#ff2ec4',
        'ink': {
          950: '#04050a',
          900: '#070a12',
          800: '#0b0f1a',
          700: '#0f1524',
        },
      },
      backgroundImage: {
        'gradient-mesh': 'radial-gradient(at 15% 10%, rgba(0,229,255,0.14) 0px, transparent 55%), radial-gradient(at 85% 0%, rgba(255,46,196,0.12) 0px, transparent 55%), radial-gradient(at 50% 100%, rgba(176,38,255,0.14) 0px, transparent 55%)',
        'gradient-brand': 'linear-gradient(135deg, #00e5ff 0%, #b026ff 55%, #ff2ec4 100%)',
        'gradient-brand-vert': 'linear-gradient(180deg, #00e5ff 0%, #b026ff 55%, #ff2ec4 100%)',
        'gradient-shine': 'linear-gradient(110deg, transparent 30%, rgba(255,255,255,0.35) 45%, transparent 60%)',
        'grid-lines': 'linear-gradient(rgba(34,211,238,0.35) 1px, transparent 1px), linear-gradient(90deg, rgba(34,211,238,0.35) 1px, transparent 1px)',
      },
      boxShadow: {
        glow: '0 0 24px -2px rgba(0, 229, 255, 0.55)',
        'glow-lg': '0 20px 70px -15px rgba(0, 229, 255, 0.45)',
        'glow-violet': '0 20px 60px -15px rgba(176, 38, 255, 0.5)',
        'glow-pink': '0 20px 60px -15px rgba(255, 46, 196, 0.5)',
        'glow-green': '0 20px 50px -15px rgba(16, 185, 129, 0.45)',
        soft: '0 8px 30px -12px rgba(0, 229, 255, 0.12)',
        'soft-lg': '0 20px 60px -15px rgba(0, 229, 255, 0.18)',
      },
      keyframes: {
        blob: {
          '0%, 100%': { transform: 'translate(0px, 0px) scale(1)' },
          '33%': { transform: 'translate(30px, -40px) scale(1.1)' },
          '66%': { transform: 'translate(-20px, 20px) scale(0.9)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        'gradient-x': {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        shimmer: {
          '100%': { transform: 'translateX(100%)' },
        },
        'fade-in-up': {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'pop-in': {
          '0%': { opacity: '0', transform: 'scale(0.9)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        'pulse-glow': {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(0, 229, 255, 0.45)' },
          '50%': { boxShadow: '0 0 0 12px rgba(0, 229, 255, 0)' },
        },
        shake: {
          '10%, 90%': { transform: 'translateX(-1px)' },
          '20%, 80%': { transform: 'translateX(2px)' },
          '30%, 50%, 70%': { transform: 'translateX(-4px)' },
          '40%, 60%': { transform: 'translateX(4px)' },
        },
        'spin-slow': {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        'grid-pan': {
          '0%': { backgroundPosition: '0px 0px' },
          '100%': { backgroundPosition: '48px 48px' },
        },
        'neon-pulse': {
          '0%, 100%': { opacity: '1', filter: 'drop-shadow(0 0 6px currentColor)' },
          '50%': { opacity: '0.82', filter: 'drop-shadow(0 0 16px currentColor)' },
        },
        'scan-line': {
          '0%': { transform: 'translateY(-120%)' },
          '100%': { transform: 'translateY(120%)' },
        },
        flicker: {
          '0%, 19%, 21%, 23%, 25%, 54%, 56%, 100%': { opacity: '1' },
          '20%, 24%, 55%': { opacity: '0.45' },
        },
      },
      animation: {
        blob: 'blob 10s infinite ease-in-out',
        float: 'float 6s ease-in-out infinite',
        'gradient-x': 'gradient-x 6s ease infinite',
        shimmer: 'shimmer 2s infinite',
        'fade-in-up': 'fade-in-up 0.6s cubic-bezier(0.16, 1, 0.3, 1) both',
        'pop-in': 'pop-in 0.4s cubic-bezier(0.16, 1, 0.3, 1) both',
        'pulse-glow': 'pulse-glow 2.4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        shake: 'shake 0.5s cubic-bezier(.36,.07,.19,.97) both',
        'spin-slow': 'spin-slow 8s linear infinite',
        'grid-pan': 'grid-pan 30s linear infinite',
        'neon-pulse': 'neon-pulse 2.4s ease-in-out infinite',
        'scan-line': 'scan-line 3.5s linear infinite',
        flicker: 'flicker 6s linear infinite',
      },
      backgroundSize: {
        '200%': '200% 200%',
      },
    },
  },
  plugins: [],
}
