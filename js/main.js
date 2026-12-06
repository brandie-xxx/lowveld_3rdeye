// TODO: set the address that should receive website enquiries.
const CONTACT_EMAIL = "";

document.getElementById("year").textContent = new Date().getFullYear();

// Mobile navigation
const toggle = document.querySelector(".nav-toggle");
const nav = document.getElementById("site-nav");
toggle.addEventListener("click", () => {
  const open = toggle.getAttribute("aria-expanded") === "true";
  toggle.setAttribute("aria-expanded", String(!open));
  nav.classList.toggle("open", !open);
});
nav.addEventListener("click", (e) => {
  if (e.target.closest("a")) {
    toggle.setAttribute("aria-expanded", "false");
    nav.classList.remove("open");
  }
});

// Contact form: opens the visitor's email app with the enquiry filled in.
const form = document.getElementById("contact-form");
const note = form.querySelector(".form-note");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  if (!form.checkValidity()) {
    note.textContent = "Please fill in your name, email and message.";
    return;
  }
  if (!CONTACT_EMAIL) {
    note.textContent = "Enquiries aren't connected yet. Please check back soon.";
    return;
  }
  const data = new FormData(form);
  const subject = `Event enquiry: ${data.get("type")}`;
  const body = `Name: ${data.get("name")}\nEmail: ${data.get("email")}\nEvent type: ${data.get("type")}\n\n${data.get("message")}`;
  window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  note.textContent = "Opening your email app…";
});
