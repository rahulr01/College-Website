const form = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const formMessage = document.getElementById("formMessage");

  formMessage.className = "hidden";
  formMessage.textContent = "";

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const message = document.getElementById("message").value.trim();

  //    Required Fields Validation

  if (name === "" || email === "" || phone === "" || message === "") {
    formMessage.className =
      "animate-message bg-green-100 text-green-700 p-4 rounded-lg mb-6";

    formMessage.textContent = "Please fill in all required fields.";

    return;
    return;
  }

  // Email Validation

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailPattern.test(email)) {
    formMessage.className =
      "animate-message bg-red-100 text-red-700 p-4 rounded-lg mb-6";

    formMessage.textContent = "⚠ Please fill in all required fields.";

    setTimeout(() => {
      formMessage.classList.add("hidden");
    }, 4000);

    return;
    return;
  }

  if (!/^\d{10}$/.test(phone)) {
    formMessage.className =
      "animate-message bg-red-100 text-red-700 p-4 rounded-lg mb-6";

    formMessage.textContent = "⚠ Please enter a valid 10-digit phone number.";

    setTimeout(() => {
      formMessage.classList.add("hidden");
    }, 4000);

    return;
  }

  formMessage.className = "bg-green-100 text-green-700 p-4 rounded-lg mb-6";

  formMessage.textContent = "Form submitted successfully!";

  form.reset();
});

// Hamburger Menu Toggle
const menuBtn = document.getElementById("menuBtn");
const mobileMenu = document.getElementById("mobileMenu");

menuBtn.addEventListener("click", () => {
  menuBtn.classList.toggle("rotate-90");

  if (mobileMenu.classList.contains("max-h-0")) {
    mobileMenu.classList.remove("max-h-0");
    mobileMenu.classList.add("max-h-96");
  } else {
    mobileMenu.classList.remove("max-h-96");
    mobileMenu.classList.add("max-h-0");
  }
});

const mobileLinks = document.querySelectorAll(".mobile-link");

mobileLinks.forEach((link) => {
  link.addEventListener("click", () => {
    mobileMenu.classList.remove("max-h-96");
    mobileMenu.classList.add("max-h-0");

    menuBtn.classList.remove("rotate-90");
  });
});
