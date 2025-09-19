// Form element
const form = document.getElementById("registerForm");

// Event Listener
form.addEventListener("submit", function (e) {
  e.preventDefault(); // prevent form submission
  validateForm();
});

// Validation function
function validateForm() {
  let isValid = true;

  // Get values
  const name = document.getElementById("fullname").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const password = document.getElementById("password").value.trim();
  const confirmPassword = document.getElementById("confirmPassword").value.trim();

  // Error fields
  const nameError = document.getElementById("nameError");
  const emailError = document.getElementById("emailError");
  const phoneError = document.getElementById("phoneError");
  const passwordError = document.getElementById("passwordError");
  const confirmError = document.getElementById("confirmError");

  // Clear old errors
  nameError.textContent = "";
  emailError.textContent = "";
  phoneError.textContent = "";
  passwordError.textContent = "";
  confirmError.textContent = "";

  // Name validation
  if (name.length < 5) {
    nameError.textContent = "Name must be at least 5 characters long.";
    isValid = false;
  }

  // Email validation
  if (!email.includes("@")) {
    emailError.textContent = "Enter a valid email (must contain @).";
    isValid = false;
  }

  // Phone validation
  if (!/^\d{10}$/.test(phone) || phone === "1234567890") {
    phoneError.textContent = "Enter a valid 10-digit phone number.";
    isValid = false;
  }

  // Password validation
  if (
    password.length < 8 ||
    password.toLowerCase() === "password" ||
    password.toLowerCase() === name.toLowerCase()
  ) {
    passwordError.textContent =
      "Password must be at least 8 chars and not 'password' or your name.";
    isValid = false;
  }

  // Confirm password validation
  if (password !== confirmPassword) {
    confirmError.textContent = "Passwords do not match.";
    isValid = false;
  }

  // If all valid
  if (isValid) {
    alert("Form submitted successfully!");
    form.reset();
  }
}
