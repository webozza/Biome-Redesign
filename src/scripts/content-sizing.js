// Character counts alone cannot predict the width of display copy: six Ws
// are much wider than six Is. Fit editable scene headings before measuring
// animation geometry, and repeat when fonts, content or orientation change.
export function initContentSizing() {
  const titles = [
    ...document.querySelectorAll(
      ".hero__title, .mission__title, .profile__title, .trusted__title, .contact__title",
    ),
  ];
  if (!titles.length) {
    return;
  }
  const measure = document.createElement("span");
  measure.setAttribute("aria-hidden", "true");
  Object.assign(measure.style, {
    position: "fixed",
    visibility: "hidden",
    whiteSpace: "pre",
    pointerEvents: "none",
    left: "-10000px",
    top: "0",
  });
  document.body.append(measure);
  let disposed = false;
  const fit = () => {
    if (disposed) {
      return;
    }
    for (const title of titles) {
      title.style.removeProperty("font-size");
      const style = getComputedStyle(title);
      const lines = title.matches(".hero__title")
        ? [...title.querySelectorAll(".hero__title-line")]
        : [title.querySelector("span") || title];
      const width = Math.max(
        ...lines.map((line) => {
          const textStyle = getComputedStyle(line);
          for (const property of [
            "fontFamily",
            "fontSize",
            "fontWeight",
            "fontStyle",
            "letterSpacing",
            "textTransform",
          ]) {
            measure.style[property] = textStyle[property];
          }
          measure.textContent = line.textContent.trim().replace(/\s+/g, " ");
          return measure.getBoundingClientRect().width;
        }),
      );
      const available = title.matches(".profile__title")
        ? (title.closest("[data-profile-view]")?.clientHeight ||
            window.innerHeight) - 32
        : title.matches(".hero__title")
          ? title.closest(".hero__inner").clientWidth
          : window.innerWidth * 0.92;
      if (available > 0 && width > available) {
        title.style.fontSize = `${(parseFloat(style.fontSize) * available) / width}px`;
      }
    }
  };
  fit();
  window.addEventListener("resize", fit);
  window.addEventListener("website-content-updated", fit);
  document.fonts?.ready.then(fit);
  return () => {
    disposed = true;
    window.removeEventListener("resize", fit);
    window.removeEventListener("website-content-updated", fit);
    measure.remove();
    titles.forEach((title) => title.style.removeProperty("font-size"));
  };
}
