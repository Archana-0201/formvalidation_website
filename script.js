// Switch between pages
const createForm = document.getElementById("createAccountForm");
const homePage = document.getElementById("home");
const createPage = document.getElementById("createAccount");
const appPage = document.getElementById("applicationForm");

createForm.addEventListener("submit", function(e) {
  e.preventDefault();
  const email = document.getElementById("regEmail").value;
  const password = document.getElementById("regPassword").value;
  const confirmPassword = document.getElementById("confirmPassword").value;

  // Email check (only kpriet)
  if (!/^[a-zA-Z0-9._%+-]+@kpriet\.ac\.in$/.test(email)) {
    alert("Email must be a kpriet.ac.in ID");
    return;
  }

  // Password check
  const passRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/;
  if (!passRegex.test(password)) {
    alert("Password must be 8+ chars with uppercase, lowercase, digit, special char");
    return;
  }

  if (password !== confirmPassword) {
    alert("Passwords do not match");
    return;
  }

  // Success -> go to home
  createPage.classList.add("hidden");
  homePage.classList.remove("hidden");
});

// When company is clicked -> open application form
document.querySelectorAll(".companyBtn").forEach(btn => {
  btn.addEventListener("click", () => {
    homePage.classList.add("hidden");
    appPage.classList.remove("hidden");
  });
});

// Application Form Validation
document.getElementById("appForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const nameRegex = /^[A-Za-z ]{2,}$/;
  if (!nameRegex.test(document.getElementById("firstName").value)) {
    alert("First name must be at least 4 letters, alphabets only.");
    return;
  }
  if (!nameRegex.test(document.getElementById("lastName").value)) {
    alert("Last name must be at least 4 letters, alphabets only.");
    return;
  }

  const pin = document.getElementById("pincode").value;
  if (!/^\d{6}$/.test(pin)) {
    alert("PIN Code must be exactly 6 digits");
    return;
  }

  const phone = document.getElementById("phone").value;
  if (!/^(\+91[- ]?)?\d{10}$/.test(phone)) {
    alert("Invalid phone number format");
    return;
  }

  const dob = new Date(document.getElementById("dob").value);
  const age = new Date().getFullYear() - dob.getFullYear();
  if (age < 18) {
    alert("Age must be at least 18 years");
    return;
  }

  if (!document.getElementById("terms").checked) {
    alert("You must agree to Terms & Conditions");
    return;
  }

  alert("✅ Application submitted successfully!");
});
