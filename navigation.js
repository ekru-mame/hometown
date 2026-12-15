(() => {
    const menuButton = document.querySelector(".menu-toggle");
    const menu = document.querySelector("#site-navigation");
    const navbar = document.querySelector(".navbar");
    const mobileLayout = window.matchMedia("(max-width: 768px)");

    if (!menuButton || !menu || !navbar) return;

    const setMenuOpen = (isOpen) => {
        navbar.classList.toggle("menu-open", isOpen);
        menuButton.setAttribute("aria-expanded", String(isOpen));
        menuButton.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );
        const hiddenOnMobile = mobileLayout.matches && !isOpen;
        menu.toggleAttribute("inert", hiddenOnMobile);
        menu.setAttribute("aria-hidden", String(hiddenOnMobile));
    };

    menuButton.addEventListener("click", () => {
        setMenuOpen(menuButton.getAttribute("aria-expanded") !== "true");
    });

    menu.addEventListener("click", (event) => {
        if (event.target.closest("a")) setMenuOpen(false);
    });

    navbar.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
            setMenuOpen(false);
            menuButton.focus();
        }
    });

    setMenuOpen(false);
    const closeMenu = () => setMenuOpen(false);
    if (mobileLayout.addEventListener) {
        mobileLayout.addEventListener("change", closeMenu);
    } else {
        mobileLayout.addListener(closeMenu);
    }
})();
