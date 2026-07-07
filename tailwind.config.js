/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#3182F6',
        'primary-dark': '#2272EB',
        'primary-light': '#E8F1FD',
        heading: '#191F28',
        body: '#4E5968',
        caption: '#8B95A1',
        surface: '#F2F4F6',
        'surface-alt': '#F9FAFB',
        line: '#E5E8EB',
        success: '#00C471',
        warning: '#FF9500',
        danger: '#F04452',
      },
      borderRadius: {
        card: '20px',
        sheet: '24px',
      },
      boxShadow: {
        card: '0 1px 2px rgba(16, 24, 40, 0.03), 0 4px 16px rgba(16, 24, 40, 0.05)',
        'card-hover': '0 8px 28px rgba(16, 24, 40, 0.09)',
        sheet: '0 -6px 28px rgba(16, 24, 40, 0.08)',
        fab: '0 8px 22px rgba(49, 130, 246, 0.32)',
      },
      fontFamily: {
        sans: ['Pretendard', '-apple-system', 'BlinkMacSystemFont', 'system-ui', 'Roboto', 'sans-serif'],
      },
      maxWidth: {
        app: '480px',
      },
      keyframes: {
        'sheet-up': { '0%': { transform: 'translateY(100%)' }, '100%': { transform: 'translateY(0)' } },
        'fade-in': { '0%': { opacity: '0' }, '100%': { opacity: '1' } },
        'toast-in': { '0%': { opacity: '0', transform: 'translateY(20px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } },
        'scale-in': { '0%': { opacity: '0', transform: 'scale(0.96)' }, '100%': { opacity: '1', transform: 'scale(1)' } },
        shimmer: { '0%': { backgroundPosition: '-400px 0' }, '100%': { backgroundPosition: '400px 0' } },
      },
      animation: {
        'sheet-up': 'sheet-up 0.36s cubic-bezier(0.16, 1, 0.3, 1)',
        'fade-in': 'fade-in 0.26s ease-out',
        'toast-in': 'toast-in 0.34s cubic-bezier(0.16, 1, 0.3, 1)',
        'scale-in': 'scale-in 0.28s cubic-bezier(0.16, 1, 0.3, 1)',
        shimmer: 'shimmer 1.4s linear infinite',
      },
    },
  },
  plugins: [],
}
