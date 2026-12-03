// CarePlus Medical interactions
const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

if (menuButton && nav) {
  menuButton.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
    menuButton.textContent = isOpen ? "✕" : "☰";
  });

  nav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation");
      menuButton.textContent = "☰";
    });
  });
}

const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

const bookingForm = document.getElementById("booking-form");
const dateInput = document.getElementById("date");

if (dateInput) {
  const today = new Date();
  const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000)
    .toISOString().split("T")[0];
  dateInput.min = localToday;
}

if (bookingForm) {
  bookingForm.addEventListener("submit", event => {
    event.preventDefault();
    if (!bookingForm.reportValidity()) return;
    const name = document.getElementById("full-name")?.value.trim() || "there";
    const success = document.getElementById("form-success");
    if (success) {
      success.textContent = `Thanks, ${name}! This demo form is not connected to a clinic, so your request has not been sent.`;
    }
    bookingForm.reset();
    if (dateInput && dateInput.min) dateInput.min = dateInput.min;
  });
}

// Reveal content gently as it enters the viewport. Content remains visible if
// the browser does not support IntersectionObserver or motion is reduced.
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (!reduceMotion && "IntersectionObserver" in window) {
  const revealTargets = document.querySelectorAll(
    ".section, .inner-hero, .blog-card, .department-card, .service-card, .values-grid article, .article-page, .legal-page"
  );
  revealTargets.forEach((element, index) => {
    element.classList.add("reveal-on-scroll");
    if (element.classList.contains("blog-card") || element.classList.contains("department-card")) {
      element.style.setProperty("--reveal-delay", `${(index % 4) * 75}ms`);
    }
  });
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealTargets.forEach(element => observer.observe(element));
}
