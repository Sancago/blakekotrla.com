import "./portrait.js";
import "./recent-content.js";
import { contactName, contactEmail } from "./content.js";

const mobileMenu = document.querySelector(".mobile-menu");

function closeMenu() {
  mobileMenu.open = false;
}

mobileMenu
  .querySelectorAll("a")
  .forEach((link) => link.addEventListener("click", closeMenu));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && mobileMenu.open) {
    closeMenu();
    mobileMenu.querySelector("summary").focus();
  }
});
document.addEventListener("click", (event) => {
  if (mobileMenu.open && !mobileMenu.contains(event.target)) closeMenu();
});
window.matchMedia("(min-width: 821px)").addEventListener("change", (event) => {
  if (event.matches) closeMenu();
});

const contactDialog = document.querySelector("#contact-dialog");
if (typeof contactDialog.showModal === "function") {
  const contactAction = document.querySelector(".contact-action");
  contactAction.querySelector("button").setAttribute("aria-haspopup", "dialog");
  contactAction.addEventListener("submit", (event) => {
    event.preventDefault();
    contactDialog.showModal();
  });
}

document.querySelectorAll("dialog").forEach((dialog) => {
  dialog
    .querySelector(".dialog-close")
    .addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom
    )
      dialog.close();
  });
  dialog.addEventListener("close", () => {
    if (!document.querySelector("dialog[open]"))
      document.body.classList.remove("dialog-open");
  });
  new MutationObserver(() => {
    document.body.classList.toggle(
      "dialog-open",
      Boolean(document.querySelector("dialog[open]")),
    );
  }).observe(dialog, { attributes: true, attributeFilter: ["open"] });
});

document.querySelector("#contact-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const subject = encodeURIComponent(`A project idea from ${data.get("name")}`);
  const body = encodeURIComponent(
    `Hi ${contactName},\n\n${data.get("message")}\n\n${data.get("name")}\n${data.get("email")}`,
  );
  const mailLink = document.createElement("a");
  mailLink.href = `mailto:${contactEmail}?subject=${subject}&body=${body}`;
  mailLink.hidden = true;
  document.body.append(mailLink);
  mailLink.click();
  mailLink.remove();
  const status = document.querySelector("#form-status");
  status.textContent =
    "Opening your email app with a prepared draft. If it didn’t open, check that you have a default email app configured.";
  status.hidden = false;
});

function openLinkedService() {
  const target = document.getElementById(window.location.hash.slice(1));
  if (target?.matches("details.service")) target.open = true;
}

document.querySelectorAll(".discipline-strip a").forEach((link) => {
  link.addEventListener("click", () => {
    document.getElementById(link.hash.slice(1)).open = true;
  });
});
window.addEventListener("hashchange", openLinkedService);
openLinkedService();

document.querySelector("#year").textContent = new Date().getFullYear();

if (
  "IntersectionObserver" in window &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches
) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08 },
  );
  document.querySelectorAll(".reveal").forEach((element) => {
    element.classList.add("will-reveal");
    observer.observe(element);
  });
}
