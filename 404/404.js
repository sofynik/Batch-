const errorMenuButton = document.querySelector(".error-menu");
const errorNav = document.querySelector(".error-nav");

errorMenuButton.addEventListener("click", () => {
  const isOpen = errorNav.classList.toggle("is-open");
  errorMenuButton.setAttribute("aria-expanded", String(isOpen));
});

errorNav.addEventListener("click", (event) => {
  if (event.target.tagName === "A") {
    errorNav.classList.remove("is-open");
    errorMenuButton.setAttribute("aria-expanded", "false");
  }
});
