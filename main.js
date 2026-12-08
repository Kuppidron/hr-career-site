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

  const toggleBtn = document.getElementById("toggleBookingBtn");
  const closeBtn = document.getElementById("closeBookingBtn");
  const drawer = document.getElementById("bookingDrawer");
  const leadForm = document.getElementById("leadForm");
  const formStatus = document.getElementById("formStatus");
  const tariffSelect = leadForm ? leadForm.querySelector("select[name='tariff']") : null;

  const openDrawer = ({ focusName = true } = {}) => {
    if (!drawer) return;
    drawer.hidden = false;
    if (toggleBtn) toggleBtn.setAttribute("aria-expanded", "true");

    drawer.scrollIntoView({ behavior: "smooth", block: "nearest" });
    if (focusName && leadForm) {
      const nameInput = leadForm.querySelector("input[name='name']");
      if (nameInput) {
        setTimeout(() => nameInput.focus(), 350);
      }
    }
  };

  const closeDrawer = () => {
    if (!drawer) return;
    drawer.hidden = true;
    if (toggleBtn) toggleBtn.setAttribute("aria-expanded", "false");
  };

  if (toggleBtn && drawer) {
    toggleBtn.addEventListener("click", () => {
      if (drawer.hidden) {
        openDrawer();
      } else {
        closeDrawer();
      }
    });
  }

  if (closeBtn) {
    closeBtn.addEventListener("click", closeDrawer);
  }

  // При клике на «Записаться» / «Обсудить задачу» раскрываем форму, подставляем тариф и скроллим
  document.querySelectorAll("a[href='#bottom-cta']").forEach((link) => {
    link.addEventListener("click", (e) => {
      const card = link.closest(".tariff-card");
      const titleEl = card ? card.querySelector("h3") : null;

      if (tariffSelect && titleEl) {
        const cardTitle = titleEl.textContent.trim();
        const matchedOption = Array.from(tariffSelect.options).find((opt) =>
          opt.textContent.toLowerCase().includes(cardTitle.toLowerCase().slice(0, 24))
        );
        if (matchedOption) {
          tariffSelect.value = matchedOption.value;
        }
      }

      e.preventDefault();
      openDrawer();
    });
  });

  if (leadForm) {
    const nameInput = leadForm.querySelector("input[name='name']");
    const contactInput = leadForm.querySelector("input[name='contact']");

    if (nameInput) {
      nameInput.addEventListener("invalid", () => {
        nameInput.setCustomValidity(nameInput.validity.valueMissing ? "Укажите, как к вам обращаться" : "");
      });
      nameInput.addEventListener("input", () => nameInput.setCustomValidity(""));
    }

    if (contactInput) {
      contactInput.addEventListener("invalid", () => {
        contactInput.setCustomValidity(
          contactInput.validity.valueMissing ? "Укажите ваш Telegram или телефон" : ""
        );
      });
      contactInput.addEventListener("input", () => contactInput.setCustomValidity(""));
    }

    leadForm.addEventListener("submit", async (e) => {
      const honeypot = leadForm.querySelector("input[name='_gotcha']");

      if (honeypot && honeypot.value.trim() !== "") {
        e.preventDefault();
        if (formStatus) formStatus.textContent = "Заявка отправлена.";
        leadForm.reset();
        return;
      }

      e.preventDefault();
      if (formStatus) formStatus.textContent = "Отправляем заявку...";

      try {
        const response = await fetch(leadForm.action, {
          method: "POST",
          body: new FormData(leadForm),
          headers: { Accept: "application/json" }
        });

        if (response.ok) {
          if (formStatus) {
            formStatus.textContent = "Заявка отправлена! Я свяжусь с вами в ближайшее время.";
          }
          leadForm.reset();
        } else {
          if (formStatus) {
            formStatus.textContent = "Не удалось отправить заявку. Попробуйте позже или напишите в Telegram.";
          }
        }
      } catch {
        if (formStatus) {
          formStatus.textContent = "Ошибка сети. Проверьте подключение или напишите в Telegram.";
        }
      }
    });
  }
});
