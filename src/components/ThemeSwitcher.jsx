import useTheme from "./useTheme";

function ThemeSwitcher() {
    const { theme, toggleTheme } = useTheme();

    return (
        <div
            className={`card p-4 shadow text-center ${
                theme === "dark"
                    ? "bg-dark text-white"
                    : "bg-light text-dark"
            }`}
        >
            <h2>Theme Switcher</h2>

            <h4>
                Current Theme: {theme}
            </h4>

            <button
                className={`btn ${
                    theme === "dark"
                        ? "btn-light"
                        : "btn-dark"
                }`}
                onClick={toggleTheme}
            >
                {theme === "light"
                    ? "Switch to Dark Mode "
                    : "Switch to Light Mode "}
            </button>
        </div>
    );
}

export default ThemeSwitcher;
