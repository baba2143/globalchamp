import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Circle Chart brand colors (from style.css :root)
        'accent-blue': '#4a90d9',
        'accent-cyan': '#00bcd4',
        'new-label': '#ff6b35',
        'hot-label': '#e53935',
        'rank-up': '#e53935',
        'rank-down': '#1565c0',
        'rank-same': '#666666',

        // Text colors
        'text-primary': '#222222',
        'text-secondary': '#666666',
        'text-muted': '#999999',

        // UI colors
        'border-color': '#e0e0e0',
        'row-hover': '#f5f5f5',
        'chart-header-bg': '#111111',

        // Sidebar gradient colors (6-color gradient)
        'sidebar-dark': '#0d1117',
        'sidebar-navy-1': '#1a2744',
        'sidebar-navy-2': '#1e3a6e',
        'sidebar-red-1': '#8b1a1a',
        'sidebar-red-2': '#c0392b',
        'sidebar-red-3': '#e74c3c',
      },
      fontFamily: {
        'noto-kr': ['var(--font-noto-sans-kr)', 'sans-serif'],
        'roboto': ['var(--font-roboto)', 'sans-serif'],
      },
      screens: {
        'tablet': '900px',
        'mobile': '640px',
      },
      transitionDuration: {
        '150': '150ms',
        '200': '200ms',
      },
    },
  },
  plugins: [],
}

export default config
