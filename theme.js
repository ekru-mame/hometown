(function () {
    const STORAGE_KEY = "ziway-theme";

    function getSavedTheme() {
        try {
            const saved = localStorage.getItem(STORAGE_KEY);
            return saved === "dark" ? "dark" : "light";
        } catch (err) {
            return "light";
        }
    }

    function saveTheme(theme) {
        try {
            localStorage.setItem(STORAGE_KEY, theme);
        } catch (err) {
            // Ignore storage errors on restricted file:// contexts
        }
    }

    function applyTheme(theme) {
        const isDark = theme === "dark";
        document.documentElement.setAttribute("data-theme", theme);

        const toggleBtn = document.getElementById("theme-toggle");
        if (!toggleBtn) return;

        const iconEl = toggleBtn.querySelector(".theme-toggle-icon");
        const labelEl = toggleBtn.querySelector(".theme-toggle-label");

        toggleBtn.setAttribute("aria-pressed", String(isDark));
        toggleBtn.setAttribute(
            "aria-label",
            isDark ? "Switch to white theme" : "Switch to dark theme"
        );

        if (iconEl) iconEl.textContent = isDark ? "☀️" : "🌙";
        if (labelEl) labelEl.textContent = isDark ? "White" : "Dark";
    }

    // Apply immediately to avoid flash before DOMContentLoaded
    let currentTheme = getSavedTheme();
    document.documentElement.setAttribute("data-theme", currentTheme);

    document.addEventListener("DOMContentLoaded", function () {
        applyTheme(currentTheme);

        const toggleBtn = document.getElementById("theme-toggle");
        if (!toggleBtn) return;

        toggleBtn.addEventListener("click", function () {
            currentTheme = currentTheme === "dark" ? "light" : "dark";
            saveTheme(currentTheme);
            applyTheme(currentTheme);
        });
    });
})();
