import catalog from "../content-catalog.json";

const apiOrigin =
  import.meta.env.VITE_DASHBOARD_ORIGIN || "https://app.biome-aura.com";
const fields = new Map(catalog.fields.map((field) => [field.id, field]));

function safeValue(field, value) {
  if (typeof value !== "string" || value.length > 20000) {
    return false;
  }
  if (field.type === "text") {
    return true;
  }
  if (
    /^\s|\\/.test(value) ||
    [...value].some((char) => char.charCodeAt(0) < 32)
  ) {
    return false;
  }
  if (
    field.type === "link" &&
    (/^\/(?!\/)/.test(value) ||
      /^#[\w-]*$/.test(value) ||
      /^(mailto:|tel:)[^<>]+$/.test(value))
  ) {
    return true;
  }
  if (field.type === "image" && value.startsWith("/cms-assets/")) {
    return true;
  }
  try {
    const url = new URL(value);
    if (url.protocol !== "https:" || url.username || url.password) {
      return false;
    }
    if (field.type === "video") {
      return (
        ["www.youtube.com", "www.youtube-nocookie.com"].includes(
          url.hostname,
        ) && url.pathname.startsWith("/embed/")
      );
    }
    return true;
  } catch {
    return false;
  }
}

export async function loadWebsiteContent() {
  // Reserve the designed canvas even when a replacement has a different ratio.
  document.querySelectorAll("img[width][height]").forEach((image) => {
    const width = Number(image.getAttribute("width"));
    const height = Number(image.getAttribute("height"));
    if (width > 0 && height > 0) {
      image.style.aspectRatio = `${width} / ${height}`;
      image.style.objectFit = "contain";
    }
  });
  const bindings = [];
  document.querySelectorAll("*").forEach((element) => {
    const texts = [...element.childNodes].filter(
      (node) => node.nodeType === Node.TEXT_NODE && node.textContent.trim(),
    );
    for (const attr of element.attributes) {
      if (!attr.name.startsWith("data-cms-")) {
        continue;
      }
      const field = fields.get(attr.value);
      if (!field) {
        continue;
      }
      const target = attr.name.slice(9);
      const node = target.startsWith("text-")
        ? texts[Number(target.slice(5))]
        : null;
      const name = target.startsWith("attr-") ? target.slice(5) : null;
      const original = node ? node.textContent : element.getAttribute(name);
      bindings.push({ element, field, node, name, original });
      if (field.type === "image" && element instanceof HTMLImageElement) {
        element.dataset.cmsOriginal = "true";
        // A removed upload or failed remote request must not leave a broken
        // phone in the scene (or prevent later animation scenes from loading).
        element.addEventListener("error", () => {
          if (element.getAttribute(name) !== original) {
            element.setAttribute(name, original);
            element.dataset.cmsOriginal = "true";
          }
        });
        element.addEventListener("load", () => {
          window.dispatchEvent(new Event("website-content-updated"));
        });
      }
    }
  });
  function apply(values = {}) {
    for (const { element, field, node, name, original } of bindings) {
      const value =
        Object.hasOwn(values, field.id) && safeValue(field, values[field.id])
          ? values[field.id]
          : original;
      if (node) {
        // Preserve whitespace between inline links/emphasis and adjacent text.
        const leading = original.match(/^\s*/)[0];
        const trailing = original.match(/\s*$/)[0];
        node.textContent =
          value === original ? original : leading + value + trailing;
      } else if (name && element.getAttribute(name) !== value) {
        element.setAttribute(name, value);
      }
      if (field.type === "image" && element instanceof HTMLImageElement) {
        element.dataset.cmsOriginal = String(value === original);
      }
    }
    window.dispatchEvent(new Event("website-content-updated"));
  }
  try {
    const response = await fetch(`${apiOrigin}/api/website/public`, {
      credentials: "omit",
      signal: AbortSignal.timeout(2500),
    });
    if (response.ok) {
      const content = await response.json();
      if (content.version === catalog.version) {
        apply(content.values);
      }
    }
  } catch {
    /* Keep the complete built-in site available if the CMS is offline. */
  }
  if (
    new URLSearchParams(location.search).get("content-preview") === "1" &&
    window.parent !== window
  ) {
    const origin = new URL(apiOrigin).origin;
    window.addEventListener("message", (event) => {
      if (
        event.origin !== origin ||
        event.source !== window.parent ||
        event.data?.type !== "website-preview" ||
        event.data.version !== catalog.version
      ) {
        return;
      }
      apply(event.data.values);
    });
    window.parent.postMessage(
      { type: "website-preview-ready", version: catalog.version },
      origin,
    );
  }
}
