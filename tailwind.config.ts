import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./components/**/*.{js,ts,jsx,tsx,mdx}",
        "./app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                'deep-space': '#0a0e27',
                'space-blue': '#1a1f4e',
                'cosmic-purple': '#5b21b6',
                'nebula-pink': '#ec4899',
                'star-white': '#f8fafc',
                'stardust': '#cbd5e1',
                'accent-cyan': '#06b6d4',
                'accent-violet': '#8b5cf6',
                'accent-gold': '#fbbf24',
            },
            fontFamily: {
                display: ['Orbitron', 'sans-serif'],
                sans: ['Inter', 'sans-serif'],
            },
            backgroundImage: {
                'gradient-cosmic': 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                'gradient-nebula': 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
                'gradient-aurora': 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
                'gradient-sunset': 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
            },
            animation: {
                'pulse-slow': 'pulse 8s ease-in-out infinite',
                'twinkle': 'twinkle 8s infinite',
                'float': 'float 3s ease-in-out infinite',
            },
            keyframes: {
                twinkle: {
                    '0%, 100%': { opacity: '1' },
                    '50%': { opacity: '0.5' },
                },
                float: {
                    '0%, 100%': { transform: 'translateY(0)' },
                    '50%': { transform: 'translateY(-10px)' },
                },
            },
        },
    },
    plugins: [],
};

export default config;
