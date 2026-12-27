import { initLanguage } from "./language.js";
import { initNavigation } from "./navigation.js";
import { initAnimations } from "./animations.js";

document.addEventListener("DOMContentLoaded", async () => {
  await initLanguage();
  initNavigation();
  initAnimations();

  const year = document.querySelector("[data-current-year]");
  if (year) year.textContent = new Date().getFullYear();
});
