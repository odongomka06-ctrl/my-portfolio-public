// Shared theme controller for project detail pages

(function () {
    const root = document.documentElement;
    const themeToggle = document.getElementById("themeToggle");

    let savedTheme = "dark";

    try {
        const storedTheme = localStorage.getItem("portfolio-theme");

        if (storedTheme === "light" || storedTheme === "dark") {
            savedTheme = storedTheme;
        }
    } catch (error) {
        console.warn("Theme preference could not be loaded.");
    }

    function applyTheme(theme) {
        root.dataset.theme = theme;

        if (!themeToggle) return;

        const isLight = theme === "light";

        themeToggle.textContent = isLight ? "☾" : "☀";
        themeToggle.setAttribute(
            "aria-label",
            isLight ? "Switch to dark theme" : "Switch to light theme"
        );
        themeToggle.setAttribute(
            "title",
            isLight ? "Switch to dark theme" : "Switch to light theme"
        );
        themeToggle.setAttribute("aria-pressed", String(isLight));
    }

    applyTheme(savedTheme);

    if (themeToggle) {
        themeToggle.addEventListener("click", function () {
            const nextTheme =
                root.dataset.theme === "dark" ? "light" : "dark";

            applyTheme(nextTheme);

            try {
                localStorage.setItem("portfolio-theme", nextTheme);
            } catch (error) {
                console.warn("Theme preference could not be saved.");
            }
        });
    }
})();
