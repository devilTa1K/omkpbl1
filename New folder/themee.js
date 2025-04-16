// Function to change theme
function changeTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);

  // Save the selected theme in localStorage
  localStorage.setItem("theme", theme);
}

// Load the saved theme on page load
window.onload = function() {
  // Check if there's a saved theme
  const savedTheme = localStorage.getItem("theme");

  if (savedTheme) {
    // Set the saved theme to the document
    document.documentElement.setAttribute("data-theme", savedTheme);

    // Set the dropdown to match the saved theme
    document.getElementById("theme-select").value = savedTheme;
  }
};

