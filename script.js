// Simple contact form submission alert
document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();
  alert("Thank you for reaching out! Your message has been sent.");
  this.reset();
});
