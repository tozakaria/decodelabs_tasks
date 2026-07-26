const mobileMenu = document.querySelector("#mobile-menu");

mobileMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
        mobileMenu.hidePopover();
    });
});