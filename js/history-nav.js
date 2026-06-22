const menuButton = document.querySelector(".history-menu");
const historyNav = document.querySelector(".history-nav");

menuButton.addEventListener("click", () => {
  const isOpen = historyNav.classList.toggle("is-open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

historyNav.addEventListener("click", (event) => {
  if (event.target.tagName === "A") {
    historyNav.classList.remove("is-open");
    menuButton.setAttribute("aria-expanded", "false");
  }
});
