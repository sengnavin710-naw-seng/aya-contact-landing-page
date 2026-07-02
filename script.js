const contactGroups = document.querySelectorAll(".contact-group");
const pressTargets = document.querySelectorAll(".contact-link, .contact-option");
const contactOptions = document.querySelectorAll(".contact-option");
const contactToast = document.querySelector(".contact-toast");
let toastTimer;

function showContactToast(message) {
  if (!contactToast) return;

  contactToast.textContent = message;
  contactToast.classList.add("is-visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    contactToast.classList.remove("is-visible");
  }, 2600);
}

contactGroups.forEach((group) => {
  group.addEventListener("toggle", () => {
    if (!group.open) return;

    contactGroups.forEach((otherGroup) => {
      if (otherGroup !== group) {
        otherGroup.open = false;
      }
    });
  });
});

pressTargets.forEach((target) => {
  target.addEventListener("pointerdown", () => {
    target.classList.add("is-pressed");
  });

  target.addEventListener("pointerup", () => {
    window.setTimeout(() => target.classList.remove("is-pressed"), 140);
  });

  target.addEventListener("pointercancel", () => {
    target.classList.remove("is-pressed");
  });
});

contactOptions.forEach((option) => {
  option.addEventListener("click", (event) => {
    const url = new URL(option.href);
    const channel = option
      .getAttribute("aria-label")
      .replace("Contact Baho Maung on ", "");

    if (url.hostname === "example.com") {
      event.preventDefault();
      showContactToast(`${channel} link is ready. Replace the placeholder URL to make it live.`);
    }
  });
});
