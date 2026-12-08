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

  const leadForm = document.getElementById("leadForm");
  const formStatus = document.getElementById("formStatus");
  const tariffSelect = leadForm ? leadForm.querySelector("select[name='tariff']") : null;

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
  }

  document.querySelectorAll(".tariff-card .btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const card = btn.closest(".tariff-card");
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

      if (leadForm) {
        e.preventDefault();
        leadForm.scrollIntoView({ behavior: "smooth", block: "start" });
        const nameInput = leadForm.querySelector("input[name='name']");
        if (nameInput) {
          setTimeout(() => nameInput.focus(), 400);
        }
      }
    });
  });

  if (leadForm) {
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
