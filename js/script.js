"use strict";

/* Бургер меню */
(function initBurgerMenu() {
  const header = document.querySelector('[data-js="menu"]');
  if (!header) return;
  const burgerBtn = header.querySelector(".menu-button");
  const nav = header.querySelector(".nav");
  if (!burgerBtn || !nav) return;

  const closeMenu = () => {
    nav.classList.remove("is-open");
    document.body.classList.remove("menu-open");
    burgerBtn.setAttribute("aria-expanded", "false");
    burgerBtn.setAttribute("aria-label", "Открыть меню");
  };

  burgerBtn.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    document.body.classList.toggle("menu-open", isOpen);
    burgerBtn.setAttribute("aria-expanded", String(isOpen));
    burgerBtn.setAttribute("aria-label", isOpen ? "Закрыть меню" : "Открыть меню");
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 768) closeMenu();
  });
})();

/* Аккордеон */
(function initAccordion() {
  const section = document.querySelector('[data-js="accordion"]');
  if (!section) return;

  const buttons = section.querySelectorAll("[data-accordion-button]");

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const item = button.closest(".location-card");
      const content = item.querySelector("[data-accordion-content]");
      const willOpen = button.getAttribute("aria-expanded") !== "true";

      buttons.forEach((otherButton) => {
        const otherItem = otherButton.closest(".location-card");
        otherButton.setAttribute("aria-expanded", "false");
        otherButton.querySelector("span").textContent = "+";
        otherItem.classList.remove("is-open");
        otherItem.querySelector("[data-accordion-content]").hidden = true;
      });

      if (willOpen) {
        button.setAttribute("aria-expanded", "true");
        button.querySelector("span").textContent = "−";
        item.classList.add("is-open");
        content.hidden = false;
      }
    });
  });
})();

/* Табы */
(function initTabs() {
  const root = document.querySelector('[data-js="tabs"]');
  if (!root) return;

  const buttons = root.querySelectorAll(".tabs-nav__btn");
  const panels = root.querySelectorAll(".tabs__panel");

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = btn.getAttribute("data-target");

      buttons.forEach((b) => {
        const isActive = b === btn;
        b.classList.toggle("is-active", isActive);
        b.setAttribute("aria-selected", String(isActive));
      });

      panels.forEach((p) => {
        const isActive = p.id === targetId;
        p.classList.toggle("is-active", isActive);
        p.hidden = !isActive;
      });
    });
  });
})();

/* Слайдер */
(function initSlider() {
  const slider = document.querySelector("[data-slider]");
  if (!slider) return;

  const slides = slider.querySelectorAll("[data-slide]");
  const prevBtn = slider.querySelector("[data-slider-prev]");
  const nextBtn = slider.querySelector("[data-slider-next]");
  const counter = slider.querySelector("[data-slider-counter]");
  if (!slides.length || !prevBtn || !nextBtn || !counter) return;

  let currentIndex = 0;

  const showSlide = (index) => {
    currentIndex = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => {
      slide.hidden = i !== currentIndex;
    });
    counter.textContent = `${currentIndex + 1} / ${slides.length}`;
  };

  prevBtn.addEventListener("click", () => showSlide(currentIndex - 1));
  nextBtn.addEventListener("click", () => showSlide(currentIndex + 1));

  showSlide(0);
})();

/* Модальное окно */
(function initModal() {
  const modal = document.querySelector("[data-modal]");
  const openButtons = document.querySelectorAll("[data-modal-open]");
  const closeButton = modal ? modal.querySelector("[data-modal-close]") : null;
  
  if (!modal || !closeButton) return;

  let lastFocusedElement = null;

  openButtons.forEach((button) => {
    button.addEventListener("click", () => {
      lastFocusedElement = button;
      modal.showModal();
    });
  });

  const closeModal = () => {
    modal.close();
    if (lastFocusedElement) lastFocusedElement.focus();
  };

  closeButton.addEventListener("click", closeModal);

  modal.addEventListener("click", (event) => {
    if (event.target === modal) closeModal();
  });

  modal.addEventListener("close", () => {
    if (lastFocusedElement) lastFocusedElement.focus();
  });
})();

/* форма с валидацией */
(function initForm() {
  const form = document.querySelector("[data-form]");
  const message = document.querySelector("[data-form-message]");
  if (!form || !message) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = form.elements.name.value.trim();
    const phone = form.elements.phone.value.trim();
    const hasAgreement = form.elements.agreement.checked;

    const digits = phone.replace(/\D/g, "");
    const isPhoneValid = digits.length >= 10;

    message.classList.remove("is-error", "is-success");
    message.textContent = "";

    if (!name || !phone || !hasAgreement) {
      message.textContent = "Заполните поля и подтвердите согласие.";
      message.classList.add("is-error");
      return;
    }

    if (!isPhoneValid) {
      message.textContent = "Проверьте номер телефона: нужно минимум 10 цифр.";
      message.classList.add("is-error");
      return;
    }

    message.textContent = `${name}, заявка принята. Мы свяжемся с вами. Отправка на сервер не выполнялась.`;
    message.classList.add("is-success");
    form.reset();
  });
})();

/* Куки */
(function initCookies() {
  if (document.cookie.includes("cookie_accepted=1")) return;

  const banner = document.createElement("div");
  banner.className = "cookie";
  banner.innerHTML = `
    <span>Мы используем cookie для корректной работы сайта.</span>
    <button type="button" class="cookie__btn">Ок</button>
  `;
  document.body.appendChild(banner);

  banner.querySelector("button").addEventListener("click", () => {
    document.cookie = "cookie_accepted=1; max-age=31536000; path=/; SameSite=Lax";
    banner.remove();
  });
})();