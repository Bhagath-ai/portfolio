/* =========================================================
   BHAGATH M. PORTFOLIO - VANILLA JAVASCRIPT
   Small interactions are kept in separate functions so they
   are easier to understand and customise.
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  const navItems = document.querySelectorAll(".nav-link");
  const themeToggle = document.getElementById("themeToggle");
  const backToTop = document.getElementById("backToTop");
  const modal = document.getElementById("infoModal");
  const modalTitle = document.getElementById("modalTitle");
  const modalText = document.getElementById("modalText");
  const modalExtra = document.getElementById("modalExtra");

  // Update the copyright year automatically.
  document.getElementById("year").textContent = new Date().getFullYear();

  // Mobile hamburger menu.
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });

  // Close the mobile menu after a navigation link is selected.
  navItems.forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  // Light/dark theme. The selected theme is saved in this browser.
  const savedTheme = localStorage.getItem("portfolio-theme");
  if (savedTheme === "light") document.body.classList.add("light-theme");
  updateThemeButton();

  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("light-theme");
    const theme = document.body.classList.contains("light-theme") ? "light" : "dark";
    localStorage.setItem("portfolio-theme", theme);
    updateThemeButton();
  });

  function updateThemeButton() {
    const isLight = document.body.classList.contains("light-theme");
    themeToggle.querySelector(".theme-icon").textContent = isLight ? "☾" : "☼";
    themeToggle.setAttribute("aria-label", isLight ? "Switch to dark mode" : "Switch to light mode");
  }

  // Typing effect in the hero heading.
  const typedText = document.getElementById("typedText");
  const words = ["explore", "create", "problem-solve", "keep learning"];
  let wordIndex = 0;
  let letterIndex = words[0].length;
  let deleting = true;

  function typeWords() {
    const currentWord = words[wordIndex];

    if (deleting) {
      letterIndex--;
      typedText.textContent = currentWord.substring(0, letterIndex);
    } else {
      letterIndex++;
      typedText.textContent = currentWord.substring(0, letterIndex);
    }

    let delay = deleting ? 65 : 105;

    if (!deleting && letterIndex === currentWord.length) {
      deleting = true;
      delay = 1300;
    } else if (deleting && letterIndex === 0) {
      deleting = false;
      wordIndex = (wordIndex + 1) % words.length;
      delay = 300;
    }
    window.setTimeout(typeWords, delay);
  }
  window.setTimeout(typeWords, 1500);

  // Reveal sections when they enter the screen.
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    revealItems.forEach((item) => revealObserver.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  }

  // Highlight the navigation link for the section currently in view.
  const sections = document.querySelectorAll("main section[id]");
  if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          navItems.forEach((item) => {
            item.classList.toggle("active", item.getAttribute("href") === `#${entry.target.id}`);
          });
        }
      });
    }, { rootMargin: "-35% 0px -55% 0px" });
    sections.forEach((section) => sectionObserver.observe(section));
  }

  // Show the back-to-top control after the visitor scrolls.
  window.addEventListener("scroll", () => {
    backToTop.classList.toggle("visible", window.scrollY > 500);
  });
  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // Modal helpers used by project and certificate preview buttons.
  function openModal(title, text, imageUrl = "") {
    modalTitle.textContent = title;
    modalText.textContent = text;
    modalExtra.innerHTML = "";

    if (imageUrl) {
      const image = document.createElement("img");
      image.src = imageUrl;
      image.alt = `${title} preview`;
      image.className = "modal-image";
      modalExtra.appendChild(image);
    }

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.getElementById("modalClose").focus();
  }

  function closeModal() {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
  }

  document.getElementById("modalClose").addEventListener("click", closeModal);
  document.getElementById("modalDone").addEventListener("click", closeModal);
  modal.querySelectorAll("[data-close-modal]").forEach((item) => {
    item.addEventListener("click", closeModal);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeModal();
  });

  // Project cards: explain that the sample cards are ideas to build.
  document.querySelectorAll(".project-demo").forEach((button) => {
    button.addEventListener("click", () => {
      openModal(
        button.dataset.project,
        "This is a starter project idea, not a completed project claim. Build it, add a short README, upload your code to GitHub, then replace this card with your repository and live demo links."
      );
    });
  });

  // Certificate preview buttons. Replace the data attributes in HTML
  // with real certificate details and an optional image path.
  document.querySelectorAll(".certificate-preview").forEach((button) => {
    button.addEventListener("click", () => {
      openModal(
        button.dataset.title,
        button.dataset.org,
        button.dataset.image
      );
    });
  });

  // Prevent placeholder links from pretending to open real repositories.
  document.querySelectorAll(".placeholder-link").forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      openModal(
        "GitHub link not added yet",
        "When the project is ready, replace this placeholder link in index.html with the actual GitHub repository URL."
      );
    });
  });

  // Resume download placeholder: add your own PDF before using this button.
  document.querySelector('[data-placeholder="resume"]').addEventListener("click", (event) => {
    if (!document.querySelector('a[href="assets/resume.pdf"]')) return;
    event.preventDefault();
    openModal(
      "Add your résumé",
      "Place your real résumé PDF inside an assets folder and keep its filename as resume.pdf, or update the link in index.html. The download button will work once the file exists."
    );
  });

  // Basic contact form validation. No message is sent to a server.
  const contactForm = document.getElementById("contactForm");
  const formFeedback = document.getElementById("formFeedback");

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    formFeedback.className = "form-feedback";

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (name.length < 2) {
      showFormMessage("Please enter a name with at least 2 characters.", "error");
      return;
    }
    if (!emailPattern.test(email)) {
      showFormMessage("Please enter a valid email address.", "error");
      return;
    }
    if (subject.length < 2) {
      showFormMessage("Please add a short subject.", "error");
      return;
    }
    if (message.length < 10) {
      showFormMessage("Your message should contain at least 10 characters.", "error");
      return;
    }

    showFormMessage("All fields look valid. This demo does not send messages because no backend is connected.", "success");
    contactForm.reset();
  });

  function showFormMessage(message, type) {
    formFeedback.textContent = message;
    formFeedback.classList.add(type);
  }
});
