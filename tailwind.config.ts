import type { Config } from 'tailwindcss'

export default <Partial<Config>>{
  darkMode: 'class',
  theme: {
    extend: {
      fontSize: {
        '3xs': ['0.5rem', '0.5625rem'],
        '2xs': ['0.625rem', '0.75rem'],
        xs: ['0.75rem', '0.875rem'],
        sm: ['0.875rem', '1.0625rem'],
        base: ['1rem', '1.5rem'],
        lg: ['1.25rem', '1.5625rem'],
        xl: ['1.5rem', '1.875rem'],
        '2xl': ['2rem', '2.5rem'],
        '3xl': ['2.5rem', '3.125rem'],
        '4xl': ['3rem', '3.625rem'],
        '5xl': ['3.5rem', '4.1875rem'],
      },
      fontFamily: {
        main: ['Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
        sub: ['Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      colors: {
        light: {
          400: '#FFFFFF',
          500: '#F5F5F5',
          600: '#E5E5E5',
        },
        dark: {
          400: '#000000',
          500: '#0A0A0A',
          600: '#262626',
        },
        primary: {
          400: '#262626',
          500: '#000000',
          600: '#171717',
        },
        success: {
          400: '#22C55E',
          500: '#16A34A',
          600: '#15803D',
        },
        warning: {
          400: '#FACC15',
          500: '#EAB308',
          600: '#CA8A04',
        },
        alert: {
          400: '#F87171',
          500: '#EF4444',
          600: '#DC2626',
        },
      },
    },
  },
  plugins: [],
}
