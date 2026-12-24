
import { useState, useEffect } from "react";

function useTheme() {
    const [theme, setTheme] = useState(() => {
        return localStorage.getItem("theme") || "light";
    });

    useEffect(() => {
        localStorage.setItem("theme", theme);
        document.body.setAttribute("data-theme", theme);
    }, [theme]);

    function toggleTheme() {
        setTheme((prevTheme) =>
            prevTheme === "light" ? "dark" : "light"
        );
    }

    return { theme, toggleTheme };
}

export default useTheme;
