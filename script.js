// Dark / Light mode toggle
const toggleBtn = document.getElementById("themeToggle");
toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("light-mode");
});

// Contact highlight effect
document.querySelectorAll(".contact span").forEach(el => {
  el.addEventListener("click", () => {
    alert("Clicked: " + el.textContent);
  });
});
// Dark / Light mode toggle
const toggleBtn = document.getElementById("themeToggle");
toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("light-mode");
});

// Contact highlight effect
document.querySelectorAll(".contact span").forEach(el => {
  el.addEventListener("click", () => {
    alert("Clicked: " + el.textContent);
  });
});

// Scroll reveal animation
function revealOnScroll() {
  const reveals = document.querySelectorAll(".reveal");
  reveals.forEach(el => {
    const windowHeight = window.innerHeight;
    const elementTop = el.getBoundingClientRect().top;
    const revealPoint = 100;

    if (elementTop < windowHeight - revealPoint) {
      el.classList.add("active");
    }
  });
}

window.addEventListener("scroll", revealOnScroll);
revealOnScroll(); // Run on load
