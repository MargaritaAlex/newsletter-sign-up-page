const form = document.querySelector("form");
const emailInput = document.querySelector("#email");
const errorMessage = document.querySelector(".error-message");
const successMessage = document.querySelector(".success-message");
const mainCard = document.querySelector(".signup-card");
const dismissBtn = document.querySelector(".dismiss-btn");

function validateEmail(email) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
}
 
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const emailValue = emailInput.value.trim();
  if (!validateEmail(emailValue)) {
    errorMessage.textContent = "Valid email required";
    errorMessage.style.display = "block";
    emailInput.classList.add("input-error");
    return;
  }

  errorMessage.style.display = "none";
  emailInput.classList.remove("input-error");
  mainCard.style.display = "none";
  successMessage.classList.add("active");


  const userEmailSpan = document.querySelector(".user-email");
  if (userEmailSpan) {
    userEmailSpan.textContent = emailValue;
  }
});

dismissBtn.addEventListener("click", () => {
 successMessage.classList.remove("active");
  mainCard.style.display = "flex";
  emailInput.value = "";
});
 