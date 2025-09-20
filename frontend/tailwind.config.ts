import type { Config } from "tailwindcss";

export default {
    content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
    darkMode: 'class',
    theme: {
        extend: {
            cursor: {
                collapse: 'url("/cursors/collapse.png"), pointer',
                expand: 'url("/cursors/expand.png"), pointer',
            },
        },
    },
    plugins: [],
} satisfies Config;
