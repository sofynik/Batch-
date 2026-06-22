const signupModal = document.querySelector(".signup-modal");
const signupForm = signupModal.querySelector(".signup-form");
const signupSuccess = signupModal.querySelector(".signup-success");

function closeSignup() {
  signupModal.classList.remove("is-open");
  signupModal.setAttribute("aria-hidden", "true");
}

document.querySelectorAll("[data-about-trigger]").forEach((trigger) => {
  trigger.addEventListener("click", (event) => {
    event.preventDefault();
    signupForm.hidden = false;
    signupSuccess.hidden = true;
    signupModal.classList.add("is-open");
    signupModal.setAttribute("aria-hidden", "false");
    signupForm.querySelector("input").focus();
  });
});

signupForm.addEventListener("submit", (event) => {
  event.preventDefault();
  signupForm.hidden = true;
  signupSuccess.hidden = false;
});

signupModal.querySelectorAll("[data-modal-close]").forEach((button) => {
  button.addEventListener("click", closeSignup);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && signupModal.classList.contains("is-open")) closeSignup();
});
