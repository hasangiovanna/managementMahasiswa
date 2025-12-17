/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: {
                    50: '#fefce8',
                    100: '#fef9c3',
                    200: '#fef08a',
                    300: '#fde047',
                    400: '#facc15',
                    500: '#eab308',
                    600: '#ca8a04',
                    700: '#a16207',
                    800: '#854d0e',
                    900: '#713f12',
                },
                accent: {
                    DEFAULT: '#CFFF04',
                    50: '#f7ffe5',
                    100: '#edffcc',
                    200: '#dcff99',
                    300: '#caff66',
                    400: '#CFFF04',
                    500: '#b8e600',
                    600: '#8fb300',
                    700: '#668000',
                    800: '#3d4d00',
                    900: '#1a1f00',
                },
                cream: {
                    DEFAULT: '#F5F5DC',
                    50: '#FFFEF9',
                    100: '#FEFDF4',
                    200: '#FDFBEA',
                    300: '#FBF8DF',
                    400: '#F8F6D5',
                    500: '#F5F5DC',
                    600: '#E8E2B0',
                    700: '#DBCF85',
                    800: '#CEBC59',
                    900: '#C1A92E',
                },
            },
            animation: {
                'fade-in': 'fadeIn 0.3s ease-in-out',
                'slide-in': 'slideIn 0.3s ease-out',
                'pulse-soft': 'pulseSoft 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
            },
            keyframes: {
                fadeIn: {
                    '0%': { opacity: '0' },
                    '100%': { opacity: '1' },
                },
                slideIn: {
                    '0%': { transform: 'translateY(-10px)', opacity: '0' },
                    '100%': { transform: 'translateY(0)', opacity: '1' },
                },
                pulseSoft: {
                    '0%, 100%': { opacity: '1' },
                    '50%': { opacity: '0.8' },
                },
            },
        },
    },
    plugins: [],
}
