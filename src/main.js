import { loadWebsiteContent } from "./scripts/website-content.js";
import "./styles/reset.css";
import "./styles/variables.css";
import "./styles/base.css";
import "./styles/layout.css";
import "./styles/components.css";
import "./styles/responsive.css";

import { initExperience } from "./scripts/experience.js";
import { initFaq } from "./scripts/faq.js";
import { initHeroIntro } from "./scripts/hero.js";
import { initHeader } from "./scripts/header.js";
import { initMission } from "./scripts/mission.js";
import { initMotionPreference } from "./scripts/motion-preference.js";
import { initContentSizing } from "./scripts/content-sizing.js";

await loadWebsiteContent();

initHeader();
initMission();
const cleanupContentSizing = initContentSizing();

let cleanupHero = initHeroIntro();
let cleanupExperience = initExperience();
window.dispatchEvent(new Event("website-content-updated"));
const cleanupFaq = initFaq();
const cleanupMotionPreference = initMotionPreference(() => {
  cleanupExperience?.();
  cleanupHero?.();
  window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  cleanupHero = initHeroIntro();
  cleanupExperience = initExperience();
  window.dispatchEvent(new Event("website-content-updated"));
});

if (import.meta.hot) {
  import.meta.hot.dispose(() => {
    cleanupFaq?.();
    cleanupExperience?.();
    cleanupHero?.();
    cleanupMotionPreference?.();
    cleanupContentSizing?.();
  });
}
