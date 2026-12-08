document.addEventListener("DOMContentLoaded", () => {
  const header = document.querySelector(".header");
  const navLinks = document.querySelectorAll(".nav a[href^='#']");
  const sections = document.querySelectorAll("section[id]");

  const updateHeaderShadow = () => {
    if (!header) return;
    header.classList.toggle("header--scrolled", window.scrollY > 12);
  };

  const updateActiveSection = () => {
    const scrollPos = window.scrollY + 140;
    let currentId = "";

    sections.forEach((section) => {
      if (scrollPos >= section.offsetTop) {
        currentId = section.getAttribute("id") || "";
      }
    });

    navLinks.forEach((link) => {
      const targetId = (link.getAttribute("href") || "").replace("#", "");
      link.classList.toggle("is-active", Boolean(currentId) && targetId === currentId);
    });
  };

  updateHeaderShadow();
  updateActiveSection();

  window.addEventListener("scroll", () => {
    updateHeaderShadow();
    updateActiveSection();
  }, { passive: true });
});
