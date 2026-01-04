import defaultTheme from 'tailwindcss/defaultTheme';
import forms from '@tailwindcss/forms';
import typography from '@tailwindcss/typography';

/** @type {import('tailwindcss').Config} */
export default {
    darkMode: 'class',
    content: [
        './vendor/laravel/framework/src/Illuminate/Pagination/resources/views/*.blade.php',
        './storage/framework/views/*.php',
        './resources/views/**/*.blade.php',
        './resources/js/**/*.jsx',
    ],

    theme: {
        extend: {
            fontFamily: {
                sans: ['Figtree', ...defaultTheme.fontFamily.sans],
                gsans: ['Google Sans', ...defaultTheme.fontFamily.sans],
                anton: ['Anton', ...defaultTheme.fontFamily.sans],
            },
            colors:{
                mybg:{
                    DEFAULT: '#F4F4F4',
                    dark: '#0F0E0E',
                    2:{
                        DEFAULT: '#E5E7EB',
                        dark: '#1E1E1E',
                    }
                },
                mytext:{
                    DEFAULT: '#000',
                    dark: '#fff',
                }
            },
        },
    },

    plugins: [forms, typography],
};
