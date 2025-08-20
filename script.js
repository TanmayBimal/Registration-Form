const form = document.getElementById("registrationForm");
const result = document.getElementById("result");

form.addEventListener("submit", function(e) {
  e.preventDefault(); // Stop page reload

  const name = form.querySelector('input[type="text"]').value.trim();
  const email = form.querySelector('input[type="email"]').value.trim();
  const password = form.querySelector('input[type="password"]').value.trim();

  if (name === "" || email === "" || password === "") {
    showMessage("❌ Please fill all required fields!", "error");
  } else {
    showMessage("✅ Registration successful!", "success");

    // Reset form after success
    form.reset();
  }
});

// Function to show message
function showMessage(msg, type) {
  result.textContent = msg;
  result.className = "";       // clear old classes
  result.classList.add(type);  // apply success/error
}
