/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                background: "#f0f2f5",
                "card-bg": "#ffffff",
                primary: "#4f46e5",
                secondary: "#6366f1",
                accent: "#8b5cf6",
                success: "#22c55e",
                warning: "#f59e0b",
                error: "#ef4444",
                "content-main": "#0f172a",
                "content-muted": "#64748b",
                "sidebar-bg": "#ffffff",
                "active-blue": "#4f46e5",
            },
            fontFamily: {
                outfit: ['Outfit', 'sans-serif'],
            },
            boxShadow: {
                'soft': '0 10px 40px -10px rgba(0, 0, 0, 0.05)',
                'premium': '0 20px 50px -12px rgba(79, 70, 229, 0.15)',
            }
        },
    },
    plugins: [],
}
