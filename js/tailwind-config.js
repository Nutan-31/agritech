/**
 * AGRITECH - TAILWIND CSS CONFIGURATION
 * Custom theme extensions for colors, fonts, shadows, and animations
 */

tailwind.config = {
    theme: {
        extend: {
            colors: {
                'agri-main': '#1a4d2e',        // Earthy forest green
                'agri-accent': '#4f772d',      // Natural olive green
                'agri-light': '#f1f8e8',       // Warm cream background
                'slate-dark': '#2d3748',       // Warmer dark tone
                'off-white': '#fefefe',        // Softer white
            },
            fontFamily: {
                sans: ['Inter', 'Noto Sans Kannada', 'Noto Sans Devanagari', 'sans-serif'],
                serif: ['Playfair Display', 'serif'],
            },
            boxShadow: {
                'soft': '0 2px 12px rgba(0, 0, 0, 0.08)',
                'glow': '0 4px 14px rgba(79, 119, 45, 0.18)',
            },
            animation: {
                'scroll-left': 'scroll-left 20s linear infinite',
            },
            keyframes: {
                'scroll-left': {
                    '0%': { transform: 'translateX(100%)' },
                    '100%': { transform: 'translateX(-100%)' },
                }
            }
        }
    }
}
