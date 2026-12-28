const STORAGE_KEY = "biome-motion-preference";
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
let preference;

try {
  preference = sessionStorage.getItem(STORAGE_KEY);
} catch {
  // The control still works when browser storage is unavailable.
}

export const shouldReduceMotion = () =>
  preference === "full"
    ? false
    : preference === "reduced" || reducedMotion.matches;

export const initMotionPreference = (onChange) => {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "motion-preference";

  const update = () => {
    button.hidden = !reducedMotion.matches && !preference;
    button.textContent = shouldReduceMotion()
      ? "Enable animations"
      : "Reduce animations";
    button.setAttribute("aria-label", button.textContent);
  };

  const handleClick = () => {
    preference = shouldReduceMotion() ? "full" : "reduced";
    try {
      sessionStorage.setItem(STORAGE_KEY, preference);
    } catch {
      // Keep the visitor's choice in memory for this page.
    }
    update();
    onChange();
  };

  const handleSystemChange = () => {
    update();
    if (!preference) {
      onChange();
    }
  };

  update();
  document.body.append(button);
  button.addEventListener("click", handleClick);
  reducedMotion.addEventListener("change", handleSystemChange);

  return () => {
    button.remove();
    reducedMotion.removeEventListener("change", handleSystemChange);
  };
};
