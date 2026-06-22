const menuMenuButton = document.querySelector(".menu-menu");
const menuNav = document.querySelector(".menu-nav");

menuMenuButton.addEventListener("click", () => {
  const isOpen = menuNav.classList.toggle("is-open");
  menuMenuButton.setAttribute("aria-expanded", String(isOpen));
});

menuNav.addEventListener("click", (event) => {
  if (event.target.tagName === "A") {
    menuNav.classList.remove("is-open");
    menuMenuButton.setAttribute("aria-expanded", "false");
  }
});
