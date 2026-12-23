// Week 12 JavaScript: responsive navigation + live date and time
document.addEventListener("DOMContentLoaded", () => {
  // Responsive hamburger navigation
  const menuButton = document.getElementById("menu-toggle");
  const navigation = document.getElementById("primary-nav");

  if (menuButton && navigation) {
    menuButton.addEventListener("click", () => {
      const menuIsOpen = navigation.classList.toggle("is-open");
      menuButton.setAttribute("aria-expanded", menuIsOpen);
      menuButton.setAttribute(
        "aria-label",
        menuIsOpen ? "Close navigation menu" : "Open navigation menu"
      );
    });

    // Close the mobile menu after a visitor chooses a section.
    navigation.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navigation.classList.remove("is-open");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Open navigation menu");
      });
    });
  }

  // Live date and time — updates every second.
  const dateElement = document.getElementById("current-date");
  const timeElement = document.getElementById("current-time");

  function updateClock() {
    const now = new Date();

    if (dateElement) {
      dateElement.textContent = now.toLocaleDateString(undefined, {
        weekday: "long",
        month: "long",
        day: "numeric",
        year: "numeric"
      });
    }

    if (timeElement) {
      timeElement.textContent = now.toLocaleTimeString(undefined, {
        hour: "numeric",
        minute: "2-digit",
        second: "2-digit"
      });
    }
  }

  updateClock();
  window.setInterval(updateClock, 1000);

  // Automatically display the current year in the footer.
  const yearElement = document.getElementById("current-year");
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  // Demo contact form: validate fields and show a message without pretending
  // to send email. Connect a real form service only if the instructor requires it.
  const contactForm = document.getElementById("contact-form");
  const feedback = document.getElementById("form-feedback");

  if (contactForm && feedback) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!contactForm.checkValidity()) {
        contactForm.reportValidity();
        return;
      }
      feedback.textContent =
        "Thanks! The form works as a front-end demo. No message was sent.";
      contactForm.reset();
    });
  }
});
