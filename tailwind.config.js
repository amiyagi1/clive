/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Bangers"', 'cursive'],
        body: ['"Rajdhani"', 'sans-serif'],
        mono: ['"Share Tech Mono"', 'monospace'],
      },
      colors: {
        void: '#050508',
        nebula: '#0d0b1a',
        plasma: '#7B2FBE',
        aura: '#9D4EDD',
        arc: '#5B8FFF',
        energy: '#00D4FF',
        gold: '#FFD700',
        ash: '#c8c8d0',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
        'scan': 'scan 3s linear infinite',
        'flicker': 'flicker 0.15s infinite',
        'drift': 'drift 20s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(157, 78, 221, 0.4)' },
          '50%': { boxShadow: '0 0 60px rgba(157, 78, 221, 0.9), 0 0 100px rgba(91, 143, 255, 0.4)' },
        },
        scan: {
          '0%': { top: '0%' },
          '100%': { top: '100%' },
        },
        flicker: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.8' },
        },
        drift: {
          '0%': { transform: 'translateX(0) translateY(0)' },
          '50%': { transform: 'translateX(-20px) translateY(-10px)' },
          '100%': { transform: 'translateX(0) translateY(0)' },
        }
      }
    },
  },
  plugins: [],
}
