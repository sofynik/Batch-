const newsMenuButton = document.querySelector(".news-menu");
const newsNav = document.querySelector(".news-nav");

newsMenuButton.addEventListener("click", () => {
  const isOpen = newsNav.classList.toggle("is-open");
  newsMenuButton.setAttribute("aria-expanded", String(isOpen));
});

newsNav.addEventListener("click", (event) => {
  if (event.target.tagName === "A") {
    newsNav.classList.remove("is-open");
    newsMenuButton.setAttribute("aria-expanded", "false");
  }
});
