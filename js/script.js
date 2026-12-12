// Display the current year in the footer.
document.getElementById("year").textContent = new Date().getFullYear();

// Close the mobile navigation menu after a navigation link is selected.
document.querySelectorAll("#navbarContent .nav-link, #navbarContent .btn-nav").forEach((link) => {
  link.addEventListener("click", () => {
    const menu = document.getElementById("navbarContent");
    if (menu.classList.contains("show")) {
      bootstrap.Collapse.getOrCreateInstance(menu).hide();
    }
  });
});
