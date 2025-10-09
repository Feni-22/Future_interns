// Newsletter form submission
document.getElementById("newsletterForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const email = document.getElementById("email").value;
  const message = document.getElementById("formMessage");

  if (email) {
    message.textContent = "✅ Thanks for subscribing, " + email + "!";
    message.style.color = "#00ff88";
    e.target.reset();
  } else {
    message.textContent = "❌ Please enter a valid email.";
    message.style.color = "#ff5a5f";
  }
});
