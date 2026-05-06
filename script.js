const header = document.querySelector(".site-header");
const toggle = document.querySelector(".menu-toggle");

function syncHeader() {
  header.classList.toggle("scrolled", window.scrollY > 18);
}

toggle.addEventListener("click", () => {
  const isOpen = header.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(isOpen));
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    header.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  });
});

window.addEventListener("scroll", syncHeader, { passive: true });
syncHeader();
