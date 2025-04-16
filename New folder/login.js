function handleLogin(event) {
  event.preventDefault();
  const username = document.getElementById("username").value;
  if (username.trim() === "") {
    alert("Please enter a valid username!");
    return;
  }
  localStorage.setItem("username", username);
  window.location.href = "courses.html";  // Redirect to courses page
}
