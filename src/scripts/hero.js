import gsap from "gsap";
import { shouldReduceMotion } from "./motion-preference.js";

export const initHeroIntro = () => {
  const biomeLine = document.querySelector('[data-hero-title-line="biome"]');
  const auraLine = document.querySelector('[data-hero-title-line="aura"]');
  const phoneStage = document.querySelector("[data-hero-phone]");
  const siteHeader = document.querySelector(".site-header");
  const heroQuote = document.querySelector("[data-hero-quote]");

  if (!biomeLine || !auraLine || !phoneStage || !siteHeader || !heroQuote) {
    return;
  }

  if (shouldReduceMotion()) {
    return;
  }

  const timeline = gsap.timeline();

  timeline
    .fromTo(
      biomeLine,
      {
        xPercent: -120,
        yPercent: -18,
      },
      {
        xPercent: 0,
        yPercent: 0,
        duration: 3.25,
        ease: "power4.out",
        clearProps: "transform",
      },
      0,
    )
    .fromTo(
      auraLine,
      {
        xPercent: -120,
        yPercent: 18,
      },
      {
        xPercent: 0,
        yPercent: 0,
        duration: 3.25,
        ease: "power4.out",
        clearProps: "transform",
      },
      0.08,
    )
    .fromTo(
      phoneStage,
      {
        xPercent: 24,
        yPercent: 62,
      },
      {
        xPercent: 0,
        yPercent: 0,
        duration: 2.6,
        ease: "power4.out",
        clearProps: "transform",
      },
      0.25,
    )
    .fromTo(
      siteHeader,
      {
        yPercent: -115,
      },
      {
        yPercent: 0,
        duration: 3.1,
        ease: "power4.out",
        clearProps: "transform",
      },
      0.1,
    )
    .fromTo(
      heroQuote,
      {
        xPercent: 28,
        yPercent: 118,
      },
      {
        xPercent: 0,
        yPercent: 0,
        duration: 2.9,
        ease: "power4.out",
        clearProps: "transform",
      },
      0.3,
    );

  return () => timeline.revert();
};
