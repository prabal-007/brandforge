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
                background: "var(--background)",
                foreground: "var(--foreground)",

                // Cyber Professional Palette
                bg: {
                    primary: "#0A0E27",
                    secondary: "#151B3B",
                    tertiary: "#1E293B",
                },
                accent: {
                    ai: "#8B5CF6",    // Electric Violet
                    tech: "#06B6D4",  // Cyan
                    cta: "#F59E0B",   // Amber
                    success: "#10B981",
                    danger: "#EF4444",
                },
                text: {
                    primary: "#F8FAFC",
                    secondary: "#CBD5E1",
                    muted: "#64748B",
                },
                border: {
                    DEFAULT: "#1E293B",
                    focus: "#8B5CF6",
                }
            },
            fontFamily: {
                sans: ['var(--font-inter)', 'sans-serif'],
                mono: ['var(--font-jetbrains-mono)', 'monospace'],
            },
            backgroundImage: {
                'gradient-ai': 'linear-gradient(135deg, #8B5CF6 0%, #06B6D4 100%)',
                'gradient-cta': 'linear-gradient(135deg, #F59E0B 0%, #EF4444 100%)',
                'gradient-surface': 'linear-gradient(to bottom right, #151B3B, #0A0E27)',
            },
            boxShadow: {
                'ai': '0 0 20px rgba(139, 92, 246, 0.3)',
                'glass': '0 8px 32px rgba(139, 92, 246, 0.15)',
            },
            animation: {
                'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
                'float': 'float 6s ease-in-out infinite',
            },
            keyframes: {
                float: {
                    '0%, 100%': { transform: 'translateY(0)' },
                    '50%': { transform: 'translateY(-10px)' },
                }
            }
        },
    },
    plugins: [],
};
export default config;
