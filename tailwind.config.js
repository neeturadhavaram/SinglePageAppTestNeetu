/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                bg: {
                    deep: 'var(--color-bg-deep)',
                    surface: 'var(--color-bg-surface)',
                },
                primary: 'var(--color-primary)',
                accent: 'var(--color-accent)',
            },
            fontFamily: {
                outfit: ['var(--font-outfit)'],
            },
            animation: {
                'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
            },
        },
    },
    plugins: [],
}
