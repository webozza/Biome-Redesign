import gsap from "gsap";
import { shouldReduceMotion } from "./motion-preference.js";

const faqInstances = new WeakMap();

const clearPanelStyles = (panel) => {
  panel.style.removeProperty("height");
  panel.style.removeProperty("opacity");
};

const getRenderedOpacity = (panel) => {
  const opacity = Number.parseFloat(window.getComputedStyle(panel).opacity);

  return Number.isFinite(opacity) ? opacity : 0;
};

const collectFaqRecords = (root, list) => {
  const items = Array.from(list.querySelectorAll("[data-faq-item]"));
  const triggerIds = new Set();
  const panelIds = new Set();

  if (items.length === 0) {
    return null;
  }

  const records = [];

  for (const item of items) {
    const triggers = item.querySelectorAll("[data-faq-trigger]");
    const panels = item.querySelectorAll("[data-faq-panel]");

    if (triggers.length !== 1 || panels.length !== 1) {
      return null;
    }

    const trigger = triggers[0];
    const panel = panels[0];
    const triggerId = trigger.id;
    const panelId = panel.id;
    const controlledPanelId = trigger.getAttribute("aria-controls");

    if (
      !(trigger instanceof HTMLButtonElement) ||
      !(panel instanceof HTMLElement) ||
      trigger.type !== "button" ||
      !triggerId ||
      !panelId ||
      triggerIds.has(triggerId) ||
      panelIds.has(panelId) ||
      controlledPanelId !== panelId ||
      document.getElementById(controlledPanelId) !== panel ||
      panel.getAttribute("aria-labelledby") !== triggerId ||
      trigger.getAttribute("aria-expanded") !== "false" ||
      !panel.hidden ||
      !trigger.disabled ||
      !root.contains(item)
    ) {
      return null;
    }

    triggerIds.add(triggerId);
    panelIds.add(panelId);
    records.push({
      item,
      trigger,
      panel,
      tween: null,
      operationId: 0,
    });
  }

  return records;
};

export const initFaq = () => {
  const root = document.querySelector("[data-faq-root]");

  if (!root) {
    return;
  }

  const existingInstance = faqInstances.get(root);

  if (existingInstance) {
    return existingInstance.cleanup;
  }

  const lists = root.querySelectorAll("[data-faq-list]");

  if (lists.length !== 1) {
    return;
  }

  const list = lists[0];
  const records = collectFaqRecords(root, list);

  if (!records) {
    return;
  }

  const recordByTrigger = new Map(
    records.map((record) => [record.trigger, record]),
  );
  const abortController = new AbortController();
  let openItem = null;
  let isCleanedUp = false;

  const killRecordTween = (record) => {
    record.tween?.kill();
    record.tween = null;
    record.operationId += 1;

    return record.operationId;
  };

  const closeRecord = (record) => {
    const operationId = killRecordTween(record);

    if (openItem === record) {
      openItem = null;
    }

    record.trigger.setAttribute("aria-expanded", "false");
    record.item.removeAttribute("data-faq-open");

    if (record.panel.hidden || shouldReduceMotion()) {
      record.panel.hidden = true;
      clearPanelStyles(record.panel);
      return;
    }

    const currentHeight = record.panel.getBoundingClientRect().height;
    const currentOpacity = getRenderedOpacity(record.panel);

    gsap.set(record.panel, {
      height: currentHeight,
      opacity: currentOpacity,
    });

    record.tween = gsap.to(record.panel, {
      height: 0,
      opacity: 0,
      duration: 0.24,
      ease: "power2.in",
      overwrite: "auto",
      onComplete: () => {
        if (
          record.operationId !== operationId ||
          openItem === record ||
          record.trigger.getAttribute("aria-expanded") !== "false"
        ) {
          return;
        }

        record.panel.hidden = true;
        clearPanelStyles(record.panel);
        record.tween = null;
      },
    });
  };

  const openRecord = (record) => {
    const wasHidden = record.panel.hidden;
    const operationId = killRecordTween(record);

    openItem = record;
    record.panel.hidden = false;
    record.trigger.setAttribute("aria-expanded", "true");
    record.item.setAttribute("data-faq-open", "");

    if (shouldReduceMotion()) {
      clearPanelStyles(record.panel);
      return;
    }

    if (wasHidden) {
      gsap.set(record.panel, {
        height: 0,
        opacity: 0,
      });
    } else {
      gsap.set(record.panel, {
        height: record.panel.getBoundingClientRect().height,
        opacity: getRenderedOpacity(record.panel),
      });
    }

    const targetHeight = record.panel.scrollHeight;

    record.tween = gsap.to(record.panel, {
      height: targetHeight,
      opacity: 1,
      duration: 0.32,
      ease: "power2.out",
      overwrite: "auto",
      onComplete: () => {
        if (
          record.operationId !== operationId ||
          openItem !== record ||
          record.trigger.getAttribute("aria-expanded") !== "true"
        ) {
          return;
        }

        clearPanelStyles(record.panel);
        record.tween = null;
      },
    });
  };

  const handleClick = (event) => {
    if (!(event.target instanceof Element)) {
      return;
    }

    const trigger = event.target.closest("[data-faq-trigger]");

    if (
      !(trigger instanceof HTMLButtonElement) ||
      !list.contains(trigger) ||
      trigger.disabled
    ) {
      return;
    }

    const requestedItem = recordByTrigger.get(trigger);

    if (!requestedItem) {
      return;
    }

    if (openItem === requestedItem) {
      closeRecord(requestedItem);
      return;
    }

    const previousItem = openItem;

    if (previousItem) {
      closeRecord(previousItem);
    }

    openRecord(requestedItem);
  };

  list.addEventListener("click", handleClick, {
    signal: abortController.signal,
  });

  const cleanup = () => {
    if (isCleanedUp) {
      return;
    }

    isCleanedUp = true;
    abortController.abort();
    openItem = null;

    for (const record of records) {
      killRecordTween(record);
      record.trigger.disabled = true;
      record.trigger.setAttribute("aria-expanded", "false");
      record.item.removeAttribute("data-faq-open");
      record.panel.hidden = true;
      clearPanelStyles(record.panel);
    }

    faqInstances.delete(root);
  };

  faqInstances.set(root, { cleanup });

  for (const record of records) {
    record.trigger.disabled = false;
  }

  return cleanup;
};
