/* global process, console */
import { parse } from "parse5";
import { createHash } from "node:crypto";
import { readFileSync, writeFileSync, mkdirSync, copyFileSync } from "node:fs";
import { resolve, basename } from "node:path";
import { fileURLToPath } from "node:url";
import { createSiteHeaderHtml } from "../src/components/site-header.js";
import { createSiteFooterHtml } from "../src/components/site-footer.js";

export const pages = [
  { id: "home", label: "Home", path: "/", file: "index.html" },
  {
    id: "privacy",
    label: "Privacy policy",
    path: "/privacy-policy/",
    file: "privacy-policy/index.html",
  },
  {
    id: "terms",
    label: "Terms and conditions",
    path: "/terms-and-conditions/",
    file: "terms-and-conditions/index.html",
  },
  {
    id: "safety",
    label: "Safety standards",
    path: "/safety-standards/",
    file: "safety-standards/index.html",
  },
  {
    id: "account-deletion",
    label: "Account deletion",
    path: "/account-deletion/",
    file: "account-deletion/index.html",
  },
];
const root = resolve(import.meta.dirname, "..");
const hash = (value) =>
  createHash("sha256").update(value).digest("hex").slice(0, 20);
const clean = (value) => value.replace(/\s+/g, " ").trim();
const get = (node, name) => node.attrs?.find((a) => a.name === name)?.value;
const textOf = (node) =>
  clean(
    (node.childNodes || [])
      .map((n) => (n.nodeName === "#text" ? n.value : textOf(n)))
      .join(" "),
  );

// Keep guidance beside the source markup, so both editors and API validation
// use the same limits. Existing defaults always remain valid.
function constraints(node, target, type, value, scope) {
  let classes = "";
  for (let ancestor = node; ancestor; ancestor = ancestor.parentNode)
    classes += " " + (get(ancestor, "class") || "");
  let maxLength = 20000;
  let guidance = "";
  const imageWidth = type === "image" ? Number(get(node, "width")) || null : null;
  const imageHeight = type === "image" ? Number(get(node, "height")) || null : null;
  if (type === "text") {
    if (
      target === "attr-alt" ||
      target === "attr-aria-label" ||
      target === "attr-title"
    )
      maxLength = 160;
    else if (target === "attr-placeholder") maxLength = 60;
    else if (node.tagName === "title") maxLength = 70;
    else if (node.tagName === "meta") maxLength = 220;
    else if (scope === "shared") maxLength = node.tagName === "a" ? 24 : 80;
    else if (scope === "home") {
      if (/hero__title/.test(classes)) maxLength = 6;
      else if (
        /mission__title|profile__title|trusted__title|contact__title/.test(
          classes,
        )
      )
        maxLength = 10;
      else if (/faq__title|promo-video__title/.test(classes)) maxLength = 24;
      else if (/hero__quote/.test(classes)) maxLength = 70;
      else if (/mission__description/.test(classes)) maxLength = 80;
      else if (/profile__description/.test(classes)) maxLength = 260;
      else if (/trusted__description/.test(classes)) maxLength = 100;
      else if (/faq__question/.test(classes)) maxLength = 85;
      else if (/faq__panel/.test(classes)) maxLength = 500;
      else maxLength = 80;
    } else if (/^h[1-6]$/.test(node.tagName)) maxLength = 120;
    maxLength = Math.max(maxLength, value.length);
    guidance =
      scope === "home"
        ? "Keep copy concise to fit the mobile layout. Spaces and line breaks count toward the limit."
        : "Spaces and line breaks count toward the limit.";
  } else if (type === "image") {
    const width = get(node, "width"),
      height = get(node, "height");
    guidance = /store-logo/.test(value)
      ? "Use the official store badge with its original proportions."
      : "Image without background recommended: use a transparent PNG or WebP. Keep the subject centered and match the original crop and proportions; avoid extra empty space.";
    if (width && height)
      guidance += ` Original canvas: ${width} × ${height} px; width-to-height ratio ${(Number(width) / Number(height)).toFixed(3)}:1. Resize proportionally; do not stretch.`;
    if (/hero__phone|mission__phone/.test(classes))
      guidance += " Use one complete phone, including all edges, with the same angle and surrounding space as the original reference.";
    else if (/trusted__phone/.test(classes))
      guidance += " This slot is the complete multi-phone composition, not a single phone. Keep all phones and the original spacing.";
    else if (/profile.*(rotation|decorative)/.test(classes))
      guidance += " This image participates in a phone transition. Match this slot's original crop, angle and padding so the phone does not jump in size between scenes.";
    guidance +=
      " Uploads are optimized automatically; existing transparency is preserved, but backgrounds are not removed. JPEG has no transparency. Prefer files under 1 MB (10 MB maximum). Preview on mobile and desktop before publishing.";
  }
  return { maxLength, guidance, imageWidth, imageHeight };
}

// Add bindings without serializing or changing the existing HTML/animation markup.
export function annotateContent(html, page) {
  const document = parse(html, { sourceCodeLocationInfo: true });
  const fields = [];
  const edits = [];
  function walk(node, path = "", group = "Page details", scope = page) {
    if (!node.tagName) {
      for (const child of node.childNodes || [])
        walk(child, path, group, scope);
      return;
    }
    if (["script", "style", "svg", "noscript"].includes(node.tagName)) return;
    if (node.tagName === "header") {
      scope = "shared";
      path = "/header";
      group = "Header";
    } else if (
      node.tagName === "footer" &&
      get(node, "class")?.includes("site-footer")
    ) {
      scope = "shared";
      path = "/footer";
      group = "Footer";
    } else
      path +=
        "/" +
        node.tagName +
        ":" +
        (get(node, "id") ||
          (node.parentNode?.childNodes || [])
            .filter((n) => n.tagName === node.tagName)
            .indexOf(node));
    // Shared footer links appear in a different order on each legal page.
    if (scope === "shared" && node.tagName === "li")
      path = path.replace(
        /li:\d+$/,
        "li:" +
          (get(node.childNodes.find((n) => n.tagName === "a") || {}, "href") ||
            "item"),
      );
    if (node.tagName === "section") {
      const heading = (node.childNodes || []).find((n) =>
        /^h[1-6]$/.test(n.tagName),
      );
      group =
        (heading && textOf(heading)) ||
        get(node, "id") ||
        get(node, "data-scene") ||
        group;
      group = group.replace(/-/g, " ");
    }
    const bindings = [];
    const add = (target, type, value, label) => {
      const id = "c" + hash(scope + path + ":" + target);
      fields.push({
        id,
        page: scope,
        group,
        label: label.slice(0, 110),
        type,
        default: value,
        ...constraints(node, target, type, value, scope),
      });
      bindings.push(` data-cms-${target}="${id}"`);
    };
    const texts = (node.childNodes || []).filter(
      (n) => n.nodeName === "#text" && clean(n.value),
    );
    texts.forEach((n, index) =>
      add(
        "text-" + index,
        "text",
        clean(n.value),
        node.tagName === "title" ? "Page title" : clean(n.value),
      ),
    );
    for (const attribute of node.attrs || []) {
      const { name, value } = attribute;
      let type;
      if (node.tagName === "img" && name === "src") type = "image";
      if (node.tagName === "a" && name === "href") type = "link";
      if (node.tagName === "iframe" && name === "src") type = "video";
      if (["alt", "title", "aria-label", "placeholder"].includes(name))
        type = "text";
      if (
        node.tagName === "meta" &&
        get(node, "name") === "description" &&
        name === "content"
      )
        type = "text";
      if (
        node.tagName === "link" &&
        get(node, "rel") === "icon" &&
        name === "href"
      )
        type = "image";
      if (!type) continue;
      let defaultValue = value;
      if (type === "image" && value.startsWith("/src/assets/images/")) {
        defaultValue = "/cms-assets/" + basename(value);
        const loc = node.sourceCodeLocation.attrs[name];
        edits.push({
          start: loc.startOffset,
          end: loc.endOffset,
          value: `${name}="${defaultValue}"`,
        });
      }
      add(
        "attr-" + name,
        type,
        defaultValue,
        node.tagName === "meta"
          ? "Search description"
          : node.tagName === "link"
            ? "Browser icon"
            : `${{ src: type === "image" ? "Image" : "Video", alt: "Image description", href: "Link destination", title: "Title", "aria-label": "Accessible label", placeholder: "Placeholder" }[name]} — ${get(node, "alt") || get(node, "title") || get(node, "aria-label") || textOf(node) || "Content"}`,
      );
    }
    if (bindings.length && node.sourceCodeLocation?.startTag) {
      const end = node.sourceCodeLocation.startTag.endOffset;
      const pos = html[end - 2] === "/" ? end - 2 : end - 1;
      edits.push({ start: pos, end: pos, value: bindings.join("") });
    }
    for (const child of node.childNodes || [])
      if (child.tagName) walk(child, path, group, scope);
  }
  walk(document);
  for (const edit of edits.sort((a, b) => b.start - a.start))
    html = html.slice(0, edit.start) + edit.value + html.slice(edit.end);
  return { html, fields };
}

export function createCatalog() {
  const fields = new Map();
  for (const page of pages) {
    const html = readFileSync(resolve(root, page.file), "utf8")
      .replace(/<!--\s*site-header:([\w-]+)\s*-->/g, (_, activePage) =>
        createSiteHeaderHtml({ activePage }),
      )
      .replace(/<!--\s*site-footer:([\w-]+)\s*-->/g, (_, activePage) =>
        createSiteFooterHtml({ activePage }),
      );
    for (const field of annotateContent(html, page.id).fields) {
      if (
        fields.has(field.id) &&
        fields.get(field.id).default !== field.default
      )
        throw new Error("Conflicting content ID: " + field.id);
      fields.set(field.id, field);
    }
  }
  const allFields = [...fields.values()];
  return {
    // Guidance does not change bindings: preserve existing publications and IDs.
    version: hash(
      JSON.stringify(
        allFields.map(({ id, page, group, label, type, default: value }) => ({
          id,
          page,
          group,
          label,
          type,
          default: value,
        })),
      ),
    ),
    pages: [
      { id: "shared", label: "Header and footer", path: "/privacy-policy/" },
      ...pages.map(({ id, label, path }) => ({ id, label, path })),
    ],
    fields: allFields,
  };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const catalog = createCatalog();
  mkdirSync(resolve(root, "public/cms-assets"), { recursive: true });
  for (const field of catalog.fields.filter(
    (f) => f.type === "image" && f.default.startsWith("/cms-assets/"),
  )) {
    copyFileSync(
      resolve(root, "src/assets/images", basename(field.default)),
      resolve(root, "public", field.default.slice(1)),
    );
  }
  writeFileSync(
    resolve(root, "src/content-catalog.json"),
    JSON.stringify(catalog, null, 2) + "\n",
  );
  if (process.argv[2])
    writeFileSync(
      resolve(process.argv[2], "lib/website-catalog.json"),
      JSON.stringify(catalog, null, 2) + "\n",
    );
  console.log(
    `Catalog: ${catalog.fields.length} editable fields, version ${catalog.version}`,
  );
}
