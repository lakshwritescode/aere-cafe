/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        aere: {
          bg: "#0D0907",         // Deep roasted background
          surface: "#17110E",    // Rich dark mahogany
          card: "#201814",       // Warm coffee card surface
          cardHover: "#2B211B",  // Card hover
          border: "#35261F",     // Subtle roast border
          borderLight: "#4D382E",
          espresso: "#1A120B",   // Deep espresso
          caramel: "#D4A373",    // Warm golden caramel
          caramelHover: "#E0B384",
          terracotta: "#C86D51", // Warm terracotta accent
          terracottaDark: "#A6543A",
          sage: "#7D9471",       // Soft natural sage
          sageDark: "#4A5A43",
          olive: "#5F6F52",      // Botanical olive
          forest: "#283618",     // Dark lush forest
          cream: "#FAF6EE",      // Warm frothy cream
          linen: "#ECE5D8",      // Warm natural linen
          sand: "#DFD5C6",       // Sand tone
          muted: "#9E9087",      // Muted coffee ash
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', '"Cormorant Garamond"', 'Georgia', 'serif'],
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      animation: {
        'steam-slow': 'steam 6s ease-in-out infinite',
        'float-slow': 'float 7s ease-in-out infinite',
        'pulse-subtle': 'pulseSubtle 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'spin-slow': 'spin 20s linear infinite',
      },
      keyframes: {
        steam: {
          '0%': { transform: 'translateY(0) scaleX(1)', opacity: '0.2' },
          '50%': { transform: 'translateY(-20px) scaleX(1.1)', opacity: '0.5' },
          '100%': { transform: 'translateY(-40px) scaleX(1.3)', opacity: '0' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-12px) rotate(3deg)' },
        },
        pulseSubtle: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.65' },
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'grain': "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.04'/%3E%3C/svg%3E\")",
      },
    },
  },
  plugins: [],
};

