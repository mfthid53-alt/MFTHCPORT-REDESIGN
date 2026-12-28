const menuButton = document.getElementById("menuButton");
const closeButton = document.getElementById("closeButton");
const navigation = document.getElementById("navigation");

function openMenu() {
  navigation.classList.add("active");
}

function closeMenu() {
  navigation.classList.remove("active");
}

menuButton.addEventListener("click", openMenu);
closeButton.addEventListener("click", closeMenu);

// Close menu after selecting a section
const navigationLinks = navigation.querySelectorAll("a");

navigationLinks.forEach((link) => {
  link.addEventListener("click", closeMenu);
});

// Close menu with Escape key
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeMenu();
  }
});

console.log("MFTHCPORT interactive navigation is ready.");
