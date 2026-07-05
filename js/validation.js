// ===============================
// TechNova Contact Form Validation
// ===============================

const form = document.getElementById("contactForm");

if (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();

    // Get Input Values
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();

    const successMessage = document.getElementById("successMessage");

    // Regular Expressions
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phonePattern = /^[6-9]\d{9}$/;

    // Name Validation
    if (name === "") {
      alert("Please enter your name.");
      return;
    }

    if (name.length < 3) {
      alert("Name should contain at least 3 characters.");
      return;
    }

    // Email Validation
    if (!emailPattern.test(email)) {
      alert("Please enter a valid email address.");
      return;
    }

    // Phone Validation
    if (!phonePattern.test(phone)) {
      alert("Enter a valid 10-digit Indian mobile number.");
      return;
    }

    // Subject Validation
    if (subject.length < 5) {
      alert("Subject should contain at least 5 characters.");
      return;
    }

    // Message Validation
    if (message.length < 10) {
      alert("Message should contain at least 10 characters.");
      return;
    }

    // Success Message
    successMessage.innerHTML = "✅ Your message has been sent successfully!";
    successMessage.style.color = "green";
    successMessage.style.fontSize = "18px";
    successMessage.style.marginTop = "15px";
    successMessage.style.fontWeight = "bold";

    // Reset Form
    form.reset();
  });
}
