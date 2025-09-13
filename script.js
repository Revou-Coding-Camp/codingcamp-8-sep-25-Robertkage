// Welcome message with user input
document.addEventListener("DOMContentLoaded", () => {
  const username = prompt("Masukkan nama kamu:");
  if (username && username.trim() !== "") {
    document.getElementById("username").textContent = username;
  }
});

// Form validation and result display
const form = document.getElementById("contact-form");
form.addEventListener("submit", function(e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const message = document.getElementById("message").value.trim();

  if (!name || !email || !phone || !message) {
    alert("Semua field wajib diisi!");
    return;
  }

  const resultDiv = document.getElementById("form-result");
  resultDiv.style.display = "block";
  resultDiv.innerHTML = `
    <h3>Data Terkirim:</h3>
    <p><strong>Name:</strong> ${name}</p>
    <p><strong>Email:</strong> ${email}</p>
    <p><strong>Phone:</strong> ${phone}</p>
    <p><strong>Message:</strong> ${message}</p>
  `;

  form.reset();
});