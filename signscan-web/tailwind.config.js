/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Roboto', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      colors: {
        'primary-blue': '#2962FF',
        'user-blue': '#4285F4',
        'dark-text': '#1A1C1E',
        'bg-light': '#F5F7FA',
        'bg-user': '#F8F9FF',
        'bg-peach': '#FDF7F2',
        'bg-lavender': '#EBE5F5',
        'bg-quiz-result': '#FDF7FF',
        'bg-green-bar': '#F1F8E9',
        'fines-bg': '#311B92',
        'admin-purple': '#4527A0',
        'quiz-admin-bg': '#2D237A',
        'admin-detail-bg': '#1A1147',
        'red-error': '#E53935',
        'fine-amount': '#D32F2F',
        'orange-accent': '#FF6D00',
        'splash-orange': '#F97316',
        'bronze-tagline': '#D1874B',
        'search-bg': '#F5F5F5',
        'sub-dark': '#050918',
        'sub-card': '#1A1F36',
        'sub-indigo': '#6366F1',
      },
      boxShadow: {
        'android-2': '0 1px 4px rgba(0, 0, 0, 0.08)',
        'android-4': '0 2px 8px rgba(0, 0, 0, 0.12)',
        'android-6': '0 4px 12px rgba(0, 0, 0, 0.14)',
        'android-8': '0 6px 20px rgba(0, 0, 0, 0.16)',
      },
    },
  },
  plugins: [],
};
