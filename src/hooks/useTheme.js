
import useLocalStorage from "./useLocalStorage";
import { useEffect } from "react";

function useTheme() {

    const [theme, setTheme] = useLocalStorage(
        "dashboard-theme",
        "light"
    );

    useEffect(() => {
        document.body.setAttribute("data-theme", theme);
    }, [theme]);

    function toggleTheme() {
        setTheme(prev =>
            prev === "light" ? "dark" : "light"
        );
    }

    return { theme, toggleTheme };
}

export default useTheme;
