function checkPassword() {
  const input = document.getElementById("passwordInput").value;
  const error = document.getElementById("error-msg");

  if (input === "20innit") {
    document.getElementById("password-screen").style.display = "none";
    document.getElementById("welcome-screen").style.display = "flex";

    setTimeout(() => {
      document.getElementById("welcome-screen").style.display = "none";
      document.getElementById("main-site").style.display = "block";
    }, 2500);

  } else {
    error.textContent = "Oops… that’s not the secret 💔";
  }
}

function openModal(id) {
  document.getElementById(id).style.display = "flex";
}

function closeModal(id) {
  document.getElementById(id).style.display = "none";
}
