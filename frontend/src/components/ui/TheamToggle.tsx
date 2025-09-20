import { MoonIcon, SunIcon } from "lucide-react";
import { useEffect, useState } from "react";

const ThemeToggle = () => {
    const [dark, setDark] = useState(
        () =>
            localStorage.theme === "dark" ||
            (!("theme" in localStorage) &&
                window.matchMedia("(prefers-color-scheme: dark)").matches)
    );

    useEffect(() => {
        if (dark) {
            document.documentElement.classList.add("dark");
            localStorage.theme = "dark";
        } else {
            document.documentElement.classList.remove("dark");
            localStorage.theme = "light";
        }
    }, [dark]);

    return (
        <button
            onClick={() => setDark(!dark)}
            className="px-1 py-1 mr-1 rounded bg-gray-200 dark:bg-gray-700 text-black dark:text-white cursor-pointer"
        >
            {dark ? <SunIcon size={16} /> : <MoonIcon size={16} />}
        </button>
    );
}

export default ThemeToggle