const translations = {
  en: {},
  ja: {}
};
let currentLang = "en";
const langButtons = document.querySelectorAll(".lang");
function setLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-en][data-ja]").forEach((el) => {
    el.innerHTML = el.dataset[lang];
  });
  langButtons.forEach((button) => {
    const active = button.dataset.lang === lang;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  try { localStorage.setItem("ub-language", lang); } catch (_) {}
}
langButtons.forEach((button) => button.addEventListener("click", () => setLanguage(button.dataset.lang)));
try {
  const saved = localStorage.getItem("ub-language");
  if (saved === "ja" || saved === "en") setLanguage(saved);
} catch (_) {}
document.querySelector("#year").textContent = new Date().getFullYear();
const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".desktop-nav");
menuToggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
});
nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));
