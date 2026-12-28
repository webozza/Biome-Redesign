import gsap from "gsap";
import { Observer } from "gsap/Observer";
import { shouldReduceMotion } from "./motion-preference.js";

const EXPERIENCE_MOTION_CLASS = "has-experience-motion";
const COMPACT_MISSION_PORTRAIT_QUERY =
  "(max-width: 47.5rem) and (orientation: portrait)";
const COMPACT_MISSION_LANDSCAPE_QUERY =
  "(max-width: 60rem) and (max-height: 32rem) and (orientation: landscape) and (hover: none) and (pointer: coarse)";
const RESTORED_SCROLL_THRESHOLD = 1;
const OBSERVER_TOLERANCE = 8;
const MISSION_BOUNDARY_START_RATIO = 387 / 1004;
const MISSION_TITLE_START_RATIO = 1085 / 1457;
const MISSION_PHONE_START_X_RATIO = -1.50;
const MISSION_PHONE_START_Y_RATIO = 0.4667;
const FORWARD_KEYS = new Set(["ArrowDown", "PageDown", " "]);
const REVERSE_KEYS = new Set(["ArrowUp", "PageUp", " "]);
const BLOCKED_TRANSITION_KEYS = new Set([
  "ArrowDown",
  "ArrowUp",
  "End",
  "Home",
  "PageDown",
  "PageUp",
  " ",
]);
const EDITABLE_SELECTOR =
  'input, select, textarea, [contenteditable]:not([contenteditable="false"])';
const ACTIVATION_SELECTOR = 'a, button, [role="button"]';
const CONTACT_GESTURE_CONTROL_SELECTOR =
  'input, textarea, select, label, button, a, [role="button"], [contenteditable]:not([contenteditable="false"])';
const CONTACT_TEXTAREA_TOP_TOLERANCE = 1;
const PROMO_VIDEO_INTERACTION_ACTIVE_ATTRIBUTE =
  "data-promo-video-interaction-active";
const MISSION_PROFILE_TRANSITION_DURATION = 0.8;
const PROFILE_ROTATION_DURATION = 0.9;
const PROFILE_ROTATION_CROSSFADE_START = 0.18;
const PROFILE_ROTATION_CROSSFADE_DURATION = 0.48;
const PROFILE_ROTATION_OUTSIDE_GAP = 16;

gsap.registerPlugin(Observer);

export const initExperience = () => {
  const experience = document.querySelector("[data-experience]");
  const stage = document.querySelector("[data-experience-stage]");
  const heroScene = document.querySelector('[data-scene="hero"]');
  const missionScene = document.querySelector('[data-scene="mission"]');
  const missionView = document.querySelector("[data-mission-view]");
  const missionDiagonalMotion = document.querySelector(
    "[data-mission-diagonal-motion]",
  );
  const missionTitle = document.querySelector("[data-mission-title]");
  const missionTitleVisual = missionTitle?.querySelector(
    ".mission__title-visual",
  );
  const missionDescription = document.querySelector(
    "[data-mission-description]",
  );
  const profilePhoneMotion = document.querySelector(
    "[data-profile-phone-motion]",
  );
  const profileStoreMotion = document.querySelector(
    "[data-profile-store-motion]",
  );
  const missionPhone = document.querySelector("[data-mission-phone]");
  const missionContent = document.querySelector("[data-mission-content]");
  const missionOnlyElements = gsap.utils.toArray("[data-mission-only]");
  const profileView = document.querySelector("[data-profile-view]");
  const profileDescription = document.querySelector(
    "[data-profile-description]",
  );
  const profileTitleClip = profileView?.querySelector(
    ".profile__title-clip",
  );
  const profileTitleMotion = profileTitleClip?.querySelector(
    "[data-profile-title-motion]",
  );
  const profileTitleVisual = profileTitleMotion?.querySelector(
    ".profile__title-visual",
  );
  const profileBackground = profileView?.querySelector(
    ".profile__background",
  );
  const profilePhoneTarget = profileView?.querySelector(
    "[data-profile-phone-target]",
  );
  const profileStoreTarget = profileView?.querySelector(
    "[data-profile-store-target]",
  );
  const profileDecorativePhoneUpper = profileView?.querySelector(
    '[data-profile-decorative-phone="upper"]',
  );
  const profileDecorativePhoneLower = profileView?.querySelector(
    '[data-profile-decorative-phone="lower"]',
  );
  const profileRotationUpperTarget = profileView?.querySelector(
    '[data-profile-rotation-target="upper"]',
  );
  const profileRotationLowerTarget = profileView?.querySelector(
    '[data-profile-rotation-target="lower"]',
  );
  const profileRotationIncomingTreatment = profileView?.querySelector(
    '[data-profile-rotation-identity="incoming"]',
  );
  const profileRotationIncomingMotion =
    profileRotationIncomingTreatment?.querySelector(
      '[data-profile-rotation-motion="incoming-upper"]',
    );
  const profileRotationIncomingSurface =
    profileRotationIncomingTreatment?.querySelector("img");
  const profileRotationUpperBlurMotion =
    profileDecorativePhoneUpper?.querySelector(
      '[data-profile-rotation-motion="upper-blurred"]',
    );
  const profileRotationUpperBlurViewport =
    profileRotationUpperBlurMotion?.querySelector(
      ".profile-rotation__viewport",
    );
  const profileRotationUpperBlurImage =
    profileRotationUpperBlurViewport?.querySelector("img");
  const profileRotationUpperMainTreatment = profileView?.querySelector(
    '[data-profile-rotation-treatment="upper-main-clear"]',
  );
  const profileRotationUpperMainMotion =
    profileRotationUpperMainTreatment?.querySelector(
      '[data-profile-rotation-motion="upper-main-clear"]',
    );
  const profileRotationUpperMainImage =
    profileRotationUpperMainTreatment?.querySelector("img");
  const profileRotationMainClearMotion = document.querySelector(
    '[data-profile-rotation-motion="main-clear"]',
  );
  const profileRotationMainClearViewport =
    profileRotationMainClearMotion?.querySelector(
      ".profile-rotation__viewport",
    );
  const profileRotationMainClearImage =
    profileRotationMainClearViewport?.querySelector("img");
  const profileRotationMainLowerTreatment = profileView?.querySelector(
    '[data-profile-rotation-treatment="main-lower-blurred"]',
  );
  const profileRotationMainLowerMotion =
    profileRotationMainLowerTreatment?.querySelector(
      '[data-profile-rotation-motion="main-lower-blurred"]',
    );
  const profileRotationMainLowerImage =
    profileRotationMainLowerTreatment?.querySelector("img");
  const profileRotationLowerBlurMotion =
    profileDecorativePhoneLower?.querySelector(
      '[data-profile-rotation-motion="lower-blurred"]',
    );
  const profileRotationLowerBlurImage =
    profileRotationLowerBlurMotion?.querySelector("img");
  const profileRotation2IncomingUpperOutgoingMotion = profileView?.querySelector(
    '[data-profile-rotation-2-motion="incoming-upper-outgoing"]',
  );
  const profileRotation2IncomingUpperOutgoingViewport =
    profileRotation2IncomingUpperOutgoingMotion?.querySelector(
      ".profile-rotation__viewport",
    );
  const profileRotation2UpperMainOutgoingMotion = profileView?.querySelector(
    '[data-profile-rotation-2-motion="upper-main-outgoing"]',
  );
  const profileRotation2UpperMainOutgoingViewport =
    profileRotation2UpperMainOutgoingMotion?.querySelector(
      ".profile-rotation__viewport",
    );
  const profileRotation2MainLowerOutgoingMotion = profileView?.querySelector(
    '[data-profile-rotation-2-motion="main-lower-outgoing"]',
  );
  const profileRotation2MainLowerOutgoingImage =
    profileRotation2MainLowerOutgoingMotion?.querySelector("img");
  const profileRotation2IncomingMainTreatment = profileView?.querySelector(
    '[data-profile-rotation-2-treatment="incoming-main-clear"]',
  );
  const profileRotation2IncomingMainMotion =
    profileRotation2IncomingMainTreatment?.querySelector(
      '[data-profile-rotation-2-motion="incoming-main-clear"]',
    );
  const profileRotation2IncomingMainImage =
    profileRotation2IncomingMainTreatment?.querySelector("img");
  const profileRotation2UpperLowerTreatment = profileView?.querySelector(
    '[data-profile-rotation-2-treatment="upper-lower-blurred"]',
  );
  const profileRotation2UpperLowerMotion =
    profileRotation2UpperLowerTreatment?.querySelector(
      '[data-profile-rotation-2-motion="upper-lower-blurred"]',
    );
  const profileRotation2UpperLowerImage =
    profileRotation2UpperLowerTreatment?.querySelector("img");
  const profileRotation2LowerUpperTreatment = profileView?.querySelector(
    '[data-profile-rotation-2-treatment="lower-upper-blurred"]',
  );
  const profileRotation2LowerUpperMotion =
    profileRotation2LowerUpperTreatment?.querySelector(
      '[data-profile-rotation-2-motion="lower-upper-blurred"]',
    );
  const profileRotation2LowerUpperImage =
    profileRotation2LowerUpperTreatment?.querySelector("img");
  const profileRotation3IncomingMainOutgoingMotion =
    profileView?.querySelector(
      '[data-profile-rotation-3-motion="incoming-main-outgoing"]',
    );
  const profileRotation3IncomingMainOutgoingViewport =
    profileRotation3IncomingMainOutgoingMotion?.querySelector(
      ".profile-rotation__viewport",
    );
  const profileRotation3UpperLowerOutgoingMotion =
    profileView?.querySelector(
      '[data-profile-rotation-3-motion="upper-lower-outgoing"]',
    );
  const profileRotation3UpperLowerOutgoingImage =
    profileRotation3UpperLowerOutgoingMotion?.querySelector("img");
  const profileRotation3LowerUpperOutgoingMotion =
    profileView?.querySelector(
      '[data-profile-rotation-3-motion="lower-upper-outgoing"]',
    );
  const profileRotation3LowerUpperOutgoingViewport =
    profileRotation3LowerUpperOutgoingMotion?.querySelector(
      ".profile-rotation__viewport",
    );
  const profileRotation3MainUpperTreatment = profileView?.querySelector(
    '[data-profile-rotation-3-treatment="main-upper-blurred"]',
  );
  const profileRotation3MainUpperMotion =
    profileRotation3MainUpperTreatment?.querySelector(
      '[data-profile-rotation-3-motion="main-upper-blurred"]',
    );
  const profileRotation3MainUpperImage =
    profileRotation3MainUpperTreatment?.querySelector("img");
  const profileRotation3LowerMainTreatment = profileView?.querySelector(
    '[data-profile-rotation-3-treatment="lower-main-clear"]',
  );
  const profileRotation3LowerMainMotion =
    profileRotation3LowerMainTreatment?.querySelector(
      '[data-profile-rotation-3-motion="lower-main-clear"]',
    );
  const profileRotation3LowerMainImage =
    profileRotation3LowerMainTreatment?.querySelector("img");
  const profileRotation3IncomingLowerTreatment = profileView?.querySelector(
    '[data-profile-rotation-3-treatment="incoming-lower-blurred"]',
  );
  const profileRotation3IncomingLowerMotion =
    profileRotation3IncomingLowerTreatment?.querySelector(
      '[data-profile-rotation-3-motion="incoming-lower-blurred"]',
    );
  const profileRotation3IncomingLowerImage =
    profileRotation3IncomingLowerTreatment?.querySelector("img");
  const trustedRoot = document.querySelector("[data-trusted-root]");
  const trustedMotion = document.querySelector("[data-trusted-motion]");
  const trustedBackground = document.querySelector(
    "[data-trusted-background]",
  );
  const trustedTitle = document.querySelector("[data-trusted-title]");
  const trustedTitleMotion = document.querySelector(
    "[data-trusted-title-motion]",
  );
  const trustedDescription = document.querySelector(
    "[data-trusted-description]",
  );
  const trustedShape = document.querySelector("[data-trusted-shape]");
  const trustedShapeMotion = document.querySelector(
    "[data-trusted-shape-motion]",
  );
  const trustedPhoneGroup = document.querySelector(
    "[data-trusted-phone-group]",
  );
  const trustedPhoneMotion = document.querySelector(
    "[data-trusted-phone-motion]",
  );
  const trustedCompositionImage = trustedPhoneGroup?.querySelector("img");
  const faqRoot = document.querySelector("[data-faq-root]");
  const faqMotion = document.querySelector("[data-faq-motion]");
  const promoVideoRoot = document.querySelector("[data-promo-video-root]");
  const promoVideoMedia = document.querySelector("[data-promo-video-media]");
  const promoVideoIframe = document.querySelector(
    "[data-promo-video-iframe]",
  );
  const promoVideoActivation = document.querySelector(
    "[data-promo-video-activation]",
  );
  const promoVideoIframeInitialTabIndex =
    promoVideoIframe?.getAttribute("tabindex");
  const promoVideoIframeInitialAriaHidden =
    promoVideoIframe?.getAttribute("aria-hidden");
  const contactRoot = document.querySelector("[data-contact-root]");
  const contactMotion = document.querySelector("[data-contact-motion]");
  const contactSurface = document.querySelector("[data-contact-surface]");
  const contactTitle = document.querySelector("[data-contact-title]");
  const contactTitleMotion = document.querySelector(
    "[data-contact-title-motion]",
  );
  const contactDetails = document.querySelector("[data-contact-details]");
  const contactForm = document.querySelector("[data-contact-form]");
  const contactCopyright = document.querySelector(
    "[data-contact-copyright]",
  );
  const siteHeader = document.querySelector(".site-header");
  const scrollToTopButton = document.querySelector("[data-scroll-to-top]");
  const heroTitle = document.querySelector("[data-hero-title]");

  const setScrollToTopVisible = (isVisible) => {
    if (!(scrollToTopButton instanceof HTMLButtonElement)) {
      return;
    }

    scrollToTopButton.hidden = !isVisible;
  };

  const focusCompletedHero = () => {
    if (!(heroTitle instanceof HTMLElement)) {
      return;
    }

    heroTitle.focus({ preventScroll: true });
  };

  const initStaticScrollToTop = () => {
    if (!(scrollToTopButton instanceof HTMLButtonElement)) {
      return undefined;
    }

    const syncVisibility = () => {
      const hasLeftHero =
        heroScene instanceof Element &&
        heroScene.getBoundingClientRect().bottom <= 0;

      setScrollToTopVisible(
        window.scrollY > RESTORED_SCROLL_THRESHOLD && hasLeftHero,
      );
    };

    const handleStaticScrollToTop = () => {
      window.scrollTo({
        top: 0,
        left: window.scrollX,
        behavior: "auto",
      });
      setScrollToTopVisible(false);
      focusCompletedHero();
    };

    scrollToTopButton.addEventListener("click", handleStaticScrollToTop);
    window.addEventListener("scroll", syncVisibility, { passive: true });
    syncVisibility();

    return () => {
      scrollToTopButton.removeEventListener("click", handleStaticScrollToTop);
      window.removeEventListener("scroll", syncVisibility);
      setScrollToTopVisible(false);
    };
  };

  setScrollToTopVisible(false);

  if (
    !experience ||
    !stage ||
    !heroScene ||
    !missionScene ||
    !missionView ||
    !missionDiagonalMotion ||
    !missionTitle ||
    !missionTitleVisual ||
    !missionDescription ||
    !profilePhoneMotion ||
    !profileStoreMotion ||
    !missionPhone ||
    !missionContent ||
    missionOnlyElements.length === 0 ||
    !profileView ||
    !profileDescription ||
    !profileTitleClip ||
    !profileTitleMotion ||
    !profileTitleVisual ||
    !profileBackground ||
    !profilePhoneTarget ||
    !profileStoreTarget ||
    !profileDecorativePhoneUpper ||
    !profileDecorativePhoneLower ||
    !siteHeader ||
    shouldReduceMotion()
  ) {
    return initStaticScrollToTop();
  }

  let blockingObserver;
  let missionIntentObserver;
  let reconciliationFrame;
  let restoredScrollFrame;
  let pendingRestoredReconciliationOptions;
  let scrollCorrectionFrame;
  let heroMissionTimeline;
  let missionProfileTimeline;
  let profileRotationTimeline;
  let profileRotation2Timeline;
  let profileRotation3Timeline;
  let profileTrustedTimeline;
  let trustedFaqTimeline = null;
  let faqPromoTimeline = null;
  let promoContactTimeline = null;
  let faqContactTimeline = null;
  let profileRotationDebug;
  let profileRotationGeometryCache;
  let profileRotation2GeometryCache;
  let profileRotation3GeometryCache;
  let profileTrustedTravelYCache;
  let profileRotationImagesReadyPromise;
  let profileTrustedImageReadyPromise;
  let profileRotationIsPrepared = false;
  let profileRotation2IsPrepared = false;
  let profileRotation3IsPrepared = false;
  let profileTrustedIsPrepared = false;
  let profileRotationRequestId = 0;
  let profileRotation2RequestId = 0;
  let profileRotation3RequestId = 0;
  let profileTrustedRequestId = 0;
  let trustedFaqRequestId = 0;
  let activeTrustedFaqRequestId;
  let faqPromoIsPrepared = false;
  let faqPromoOwnsInteraction = false;
  let faqPromoOriginalFaqInert;
  let faqPromoOriginalPromoInert;
  let faqPromoOriginalFaqPointerEvents;
  let faqPromoOriginalPromoPointerEvents;
  let promoContactIsPrepared = false;
  let promoContactOwnsInteraction = false;
  let promoContactOriginalPromoInert;
  let promoContactOriginalContactInert;
  let promoContactOriginalPromoPointerEvents;
  let promoContactOriginalContactPointerEvents;
  let promoVideoInteractionIsActive = false;
  let promoVideoResetPending = false;
  let promoVideoWasFullscreen = false;
  let faqContactRequestId = 0;
  let activeFaqContactRequestId;
  let faqContactIsPrepared = false;
  let faqContactOwnsInert = false;
  let faqContactOriginalInert;
  let transitionScrollY;
  let isCorrectingScroll = false;
  let pendingRequestedScene;
  let pendingSettleTransition = false;
  let pendingCompactResizeSettlement = false;
  let pendingTopPolicy = "preserve";
  let compactGestureGateIsActive = false;
  let compactGestureTransitionSettled = false;
  let compactGestureEnded = true;
  let compactGestureBlockerReceivedInput = false;
  let compactGestureInitiatingObserver;
  let compactGestureReleaseTarget = "intent";
  let profilePhoneTransformCache;
  let profileStoreTransformCache;
  let profileTitleStartXCache;
  let profileStoreWidthValue = 0;
  let compactProfileStoreWidthIsAvailable = false;
  let profileStorePortalPlaceholder;
  let profileStorePortalOriginalParent;
  let profileStorePortalOriginalNextSibling;
  let profileStorePortalStyleSnapshot;
  let profileStorePortalOriginalInert;
  let profileStorePortalIsActive = false;
  let profilePhonePortalPlaceholder;
  let profilePhonePortalOriginalParent;
  let profilePhonePortalOriginalNextSibling;
  let profilePhonePortalStyleSnapshot;
  let profilePhonePortalIsActive = false;
  let compactMissionGridRowsLock;
  let compactMissionGridRowsStyleSnapshot;
  const profileStoreWidthState = {
    get value() {
      return profileStoreWidthValue;
    },
    set value(value) {
      profileStoreWidthValue = value;
      syncProfileStoreWidth();
    },
  };
  let state = "initializing";

  // Match CSS's stable viewport, not Safari's changing toolbar/keyboard height.
  const getViewportHeight = () =>
    window.matchMedia("(pointer: coarse)").matches
      ? heroScene.offsetHeight
      : window.innerHeight;

  const getMissionBoundaryStartY = () =>
    getViewportHeight() * MISSION_BOUNDARY_START_RATIO;

  const getMissionTitleStartX = () =>
    -missionTitleVisual.getBoundingClientRect().width *
    MISSION_TITLE_START_RATIO;

  const getMissionPhoneStartX = () =>
    missionPhone.getBoundingClientRect().width * MISSION_PHONE_START_X_RATIO;

  const getMissionPhoneStartY = () =>
    missionPhone.getBoundingClientRect().height * MISSION_PHONE_START_Y_RATIO;

  const getExperienceStartY = () =>
    window.scrollY + experience.getBoundingClientRect().top;

  const getMissionForwardBoundaryY = () =>
    Math.max(
      getExperienceStartY(),
      getExperienceStartY() + missionScene.offsetHeight - getViewportHeight(),
    );

  const isCompactMissionViewport = () =>
    document.documentElement.classList.contains(EXPERIENCE_MOTION_CLASS) &&
    (window.matchMedia(COMPACT_MISSION_PORTRAIT_QUERY).matches ||
      window.matchMedia(COMPACT_MISSION_LANDSCAPE_QUERY).matches);

  const isCompactMissionPortraitViewport = () =>
    document.documentElement.classList.contains(EXPERIENCE_MOTION_CLASS) &&
    window.matchMedia(COMPACT_MISSION_PORTRAIT_QUERY).matches;

  const isCompactMissionLandscapeViewport = () =>
    document.documentElement.classList.contains(EXPERIENCE_MOTION_CLASS) &&
    window.matchMedia(COMPACT_MISSION_LANDSCAPE_QUERY).matches;

  const clampScrollBoundary = (scrollBoundary) => {
    const scrollingElement =
      document.scrollingElement ?? document.documentElement;
    const maximumScrollY = Math.max(
      0,
      scrollingElement.scrollHeight - scrollingElement.clientHeight,
    );

    return Math.min(Math.max(scrollBoundary, 0), maximumScrollY);
  };

  const ownsMissionForwardBoundary = (controllerState) =>
    controllerState === "profile" ||
    controllerState === "profile-rotated" ||
    controllerState === "profile-rotated-2" ||
    controllerState === "profile-rotated-3" ||
    controllerState === "trusted" ||
    controllerState === "faq" ||
    controllerState === "promo-video" ||
    controllerState === "contact" ||
    controllerState === "transitioning-mission-profile-forward" ||
    controllerState === "transitioning-mission-profile-reverse" ||
    controllerState.startsWith("transitioning-profile-rotation") ||
    controllerState === "transitioning-profile-trusted-forward" ||
    controllerState === "transitioning-trusted-profile-reverse" ||
    controllerState === "transitioning-trusted-faq-forward" ||
    controllerState === "transitioning-faq-trusted-reverse" ||
    controllerState === "transitioning-faq-promo-video-forward" ||
    controllerState === "transitioning-promo-video-faq-reverse" ||
    controllerState === "transitioning-promo-video-contact-forward" ||
    controllerState === "transitioning-contact-promo-video-reverse" ||
    controllerState === "transitioning-faq-contact-forward" ||
    controllerState === "transitioning-contact-faq-reverse";

  const resolveExpectedCompactScrollBoundary = (controllerState = state) => {
    if (!isCompactMissionPortraitViewport()) {
      return null;
    }

    if (
      controllerState === "hero" ||
      controllerState === "mission" ||
      controllerState === "transitioning-hero-mission-forward" ||
      controllerState === "transitioning-hero-mission-reverse"
    ) {
      return clampScrollBoundary(getExperienceStartY());
    }

    return ownsMissionForwardBoundary(controllerState)
      ? clampScrollBoundary(getMissionForwardBoundaryY())
      : null;
  };

  const isAtMissionForwardBoundary = () =>
    isCompactMissionViewport() ||
    window.scrollY >=
      getMissionForwardBoundaryY() - RESTORED_SCROLL_THRESHOLD;

  const alignCompactMissionToForwardBoundary = () => {
    if (!isCompactMissionViewport()) {
      return true;
    }

    const boundaryY = getMissionForwardBoundaryY();
    window.scrollTo({
      top: boundaryY,
      left: window.scrollX,
      behavior: "auto",
    });

    return (
      Math.abs(window.scrollY - boundaryY) <= RESTORED_SCROLL_THRESHOLD
    );
  };

  const restoreCompactMissionTop = () => {
    if (!isCompactMissionViewport()) {
      return;
    }

    window.scrollTo({
      top: getExperienceStartY(),
      left: window.scrollX,
      behavior: "auto",
    });
  };

  const getCompactResizeScrollTarget = () => {
    if (state === "hero" || state === "mission") {
      return getExperienceStartY();
    }

    return ownsMissionForwardBoundary(state)
      ? getMissionForwardBoundaryY()
      : undefined;
  };

  const settleCompactResizeBoundary = () => {
    if (!isCompactMissionViewport()) {
      return false;
    }

    const scrollTarget =
      resolveExpectedCompactScrollBoundary() ?? getCompactResizeScrollTarget();

    if (!Number.isFinite(scrollTarget)) {
      return true;
    }

    if (isTransitioning() && transitionScrollY !== undefined) {
      transitionScrollY = scrollTarget;
    }

    window.scrollTo({
      top: scrollTarget,
      left: window.scrollX,
      behavior: "auto",
    });

    return (
      Math.abs(window.scrollY - scrollTarget) <= RESTORED_SCROLL_THRESHOLD
    );
  };

  const isTransitioning = () => state.startsWith("transitioning-");

  const getNumericGsapProperty = (element, property) =>
    Number.parseFloat(gsap.getProperty(element, property)) || 0;

  const hasDefaultCenterTransformOrigin = (element) => {
    const [originX, originY] = getComputedStyle(element)
      .transformOrigin.split(" ")
      .map(Number.parseFloat);

    return (
      Number.isFinite(originX) &&
      Number.isFinite(originY) &&
      Math.abs(originX - element.offsetWidth / 2) <= 0.5 &&
      Math.abs(originY - element.offsetHeight / 2) <= 0.5
    );
  };

  const hasSettledProfileTrustedProfileEndpoint = () =>
    heroMissionTimeline?.progress() === 1 &&
    missionProfileTimeline?.progress() === 1 &&
    profileRotationTimeline?.progress() === 1 &&
    profileRotation2Timeline?.progress() === 1 &&
    profileRotation3Timeline?.progress() === 1 &&
    !heroMissionTimeline.isActive() &&
    !missionProfileTimeline.isActive() &&
    !profileRotationTimeline.isActive() &&
    !profileRotation2Timeline.isActive() &&
    !profileRotation3Timeline.isActive();

  const hasStableProfileTrustedStartEndpoint = () =>
    state === "profile-rotated-3" &&
    hasSettledProfileTrustedProfileEndpoint();

  const hasProfileTrustedGeometryContext = () =>
    [
      "profile-rotated-3",
      "transitioning-profile-trusted-forward",
      "trusted",
      "transitioning-trusted-profile-reverse",
      "transitioning-trusted-faq-forward",
      "faq",
      "transitioning-faq-trusted-reverse",
      "transitioning-faq-promo-video-forward",
      "promo-video",
      "transitioning-promo-video-faq-reverse",
      "transitioning-promo-video-contact-forward",
      "transitioning-contact-promo-video-reverse",
      "transitioning-faq-contact-forward",
      "contact",
      "transitioning-contact-faq-reverse",
    ].includes(state) && hasSettledProfileTrustedProfileEndpoint();

  const hasStableTrustedFaqContext = () =>
    state === "trusted" &&
    hasSettledProfileTrustedProfileEndpoint() &&
    profileTrustedTimeline?.progress() === 1 &&
    !profileTrustedTimeline.isActive();

  const hasSettledFaqContactEarlierEndpoint = () =>
    hasSettledProfileTrustedProfileEndpoint() &&
    profileTrustedTimeline?.progress() === 1 &&
    !profileTrustedTimeline.isActive() &&
    trustedFaqTimeline?.progress() === 1 &&
    !trustedFaqTimeline.isActive();

  const hasStableFaqContactBaseContext = () =>
    state === "faq" && hasSettledFaqContactEarlierEndpoint();

  const hasStableFaqContactContext = () =>
    hasStableFaqContactBaseContext() &&
    Boolean(faqContactTimeline) &&
    !faqContactTimeline.isActive();

  const validateNeutralTrustedMotion = () => {
    const rect = trustedMotion.getBoundingClientRect();
    const x = getNumericGsapProperty(trustedMotion, "x");
    const y = getNumericGsapProperty(trustedMotion, "y");
    const scale = getNumericGsapProperty(trustedMotion, "scale");
    const rotation = getNumericGsapProperty(trustedMotion, "rotation");

    if (
      rect.width <= 0 ||
      rect.height <= 0 ||
      ![rect.left, rect.top, rect.width, rect.height].every(Number.isFinite) ||
      x !== 0 ||
      y !== 0 ||
      scale !== 1 ||
      rotation !== 0 ||
      !hasDefaultCenterTransformOrigin(trustedMotion)
    ) {
      throw new Error("Trusted motion owner is not neutral.");
    }
  };

  const validateNeutralFaqMotion = () => {
    const rootRect = faqRoot.getBoundingClientRect();
    const motionRect = faqMotion.getBoundingClientRect();
    const x = getNumericGsapProperty(faqMotion, "x");
    const y = getNumericGsapProperty(faqMotion, "y");
    const scale = getNumericGsapProperty(faqMotion, "scale");
    const rotation = getNumericGsapProperty(faqMotion, "rotation");

    if (
      rootRect.width <= 0 ||
      rootRect.height <= 0 ||
      motionRect.width <= 0 ||
      motionRect.height <= 0 ||
      ![
        rootRect.left,
        rootRect.top,
        rootRect.width,
        rootRect.height,
        motionRect.left,
        motionRect.top,
        motionRect.width,
        motionRect.height,
      ].every(Number.isFinite) ||
      x !== 0 ||
      y !== 0 ||
      scale !== 1 ||
      rotation !== 0 ||
      !hasDefaultCenterTransformOrigin(faqMotion)
    ) {
      throw new Error("FAQ motion owner is not neutral.");
    }
  };

  const validateContactGeometry = () => {
    const faqRect = faqRoot.getBoundingClientRect();
    const rootRect = contactRoot.getBoundingClientRect();
    const motionRect = contactMotion.getBoundingClientRect();

    if (
      faqRect.width <= 0 ||
      faqRect.height <= 0 ||
      rootRect.width <= 0 ||
      rootRect.height <= 0 ||
      motionRect.width <= 0 ||
      motionRect.height <= 0 ||
      ![
        faqRect.left,
        faqRect.top,
        faqRect.width,
        faqRect.height,
        rootRect.left,
        rootRect.top,
        rootRect.width,
        rootRect.height,
        motionRect.left,
        motionRect.top,
        motionRect.width,
        motionRect.height,
      ].every(Number.isFinite)
    ) {
      throw new Error("FAQ or Contact geometry is invalid.");
    }
  };

  const validateNeutralContactMotion = () => {
    validateContactGeometry();

    const x = getNumericGsapProperty(contactMotion, "x");
    const y = getNumericGsapProperty(contactMotion, "y");
    const yPercent = getNumericGsapProperty(contactMotion, "yPercent");
    const scale = getNumericGsapProperty(contactMotion, "scale");
    const rotation = getNumericGsapProperty(contactMotion, "rotation");

    if (
      ![x, y, yPercent, scale, rotation].every(Number.isFinite) ||
      x !== 0 ||
      y !== 0 ||
      yPercent !== 0 ||
      scale !== 1 ||
      rotation !== 0 ||
      !hasDefaultCenterTransformOrigin(contactMotion)
    ) {
      throw new Error("Contact motion owner is not neutral.");
    }
  };

  const validatePreparedContactMotion = () => {
    validateContactGeometry();

    const x = getNumericGsapProperty(contactMotion, "x");
    const y = getNumericGsapProperty(contactMotion, "y");
    const yPercent = getNumericGsapProperty(contactMotion, "yPercent");
    const scale = getNumericGsapProperty(contactMotion, "scale");
    const rotation = getNumericGsapProperty(contactMotion, "rotation");

    if (
      ![x, y, yPercent, scale, rotation].every(Number.isFinite) ||
      x !== 0 ||
      y !== 2 ||
      yPercent !== 100 ||
      scale !== 1 ||
      rotation !== 0 ||
      !hasDefaultCenterTransformOrigin(contactMotion)
    ) {
      throw new Error("Contact concealed endpoint is invalid.");
    }
  };

  const validateContactTitleMotion = (expectedXPercent) => {
    const rect = contactTitleMotion.getBoundingClientRect();
    const x = getNumericGsapProperty(contactTitleMotion, "x");
    const y = getNumericGsapProperty(contactTitleMotion, "y");
    const xPercent = getNumericGsapProperty(
      contactTitleMotion,
      "xPercent",
    );
    const scale = getNumericGsapProperty(contactTitleMotion, "scale");
    const rotation = getNumericGsapProperty(
      contactTitleMotion,
      "rotation",
    );

    if (
      rect.width <= 0 ||
      rect.height <= 0 ||
      ![rect.left, rect.top, rect.width, rect.height].every(
        Number.isFinite,
      ) ||
      ![x, y, xPercent, scale, rotation].every(Number.isFinite) ||
      x !== 0 ||
      y !== 0 ||
      xPercent !== expectedXPercent ||
      scale !== 1 ||
      rotation !== 0
    ) {
      throw new Error("Contact title motion endpoint is invalid.");
    }
  };

  const validateCompletedContactMotion = () => {
    try {
      validateNeutralContactMotion();
      validateContactTitleMotion(0);
    } catch {
      throw new Error("Contact completed endpoint is invalid.");
    }
  };

  const measureProfileTrustedTravelY = () => {
    if (!hasProfileTrustedGeometryContext()) {
      throw new Error("Final Profile endpoint is not stable.");
    }

    const trustedRect = trustedRoot.getBoundingClientRect();
    const motionRect = trustedMotion.getBoundingClientRect();
    const travelY = getViewportHeight() - trustedRect.top;

    if (
      window.innerWidth <= 0 ||
      getViewportHeight() <= 0 ||
      trustedRect.width <= 0 ||
      trustedRect.height <= 0 ||
      motionRect.width <= 0 ||
      motionRect.height <= 0 ||
      ![
        trustedRect.left,
        trustedRect.top,
        trustedRect.width,
        trustedRect.height,
        motionRect.width,
        motionRect.height,
        travelY,
      ].every(Number.isFinite) ||
      travelY <= 0
    ) {
      throw new Error("Invalid Trusted responsive travel.");
    }

    return travelY;
  };

  const getProfileTrustedTravelY = () => {
    if (profileTrustedTravelYCache === undefined) {
      profileTrustedTravelYCache = measureProfileTrustedTravelY();
    }

    return profileTrustedTravelYCache;
  };

  const getProfilePhoneTransform = () => {
    if (profilePhoneTransformCache) {
      return profilePhoneTransformCache;
    }

    const ownerRect = profilePhoneMotion.getBoundingClientRect();
    const usesCompactLandscapeVisual =
      isCompactMissionLandscapeViewport();
    const phoneRect = usesCompactLandscapeVisual
      ? profileRotationMainClearViewport.getBoundingClientRect()
      : ownerRect;
    const targetRect = profilePhoneTarget.getBoundingClientRect();
    const currentScale = getNumericGsapProperty(
      profilePhoneMotion,
      "scale",
    );
    const currentRotation = getNumericGsapProperty(
      profilePhoneMotion,
      "rotation",
    );

    if (
      phoneRect.width <= 0 ||
      phoneRect.height <= 0 ||
      ownerRect.width <= 0 ||
      ownerRect.height <= 0 ||
      targetRect.width <= 0 ||
      targetRect.height <= 0 ||
      !Number.isFinite(currentScale) ||
      currentScale <= 0 ||
      currentRotation !== 0 ||
      !hasDefaultCenterTransformOrigin(profilePhoneMotion)
    ) {
      throw new Error("Invalid shared-phone Profile target geometry.");
    }

    const currentX = getNumericGsapProperty(profilePhoneMotion, "x");
    const currentY = getNumericGsapProperty(profilePhoneMotion, "y");
    const baseWidth = phoneRect.width / currentScale;
    const scale = targetRect.width / baseWidth;
    let x;
    let y;

    if (usesCompactLandscapeVisual) {
      const baseOwnerCenterX =
        ownerRect.left + ownerRect.width / 2 - currentX;
      const baseOwnerCenterY =
        ownerRect.top + ownerRect.height / 2 - currentY;
      const baseVisualCenterX =
        baseOwnerCenterX +
        (phoneRect.left +
          phoneRect.width / 2 -
          currentX -
          baseOwnerCenterX) /
          currentScale;
      const baseVisualCenterY =
        baseOwnerCenterY +
        (phoneRect.top +
          phoneRect.height / 2 -
          currentY -
          baseOwnerCenterY) /
          currentScale;
      const scaledVisualCenterX =
        baseOwnerCenterX +
        (baseVisualCenterX - baseOwnerCenterX) * scale;
      const scaledVisualCenterY =
        baseOwnerCenterY +
        (baseVisualCenterY - baseOwnerCenterY) * scale;

      x =
        targetRect.left + targetRect.width / 2 - scaledVisualCenterX;
      y =
        targetRect.top + targetRect.height / 2 - scaledVisualCenterY;
    } else {
      const baseCenterX =
        phoneRect.left + phoneRect.width / 2 - currentX;
      const baseCenterY =
        phoneRect.top + phoneRect.height / 2 - currentY;

      x = targetRect.left + targetRect.width / 2 - baseCenterX;
      y = targetRect.top + targetRect.height / 2 - baseCenterY;
    }

    if (![x, y, scale].every(Number.isFinite) || scale <= 0) {
      throw new Error("Invalid shared-phone Profile transform.");
    }

    profilePhoneTransformCache = { x, y, scale };
    return profilePhoneTransformCache;
  };

  const hasValidInitialProfilePhoneGeometry = () => {
    const phoneRect = profilePhoneMotion.getBoundingClientRect();
    const targetRect = profilePhoneTarget.getBoundingClientRect();
    const x = getNumericGsapProperty(profilePhoneMotion, "x");
    const y = getNumericGsapProperty(profilePhoneMotion, "y");
    const scale = getNumericGsapProperty(profilePhoneMotion, "scale");
    const rotation = getNumericGsapProperty(profilePhoneMotion, "rotation");

    return (
      phoneRect.width > 0 &&
      phoneRect.height > 0 &&
      targetRect.width > 0 &&
      targetRect.height > 0 &&
      Number.isFinite(scale) &&
      scale > 0 &&
      x === 0 &&
      y === 0 &&
      scale === 1 &&
      rotation === 0 &&
      hasDefaultCenterTransformOrigin(profilePhoneMotion)
    );
  };

  const hasNeutralMissionContentTransform = () =>
    getNumericGsapProperty(missionContent, "x") === 0 &&
    getNumericGsapProperty(missionContent, "y") === 0 &&
    getNumericGsapProperty(missionContent, "scale") === 1 &&
    getNumericGsapProperty(missionContent, "rotation") === 0;

  const getProfileStoreTransform = () => {
    if (profileStoreTransformCache) {
      return profileStoreTransformCache;
    }

    const storeRect = profileStoreMotion.getBoundingClientRect();
    const targetRect = profileStoreTarget.getBoundingClientRect();
    const currentScale = getNumericGsapProperty(
      profileStoreMotion,
      "scale",
    );
    const currentRotation = getNumericGsapProperty(
      profileStoreMotion,
      "rotation",
    );

    if (
      !hasNeutralMissionContentTransform() ||
      storeRect.width <= 0 ||
      storeRect.height <= 0 ||
      targetRect.width <= 0 ||
      targetRect.height <= 0 ||
      currentScale !== 1 ||
      currentRotation !== 0 ||
      !hasDefaultCenterTransformOrigin(profileStoreMotion)
    ) {
      throw new Error("Invalid shared-store Profile target geometry.");
    }

    const currentX = getNumericGsapProperty(profileStoreMotion, "x");
    const currentY = getNumericGsapProperty(profileStoreMotion, "y");
    const isCompact = isCompactMissionViewport();
    const sourceWidth = missionContent.clientWidth;
    const targetWidth = isCompact ? targetRect.width : sourceWidth;
    let x;
    let y;

    if (isCompact) {
      const baseLeft = storeRect.left - currentX;
      const baseTop = storeRect.top - currentY;

      x = targetRect.left - baseLeft;
      y = targetRect.top - baseTop;
    } else {
      const baseCenterX =
        storeRect.left + storeRect.width / 2 - currentX;
      const baseCenterY =
        storeRect.top + storeRect.height / 2 - currentY;

      x = targetRect.left + targetRect.width / 2 - baseCenterX;
      y = targetRect.top + targetRect.height / 2 - baseCenterY;
    }

    if (
      ![x, y, sourceWidth, targetWidth].every(Number.isFinite) ||
      sourceWidth <= 0 ||
      targetWidth <= 0
    ) {
      throw new Error("Invalid shared-store Profile transform.");
    }

    profileStoreTransformCache = {
      x,
      y,
      sourceWidth,
      targetWidth,
    };
    return profileStoreTransformCache;
  };

  const syncProfileStoreWidth = () => {
    if (
      !isCompactMissionViewport() ||
      !compactProfileStoreWidthIsAvailable ||
      !missionProfileTimeline
    ) {
      profileStoreMotion.style.removeProperty("width");
      return;
    }

    const width = profileStoreWidthState.value;

    if (
      missionProfileTimeline.progress() === 0 &&
      !profileStorePortalIsActive
    ) {
      profileStoreMotion.style.removeProperty("width");
      return;
    }

    if (!Number.isFinite(width) || width <= 0) {
      profileStoreMotion.style.removeProperty("width");
      return;
    }

    profileStoreMotion.style.width = `${width}px`;
  };

  const measureProfileStoreWidths = () => {
    const sourceWidth = missionContent.clientWidth;
    const targetWidth = profileStoreTarget.getBoundingClientRect().width;

    compactProfileStoreWidthIsAvailable =
      isCompactMissionViewport() &&
      [sourceWidth, targetWidth].every(
        (width) => Number.isFinite(width) && width > 0,
      );

    return {
      sourceWidth,
      targetWidth: compactProfileStoreWidthIsAvailable
        ? targetWidth
        : sourceWidth,
    };
  };

  const hasValidInitialProfileStoreGeometry = () => {
    const storeRect = profileStoreMotion.getBoundingClientRect();
    const targetRect = profileStoreTarget.getBoundingClientRect();
    const x = getNumericGsapProperty(profileStoreMotion, "x");
    const y = getNumericGsapProperty(profileStoreMotion, "y");
    const scale = getNumericGsapProperty(profileStoreMotion, "scale");
    const rotation = getNumericGsapProperty(profileStoreMotion, "rotation");

    return (
      hasNeutralMissionContentTransform() &&
      storeRect.width > 0 &&
      storeRect.height > 0 &&
      targetRect.width > 0 &&
      targetRect.height > 0 &&
      x === 0 &&
      y === 0 &&
      scale === 1 &&
      rotation === 0 &&
      hasDefaultCenterTransformOrigin(profileStoreMotion)
    );
  };

  const getProfileTitleStartX = () => {
    if (profileTitleStartXCache !== undefined) {
      return profileTitleStartXCache;
    }

    const clipRect = profileTitleClip.getBoundingClientRect();
    const motionRect = profileTitleMotion.getBoundingClientRect();
    const visualRect = profileTitleVisual.getBoundingClientRect();
    const currentX = getNumericGsapProperty(profileTitleMotion, "x");
    const currentScale = getNumericGsapProperty(
      profileTitleMotion,
      "scale",
    );
    const currentRotation = getNumericGsapProperty(
      profileTitleMotion,
      "rotation",
    );

    if (
      ![clipRect.width, clipRect.height, motionRect.width, motionRect.height]
        .concat(visualRect.width, visualRect.height)
        .every((value) => Number.isFinite(value) && value > 0) ||
      !Number.isFinite(currentX) ||
      currentScale !== 1 ||
      currentRotation !== 0
    ) {
      throw new Error("Invalid Profile title reveal geometry.");
    }

    const concealmentGap = 1;
    const baseVisualRight = visualRect.right - currentX;
    const startX = clipRect.left - baseVisualRight - concealmentGap;
    const concealedVisualRight = baseVisualRight + startX;

    if (
      !Number.isFinite(startX) ||
      startX >= 0 ||
      concealedVisualRight > clipRect.left - concealmentGap
    ) {
      throw new Error("Profile title cannot be fully concealed.");
    }

    profileTitleStartXCache = startX;
    return profileTitleStartXCache;
  };

  const hasValidInitialProfileTitleGeometry = () =>
    getNumericGsapProperty(profileTitleMotion, "x") === 0 &&
    getNumericGsapProperty(profileTitleMotion, "scale") === 1 &&
    getNumericGsapProperty(profileTitleMotion, "rotation") === 0 &&
    Number.isFinite(getProfileTitleStartX());

  const invalidateMissionProfileTimeline = () => {
    profilePhoneTransformCache = undefined;
    profileStoreTransformCache = undefined;
    profileTitleStartXCache = undefined;
    missionProfileTimeline.invalidate();
  };

  const getProfileRotationMotionWrappers = () => [
    profileRotationIncomingMotion,
    profileRotationUpperBlurMotion,
    profileRotationUpperMainMotion,
    profileRotationMainClearMotion,
    profileRotationMainLowerMotion,
    profileRotationLowerBlurMotion,
  ];

  const getProfileRotationAlternateTreatments = () => [
    profileRotationIncomingTreatment,
    profileRotationUpperMainTreatment,
    profileRotationMainLowerTreatment,
  ];

  const getProfileRotationCrossfadeSources = () => [
    profileRotationUpperBlurViewport,
    profileRotationMainClearViewport,
  ];

  const getProfileRotationBaseImages = () => [
    profileRotationIncomingSurface,
    profileRotationUpperBlurImage,
    profileRotationUpperMainImage,
    profileRotationMainClearImage,
    profileRotationMainLowerImage,
    profileRotationLowerBlurImage,
  ];

  const getProfileRotationImages = () => [
    ...getProfileRotationBaseImages(),
    profileRotation2IncomingMainImage,
    profileRotation2UpperLowerImage,
    profileRotation2LowerUpperImage,
    profileRotation3MainUpperImage,
    profileRotation3LowerMainImage,
    profileRotation3IncomingLowerImage,
  ];

  const getProfileRotation2MotionWrappers = () => [
    profileRotation2IncomingUpperOutgoingMotion,
    profileRotation2IncomingMainMotion,
    profileRotation2UpperMainOutgoingMotion,
    profileRotation2UpperLowerMotion,
    profileRotation2MainLowerOutgoingMotion,
    profileRotation2LowerUpperMotion,
  ];

  const getProfileRotation2AlternateTreatments = () => [
    profileRotation2IncomingMainTreatment,
    profileRotation2UpperLowerTreatment,
    profileRotation2LowerUpperTreatment,
  ];

  const getProfileRotation2CrossfadeSources = () => [
    profileRotation2IncomingUpperOutgoingViewport,
    profileRotation2UpperMainOutgoingViewport,
  ];

  const getProfileRotation2Images = () => [
    profileRotation2IncomingMainImage,
    profileRotation2UpperLowerImage,
    profileRotation2LowerUpperImage,
  ];

  const getProfileRotation3MotionWrappers = () => [
    profileRotation3MainUpperMotion,
    profileRotation3LowerUpperOutgoingMotion,
    profileRotation3LowerMainMotion,
    profileRotation3IncomingMainOutgoingMotion,
    profileRotation3IncomingLowerMotion,
    profileRotation3UpperLowerOutgoingMotion,
  ];

  const getProfileRotation3AlternateTreatments = () => [
    profileRotation3MainUpperTreatment,
    profileRotation3LowerMainTreatment,
    profileRotation3IncomingLowerTreatment,
  ];

  const getProfileRotation3CrossfadeSources = () => [
    profileRotation3LowerUpperOutgoingViewport,
    profileRotation3IncomingMainOutgoingViewport,
  ];

  const getProfileRotation3Images = () => [
    profileRotation3MainUpperImage,
    profileRotation3LowerMainImage,
    profileRotation3IncomingLowerImage,
  ];

  const hasProfileRotationHooks = () =>
    [
      profileRotationUpperTarget,
      profileRotationLowerTarget,
      ...getProfileRotationMotionWrappers(),
      ...getProfileRotationAlternateTreatments(),
      ...getProfileRotationCrossfadeSources(),
      ...getProfileRotationBaseImages(),
    ].every((element) => element instanceof Element);

  const hasProfileRotation2Hooks = () =>
    [
      profileRotationUpperTarget,
      profileRotationLowerTarget,
      ...getProfileRotation2MotionWrappers(),
      ...getProfileRotation2AlternateTreatments(),
      ...getProfileRotation2CrossfadeSources(),
      ...getProfileRotation2Images(),
      profileRotation2MainLowerOutgoingImage,
    ].every((element) => element instanceof Element);

  const hasProfileRotation3Hooks = () =>
    [
      profileRotationUpperTarget,
      profileRotationLowerTarget,
      ...getProfileRotation3MotionWrappers(),
      ...getProfileRotation3AlternateTreatments(),
      ...getProfileRotation3CrossfadeSources(),
      ...getProfileRotation3Images(),
      profileRotation3UpperLowerOutgoingImage,
    ].every((element) => element instanceof Element);

  const hasProfileTrustedHooks = () =>
    [
      trustedRoot,
      trustedMotion,
      trustedBackground,
      trustedTitle,
      trustedTitleMotion,
      trustedDescription,
      trustedShape,
      trustedShapeMotion,
      trustedPhoneGroup,
      trustedPhoneMotion,
      trustedCompositionImage,
    ].every((element) => element instanceof Element);

  const hasTrustedFaqHooks = () =>
    [trustedRoot, faqRoot, faqMotion].every(
      (element) => element instanceof Element,
    );

  const hasFaqPromoHooks = () =>
    [faqRoot, promoVideoRoot].every(
      (element) => element instanceof Element,
    );

  const hasPromoProductionHooks = () =>
    hasFaqPromoHooks() &&
    [promoVideoMedia, promoVideoIframe, promoVideoActivation].every(
      (element) => element instanceof Element,
    );

  const hasPromoContactHooks = () =>
    [faqRoot, promoVideoRoot, contactRoot, contactMotion, contactTitleMotion]
      .every((element) => element instanceof Element);

  const hasFaqContactHooks = () =>
    [
      faqRoot,
      contactRoot,
      contactMotion,
      contactSurface,
      contactTitle,
      contactTitleMotion,
      contactDetails,
      contactForm,
      contactCopyright,
    ].every((element) => element instanceof Element);

  const reportProfileRotationError = (error) => {
    const message =
      error instanceof Error ? error.message : "Unknown initialization error.";

    console.error(`[Profile rotation] ${message}`);
  };

  const reportProfileTrustedError = (error) => {
    if (!import.meta.env.DEV) {
      return;
    }

    const message =
      error instanceof Error ? error.message : "Unknown initialization error.";

    console.error(`[Profile → Trusted] ${message}`);
  };

  const reportTrustedFaqError = (error) => {
    if (!import.meta.env.DEV) {
      return;
    }

    const message =
      error instanceof Error ? error.message : "Unknown initialization error.";

    console.error(`[Trusted → FAQ] ${message}`);
  };

  const reportFaqPromoError = (error) => {
    if (!import.meta.env.DEV) {
      return;
    }

    const message =
      error instanceof Error ? error.message : "Unknown initialization error.";

    console.error(`[FAQ → Promotional Video] ${message}`);
  };

  const reportPromoContactError = (error) => {
    if (!import.meta.env.DEV) {
      return;
    }

    const message =
      error instanceof Error ? error.message : "Unknown initialization error.";

    console.error(`[Promotional Video → Contact] ${message}`);
  };

  const reportFaqContactError = (error) => {
    if (!import.meta.env.DEV) {
      return;
    }

    const message =
      error instanceof Error ? error.message : "Unknown initialization error.";

    console.error(`[FAQ → Contact] ${message}`);
  };

  const waitForProfileRotationImage = async (image) => {
    const source = image.currentSrc || image.getAttribute("src") || "unknown";

    if (!image.complete) {
      await new Promise((resolve, reject) => {
        image.addEventListener("load", resolve, { once: true });
        image.addEventListener(
          "error",
          () => reject(new Error(`Failed to load required image: ${source}`)),
          { once: true },
        );
      });
    }

    if (!image.complete || image.naturalWidth <= 0) {
      throw new Error(`Required image is unavailable: ${source}`);
    }

    if (typeof image.decode === "function") {
      try {
        await image.decode();
      } catch {
        throw new Error(`Failed to decode required image: ${source}`);
      }
    }

    if (image.naturalWidth <= 0 || image.naturalHeight <= 0) {
      throw new Error(`Required image has invalid dimensions: ${source}`);
    }
  };

  const ensureProfileRotationImagesReady = () => {
    if (!profileRotationImagesReadyPromise) {
      profileRotationImagesReadyPromise = Promise.all(
        getProfileRotationImages().map(waitForProfileRotationImage),
      )
        .then(() => true)
        .catch((error) => {
          reportProfileRotationError(error);
          profileRotationImagesReadyPromise = undefined;
          return false;
        });
    }

    return profileRotationImagesReadyPromise;
  };

  const waitForProfileTrustedImage = async () => {
    const source =
      trustedCompositionImage.currentSrc ||
      trustedCompositionImage.getAttribute("src") ||
      "unknown";

    if (!trustedCompositionImage.complete) {
      await new Promise((resolve, reject) => {
        trustedCompositionImage.addEventListener("load", resolve, {
          once: true,
        });
        trustedCompositionImage.addEventListener(
          "error",
          () => reject(new Error(`Failed to load required image: ${source}`)),
          { once: true },
        );
      });
    }

    if (
      !trustedCompositionImage.complete ||
      trustedCompositionImage.naturalWidth <= 0 ||
      trustedCompositionImage.naturalHeight <= 0
    ) {
      throw new Error(`Required image is unavailable: ${source}`);
    }

    if (typeof trustedCompositionImage.decode === "function") {
      try {
        await trustedCompositionImage.decode();
      } catch {
        throw new Error(`Failed to decode required image: ${source}`);
      }
    }

    if (
      trustedCompositionImage.naturalWidth <= 0 ||
      trustedCompositionImage.naturalHeight <= 0
    ) {
      throw new Error(`Required image has invalid dimensions: ${source}`);
    }
  };

  const ensureProfileTrustedImageReady = () => {
    if (!profileTrustedImageReadyPromise) {
      profileTrustedImageReadyPromise = waitForProfileTrustedImage()
        .then(() => true)
        .catch((error) => {
          reportProfileTrustedError(error);
          profileTrustedImageReadyPromise = undefined;
          return false;
        });
    }

    return profileTrustedImageReadyPromise;
  };

  const setProfileRotationMotionWrappersNeutral = () => {
    gsap.set(getProfileRotationMotionWrappers(), {
      x: 0,
      y: 0,
      scale: 1,
    });
  };

  const setProfileRotation2MotionWrappersNeutral = () => {
    gsap.set(getProfileRotation2MotionWrappers(), {
      x: 0,
      y: 0,
      scale: 1,
    });
  };

  const setProfileRotation3MotionWrappersNeutral = () => {
    gsap.set(getProfileRotation3MotionWrappers(), {
      x: 0,
      y: 0,
      scale: 1,
    });
  };

  const getProfileRotationAncestorScale = (motionWrapper) => {
    const rect = motionWrapper.getBoundingClientRect();
    // offsetWidth/Height round fractional CSS pixels to integers. On WebKit,
    // small wrappers magnified by an ancestor can then appear non-uniformly
    // scaled and abort the entire experience (e.g. a 430px iPhone viewport).
    const style = getComputedStyle(motionWrapper);
    const extra = (properties) => properties.reduce(
      (sum, property) => sum + (Number.parseFloat(style[property]) || 0), 0,
    );
    const localWidth = Number.parseFloat(style.width) +
      (style.boxSizing === "border-box" ? 0 : extra([
        "paddingLeft", "paddingRight", "borderLeftWidth", "borderRightWidth",
      ]));
    const localHeight = Number.parseFloat(style.height) +
      (style.boxSizing === "border-box" ? 0 : extra([
        "paddingTop", "paddingBottom", "borderTopWidth", "borderBottomWidth",
      ]));
    const scaleX = rect.width / localWidth;
    const scaleY = rect.height / localHeight;

    if (
      rect.width <= 0 ||
      rect.height <= 0 ||
      localWidth <= 0 ||
      localHeight <= 0 ||
      ![scaleX, scaleY].every(Number.isFinite) ||
      scaleX <= 0 ||
      scaleY <= 0 ||
      Math.abs(scaleX - scaleY) > 0.02
    ) {
      throw new Error(`Invalid Profile rotation ancestor scale: ${motionWrapper.className} (${rect.width}×${rect.height}; ${localWidth}×${localHeight}).`);
    }

    return (scaleX + scaleY) / 2;
  };

  const validateProfileRotationMotionWrapper = (motionWrapper) => {
    const rect = motionWrapper.getBoundingClientRect();
    const x = getNumericGsapProperty(motionWrapper, "x");
    const y = getNumericGsapProperty(motionWrapper, "y");
    const scale = getNumericGsapProperty(motionWrapper, "scale");
    const rotation = getNumericGsapProperty(motionWrapper, "rotation");

    if (
      rect.width <= 0 ||
      rect.height <= 0 ||
      ![rect.left, rect.top, rect.width, rect.height].every(Number.isFinite) ||
      x !== 0 ||
      y !== 0 ||
      scale !== 1 ||
      rotation !== 0 ||
      !hasDefaultCenterTransformOrigin(motionWrapper)
    ) {
      throw new Error("Profile rotation motion owner is not neutral.");
    }

    getProfileRotationAncestorScale(motionWrapper);
  };

  const getProfileRotationTransformToRect = (motionWrapper, targetRect) => {
    const sourceRect = motionWrapper.getBoundingClientRect();
    const ancestorScale = getProfileRotationAncestorScale(motionWrapper);
    const sourceCenterX = sourceRect.left + sourceRect.width / 2;
    const sourceCenterY = sourceRect.top + sourceRect.height / 2;
    const targetCenterX = targetRect.left + targetRect.width / 2;
    const targetCenterY = targetRect.top + targetRect.height / 2;
    const transform = {
      x: (targetCenterX - sourceCenterX) / ancestorScale,
      y: (targetCenterY - sourceCenterY) / ancestorScale,
      scale: targetRect.width / sourceRect.width,
    };

    if (
      targetRect.width <= 0 ||
      targetRect.height <= 0 ||
      ![
        targetRect.left,
        targetRect.top,
        targetRect.width,
        targetRect.height,
        transform.x,
        transform.y,
        transform.scale,
      ].every(Number.isFinite) ||
      transform.scale <= 0
    ) {
      throw new Error("Invalid Profile rotation target transform.");
    }

    return transform;
  };

  const getProfileRotationOutsideRightTransform = (
    motionWrapper,
    visualElement,
    profileRect,
  ) => {
    const visualRect = visualElement.getBoundingClientRect();
    const ancestorScale = getProfileRotationAncestorScale(motionWrapper);
    const safeGap = Math.max(
      PROFILE_ROTATION_OUTSIDE_GAP,
      visualRect.width * 0.15,
    );
    const transform = {
      x: (profileRect.right + safeGap - visualRect.left) / ancestorScale,
      y: 0,
      scale: 1,
    };

    if (
      visualRect.width <= 0 ||
      visualRect.height <= 0 ||
      ![
        profileRect.right,
        visualRect.left,
        visualRect.width,
        visualRect.height,
        transform.x,
      ].every(Number.isFinite) ||
      transform.x <= 0
    ) {
      throw new Error("Invalid Profile rotation outside-right transform.");
    }

    return transform;
  };

  const measureProfileRotationGeometry = () => {
    const upperTargetRect = profileRotationUpperTarget.getBoundingClientRect();
    const mainTargetRect = profilePhoneTarget.getBoundingClientRect();
    const lowerTargetRect = profileRotationLowerTarget.getBoundingClientRect();
    const profileRect = profileView.getBoundingClientRect();

    getProfileRotationMotionWrappers().forEach(
      validateProfileRotationMotionWrapper,
    );

    if (
      ![upperTargetRect, mainTargetRect, lowerTargetRect, profileRect].every(
        (rect) =>
          rect.width > 0 &&
          rect.height > 0 &&
          [rect.left, rect.top, rect.right, rect.bottom].every(Number.isFinite),
      )
    ) {
      throw new Error("Invalid Profile rotation role geometry.");
    }

    return {
      incomingFrom: getProfileRotationOutsideRightTransform(
        profileRotationIncomingMotion,
        profileRotationIncomingSurface,
        profileRect,
      ),
      upperToMain: getProfileRotationTransformToRect(
        profileRotationUpperBlurMotion,
        mainTargetRect,
      ),
      upperMainFromUpper: getProfileRotationTransformToRect(
        profileRotationUpperMainMotion,
        upperTargetRect,
      ),
      mainToLower: getProfileRotationTransformToRect(
        profileRotationMainClearMotion,
        lowerTargetRect,
      ),
      mainLowerFromMain: getProfileRotationTransformToRect(
        profileRotationMainLowerMotion,
        mainTargetRect,
      ),
      lowerToOutside: getProfileRotationOutsideRightTransform(
        profileRotationLowerBlurMotion,
        profileRotationLowerBlurImage,
        profileRect,
      ),
    };
  };

  const getProfileRotationGeometry = () => {
    if (!profileRotationGeometryCache) {
      profileRotationGeometryCache = measureProfileRotationGeometry();
    }

    return profileRotationGeometryCache;
  };

  const measureProfileRotation2Geometry = () => {
    const upperTargetRect = profileRotationUpperTarget.getBoundingClientRect();
    const mainTargetRect = profilePhoneTarget.getBoundingClientRect();
    const lowerTargetRect = profileRotationLowerTarget.getBoundingClientRect();
    const profileRect = profileView.getBoundingClientRect();

    getProfileRotation2MotionWrappers().forEach(
      validateProfileRotationMotionWrapper,
    );

    if (
      ![upperTargetRect, mainTargetRect, lowerTargetRect, profileRect].every(
        (rect) =>
          rect.width > 0 &&
          rect.height > 0 &&
          [rect.left, rect.top, rect.right, rect.bottom].every(Number.isFinite),
      )
    ) {
      throw new Error("Invalid second Profile rotation role geometry.");
    }

    return {
      lowerUpperFromOutside: getProfileRotationOutsideRightTransform(
        profileRotation2LowerUpperMotion,
        profileRotation2LowerUpperImage,
        profileRect,
      ),
      incomingUpperToMain: getProfileRotationTransformToRect(
        profileRotation2IncomingUpperOutgoingMotion,
        mainTargetRect,
      ),
      incomingMainFromUpper: getProfileRotationTransformToRect(
        profileRotation2IncomingMainMotion,
        upperTargetRect,
      ),
      upperMainToLower: getProfileRotationTransformToRect(
        profileRotation2UpperMainOutgoingMotion,
        lowerTargetRect,
      ),
      upperLowerFromMain: getProfileRotationTransformToRect(
        profileRotation2UpperLowerMotion,
        mainTargetRect,
      ),
      mainLowerToOutside: getProfileRotationOutsideRightTransform(
        profileRotation2MainLowerOutgoingMotion,
        profileRotation2MainLowerOutgoingImage,
        profileRect,
      ),
    };
  };

  const getProfileRotation2Geometry = () => {
    if (!profileRotation2GeometryCache) {
      profileRotation2GeometryCache = measureProfileRotation2Geometry();
    }

    return profileRotation2GeometryCache;
  };

  const measureProfileRotation3Geometry = () => {
    const upperTargetRect = profileRotationUpperTarget.getBoundingClientRect();
    const mainTargetRect = profilePhoneTarget.getBoundingClientRect();
    const lowerTargetRect = profileRotationLowerTarget.getBoundingClientRect();
    const profileRect = profileView.getBoundingClientRect();

    getProfileRotation3MotionWrappers().forEach(
      validateProfileRotationMotionWrapper,
    );

    if (
      ![upperTargetRect, mainTargetRect, lowerTargetRect, profileRect].every(
        (rect) =>
          rect.width > 0 &&
          rect.height > 0 &&
          [rect.left, rect.top, rect.right, rect.bottom].every(Number.isFinite),
      )
    ) {
      throw new Error("Invalid third Profile rotation role geometry.");
    }

    return {
      mainUpperFromOutside: getProfileRotationOutsideRightTransform(
        profileRotation3MainUpperMotion,
        profileRotation3MainUpperImage,
        profileRect,
      ),
      lowerUpperToMain: getProfileRotationTransformToRect(
        profileRotation3LowerUpperOutgoingMotion,
        mainTargetRect,
      ),
      lowerMainFromUpper: getProfileRotationTransformToRect(
        profileRotation3LowerMainMotion,
        upperTargetRect,
      ),
      incomingMainToLower: getProfileRotationTransformToRect(
        profileRotation3IncomingMainOutgoingMotion,
        lowerTargetRect,
      ),
      incomingLowerFromMain: getProfileRotationTransformToRect(
        profileRotation3IncomingLowerMotion,
        mainTargetRect,
      ),
      upperLowerToOutside: getProfileRotationOutsideRightTransform(
        profileRotation3UpperLowerOutgoingMotion,
        profileRotation3UpperLowerOutgoingImage,
        profileRect,
      ),
    };
  };

  const getProfileRotation3Geometry = () => {
    if (!profileRotation3GeometryCache) {
      profileRotation3GeometryCache = measureProfileRotation3Geometry();
    }

    return profileRotation3GeometryCache;
  };

  const clearProfileRotationRuntimeProperties = () => {
    if (!hasProfileRotationHooks()) {
      return;
    }

    gsap.set(getProfileRotationMotionWrappers(), {
      clearProps: "transform,zIndex",
    });
    gsap.set(getProfileRotationCrossfadeSources(), {
      clearProps: "opacity,visibility,zIndex",
    });
    gsap.set(getProfileRotationAlternateTreatments(), {
      clearProps: "opacity,visibility,zIndex",
    });
  };

  const clearProfileRotation2RuntimeProperties = () => {
    if (!hasProfileRotation2Hooks()) {
      return;
    }

    gsap.set(getProfileRotation2MotionWrappers(), {
      clearProps: "transform,zIndex",
    });
    gsap.set(getProfileRotation2CrossfadeSources(), {
      clearProps: "opacity,visibility,zIndex",
    });
    gsap.set(getProfileRotation2AlternateTreatments(), {
      clearProps: "opacity,visibility,zIndex",
    });
  };

  const clearProfileRotation3RuntimeProperties = () => {
    if (!hasProfileRotation3Hooks()) {
      return;
    }

    gsap.set(getProfileRotation3MotionWrappers(), {
      clearProps: "transform,zIndex",
    });
    gsap.set(getProfileRotation3CrossfadeSources(), {
      clearProps: "opacity,visibility,zIndex",
    });
    gsap.set(getProfileRotation3AlternateTreatments(), {
      clearProps: "opacity,visibility,zIndex",
    });
  };

  const clearProfileTrustedRuntimeProperties = () => {
    if (!hasProfileTrustedHooks()) {
      return;
    }

    gsap.set(missionScene, { clearProps: "opacity" });
    gsap.set(trustedRoot, { clearProps: "opacity,visibility" });
    gsap.set(trustedMotion, { clearProps: "transform" });
    gsap.set(trustedTitleMotion, { clearProps: "transform" });
    gsap.set([trustedShapeMotion, trustedPhoneMotion], {
      clearProps: "transform",
    });
    gsap.set(
      [trustedTitle, trustedDescription, trustedShape, trustedPhoneGroup],
      { clearProps: "opacity" },
    );
  };

  const applyProfileTrustedStartState = () => {
    const travelY = getProfileTrustedTravelY();

    gsap.set(missionScene, { opacity: 1 });
    gsap.set(trustedRoot, { opacity: 0, visibility: "hidden" });
    gsap.set(trustedMotion, { y: travelY });
    gsap.set(
      [trustedTitle, trustedDescription, trustedShape, trustedPhoneGroup],
      { opacity: 0 },
    );
  };

  const restoreProfileTrustedStartEndpoint = () => {
    profileTrustedTimeline?.pause();

    if (
      profileTrustedTimeline &&
      profileTrustedTravelYCache !== undefined
    ) {
      profileTrustedTimeline.progress(0, true);
    }

    gsap.set(missionScene, { opacity: 1 });
    gsap.set(trustedRoot, { opacity: 0, visibility: "hidden" });
    gsap.set(
      [trustedTitle, trustedDescription, trustedShape, trustedPhoneGroup],
      { opacity: 0 },
    );

    if (profileTrustedTravelYCache !== undefined) {
      gsap.set(trustedMotion, { y: profileTrustedTravelYCache });
    } else {
      gsap.set(trustedMotion, { clearProps: "transform" });
    }

    profileTrustedIsPrepared = false;
  };

  const restoreProfileRotation3StartEndpoint = () => {
    profileRotation3Timeline?.progress(0, true).pause();
    clearProfileRotation3RuntimeProperties();
    profileRotation3GeometryCache = undefined;
    profileRotation3IsPrepared = false;
  };

  const restoreProfileRotation2StartEndpoint = () => {
    profileRotation2Timeline?.progress(0, true).pause();
    clearProfileRotation2RuntimeProperties();
    profileRotation2GeometryCache = undefined;
    profileRotation2IsPrepared = false;
  };

  const restoreProfileRotationProfileEndpoint = () => {
    profileRotationTimeline?.progress(0, true).pause();
    clearProfileRotationRuntimeProperties();
    profileRotationGeometryCache = undefined;
    profileRotationIsPrepared = false;
  };

  const prepareProfileRotationGeometry = () => {
    const heroProgress = heroMissionTimeline.progress();
    const missionProfileProgress = missionProfileTimeline.progress();

    try {
      profileRotationTimeline.pause();
      profileRotationTimeline.progress(0, true).pause();
      heroMissionTimeline.progress(1, true).pause();
      missionProfileTimeline.progress(1, true).pause();
      setProfileRotationMotionWrappersNeutral();
      profileRotationGeometryCache = undefined;
      profileRotationGeometryCache = measureProfileRotationGeometry();
      profileRotationTimeline.invalidate();
      profileRotationTimeline.progress(0, true).pause();
      profileRotationIsPrepared = true;
    } catch (error) {
      restoreProfileRotationProfileEndpoint();
      heroMissionTimeline.progress(heroProgress, true).pause();
      missionProfileTimeline.progress(missionProfileProgress, true).pause();
      throw error;
    }
  };

  const prepareProfileRotation2Geometry = () => {
    const heroProgress = heroMissionTimeline.progress();
    const missionProfileProgress = missionProfileTimeline.progress();
    const profileRotationProgress = profileRotationTimeline.progress();

    try {
      profileRotation2Timeline.pause();
      profileRotation2Timeline.progress(0, true).pause();
      heroMissionTimeline.progress(1, true).pause();
      missionProfileTimeline.progress(1, true).pause();
      profileRotationTimeline.progress(1, true).pause();
      setProfileRotation2MotionWrappersNeutral();
      profileRotation2GeometryCache = undefined;
      profileRotation2GeometryCache = measureProfileRotation2Geometry();
      profileRotation2Timeline.invalidate();
      profileRotation2Timeline.progress(0, true).pause();
      profileRotation2IsPrepared = true;
    } catch (error) {
      restoreProfileRotation2StartEndpoint();
      heroMissionTimeline.progress(heroProgress, true).pause();
      missionProfileTimeline.progress(missionProfileProgress, true).pause();
      profileRotationTimeline
        .progress(profileRotationProgress, true)
        .pause();
      throw error;
    }
  };

  const prepareProfileRotation3Geometry = () => {
    const heroProgress = heroMissionTimeline.progress();
    const missionProfileProgress = missionProfileTimeline.progress();
    const profileRotationProgress = profileRotationTimeline.progress();
    const profileRotation2Progress = profileRotation2Timeline.progress();

    try {
      profileRotation3Timeline.pause();
      profileRotation3Timeline.progress(0, true).pause();
      heroMissionTimeline.progress(1, true).pause();
      missionProfileTimeline.progress(1, true).pause();
      profileRotationTimeline.progress(1, true).pause();
      profileRotation2Timeline.progress(1, true).pause();
      setProfileRotation3MotionWrappersNeutral();
      profileRotation3GeometryCache = undefined;
      profileRotation3GeometryCache = measureProfileRotation3Geometry();
      profileRotation3Timeline.invalidate();
      profileRotation3Timeline.progress(0, true).pause();
      profileRotation3IsPrepared = true;
    } catch (error) {
      restoreProfileRotation3StartEndpoint();
      heroMissionTimeline.progress(heroProgress, true).pause();
      missionProfileTimeline.progress(missionProfileProgress, true).pause();
      profileRotationTimeline
        .progress(profileRotationProgress, true)
        .pause();
      profileRotation2Timeline
        .progress(profileRotation2Progress, true)
        .pause();
      throw error;
    }
  };

  const prepareProfileTrustedTimeline = () => {
    if (!hasProfileTrustedGeometryContext()) {
      throw new Error("Final Profile endpoint is not stable.");
    }

    const previousTravelY = profileTrustedTravelYCache;

    try {
      profileTrustedTimeline.pause();

      if (
        !profileTrustedIsPrepared &&
        profileTrustedTravelYCache === undefined
      ) {
        validateNeutralTrustedMotion();
      }

      profileTrustedTravelYCache = undefined;
      profileTrustedTravelYCache = measureProfileTrustedTravelY();
      profileTrustedTimeline.invalidate();
      applyProfileTrustedStartState();
      profileTrustedTimeline.progress(0, true).pause();
      profileTrustedIsPrepared = true;
    } catch (error) {
      profileTrustedTravelYCache = previousTravelY;
      restoreProfileTrustedStartEndpoint();
      throw error;
    }
  };

  const blurFocusWithin = (elements) => {
    const activeElement = document.activeElement;

    if (!(activeElement instanceof HTMLElement)) {
      return;
    }

    const containsFocus = elements.some(
      (element) =>
        element === activeElement || element.contains(activeElement),
    );

    if (containsFocus) {
      activeElement.blur();
    }
  };

  const setElementsInert = (elements, shouldBeInert) => {
    if (shouldBeInert) {
      blurFocusWithin(elements);
    }

    elements.forEach((element) => {
      element.inert = shouldBeInert;
    });
  };

  const profileStorePortalStyleProperties = [
    "position",
    "left",
    "top",
    "right",
    "bottom",
    "z-index",
    "margin-top",
    "pointer-events",
  ];

  const captureInlineStyleProperties = (element, properties) =>
    properties.map((property) => ({
      property,
      value: element.style.getPropertyValue(property),
      priority: element.style.getPropertyPriority(property),
    }));

  const restoreInlineStyleProperties = (element, snapshot = []) => {
    snapshot.forEach(({ property, value, priority }) => {
      if (value) {
        element.style.setProperty(property, value, priority);
      } else {
        element.style.removeProperty(property);
      }
    });
  };

  const hasCompactMissionGridRowsLock = () =>
    typeof compactMissionGridRowsLock === "string";

  const getNaturalCompactMissionGridRows = () => {
    if (
      !isCompactMissionViewport() ||
      profilePhonePortalIsActive ||
      profileStorePortalIsActive
    ) {
      return undefined;
    }

    const gridRows = getComputedStyle(missionView).gridTemplateRows.trim();
    const rowSizes = gridRows
      .split(/\s+/)
      .map((rowSize) => Number.parseFloat(rowSize));

    if (
      // Portrait stacks title/phone/copy; landscape puts phone and copy
      // side by side. Rejecting its two rows traps visitors at Mission.
      rowSizes.length !== (isCompactMissionLandscapeViewport() ? 2 : 3) ||
      rowSizes.some(
        (rowSize) => !Number.isFinite(rowSize) || rowSize <= 0,
      )
    ) {
      return undefined;
    }

    return gridRows;
  };

  const lockCompactMissionGridRows = () => {
    if (!isCompactMissionViewport()) {
      return false;
    }

    if (hasCompactMissionGridRowsLock()) {
      return true;
    }

    const gridRows = getNaturalCompactMissionGridRows();

    if (!gridRows) {
      return false;
    }

    compactMissionGridRowsStyleSnapshot = captureInlineStyleProperties(
      missionView,
      ["grid-template-rows"],
    );
    compactMissionGridRowsLock = gridRows;
    missionView.style.setProperty("grid-template-rows", gridRows);
    return true;
  };

  const clearCompactMissionGridRowsLock = () => {
    if (
      !hasCompactMissionGridRowsLock() &&
      !compactMissionGridRowsStyleSnapshot
    ) {
      return;
    }

    if (compactMissionGridRowsStyleSnapshot) {
      restoreInlineStyleProperties(
        missionView,
        compactMissionGridRowsStyleSnapshot,
      );
    } else {
      missionView.style.removeProperty("grid-template-rows");
    }

    compactMissionGridRowsLock = undefined;
    compactMissionGridRowsStyleSnapshot = undefined;
  };

  const clearCompactMissionGridRowsLockIfPortalsRestored = () => {
    if (profilePhonePortalIsActive || profileStorePortalIsActive) {
      return false;
    }

    clearCompactMissionGridRowsLock();
    return true;
  };

  const hasProfileStorePortal = () =>
    profileStorePortalIsActive &&
    profileStorePortalPlaceholder instanceof Comment &&
    profileStoreMotion.parentNode === missionScene;

  const renderMissionProfileTimelineProgress = (progress) => {
    const resetProgress = progress === 0 ? 1 : 0;

    missionProfileTimeline
      .progress(resetProgress, true)
      .progress(progress, true)
      .pause();
  };

  const setProfileStorePortalInteraction = (
    isInteractive,
    shouldPaintAboveProfile,
  ) => {
    if (!hasProfileStorePortal()) {
      return;
    }

    if (!isInteractive) {
      blurFocusWithin([profileStoreMotion]);
    }

    profileStoreMotion.inert = !isInteractive;
    profileStoreMotion.style.pointerEvents = isInteractive
      ? "auto"
      : "none";

    if (typeof shouldPaintAboveProfile === "boolean") {
      profileStoreMotion.style.zIndex = shouldPaintAboveProfile
        ? "5"
        : "3";
    }
  };

  const restoreProfileStorePortal = ({
    progress,
    remeasure = true,
  } = {}) => {
    if (!profileStorePortalIsActive) {
      profileStorePortalPlaceholder?.remove();
      profileStorePortalPlaceholder = undefined;
      return true;
    }

    blurFocusWithin([profileStoreMotion]);

    const placeholderParent = profileStorePortalPlaceholder?.parentNode;
    const originalParent = profileStorePortalOriginalParent;
    const originalNextSibling = profileStorePortalOriginalNextSibling;

    if (placeholderParent) {
      placeholderParent.insertBefore(
        profileStoreMotion,
        profileStorePortalPlaceholder,
      );
      profileStorePortalPlaceholder.remove();
    } else if (originalParent) {
      originalParent.insertBefore(
        profileStoreMotion,
        originalNextSibling?.parentNode === originalParent
          ? originalNextSibling
          : null,
      );
    } else {
      return false;
    }

    restoreInlineStyleProperties(
      profileStoreMotion,
      profileStorePortalStyleSnapshot,
    );
    profileStoreMotion.inert = profileStorePortalOriginalInert;
    profileStorePortalPlaceholder = undefined;
    profileStorePortalOriginalParent = undefined;
    profileStorePortalOriginalNextSibling = undefined;
    profileStorePortalStyleSnapshot = undefined;
    profileStorePortalOriginalInert = undefined;
    profileStorePortalIsActive = false;

    if (
      remeasure &&
      missionProfileTimeline &&
      Number.isFinite(progress)
    ) {
      try {
        invalidateMissionProfileTimeline();
        renderMissionProfileTimelineProgress(progress);

        if (progress === 0 || !isCompactMissionViewport()) {
          profileStoreMotion.style.removeProperty("width");
        }
      } catch {
        return false;
      }
    }

    return true;
  };

  const prepareProfileStorePortal = (progress = 0) => {
    if (!isCompactMissionViewport()) {
      const didRestore = restoreProfileStorePortal({ progress });
      clearCompactMissionGridRowsLockIfPortalsRestored();
      return didRestore;
    }

    if (!lockCompactMissionGridRows()) {
      return false;
    }

    if (hasProfileStorePortal()) {
      return true;
    }

    if (
      profileStorePortalIsActive ||
      profileStoreMotion.parentNode !== missionContent ||
      !Number.isFinite(progress)
    ) {
      restoreProfileStorePortal({ progress, remeasure: false });
      clearCompactMissionGridRowsLockIfPortalsRestored();
      return false;
    }

    const storeRect = profileStoreMotion.getBoundingClientRect();
    const portalRect = missionScene.getBoundingClientRect();
    const currentX = getNumericGsapProperty(profileStoreMotion, "x");
    const currentY = getNumericGsapProperty(profileStoreMotion, "y");
    const currentScale = getNumericGsapProperty(
      profileStoreMotion,
      "scale",
    );
    const currentRotation = getNumericGsapProperty(
      profileStoreMotion,
      "rotation",
    );
    const left =
      storeRect.left -
      portalRect.left -
      missionScene.clientLeft +
      missionScene.scrollLeft -
      currentX;
    const top =
      storeRect.top -
      portalRect.top -
      missionScene.clientTop +
      missionScene.scrollTop -
      currentY;

    if (
      storeRect.width <= 0 ||
      storeRect.height <= 0 ||
      portalRect.width <= 0 ||
      portalRect.height <= 0 ||
      ![left, top, currentX, currentY].every(Number.isFinite) ||
      currentScale !== 1 ||
      currentRotation !== 0
    ) {
      clearCompactMissionGridRowsLockIfPortalsRestored();
      return false;
    }

    const placeholder = document.createComment(
      "profile-store-portal-placeholder",
    );
    const originalParent = profileStoreMotion.parentNode;

    profileStorePortalPlaceholder = placeholder;
    profileStorePortalOriginalParent = originalParent;
    profileStorePortalOriginalNextSibling =
      profileStoreMotion.nextSibling;
    profileStorePortalStyleSnapshot = captureInlineStyleProperties(
      profileStoreMotion,
      profileStorePortalStyleProperties,
    );
    profileStorePortalOriginalInert = profileStoreMotion.inert;
    profileStorePortalIsActive = true;

    originalParent.insertBefore(placeholder, profileStoreMotion);
    missionScene.append(profileStoreMotion);
    profileStoreMotion.style.position = "absolute";
    profileStoreMotion.style.left = `${left}px`;
    profileStoreMotion.style.top = `${top}px`;
    profileStoreMotion.style.right = "auto";
    profileStoreMotion.style.bottom = "auto";
    profileStoreMotion.style.marginTop = "0";
    profileStoreMotion.style.width = `${storeRect.width}px`;
    setProfileStorePortalInteraction(false, true);

    try {
      const portaledRect = profileStoreMotion.getBoundingClientRect();
      const positionTolerance = 1;

      if (
        Math.abs(portaledRect.left - storeRect.left) > positionTolerance ||
        Math.abs(portaledRect.top - storeRect.top) > positionTolerance ||
        Math.abs(portaledRect.width - storeRect.width) >
          positionTolerance
      ) {
        throw new Error("Shared-store portal changed visual position.");
      }

      invalidateMissionProfileTimeline();
      renderMissionProfileTimelineProgress(progress);
      return true;
    } catch {
      restoreProfileStorePortal({ remeasure: false });
      clearCompactMissionGridRowsLockIfPortalsRestored();
      return false;
    }
  };

  const ensureProfileStorePortalEndpoint = () => {
    if (!isCompactMissionViewport()) {
      restoreProfileStorePortal({ progress: 1 });
      clearCompactMissionGridRowsLockIfPortalsRestored();
      return;
    }

    if (prepareProfileStorePortal(1)) {
      setProfileStorePortalInteraction(true, true);
    }
  };

  const reconcileProfileStorePortal = () => {
    const progress = missionProfileTimeline?.progress() ?? 0;
    const wasActive = missionProfileTimeline?.isActive() ?? false;
    const wasReversed = missionProfileTimeline?.reversed() ?? false;
    const isMissionOwnedState =
      state === "hero" ||
      state === "mission" ||
      state === "initializing" ||
      state === "transitioning-hero-mission-forward" ||
      state === "transitioning-hero-mission-reverse";
    const shouldOwnPortal =
      isCompactMissionViewport() &&
      ((!isMissionOwnedState && profileStorePortalIsActive) ||
        state === "profile" ||
        state === "profile-rotated" ||
        state === "profile-rotated-2" ||
        state === "profile-rotated-3" ||
        state === "transitioning-mission-profile-forward" ||
        state === "transitioning-mission-profile-reverse" ||
        state.startsWith("transitioning-profile-rotation") ||
        state === "transitioning-profile-trusted-forward" ||
        state === "transitioning-trusted-profile-reverse");

    missionProfileTimeline?.pause();

    if (profileStorePortalIsActive) {
      restoreProfileStorePortal({ progress });
    }

    const didReconcile =
      !shouldOwnPortal || prepareProfileStorePortal(progress);

    if (didReconcile && profileStorePortalIsActive) {
      const isStableProfile =
        state === "profile" ||
        state === "profile-rotated" ||
        state === "profile-rotated-2" ||
        state === "profile-rotated-3";
      const shouldPaintAboveProfile =
        isStableProfile ||
        state === "transitioning-mission-profile-forward" ||
        state === "transitioning-mission-profile-reverse" ||
        state.startsWith("transitioning-profile-rotation");

      setProfileStorePortalInteraction(
        isStableProfile,
        shouldPaintAboveProfile,
      );
    }

    if (wasActive) {
      if (wasReversed) {
        missionProfileTimeline.reverse();
      } else {
        missionProfileTimeline.play();
      }
    }

    return didReconcile;
  };

  const profilePhonePortalStyleProperties = [
    "position",
    "left",
    "top",
    "right",
    "bottom",
    "z-index",
  ];

  const hasProfilePhonePortal = () =>
    profilePhonePortalIsActive &&
    profilePhonePortalPlaceholder instanceof Comment &&
    profilePhoneMotion.parentNode === missionScene;

  const setProfilePhonePortalLayer = (shouldPaintAboveProfile) => {
    if (!hasProfilePhonePortal()) {
      return;
    }

    profilePhoneMotion.style.zIndex = shouldPaintAboveProfile ? "3" : "1";
  };

  const restoreProfilePhonePortal = ({
    progress,
    remeasure = true,
  } = {}) => {
    if (!profilePhonePortalIsActive) {
      profilePhonePortalPlaceholder?.remove();
      profilePhonePortalPlaceholder = undefined;
      return true;
    }

    const placeholderParent = profilePhonePortalPlaceholder?.parentNode;
    const originalParent = profilePhonePortalOriginalParent;
    const originalNextSibling = profilePhonePortalOriginalNextSibling;

    if (placeholderParent) {
      placeholderParent.insertBefore(
        profilePhoneMotion,
        profilePhonePortalPlaceholder,
      );
      profilePhonePortalPlaceholder.remove();
    } else if (originalParent) {
      originalParent.insertBefore(
        profilePhoneMotion,
        originalNextSibling?.parentNode === originalParent
          ? originalNextSibling
          : null,
      );
    } else {
      return false;
    }

    restoreInlineStyleProperties(
      profilePhoneMotion,
      profilePhonePortalStyleSnapshot,
    );
    profilePhonePortalPlaceholder = undefined;
    profilePhonePortalOriginalParent = undefined;
    profilePhonePortalOriginalNextSibling = undefined;
    profilePhonePortalStyleSnapshot = undefined;
    profilePhonePortalIsActive = false;

    if (
      remeasure &&
      missionProfileTimeline &&
      Number.isFinite(progress)
    ) {
      try {
        invalidateMissionProfileTimeline();
        renderMissionProfileTimelineProgress(progress);
      } catch {
        return false;
      }
    }

    return true;
  };

  const prepareProfilePhonePortal = (progress = 0) => {
    if (!isCompactMissionViewport()) {
      const didRestore = restoreProfilePhonePortal({ progress });
      clearCompactMissionGridRowsLockIfPortalsRestored();
      return didRestore;
    }

    if (!lockCompactMissionGridRows()) {
      return false;
    }

    if (hasProfilePhonePortal()) {
      return true;
    }

    if (
      profilePhonePortalIsActive ||
      profilePhoneMotion.parentNode === missionScene ||
      !Number.isFinite(progress)
    ) {
      restoreProfilePhonePortal({ progress, remeasure: false });
      clearCompactMissionGridRowsLockIfPortalsRestored();
      return false;
    }

    const phoneRect = profilePhoneMotion.getBoundingClientRect();
    const portalRect = missionScene.getBoundingClientRect();
    const currentX = getNumericGsapProperty(profilePhoneMotion, "x");
    const currentY = getNumericGsapProperty(profilePhoneMotion, "y");
    const currentScale = getNumericGsapProperty(
      profilePhoneMotion,
      "scale",
    );
    const currentRotation = getNumericGsapProperty(
      profilePhoneMotion,
      "rotation",
    );
    const transformOrigin = getComputedStyle(
      profilePhoneMotion,
    ).transformOrigin.split(" ");
    const originX = Number.parseFloat(transformOrigin[0]);
    const originY = Number.parseFloat(transformOrigin[1]);
    const untransformedLeft =
      phoneRect.left - currentX - originX * (1 - currentScale);
    const untransformedTop =
      phoneRect.top - currentY - originY * (1 - currentScale);
    const left =
      untransformedLeft -
      portalRect.left -
      missionScene.clientLeft +
      missionScene.scrollLeft;
    const top =
      untransformedTop -
      portalRect.top -
      missionScene.clientTop +
      missionScene.scrollTop;
    const usesCompactLandscapeInsets =
      isCompactMissionLandscapeViewport();
    const layoutHeight = phoneRect.height / currentScale;
    const bottom = usesCompactLandscapeInsets
      ? missionScene.clientHeight - top - layoutHeight
      : undefined;

    if (
      phoneRect.width <= 0 ||
      phoneRect.height <= 0 ||
      portalRect.width <= 0 ||
      portalRect.height <= 0 ||
      ![
        left,
        top,
        originX,
        originY,
        currentX,
        currentY,
        currentScale,
        layoutHeight,
      ].every(Number.isFinite) ||
      (usesCompactLandscapeInsets && !Number.isFinite(bottom)) ||
      currentScale <= 0 ||
      currentRotation !== 0 ||
      !hasDefaultCenterTransformOrigin(profilePhoneMotion)
    ) {
      clearCompactMissionGridRowsLockIfPortalsRestored();
      return false;
    }

    const placeholder = document.createComment(
      "profile-phone-portal-placeholder",
    );
    const originalParent = profilePhoneMotion.parentNode;

    profilePhonePortalPlaceholder = placeholder;
    profilePhonePortalOriginalParent = originalParent;
    profilePhonePortalOriginalNextSibling =
      profilePhoneMotion.nextSibling;
    profilePhonePortalStyleSnapshot = captureInlineStyleProperties(
      profilePhoneMotion,
      profilePhonePortalStyleProperties,
    );
    profilePhonePortalIsActive = true;

    originalParent.insertBefore(placeholder, profilePhoneMotion);
    missionScene.append(profilePhoneMotion);
    profilePhoneMotion.style.position = "absolute";
    profilePhoneMotion.style.left = `${left}px`;
    profilePhoneMotion.style.top = `${top}px`;
    profilePhoneMotion.style.right = "auto";
    profilePhoneMotion.style.bottom = usesCompactLandscapeInsets
      ? `${bottom}px`
      : "auto";
    setProfilePhonePortalLayer(true);

    try {
      const portaledRect = profilePhoneMotion.getBoundingClientRect();
      const positionTolerance = 1;

      if (
        Math.abs(portaledRect.left - phoneRect.left) >
          positionTolerance ||
        Math.abs(portaledRect.top - phoneRect.top) >
          positionTolerance ||
        Math.abs(portaledRect.width - phoneRect.width) >
          positionTolerance ||
        Math.abs(portaledRect.height - phoneRect.height) >
          positionTolerance
      ) {
        throw new Error("Shared-phone portal changed visual position.");
      }

      invalidateMissionProfileTimeline();
      renderMissionProfileTimelineProgress(progress);
      return true;
    } catch {
      restoreProfilePhonePortal({ remeasure: false });
      clearCompactMissionGridRowsLockIfPortalsRestored();
      return false;
    }
  };

  const ensureProfilePhonePortalEndpoint = () => {
    if (!isCompactMissionViewport()) {
      restoreProfilePhonePortal({ progress: 1 });
      clearCompactMissionGridRowsLockIfPortalsRestored();
      return;
    }

    if (prepareProfilePhonePortal(1)) {
      setProfilePhonePortalLayer(true);
    }
  };

  const reconcileProfilePhonePortal = () => {
    const progress = missionProfileTimeline?.progress() ?? 0;
    const wasActive = missionProfileTimeline?.isActive() ?? false;
    const wasReversed = missionProfileTimeline?.reversed() ?? false;
    const isMissionOwnedState =
      state === "hero" ||
      state === "mission" ||
      state === "initializing" ||
      state === "transitioning-hero-mission-forward" ||
      state === "transitioning-hero-mission-reverse";
    const shouldOwnPortal =
      isCompactMissionViewport() &&
      ((!isMissionOwnedState && profilePhonePortalIsActive) ||
        state === "profile" ||
        state === "profile-rotated" ||
        state === "profile-rotated-2" ||
        state === "profile-rotated-3" ||
        state === "transitioning-mission-profile-forward" ||
        state === "transitioning-mission-profile-reverse" ||
        state.startsWith("transitioning-profile-rotation") ||
        state === "transitioning-profile-trusted-forward" ||
        state === "transitioning-trusted-profile-reverse");

    missionProfileTimeline?.pause();

    if (profilePhonePortalIsActive) {
      restoreProfilePhonePortal({ progress });
    }

    const didReconcile =
      !shouldOwnPortal || prepareProfilePhonePortal(progress);

    if (didReconcile && profilePhonePortalIsActive) {
      const shouldPaintAboveProfile =
        state === "profile" ||
        state === "profile-rotated" ||
        state === "profile-rotated-2" ||
        state === "profile-rotated-3" ||
        state === "transitioning-mission-profile-forward" ||
        state === "transitioning-mission-profile-reverse" ||
        state.startsWith("transitioning-profile-rotation");

      setProfilePhonePortalLayer(shouldPaintAboveProfile);
    }

    if (wasActive) {
      if (wasReversed) {
        missionProfileTimeline.reverse();
      } else {
        missionProfileTimeline.play();
      }
    }

    return didReconcile;
  };

  const refreshCompactMissionGridRowsForResize = () => {
    if (
      !isCompactMissionViewport() ||
      !hasCompactMissionGridRowsLock() ||
      (!profilePhonePortalIsActive && !profileStorePortalIsActive)
    ) {
      return undefined;
    }

    const progress = missionProfileTimeline?.progress() ?? 0;
    const wasActive = missionProfileTimeline?.isActive() ?? false;
    const wasReversed = missionProfileTimeline?.reversed() ?? false;

    missionProfileTimeline?.pause();

    const didRestorePhone = restoreProfilePhonePortal({
      progress,
      remeasure: false,
    });
    const didRestoreStore = restoreProfileStorePortal({
      progress,
      remeasure: false,
    });

    if (
      !didRestorePhone ||
      !didRestoreStore ||
      profilePhonePortalIsActive ||
      profileStorePortalIsActive
    ) {
      return { progress, wasActive, wasReversed, didRefresh: false };
    }

    profileStoreMotion.style.removeProperty("width");
    clearCompactMissionGridRowsLock();

    return {
      progress,
      wasActive,
      wasReversed,
      didRefresh: lockCompactMissionGridRows(),
    };
  };

  const resumeMissionProfileTimelineAfterResize = ({
    wasActive,
    wasReversed,
    didRefresh,
  } = {}) => {
    if (!wasActive || !didRefresh) {
      return;
    }

    if (wasReversed) {
      missionProfileTimeline.reverse();
    } else {
      missionProfileTimeline.play();
    }
  };

  const setMissionSceneInert = (shouldBeInert) => {
    if (shouldBeInert) {
      blurFocusWithin([missionScene]);
    }

    missionScene.inert = shouldBeInert;
  };

  const setTrustedSceneInert = (shouldBeInert) => {
    if (!trustedRoot) {
      return;
    }

    if (shouldBeInert) {
      blurFocusWithin([trustedRoot]);
    }

    trustedRoot.inert = shouldBeInert;
  };

  const setFaqSceneInert = (shouldBeInert) => {
    if (!faqRoot) {
      return;
    }

    if (shouldBeInert) {
      blurFocusWithin([faqRoot]);
    }

    faqRoot.inert = shouldBeInert;
  };

  const getFullscreenElement = () =>
    document.fullscreenElement ?? document.webkitFullscreenElement;

  const isPromoVideoFullscreen = () => {
    const fullscreenElement = getFullscreenElement();

    return (
      fullscreenElement === promoVideoIframe ||
      fullscreenElement === promoVideoMedia ||
      Boolean(fullscreenElement?.contains(promoVideoIframe))
    );
  };

  const restorePromoVideoIframeAccessibility = () => {
    if (!(promoVideoIframe instanceof Element)) {
      return;
    }

    if (promoVideoIframeInitialTabIndex === null) {
      promoVideoIframe.removeAttribute("tabindex");
    } else {
      promoVideoIframe.setAttribute(
        "tabindex",
        promoVideoIframeInitialTabIndex,
      );
    }

    if (promoVideoIframeInitialAriaHidden === null) {
      promoVideoIframe.removeAttribute("aria-hidden");
    } else {
      promoVideoIframe.setAttribute(
        "aria-hidden",
        promoVideoIframeInitialAriaHidden,
      );
    }
  };

  const setPromoVideoInteractionActive = (isActive) => {
    if (!hasPromoProductionHooks()) {
      return;
    }

    promoVideoInteractionIsActive = isActive;
    promoVideoResetPending = false;
    promoVideoMedia.toggleAttribute(
      PROMO_VIDEO_INTERACTION_ACTIVE_ATTRIBUTE,
      isActive,
    );
    promoVideoActivation.hidden = isActive;

    if (isActive) {
      restorePromoVideoIframeAccessibility();
    } else {
      promoVideoIframe.setAttribute("tabindex", "-1");
      promoVideoIframe.setAttribute("aria-hidden", "true");
    }
  };

  const resetPromoVideoInteraction = () => {
    if (!hasPromoProductionHooks()) {
      return false;
    }

    if (isPromoVideoFullscreen()) {
      promoVideoResetPending = true;
      return false;
    }

    setPromoVideoInteractionActive(false);
    return true;
  };

  const activatePromoVideoInteraction = (event) => {
    event.preventDefault();
    event.stopPropagation();

    if (state !== "promo-video" || isPromoVideoFullscreen()) {
      return;
    }

    setPromoVideoInteractionActive(true);
  };

  const handlePromoVideoFullscreenChange = () => {
    if (isPromoVideoFullscreen()) {
      promoVideoWasFullscreen = true;
      return;
    }

    if (promoVideoWasFullscreen || promoVideoResetPending) {
      promoVideoWasFullscreen = false;
      resetPromoVideoInteraction();
    }
  };

  const cleanupPromoVideoInteraction = () => {
    promoVideoInteractionIsActive = false;
    promoVideoResetPending = false;
    promoVideoWasFullscreen = false;
    promoVideoMedia?.removeAttribute(
      PROMO_VIDEO_INTERACTION_ACTIVE_ATTRIBUTE,
    );

    if (promoVideoActivation instanceof HTMLButtonElement) {
      promoVideoActivation.hidden = true;
    }

    if (!isPromoVideoFullscreen()) {
      restorePromoVideoIframeAccessibility();
    }
  };

  const setPromoVideoSceneInert = (shouldBeInert) => {
    if (!promoVideoRoot) {
      return;
    }

    if (shouldBeInert) {
      blurFocusWithin([promoVideoRoot]);
    }

    promoVideoRoot.inert = shouldBeInert;
  };

  const captureFaqPromoInteractionOwnership = () => {
    if (faqPromoOwnsInteraction || !hasFaqPromoHooks()) {
      return;
    }

    faqPromoOriginalFaqInert = faqRoot.inert;
    faqPromoOriginalPromoInert = promoVideoRoot.inert;
    faqPromoOriginalFaqPointerEvents = faqRoot.style.pointerEvents;
    faqPromoOriginalPromoPointerEvents =
      promoVideoRoot.style.pointerEvents;
    faqPromoOwnsInteraction = true;
  };

  const restoreFaqPromoInteractionOwnership = () => {
    if (!faqPromoOwnsInteraction || !hasFaqPromoHooks()) {
      return;
    }

    faqRoot.inert = faqPromoOriginalFaqInert;
    promoVideoRoot.inert = faqPromoOriginalPromoInert;
    faqRoot.style.pointerEvents = faqPromoOriginalFaqPointerEvents;
    promoVideoRoot.style.pointerEvents =
      faqPromoOriginalPromoPointerEvents;
    faqPromoOriginalFaqInert = undefined;
    faqPromoOriginalPromoInert = undefined;
    faqPromoOriginalFaqPointerEvents = undefined;
    faqPromoOriginalPromoPointerEvents = undefined;
    faqPromoOwnsInteraction = false;
  };

  const setFaqPromoTransitionInteraction = () => {
    setFaqSceneInert(true);
    setPromoVideoSceneInert(true);
    faqRoot.style.removeProperty("pointer-events");
    promoVideoRoot.style.removeProperty("pointer-events");
  };

  const capturePromoContactInteractionOwnership = () => {
    if (promoContactOwnsInteraction || !hasPromoContactHooks()) {
      return;
    }

    promoContactOriginalPromoInert = promoVideoRoot.inert;
    promoContactOriginalContactInert = contactRoot.inert;
    promoContactOriginalPromoPointerEvents =
      promoVideoRoot.style.pointerEvents;
    promoContactOriginalContactPointerEvents =
      contactRoot.style.pointerEvents;
    promoContactOwnsInteraction = true;
  };

  const restorePromoContactInteractionOwnership = () => {
    if (!promoContactOwnsInteraction || !hasPromoContactHooks()) {
      return;
    }

    promoVideoRoot.inert = promoContactOriginalPromoInert;
    contactRoot.inert = promoContactOriginalContactInert;
    promoVideoRoot.style.pointerEvents =
      promoContactOriginalPromoPointerEvents;
    contactRoot.style.pointerEvents =
      promoContactOriginalContactPointerEvents;
    promoContactOriginalPromoInert = undefined;
    promoContactOriginalContactInert = undefined;
    promoContactOriginalPromoPointerEvents = undefined;
    promoContactOriginalContactPointerEvents = undefined;
    promoContactOwnsInteraction = false;
  };

  const setPromoContactTransitionInteraction = () => {
    setFaqSceneInert(true);
    setPromoVideoSceneInert(true);
    setContactSceneInert(true);
    faqRoot.style.removeProperty("pointer-events");
    promoVideoRoot.style.removeProperty("pointer-events");
    contactRoot.style.removeProperty("pointer-events");
  };

  const setLateSceneTransitionInteraction = () => {
    resetPromoVideoInteraction();
    setPromoContactTransitionInteraction();
  };

  const setContactSceneInert = (shouldBeInert) => {
    if (!contactRoot) {
      return;
    }

    if (shouldBeInert) {
      blurFocusWithin([contactRoot]);
    }

    contactRoot.inert = shouldBeInert;
  };

  const captureFaqContactInertOwnership = () => {
    if (faqContactOwnsInert) {
      return;
    }

    faqContactOriginalInert = contactRoot.inert;
    blurFocusWithin([contactRoot]);
    contactRoot.inert = true;
    faqContactOwnsInert = true;
  };

  const restoreFaqContactInertOwnership = () => {
    if (!faqContactOwnsInert) {
      return;
    }

    contactRoot.inert = faqContactOriginalInert;
    faqContactOriginalInert = undefined;
    faqContactOwnsInert = false;
  };

  const setFaqSceneInteractive = (shouldBeInteractive) => {
    if (!faqRoot) {
      return;
    }

    if (shouldBeInteractive) {
      faqRoot.style.pointerEvents = "auto";
      return;
    }

    faqRoot.style.removeProperty("pointer-events");
  };

  const setContactSceneInteractive = (shouldBeInteractive) => {
    if (!contactRoot) {
      return;
    }

    if (shouldBeInteractive) {
      contactRoot.style.pointerEvents = "auto";
      return;
    }

    contactRoot.style.removeProperty("pointer-events");
  };

  const releaseTransitionScrollLock = () => {
    transitionScrollY = undefined;
    isCorrectingScroll = false;
    cancelAnimationFrame(scrollCorrectionFrame);
    scrollCorrectionFrame = undefined;
  };

  const cancelPendingExperienceReconciliation = () => {
    cancelAnimationFrame(reconciliationFrame);
    cancelAnimationFrame(restoredScrollFrame);
    reconciliationFrame = undefined;
    restoredScrollFrame = undefined;
    pendingRestoredReconciliationOptions = undefined;
    pendingRequestedScene = undefined;
    pendingSettleTransition = false;
    pendingCompactResizeSettlement = false;
    pendingTopPolicy = "preserve";
  };

  const restoreTransitionInputOwnership = (target = "intent") => {
    if (target === "blocking") {
      missionIntentObserver.disable();
      blockingObserver.enable();
      return;
    }

    blockingObserver.disable();
    missionIntentObserver.enable();
  };

  const clearCompactGestureGate = ({ restoreOwnership = false } = {}) => {
    const gateWasActive = compactGestureGateIsActive;

    compactGestureGateIsActive = false;
    compactGestureTransitionSettled = false;
    compactGestureEnded = true;
    compactGestureBlockerReceivedInput = false;
    compactGestureInitiatingObserver = undefined;
    compactGestureReleaseTarget = "intent";

    if (!restoreOwnership || !gateWasActive) {
      return;
    }

    restoreTransitionInputOwnership(
      state === "hero" || isTransitioning() ? "blocking" : "intent",
    );
  };

  const releaseCompactGestureGateIfReady = () => {
    if (
      !compactGestureGateIsActive ||
      !compactGestureTransitionSettled ||
      !compactGestureEnded
    ) {
      return;
    }

    const releaseTarget = compactGestureReleaseTarget;
    clearCompactGestureGate();
    restoreTransitionInputOwnership(releaseTarget);
  };

  const beginCompactGestureGate = (intentObserver) => {
    const inputType = intentObserver?.event?.type ?? "";

    if (
      !isCompactMissionViewport() ||
      !/^(wheel|touch|pointer)/.test(inputType)
    ) {
      if (!inputType) {
        clearCompactGestureGate();
      }

      return;
    }

    compactGestureGateIsActive = true;
    compactGestureTransitionSettled = false;
    compactGestureEnded = false;
    compactGestureBlockerReceivedInput = false;
    compactGestureInitiatingObserver = intentObserver;
    compactGestureReleaseTarget = "intent";
  };

  const acquireTransitionScrollLock = (
    intentObserver,
    { inputOwnershipAlreadyBlocked = false } = {},
  ) => {
    const inputEvent = intentObserver?.event;

    if (!isCompactMissionPortraitViewport()) {
      transitionScrollY = window.scrollY;

      if (inputOwnershipAlreadyBlocked) {
        return;
      }

      if (inputEvent?.cancelable) {
        inputEvent.preventDefault();
      }

      missionIntentObserver.disable();
      blockingObserver.enable(
        inputEvent && /^(touch|pointer)/.test(inputEvent.type)
          ? inputEvent
          : undefined,
      );
      return;
    }

    if (inputEvent?.cancelable) {
      inputEvent.preventDefault();
    }

    missionIntentObserver.disable();
    blockingObserver.enable(
      inputEvent && /^(touch|pointer)/.test(inputEvent.type)
        ? inputEvent
        : undefined,
    );

    const expectedBoundary = resolveExpectedCompactScrollBoundary();

    if (!Number.isFinite(expectedBoundary)) {
      transitionScrollY = undefined;
      return;
    }

    if (
      Math.abs(window.scrollY - expectedBoundary) > RESTORED_SCROLL_THRESHOLD
    ) {
      window.scrollTo({
        top: expectedBoundary,
        left: window.scrollX,
        behavior: "auto",
      });
    }

    transitionScrollY = expectedBoundary;
  };

  const settleCompactGestureGate = (releaseTarget = "intent") => {
    if (!compactGestureGateIsActive) {
      restoreTransitionInputOwnership(releaseTarget);
      return;
    }

    compactGestureTransitionSettled = true;
    compactGestureReleaseTarget = releaseTarget;
    releaseCompactGestureGateIfReady();
  };

  const markCompactGestureEnded = () => {
    if (!compactGestureGateIsActive) {
      return;
    }

    compactGestureEnded = true;
    releaseCompactGestureGateIfReady();
  };

  const markCompactBlockingGestureInput = () => {
    if (compactGestureGateIsActive) {
      compactGestureBlockerReceivedInput = true;
      compactGestureEnded = false;
    }
  };

  const handleCompactIntentGestureStop = () => {
    if (
      compactGestureInitiatingObserver === missionIntentObserver &&
      !compactGestureBlockerReceivedInput
    ) {
      markCompactGestureEnded();
    }
  };

  const handleCompactBlockingGestureStop = () => {
    if (
      compactGestureInitiatingObserver === blockingObserver ||
      compactGestureBlockerReceivedInput
    ) {
      markCompactGestureEnded();
    }
  };

  const invalidateProfileRotationRequest = () => {
    profileRotationRequestId += 1;
  };

  const invalidateProfileRotation2Request = () => {
    profileRotation2RequestId += 1;
  };

  const invalidateProfileRotation3Request = () => {
    profileRotation3RequestId += 1;
  };

  const invalidateProfileTrustedRequest = () => {
    profileTrustedRequestId += 1;
  };

  const invalidateTrustedFaqRequest = () => {
    trustedFaqRequestId += 1;
    activeTrustedFaqRequestId = undefined;
  };

  const invalidateFaqContactRequest = () => {
    faqContactRequestId += 1;
    activeFaqContactRequestId = undefined;
  };

  const resetFaqContactToFaqEndpoint = ({
    invalidateRequest = true,
  } = {}) => {
    if (invalidateRequest) {
      invalidateFaqContactRequest();
    }

    if (faqContactTimeline && hasFaqContactHooks()) {
      faqContactTimeline.progress(0, true).pause();
      gsap.set(faqRoot, { opacity: 1 });
      gsap.set(contactRoot, { opacity: 0, visibility: "hidden" });
      gsap.set(contactMotion, { yPercent: 100, y: 2 });
      gsap.set(contactTitleMotion, {
        x: 0,
        y: 0,
        xPercent: 28,
        scale: 1,
        rotation: 0,
      });
      faqContactIsPrepared = true;
    }

    restoreFaqContactInertOwnership();
    setContactSceneInert(true);
    setContactSceneInteractive(false);

    return Boolean(faqContactTimeline && hasFaqContactHooks());
  };

  const restoreTrustedFaqTrustedEndpoint = () => {
    invalidateTrustedFaqRequest();
    invalidateFaqContactRequest();
    restorePromoContactInteractionOwnership();
    restoreFaqPromoInteractionOwnership();

    if (promoContactTimeline && hasPromoContactHooks()) {
      promoContactIsPrepared = true;
      setPromoContactProgressZero();
    }

    if (faqPromoTimeline && hasFaqPromoHooks()) {
      faqPromoIsPrepared = true;
      setFaqPromoProgressZero();
    }

    resetFaqContactToFaqEndpoint();

    if (trustedFaqTimeline) {
      trustedFaqTimeline.pause();
      trustedFaqTimeline.progress(0, true).pause();
    }

    if (trustedRoot) {
      gsap.set(trustedRoot, { opacity: 1 });
    }

    if (faqRoot) {
      gsap.set(faqRoot, { opacity: 0, visibility: "hidden" });
    }

    setFaqSceneInteractive(false);
    setFaqSceneInert(true);
  };

  const restoreProfileTrustedProfileOwnership = () => {
    invalidateProfileTrustedRequest();
    restoreTrustedFaqTrustedEndpoint();

    if (
      profileTrustedTimeline &&
      (profileTrustedIsPrepared ||
        profileTrustedTimeline.progress() > 0 ||
        state === "trusted" ||
        state === "transitioning-profile-trusted-forward" ||
        state === "transitioning-trusted-profile-reverse" ||
        state === "transitioning-trusted-faq-forward" ||
        state === "faq" ||
        state === "transitioning-faq-trusted-reverse" ||
        state === "transitioning-faq-promo-video-forward" ||
        state === "promo-video" ||
        state === "transitioning-promo-video-faq-reverse" ||
        state === "transitioning-promo-video-contact-forward" ||
        state === "transitioning-contact-promo-video-reverse" ||
        state === "transitioning-faq-contact-forward" ||
        state === "contact" ||
        state === "transitioning-contact-faq-reverse")
    ) {
      restoreProfileTrustedStartEndpoint();
    }

    setTrustedSceneInert(true);
  };

  const setHeroState = () => {
    invalidateProfileRotationRequest();
    invalidateProfileRotation2Request();
    invalidateProfileRotation3Request();
    restoreProfileTrustedProfileOwnership();
    state = "hero";
    releaseTransitionScrollLock();
    heroMissionTimeline.progress(0, true).pause();
    missionProfileTimeline.progress(0, true).pause();
    const didRestorePhone = restoreProfilePhonePortal({ progress: 0 });
    const didRestoreStore = restoreProfileStorePortal({ progress: 0 });
    if (didRestorePhone && didRestoreStore) {
      clearCompactMissionGridRowsLockIfPortalsRestored();
    }
    profileRotationTimeline?.progress(0, true).pause();
    profileRotation2Timeline?.progress(0, true).pause();
    profileRotation3Timeline?.progress(0, true).pause();
    profileRotation2GeometryCache = undefined;
    profileRotation2IsPrepared = false;
    profileRotation3GeometryCache = undefined;
    profileRotation3IsPrepared = false;
    setElementsInert(missionOnlyElements, false);
    setElementsInert([profileView], true);
    setMissionSceneInert(true);
    setScrollToTopVisible(false);
    settleCompactGestureGate("blocking");
  };

  const returnToCompletedHero = () => {
    if (state === "initializing" || state === "hero") {
      return;
    }

    restoreTransitionInputOwnership("blocking");
    clearCompactGestureGate();
    cancelPendingExperienceReconciliation();
    resetPromoVideoInteraction();
    setHeroState();
    correctScrollToBoundary(clampScrollBoundary(getExperienceStartY()));
    focusCompletedHero();
  };

  const handleScrollToTop = () => {
    returnToCompletedHero();
  };

  const setMissionState = () => {
    invalidateProfileRotationRequest();
    invalidateProfileRotation2Request();
    invalidateProfileRotation3Request();
    restoreProfileTrustedProfileOwnership();
    state = "mission";
    releaseTransitionScrollLock();
    heroMissionTimeline.progress(1, true).pause();
    missionProfileTimeline.progress(0, true).pause();
    const didRestorePhone = restoreProfilePhonePortal({ progress: 0 });
    const didRestoreStore = restoreProfileStorePortal({ progress: 0 });
    if (didRestorePhone && didRestoreStore) {
      clearCompactMissionGridRowsLockIfPortalsRestored();
    }
    profileRotationTimeline?.progress(0, true).pause();
    profileRotation2Timeline?.progress(0, true).pause();
    profileRotation3Timeline?.progress(0, true).pause();
    profileRotation2GeometryCache = undefined;
    profileRotation2IsPrepared = false;
    profileRotation3GeometryCache = undefined;
    profileRotation3IsPrepared = false;
    setMissionSceneInert(false);
    setElementsInert(missionOnlyElements, false);
    setElementsInert([profileView], true);
    setScrollToTopVisible(true);
    settleCompactGestureGate();
  };

  const settleMissionProfileTimelineReverse = () => {
    restoreCompactMissionTop();
    setMissionState();
  };

  const setProfileState = () => {
    invalidateProfileRotationRequest();
    invalidateProfileRotation2Request();
    invalidateProfileRotation3Request();
    restoreProfileTrustedProfileOwnership();
    state = "profile";
    releaseTransitionScrollLock();
    heroMissionTimeline.progress(1, true).pause();
    missionProfileTimeline.progress(1, true).pause();
    ensureProfilePhonePortalEndpoint();
    ensureProfileStorePortalEndpoint();
    profileRotationTimeline?.progress(0, true).pause();
    profileRotation2Timeline?.progress(0, true).pause();
    profileRotation3Timeline?.progress(0, true).pause();
    profileRotation2GeometryCache = undefined;
    profileRotation2IsPrepared = false;
    profileRotation3GeometryCache = undefined;
    profileRotation3IsPrepared = false;
    setMissionSceneInert(false);
    setElementsInert(missionOnlyElements, true);
    profileView.inert = false;
    setScrollToTopVisible(true);
    settleCompactGestureGate();
  };

  const setProfileRotatedState = () => {
    invalidateProfileRotationRequest();
    invalidateProfileRotation2Request();
    invalidateProfileRotation3Request();
    restoreProfileTrustedProfileOwnership();
    state = "profile-rotated";
    releaseTransitionScrollLock();
    heroMissionTimeline.progress(1, true).pause();
    missionProfileTimeline.progress(1, true).pause();
    ensureProfilePhonePortalEndpoint();
    ensureProfileStorePortalEndpoint();
    profileRotationTimeline.progress(1, true).pause();
    profileRotation2Timeline?.progress(0, true).pause();
    profileRotation3Timeline?.progress(0, true).pause();
    profileRotation3GeometryCache = undefined;
    profileRotation3IsPrepared = false;
    setMissionSceneInert(false);
    setElementsInert(missionOnlyElements, true);
    profileView.inert = false;
    settleCompactGestureGate();
  };

  const setProfileRotated2State = () => {
    invalidateProfileRotationRequest();
    invalidateProfileRotation2Request();
    invalidateProfileRotation3Request();
    restoreProfileTrustedProfileOwnership();
    state = "profile-rotated-2";
    releaseTransitionScrollLock();
    heroMissionTimeline.progress(1, true).pause();
    missionProfileTimeline.progress(1, true).pause();
    ensureProfilePhonePortalEndpoint();
    ensureProfileStorePortalEndpoint();
    profileRotationTimeline.progress(1, true).pause();
    profileRotation2Timeline.progress(1, true).pause();
    profileRotation3Timeline?.progress(0, true).pause();
    setMissionSceneInert(false);
    setElementsInert(missionOnlyElements, true);
    profileView.inert = false;
    settleCompactGestureGate();
  };

  const setProfileRotated3State = () => {
    invalidateProfileRotationRequest();
    invalidateProfileRotation2Request();
    invalidateProfileRotation3Request();
    restoreProfileTrustedProfileOwnership();
    state = "profile-rotated-3";
    releaseTransitionScrollLock();
    heroMissionTimeline.progress(1, true).pause();
    missionProfileTimeline.progress(1, true).pause();
    ensureProfilePhonePortalEndpoint();
    ensureProfileStorePortalEndpoint();
    profileRotationTimeline.progress(1, true).pause();
    profileRotation2Timeline.progress(1, true).pause();
    profileRotation3Timeline.progress(1, true).pause();
    setMissionSceneInert(false);
    setElementsInert(missionOnlyElements, true);
    profileView.inert = false;
    settleCompactGestureGate();
  };

  const setTrustedState = () => {
    invalidateProfileTrustedRequest();
    restoreTrustedFaqTrustedEndpoint();
    state = "trusted";
    releaseTransitionScrollLock();
    heroMissionTimeline.progress(1, true).pause();
    missionProfileTimeline.progress(1, true).pause();
    setProfilePhonePortalLayer(false);
    setProfileStorePortalInteraction(false, false);
    profileRotationTimeline.progress(1, true).pause();
    profileRotation2Timeline.progress(1, true).pause();
    profileRotation3Timeline.progress(1, true).pause();
    profileTrustedTimeline.progress(1, true).pause();
    setMissionSceneInert(true);
    setTrustedSceneInert(false);
    setFaqSceneInert(true);
    setFaqSceneInteractive(false);
    settleCompactGestureGate();
  };

  const setFaqState = () => {
    if (
      !trustedFaqTimeline ||
      !faqPromoTimeline ||
      !promoContactTimeline ||
      !faqContactTimeline ||
      !hasPromoProductionHooks() ||
      !hasFaqContactHooks()
    ) {
      setTrustedState();
      return;
    }

    invalidateProfileTrustedRequest();
    invalidateTrustedFaqRequest();
    invalidateFaqContactRequest();
    state = "faq";
    releaseTransitionScrollLock();
    heroMissionTimeline.progress(1, true).pause();
    missionProfileTimeline.progress(1, true).pause();
    profileRotationTimeline.progress(1, true).pause();
    profileRotation2Timeline.progress(1, true).pause();
    profileRotation3Timeline.progress(1, true).pause();
    profileTrustedTimeline.progress(1, true).pause();
    trustedFaqTimeline.progress(1, true).pause();
    restorePromoContactInteractionOwnership();
    restoreFaqPromoInteractionOwnership();
    promoContactIsPrepared = true;
    setPromoContactProgressZero();
    faqPromoIsPrepared = true;
    setFaqPromoProgressZero();
    resetFaqContactToFaqEndpoint();
    setMissionSceneInert(true);
    setTrustedSceneInert(true);
    setFaqSceneInert(false);
    setFaqSceneInteractive(true);
    settleCompactGestureGate();
  };

  const setPromoVideoState = () => {
    if (
      !trustedFaqTimeline ||
      !faqPromoTimeline ||
      !promoContactTimeline ||
      !faqContactTimeline ||
      !hasPromoProductionHooks() ||
      !hasFaqContactHooks()
    ) {
      setFaqState();
      return;
    }

    invalidateProfileTrustedRequest();
    invalidateTrustedFaqRequest();
    invalidateFaqContactRequest();
    resetPromoVideoInteraction();
    state = "promo-video";
    releaseTransitionScrollLock();
    heroMissionTimeline.progress(1, true).pause();
    missionProfileTimeline.progress(1, true).pause();
    profileRotationTimeline.progress(1, true).pause();
    profileRotation2Timeline.progress(1, true).pause();
    profileRotation3Timeline.progress(1, true).pause();
    profileTrustedTimeline.progress(1, true).pause();
    trustedFaqTimeline.progress(1, true).pause();
    restorePromoContactInteractionOwnership();
    restoreFaqPromoInteractionOwnership();
    faqPromoIsPrepared = true;
    setFaqPromoProgressOne();
    promoContactIsPrepared = true;
    setPromoContactProgressZero();
    resetFaqContactToFaqEndpoint();
    gsap.set(faqRoot, { opacity: 0, visibility: "hidden" });
    setMissionSceneInert(true);
    setTrustedSceneInert(true);
    setFaqSceneInert(true);
    setFaqSceneInteractive(false);
    setPromoVideoSceneInert(false);
    promoVideoRoot.style.pointerEvents = "auto";
    setContactSceneInert(true);
    setContactSceneInteractive(false);
    settleCompactGestureGate();
  };

  const setContactState = () => {
    if (
      !faqPromoTimeline ||
      !promoContactTimeline ||
      !faqContactTimeline ||
      !hasPromoProductionHooks() ||
      !hasFaqContactHooks()
    ) {
      setFaqState();
      return;
    }

    invalidateProfileTrustedRequest();
    invalidateTrustedFaqRequest();
    invalidateFaqContactRequest();
    state = "contact";
    releaseTransitionScrollLock();
    heroMissionTimeline.progress(1, true).pause();
    missionProfileTimeline.progress(1, true).pause();
    profileRotationTimeline.progress(1, true).pause();
    profileRotation2Timeline.progress(1, true).pause();
    profileRotation3Timeline.progress(1, true).pause();
    profileTrustedTimeline.progress(1, true).pause();
    trustedFaqTimeline.progress(1, true).pause();
    restorePromoContactInteractionOwnership();
    restoreFaqPromoInteractionOwnership();
    resetFaqContactToFaqEndpoint({ invalidateRequest: false });
    faqPromoIsPrepared = true;
    setFaqPromoProgressOne();
    promoContactIsPrepared = true;
    setPromoContactProgressOne();
    gsap.set(faqRoot, { opacity: 0, visibility: "hidden" });
    faqContactIsPrepared = true;
    restoreFaqContactInertOwnership();
    setMissionSceneInert(true);
    setTrustedSceneInert(true);
    setFaqSceneInert(true);
    setFaqSceneInteractive(false);
    setContactSceneInert(false);
    setContactSceneInteractive(true);
    settleCompactGestureGate();
  };

  const reassertProfileTrustedAccessibility = () => {
    const trustedOwnsAccessibility =
      state === "trusted" ||
      state === "transitioning-trusted-profile-reverse" ||
      state === "transitioning-trusted-faq-forward";
    const faqOwnsAccessibility = state === "faq";
    const promoOwnsAccessibility = state === "promo-video";
    const contactOwnsAccessibility = state === "contact";
    const lateSceneOwnsAccessibility =
      trustedOwnsAccessibility ||
      faqOwnsAccessibility ||
      promoOwnsAccessibility ||
      contactOwnsAccessibility ||
      state === "transitioning-faq-trusted-reverse" ||
      state === "transitioning-faq-promo-video-forward" ||
      state === "transitioning-promo-video-faq-reverse" ||
      state === "transitioning-promo-video-contact-forward" ||
      state === "transitioning-contact-promo-video-reverse";

    setMissionSceneInert(lateSceneOwnsAccessibility);
    setTrustedSceneInert(!trustedOwnsAccessibility);
    setFaqSceneInert(!faqOwnsAccessibility);
    setFaqSceneInteractive(state === "faq");
    setPromoVideoSceneInert(!promoOwnsAccessibility);

    if (promoOwnsAccessibility) {
      promoVideoRoot.style.pointerEvents = "auto";
    } else {
      promoVideoRoot.style.removeProperty("pointer-events");
    }

    setContactSceneInert(!contactOwnsAccessibility);
    setContactSceneInteractive(contactOwnsAccessibility);
  };

  const startForwardTransition = (intentObserver) => {
    if (state !== "hero") {
      return;
    }

    beginCompactGestureGate(intentObserver);
    state = "transitioning-hero-mission-forward";
    setScrollToTopVisible(true);
    acquireTransitionScrollLock(intentObserver, {
      inputOwnershipAlreadyBlocked: true,
    });
    heroMissionTimeline.play(0);
  };

  const isAtMissionTop = () =>
    experience.getBoundingClientRect().top >= -RESTORED_SCROLL_THRESHOLD;

  const startReverseTransition = (intentObserver) => {
    if (state !== "mission" || !isAtMissionTop()) {
      return;
    }

    beginCompactGestureGate(intentObserver);
    state = "transitioning-hero-mission-reverse";
    acquireTransitionScrollLock(intentObserver);
    setMissionSceneInert(true);
    heroMissionTimeline.reverse();
  };

  const startMissionProfileTransition = (intentObserver) => {
    if (state !== "mission" || !isAtMissionForwardBoundary()) {
      return;
    }

    if (!alignCompactMissionToForwardBoundary()) {
      return;
    }

    const isCompact = isCompactMissionViewport();

    if (isCompact && !lockCompactMissionGridRows()) {
      return;
    }

    if (
      isCompact &&
      !prepareProfilePhonePortal(0)
    ) {
      restoreProfilePhonePortal({ progress: 0 });
      restoreProfileStorePortal({ progress: 0 });
      clearCompactMissionGridRowsLockIfPortalsRestored();
      return;
    }

    if (
      isCompact &&
      !prepareProfileStorePortal(0)
    ) {
      restoreProfilePhonePortal({ progress: 0 });
      restoreProfileStorePortal({ progress: 0 });
      clearCompactMissionGridRowsLockIfPortalsRestored();
      return;
    }

    beginCompactGestureGate(intentObserver);
    state = "transitioning-mission-profile-forward";
    acquireTransitionScrollLock(intentObserver);
    missionProfileTimeline.play(0);
  };

  const lockProfileRotationTransition = (intentObserver) => {
    beginCompactGestureGate(intentObserver);
    acquireTransitionScrollLock(intentObserver);
    setProfileStorePortalInteraction(false);
  };

  const startProfileRotationForward = async (intentObserver) => {
    if (state !== "profile" || !profileRotationTimeline) {
      return false;
    }

    state = "transitioning-profile-rotation-forward";
    lockProfileRotationTransition(intentObserver);
    const requestId = ++profileRotationRequestId;
    const imagesAreReady = await ensureProfileRotationImagesReady();

    if (
      requestId !== profileRotationRequestId ||
      state !== "transitioning-profile-rotation-forward"
    ) {
      return false;
    }

    if (!imagesAreReady) {
      restoreProfileRotationProfileEndpoint();
      setProfileState();
      return false;
    }

    try {
      if (!profileRotationIsPrepared) {
        prepareProfileRotationGeometry();
      }

      if (
        requestId !== profileRotationRequestId ||
        state !== "transitioning-profile-rotation-forward"
      ) {
        return false;
      }

      profileRotationTimeline.play(0);
      return true;
    } catch (error) {
      reportProfileRotationError(error);
      restoreProfileRotationProfileEndpoint();
      setProfileState();
      return false;
    }
  };

  const startProfileRotationReverse = (intentObserver) => {
    if (
      state !== "profile-rotated" ||
      !profileRotationTimeline ||
      profileRotation2Timeline?.isActive() ||
      (profileRotation2Timeline?.progress() ?? 0) !== 0
    ) {
      return false;
    }

    invalidateProfileRotationRequest();
    state = "transitioning-profile-rotation-reverse";
    lockProfileRotationTransition(intentObserver);
    profileRotationTimeline.reverse();
    return true;
  };

  const startProfileRotation2Forward = async (intentObserver) => {
    if (
      state !== "profile-rotated" ||
      !profileRotation2Timeline ||
      profileRotationTimeline.progress() !== 1 ||
      profileRotation2Timeline.progress() !== 0
    ) {
      return false;
    }

    state = "transitioning-profile-rotation-2-forward";
    lockProfileRotationTransition(intentObserver);
    const requestId = ++profileRotation2RequestId;
    const imagesAreReady = await ensureProfileRotationImagesReady();

    if (
      requestId !== profileRotation2RequestId ||
      state !== "transitioning-profile-rotation-2-forward"
    ) {
      return false;
    }

    if (!imagesAreReady) {
      restoreProfileRotation2StartEndpoint();
      profileRotationTimeline.progress(1, true).pause();
      setProfileRotatedState();
      return false;
    }

    try {
      if (!profileRotation2IsPrepared) {
        prepareProfileRotation2Geometry();
      }

      if (
        requestId !== profileRotation2RequestId ||
        state !== "transitioning-profile-rotation-2-forward"
      ) {
        return false;
      }

      profileRotation2Timeline.play(0);
      return true;
    } catch (error) {
      reportProfileRotationError(error);
      restoreProfileRotation2StartEndpoint();
      profileRotationTimeline.progress(1, true).pause();
      setProfileRotatedState();
      return false;
    }
  };

  const startProfileRotation2Reverse = (intentObserver) => {
    if (
      state !== "profile-rotated-2" ||
      !profileRotation2Timeline ||
      profileRotationTimeline.progress() !== 1 ||
      profileRotation2Timeline.progress() !== 1 ||
      profileRotation3Timeline?.isActive() ||
      (profileRotation3Timeline?.progress() ?? 0) !== 0
    ) {
      return false;
    }

    invalidateProfileRotation2Request();
    state = "transitioning-profile-rotation-2-reverse";
    lockProfileRotationTransition(intentObserver);
    profileRotation2Timeline.reverse();
    return true;
  };

  const startProfileRotation3Forward = async (intentObserver) => {
    if (
      state !== "profile-rotated-2" ||
      !profileRotation3Timeline ||
      profileRotationTimeline.progress() !== 1 ||
      profileRotation2Timeline.progress() !== 1 ||
      profileRotation3Timeline.progress() !== 0 ||
      profileRotation3Timeline.isActive() ||
      heroMissionTimeline.isActive() ||
      missionProfileTimeline.isActive() ||
      profileRotationTimeline.isActive() ||
      profileRotation2Timeline.isActive()
    ) {
      return false;
    }

    state = "transitioning-profile-rotation-3-forward";
    lockProfileRotationTransition(intentObserver);
    const requestId = ++profileRotation3RequestId;
    const imagesAreReady = await ensureProfileRotationImagesReady();

    if (
      requestId !== profileRotation3RequestId ||
      state !== "transitioning-profile-rotation-3-forward"
    ) {
      return false;
    }

    if (!imagesAreReady) {
      restoreProfileRotation3StartEndpoint();
      profileRotationTimeline.progress(1, true).pause();
      profileRotation2Timeline.progress(1, true).pause();
      setProfileRotated2State();
      return false;
    }

    try {
      if (!profileRotation3IsPrepared) {
        prepareProfileRotation3Geometry();
      }

      if (
        requestId !== profileRotation3RequestId ||
        state !== "transitioning-profile-rotation-3-forward"
      ) {
        return false;
      }

      profileRotation3Timeline.play(0);
      return true;
    } catch (error) {
      reportProfileRotationError(error);
      restoreProfileRotation3StartEndpoint();
      profileRotationTimeline.progress(1, true).pause();
      profileRotation2Timeline.progress(1, true).pause();
      setProfileRotated2State();
      return false;
    }
  };

  const startProfileRotation3Reverse = (intentObserver) => {
    if (
      state !== "profile-rotated-3" ||
      !profileRotation3Timeline ||
      profileRotationTimeline.progress() !== 1 ||
      profileRotation2Timeline.progress() !== 1 ||
      profileRotation3Timeline.progress() !== 1 ||
      profileRotation3Timeline.isActive() ||
      heroMissionTimeline.isActive() ||
      missionProfileTimeline.isActive() ||
      profileRotationTimeline.isActive() ||
      profileRotation2Timeline.isActive()
    ) {
      return false;
    }

    invalidateProfileRotation3Request();
    state = "transitioning-profile-rotation-3-reverse";
    lockProfileRotationTransition(intentObserver);
    profileRotation3Timeline.reverse();
    return true;
  };

  const rollbackProfileTrustedForward = () => {
    restoreProfileTrustedStartEndpoint();
    setProfileRotated3State();
  };

  const hasValidProfileTrustedForwardTransition = (requestId) =>
    requestId === profileTrustedRequestId &&
    state === "transitioning-profile-trusted-forward" &&
    hasProfileTrustedGeometryContext() &&
    profileTrustedTimeline?.progress() === 0 &&
    !profileTrustedTimeline.isActive();

  const startProfileTrustedForward = async (intentObserver) => {
    if (
      !profileTrustedTimeline ||
      !hasStableProfileTrustedStartEndpoint() ||
      profileTrustedTimeline.progress() !== 0 ||
      profileTrustedTimeline.isActive()
    ) {
      return false;
    }

    state = "transitioning-profile-trusted-forward";
    lockProfileRotationTransition(intentObserver);
    setProfilePhonePortalLayer(false);
    setProfileStorePortalInteraction(false, false);
    const requestId = ++profileTrustedRequestId;
    const imageIsReady = await ensureProfileTrustedImageReady();

    if (!hasValidProfileTrustedForwardTransition(requestId)) {
      return false;
    }

    if (!imageIsReady) {
      rollbackProfileTrustedForward();
      return false;
    }

    try {
      prepareProfileTrustedTimeline();

      if (!hasValidProfileTrustedForwardTransition(requestId)) {
        rollbackProfileTrustedForward();
        return false;
      }

      profileTrustedTimeline.play(0);
      return true;
    } catch (error) {
      reportProfileTrustedError(error);
      rollbackProfileTrustedForward();
      return false;
    }
  };

  const startProfileTrustedReverse = (intentObserver) => {
    if (
      state !== "trusted" ||
      !profileTrustedTimeline ||
      profileTrustedTimeline.progress() !== 1 ||
      profileTrustedTimeline.isActive() ||
      (trustedFaqTimeline &&
        (trustedFaqTimeline.progress() !== 0 ||
          trustedFaqTimeline.isActive()))
    ) {
      return false;
    }

    invalidateProfileTrustedRequest();
    state = "transitioning-trusted-profile-reverse";
    lockProfileRotationTransition(intentObserver);
    if (
      isCompactMissionViewport() &&
      !prepareProfilePhonePortal(1)
    ) {
      setTrustedState();
      return false;
    }
    setProfilePhonePortalLayer(false);
    setProfileStorePortalInteraction(false, false);
    profileTrustedTimeline.reverse();
    return true;
  };

  const rollbackTrustedFaqForward = () => {
    invalidateTrustedFaqRequest();

    if (trustedFaqTimeline) {
      trustedFaqTimeline.pause();
      trustedFaqTimeline.progress(0, true).pause();
    }

    setTrustedState();
  };

  const startTrustedFaqForward = (intentObserver) => {
    if (
      state !== "trusted" ||
      !trustedFaqTimeline ||
      !hasTrustedFaqHooks() ||
      !hasStableTrustedFaqContext() ||
      trustedFaqTimeline.progress() !== 0 ||
      trustedFaqTimeline.isActive()
    ) {
      return false;
    }

    try {
      prepareTrustedFaqTimeline();
    } catch (error) {
      reportTrustedFaqError(error);
      setTrustedState();
      return false;
    }

    const requestId = ++trustedFaqRequestId;
    activeTrustedFaqRequestId = requestId;
    state = "transitioning-trusted-faq-forward";
    lockProfileRotationTransition(intentObserver);
    setTrustedSceneInert(false);
    setFaqSceneInert(true);
    setFaqSceneInteractive(false);

    try {
      trustedFaqTimeline.play(0);
      return true;
    } catch (error) {
      reportTrustedFaqError(error);
      rollbackTrustedFaqForward();
      return false;
    }
  };

  const startTrustedFaqReverse = (intentObserver) => {
    if (
      state !== "faq" ||
      !trustedFaqTimeline ||
      trustedFaqTimeline.progress() !== 1 ||
      trustedFaqTimeline.isActive() ||
      !hasSettledProfileTrustedProfileEndpoint() ||
      profileTrustedTimeline?.progress() !== 1 ||
      profileTrustedTimeline.isActive() ||
      !hasValidFaqContactFaqEndpointForEarlierReverse()
    ) {
      return false;
    }

    const requestId = ++trustedFaqRequestId;
    activeTrustedFaqRequestId = requestId;
    state = "transitioning-faq-trusted-reverse";
    lockProfileRotationTransition(intentObserver);
    setFaqSceneInteractive(false);
    setFaqSceneInert(true);
    setTrustedSceneInert(true);

    try {
      trustedFaqTimeline.reverse();
      return true;
    } catch (error) {
      reportTrustedFaqError(error);

      if (trustedFaqTimeline.progress() === 1) {
        setFaqState();
      } else {
        trustedFaqTimeline.progress(0, true).pause();
        setTrustedState();
      }

      return false;
    }
  };

  const rollbackFaqPromoForward = () => {
    invalidateFaqContactRequest();
    faqPromoTimeline?.pause();
    setFaqState();
  };

  const rollbackFaqPromoReverse = () => {
    invalidateFaqContactRequest();
    faqPromoTimeline?.pause();
    setFaqState();
  };

  const rollbackPromoContactForward = () => {
    invalidateFaqContactRequest();
    promoContactTimeline?.pause();
    setPromoVideoState();
  };

  const rollbackPromoContactReverse = () => {
    invalidateFaqContactRequest();
    promoContactTimeline?.pause();
    setPromoVideoState();
  };

  const startFaqPromoForward = (intentObserver) => {
    if (
      state !== "faq" ||
      !hasPromoProductionHooks() ||
      activeFaqContactRequestId !== undefined
    ) {
      return false;
    }

    try {
      validateProductionFaqEndpoint();

      if (!prepareFaqPromoProductionTimeline()) {
        throw new Error("FAQ to Promo preparation failed.");
      }

      const requestId = ++faqContactRequestId;
      activeFaqContactRequestId = requestId;
      state = "transitioning-faq-promo-video-forward";
      setLateSceneTransitionInteraction();
      lockProfileRotationTransition(intentObserver);
      faqPromoTimeline.play(0);
      return true;
    } catch (error) {
      reportFaqPromoError(error);
      rollbackFaqPromoForward();
      return false;
    }
  };

  const startFaqPromoReverse = (intentObserver) => {
    if (
      state !== "promo-video" ||
      !hasPromoProductionHooks() ||
      activeFaqContactRequestId !== undefined
    ) {
      return false;
    }

    try {
      validateProductionPromoEndpoint();

      const requestId = ++faqContactRequestId;
      activeFaqContactRequestId = requestId;
      state = "transitioning-promo-video-faq-reverse";
      gsap.set(faqRoot, { visibility: "visible" });
      setLateSceneTransitionInteraction();
      lockProfileRotationTransition(intentObserver);
      faqPromoTimeline.reverse();
      return true;
    } catch (error) {
      reportFaqPromoError(error);
      rollbackFaqPromoReverse();
      return false;
    }
  };

  const startPromoContactForward = (intentObserver) => {
    if (
      state !== "promo-video" ||
      !hasPromoProductionHooks() ||
      activeFaqContactRequestId !== undefined
    ) {
      return false;
    }

    try {
      validateProductionPromoEndpoint();

      if (!preparePromoContactProductionTimeline()) {
        throw new Error("Promo to Contact preparation failed.");
      }

      const requestId = ++faqContactRequestId;
      activeFaqContactRequestId = requestId;
      state = "transitioning-promo-video-contact-forward";
      setLateSceneTransitionInteraction();
      lockProfileRotationTransition(intentObserver);
      promoContactTimeline.play(0);
      return true;
    } catch (error) {
      reportPromoContactError(error);
      rollbackPromoContactForward();
      return false;
    }
  };

  const startPromoContactReverse = (intentObserver) => {
    if (
      state !== "contact" ||
      !hasPromoProductionHooks() ||
      activeFaqContactRequestId !== undefined
    ) {
      return false;
    }

    try {
      validateProductionContactEndpoint();

      const requestId = ++faqContactRequestId;
      activeFaqContactRequestId = requestId;
      state = "transitioning-contact-promo-video-reverse";
      gsap.set(promoVideoRoot, { visibility: "visible" });
      setLateSceneTransitionInteraction();
      lockProfileRotationTransition(intentObserver);
      promoContactTimeline.reverse();
      return true;
    } catch (error) {
      reportPromoContactError(error);
      rollbackPromoContactReverse();
      return false;
    }
  };

  const consumeIntentEvent = (intentObserver) => {
    const inputEvent = intentObserver?.event;

    if (inputEvent?.cancelable) {
      inputEvent.preventDefault();
    }
  };

  const isProtectedContactGestureTarget = (intentObserver) => {
    const target = intentObserver?.event?.target;

    return (
      target instanceof Element &&
      contactForm?.contains(target) &&
      Boolean(target.closest(CONTACT_GESTURE_CONTROL_SELECTOR))
    );
  };

  const getCompactContactReverseGestureOwnership = (
    _intentObserver,
    target,
  ) => {
    if (!(target instanceof Element) || !contactForm?.contains(target)) {
      return "route";
    }

    const control = target.closest(CONTACT_GESTURE_CONTROL_SELECTOR);

    if (!control) {
      return "route";
    }

    if (control instanceof HTMLLabelElement) {
      return "route";
    }

    if (control instanceof HTMLTextAreaElement) {
      const isScrollable = control.scrollHeight > control.clientHeight;
      const isAtTop =
        control.scrollTop <= CONTACT_TEXTAREA_TOP_TOLERANCE;

      if (isScrollable && !isAtTop) {
        return "native";
      }

      return "route";
    }

    if (control instanceof HTMLInputElement) {
      return "route";
    }

    return "consume";
  };

  const isProtectedPromoGestureTarget = (intentObserver) => {
    const target = intentObserver?.event?.target;

    if (
      !(target instanceof Element) ||
      !promoVideoRoot?.contains(target)
    ) {
      return false;
    }

    if (promoVideoMedia?.contains(target)) {
      return promoVideoInteractionIsActive;
    }

    return Boolean(
      target.closest(
        `${EDITABLE_SELECTOR}, ${ACTIVATION_SELECTOR}, iframe, label`,
      ),
    );
  };

  let nativeScrollGestureOwner;
  const releaseNativeScrollGesture = (observer) => {
    if (!observer?.isPressed) {
      nativeScrollGestureOwner = undefined;
    }
    handleCompactIntentGestureStop();
  };

  const sceneNeedsNativeScroll = (intentObserver, direction, selector) => {
    const target = intentObserver?.event?.target;
    const scroller =
      target instanceof Element ? target.closest(selector) : null;
    if (!scroller || getComputedStyle(scroller).overflowY !== "auto") {
      return false;
    }
    // A swipe that starts by reading content belongs to that scroller until
    // release, even after reaching its edge. A fresh swipe can change scenes.
    if (nativeScrollGestureOwner === scroller) {
      return true;
    }
    const canScroll = direction > 0
      ? scroller.scrollTop + scroller.clientHeight < scroller.scrollHeight - 2
      : scroller.scrollTop > 2;
    if (canScroll) {
      nativeScrollGestureOwner = scroller;
    }
    return canScroll;
  };

  const routeForwardTransition = (intentObserver) => {
    if (state === "profile") {
      void startProfileRotationForward(intentObserver);
      return;
    }

    if (state === "profile-rotated") {
      void startProfileRotation2Forward(intentObserver);
      return;
    }

    if (state === "profile-rotated-2") {
      void startProfileRotation3Forward(intentObserver);
      return;
    }

    if (state === "profile-rotated-3") {
      void startProfileTrustedForward(intentObserver);
      return;
    }

    if (state === "trusted") {
      startTrustedFaqForward(intentObserver);
      return;
    }

    if (state === "faq") {
      if (sceneNeedsNativeScroll(intentObserver, 1, ".faq__inner")) {
        return;
      }
      startFaqPromoForward(intentObserver);
      return;
    }

    if (state === "promo-video") {
      if (isProtectedPromoGestureTarget(intentObserver)) {
        consumeIntentEvent(intentObserver);
        return;
      }

      startPromoContactForward(intentObserver);
      return;
    }

    if (state === "contact") {
      if (sceneNeedsNativeScroll(intentObserver, 1, ".contact__inner")) {
        return;
      }
      consumeIntentEvent(intentObserver);
      return;
    }

    startMissionProfileTransition(intentObserver);
  };

  const startProfileMissionTransition = (intentObserver) => {
    if (state !== "profile") {
      return;
    }

    beginCompactGestureGate(intentObserver);
    state = "transitioning-mission-profile-reverse";
    acquireTransitionScrollLock(intentObserver);
    setProfileStorePortalInteraction(false);
    missionProfileTimeline.reverse();
  };

  const routeReverseTransition = (intentObserver) => {
    if (state === "contact") {
      if (sceneNeedsNativeScroll(intentObserver, -1, ".contact__inner")) {
        return;
      }
      if (!isCompactMissionViewport()) {
        if (isProtectedContactGestureTarget(intentObserver)) {
          consumeIntentEvent(intentObserver);
          return;
        }

        startPromoContactReverse(intentObserver);
        return;
      }

      const inputEvent = intentObserver?.event;
      const gestureOwnership = getCompactContactReverseGestureOwnership(
        intentObserver,
        inputEvent?.target,
      );

      if (gestureOwnership === "native") {
        return;
      }

      if (gestureOwnership === "consume") {
        consumeIntentEvent(intentObserver);
        return;
      }

      startPromoContactReverse(intentObserver);
      return;
    }

    if (state === "promo-video") {
      if (isProtectedPromoGestureTarget(intentObserver)) {
        consumeIntentEvent(intentObserver);
        return;
      }

      startFaqPromoReverse(intentObserver);
      return;
    }

    if (state === "faq") {
      if (sceneNeedsNativeScroll(intentObserver, -1, ".faq__inner")) {
        return;
      }
      startTrustedFaqReverse(intentObserver);
      return;
    }

    if (state === "trusted") {
      startProfileTrustedReverse(intentObserver);
      return;
    }

    if (state === "profile-rotated-3") {
      startProfileRotation3Reverse(intentObserver);
      return;
    }

    if (state === "profile-rotated-2") {
      startProfileRotation2Reverse(intentObserver);
      return;
    }

    if (state === "profile-rotated") {
      startProfileRotationReverse(intentObserver);
      return;
    }

    if (state === "profile") {
      startProfileMissionTransition(intentObserver);
      return;
    }

    startReverseTransition(intentObserver);
  };

  const shouldPreserveControlKey = (event) => {
    if (!(event.target instanceof Element)) {
      return false;
    }

    if (event.target.closest(EDITABLE_SELECTOR)) {
      return true;
    }

    if (state === "contact" && contactForm?.contains(event.target)) {
      return true;
    }

    if (
      state === "promo-video" &&
      (document.activeElement === promoVideoIframe ||
        promoVideoMedia?.contains(event.target) ||
        (promoVideoRoot?.contains(event.target) &&
          Boolean(
            event.target.closest(
              `${EDITABLE_SELECTOR}, ${ACTIVATION_SELECTOR}, iframe, label`,
            ),
          )) ||
        ((event.ctrlKey || event.altKey || event.metaKey) &&
          promoVideoRoot?.contains(document.activeElement)))
    ) {
      return true;
    }

    return (
      event.key === " " && Boolean(event.target.closest(ACTIVATION_SELECTOR))
    );
  };

  const handleKeydown = (event) => {
    if (
      event.key === "Escape" &&
      state === "promo-video" &&
      promoVideoInteractionIsActive
    ) {
      if (isPromoVideoFullscreen()) {
        return;
      }

      event.preventDefault();

      if (resetPromoVideoInteraction()) {
        promoVideoActivation?.focus({ preventScroll: true });
      }

      return;
    }

    if (
      !BLOCKED_TRANSITION_KEYS.has(event.key) ||
      shouldPreserveControlKey(event)
    ) {
      return;
    }

    if (isTransitioning()) {
      event.preventDefault();
      return;
    }

    if (state === "hero" && FORWARD_KEYS.has(event.key) && !event.shiftKey) {
      event.preventDefault();
      startForwardTransition();
      return;
    }

    if (
      state === "mission" &&
      FORWARD_KEYS.has(event.key) &&
      !event.shiftKey &&
      isAtMissionForwardBoundary()
    ) {
      event.preventDefault();
      startMissionProfileTransition();
      return;
    }

    if (
      state === "profile" &&
      FORWARD_KEYS.has(event.key) &&
      !event.shiftKey
    ) {
      event.preventDefault();
      void startProfileRotationForward();
      return;
    }

    if (
      state === "profile-rotated" &&
      FORWARD_KEYS.has(event.key) &&
      !event.shiftKey
    ) {
      event.preventDefault();
      void startProfileRotation2Forward();
      return;
    }

    if (
      state === "profile-rotated-2" &&
      FORWARD_KEYS.has(event.key) &&
      !event.shiftKey
    ) {
      event.preventDefault();
      void startProfileRotation3Forward();
      return;
    }

    if (
      state === "profile-rotated-3" &&
      FORWARD_KEYS.has(event.key) &&
      !event.shiftKey
    ) {
      event.preventDefault();
      void startProfileTrustedForward();
      return;
    }

    if (
      state === "trusted" &&
      FORWARD_KEYS.has(event.key) &&
      !event.shiftKey
    ) {
      event.preventDefault();
      startTrustedFaqForward();
      return;
    }

    if (
      state === "faq" &&
      FORWARD_KEYS.has(event.key) &&
      !event.shiftKey
    ) {
      event.preventDefault();
      startFaqPromoForward();
      return;
    }

    if (
      state === "promo-video" &&
      FORWARD_KEYS.has(event.key) &&
      !event.shiftKey
    ) {
      event.preventDefault();
      startPromoContactForward();
      return;
    }

    if (
      state === "contact" &&
      FORWARD_KEYS.has(event.key) &&
      !event.shiftKey
    ) {
      event.preventDefault();
      return;
    }

    if (
      state === "contact" &&
      REVERSE_KEYS.has(event.key) &&
      (event.key !== " " || event.shiftKey)
    ) {
      event.preventDefault();
      startPromoContactReverse();
      return;
    }

    if (
      state === "promo-video" &&
      REVERSE_KEYS.has(event.key) &&
      (event.key !== " " || event.shiftKey)
    ) {
      event.preventDefault();
      startFaqPromoReverse();
      return;
    }

    if (
      state === "faq" &&
      REVERSE_KEYS.has(event.key) &&
      (event.key !== " " || event.shiftKey)
    ) {
      event.preventDefault();
      startTrustedFaqReverse();
      return;
    }

    if (
      state === "trusted" &&
      REVERSE_KEYS.has(event.key) &&
      (event.key !== " " || event.shiftKey)
    ) {
      event.preventDefault();
      startProfileTrustedReverse();
      return;
    }

    if (
      state === "profile-rotated-3" &&
      REVERSE_KEYS.has(event.key) &&
      (event.key !== " " || event.shiftKey)
    ) {
      event.preventDefault();
      startProfileRotation3Reverse();
      return;
    }

    if (
      state === "profile-rotated-2" &&
      REVERSE_KEYS.has(event.key) &&
      (event.key !== " " || event.shiftKey)
    ) {
      event.preventDefault();
      startProfileRotation2Reverse();
      return;
    }

    if (
      state === "profile-rotated" &&
      REVERSE_KEYS.has(event.key) &&
      (event.key !== " " || event.shiftKey)
    ) {
      event.preventDefault();
      startProfileRotationReverse();
      return;
    }

    if (
      state === "profile" &&
      REVERSE_KEYS.has(event.key) &&
      (event.key !== " " || event.shiftKey)
    ) {
      event.preventDefault();
      startProfileMissionTransition();
      return;
    }

    if (
      state === "mission" &&
      REVERSE_KEYS.has(event.key) &&
      (event.key !== " " || event.shiftKey) &&
      isAtMissionTop()
    ) {
      event.preventDefault();
      startReverseTransition();
    }
  };

  const getHashRequestedScene = () => {
    if (!window.location.hash || window.location.hash === "#") {
      return undefined;
    }

    let targetId;

    try {
      targetId = decodeURIComponent(window.location.hash.slice(1));
    } catch {
      return undefined;
    }

    const target = document.getElementById(targetId);

    if (target?.closest("[data-profile-view]")) {
      return "profile";
    }

    const targetScene = target
      ?.closest("[data-scene]")
      ?.getAttribute("data-scene");

    return targetScene === "hero" || targetScene === "mission"
      ? targetScene
      : undefined;
  };

  const correctScrollToBoundary = (scrollBoundary) => {
    if (
      !Number.isFinite(scrollBoundary) ||
      Math.abs(window.scrollY - scrollBoundary) <= RESTORED_SCROLL_THRESHOLD ||
      isCorrectingScroll
    ) {
      return false;
    }

    isCorrectingScroll = true;
    window.scrollTo({
      top: scrollBoundary,
      left: window.scrollX,
      behavior: "auto",
    });

    cancelAnimationFrame(scrollCorrectionFrame);
    scrollCorrectionFrame = requestAnimationFrame(() => {
      isCorrectingScroll = false;
      scrollCorrectionFrame = undefined;

      if (isTransitioning()) {
        scheduleScrollReconciliation();
      }
    });

    return true;
  };

  const correctTransitionScroll = () =>
    correctScrollToBoundary(transitionScrollY);

  const correctStableCompactScroll = () => {
    if (isTransitioning() || state === "initializing") {
      return false;
    }

    const activeElement = document.activeElement;
    const preservesContactInteraction =
      state === "contact" &&
      activeElement instanceof Element &&
      contactForm?.contains(activeElement) &&
      Boolean(activeElement.closest(CONTACT_GESTURE_CONTROL_SELECTOR));

    if (preservesContactInteraction) {
      return false;
    }

    return correctScrollToBoundary(resolveExpectedCompactScrollBoundary());
  };

  const settleProfileRotationForward = async () => {
    const requestId = ++profileRotationRequestId;
    const imagesAreReady = await ensureProfileRotationImagesReady();

    if (
      requestId !== profileRotationRequestId ||
      state !== "transitioning-profile-rotation-forward"
    ) {
      return;
    }

    if (!imagesAreReady) {
      restoreProfileRotationProfileEndpoint();
      setProfileState();
      return;
    }

    try {
      if (!profileRotationIsPrepared) {
        prepareProfileRotationGeometry();
      }

      if (
        requestId !== profileRotationRequestId ||
        state !== "transitioning-profile-rotation-forward"
      ) {
        return;
      }

      setProfileRotatedState();
    } catch (error) {
      reportProfileRotationError(error);
      restoreProfileRotationProfileEndpoint();
      setProfileState();
    }
  };

  const settleProfileRotation2Forward = async () => {
    const requestId = ++profileRotation2RequestId;
    const imagesAreReady = await ensureProfileRotationImagesReady();

    if (
      requestId !== profileRotation2RequestId ||
      state !== "transitioning-profile-rotation-2-forward"
    ) {
      return;
    }

    if (!imagesAreReady) {
      restoreProfileRotation2StartEndpoint();
      profileRotationTimeline.progress(1, true).pause();
      setProfileRotatedState();
      return;
    }

    try {
      if (!profileRotation2IsPrepared) {
        prepareProfileRotation2Geometry();
      }

      if (
        requestId !== profileRotation2RequestId ||
        state !== "transitioning-profile-rotation-2-forward"
      ) {
        return;
      }

      setProfileRotated2State();
    } catch (error) {
      reportProfileRotationError(error);
      restoreProfileRotation2StartEndpoint();
      profileRotationTimeline.progress(1, true).pause();
      setProfileRotatedState();
    }
  };

  const settleProfileRotation3Forward = async () => {
    const requestId = ++profileRotation3RequestId;
    const imagesAreReady = await ensureProfileRotationImagesReady();

    if (
      requestId !== profileRotation3RequestId ||
      state !== "transitioning-profile-rotation-3-forward"
    ) {
      return;
    }

    if (!imagesAreReady) {
      restoreProfileRotation3StartEndpoint();
      profileRotationTimeline.progress(1, true).pause();
      profileRotation2Timeline.progress(1, true).pause();
      setProfileRotated2State();
      return;
    }

    try {
      if (!profileRotation3IsPrepared) {
        prepareProfileRotation3Geometry();
      }

      if (
        requestId !== profileRotation3RequestId ||
        state !== "transitioning-profile-rotation-3-forward"
      ) {
        return;
      }

      setProfileRotated3State();
    } catch (error) {
      reportProfileRotationError(error);
      restoreProfileRotation3StartEndpoint();
      profileRotationTimeline.progress(1, true).pause();
      profileRotation2Timeline.progress(1, true).pause();
      setProfileRotated2State();
    }
  };

  const settleProfileTrustedForward = async () => {
    const requestId = ++profileTrustedRequestId;
    const imageIsReady = await ensureProfileTrustedImageReady();

    if (
      requestId !== profileTrustedRequestId ||
      state !== "transitioning-profile-trusted-forward" ||
      !hasProfileTrustedGeometryContext()
    ) {
      return;
    }

    if (!imageIsReady) {
      rollbackProfileTrustedForward();
      return;
    }

    try {
      prepareProfileTrustedTimeline();

      if (
        requestId !== profileTrustedRequestId ||
        state !== "transitioning-profile-trusted-forward" ||
        !hasProfileTrustedGeometryContext()
      ) {
        rollbackProfileTrustedForward();
        return;
      }

      profileTrustedTimeline.progress(1, true).pause();
      setTrustedState();
    } catch (error) {
      reportProfileTrustedError(error);
      rollbackProfileTrustedForward();
    }
  };

  const reconcileScroll = ({
    requestedScene,
    settleTransition = false,
    topPolicy = "preserve",
  } = {}) => {
    if (
      settleTransition &&
      requestedScene === undefined &&
      state === "contact"
    ) {
      setContactState();
      return;
    }

    if (
      settleTransition &&
      requestedScene === undefined &&
      state === "promo-video"
    ) {
      setPromoVideoState();
      return;
    }

    if (
      settleTransition &&
      requestedScene === undefined &&
      state === "faq"
    ) {
      if (trustedFaqTimeline) {
        setFaqState();
      } else {
        setTrustedState();
      }

      return;
    }

    if (
      settleTransition &&
      state === "transitioning-faq-promo-video-forward"
    ) {
      setPromoVideoState();
      return;
    }

    if (
      settleTransition &&
      state === "transitioning-promo-video-faq-reverse"
    ) {
      setFaqState();
      return;
    }

    if (
      settleTransition &&
      state === "transitioning-promo-video-contact-forward"
    ) {
      setContactState();
      return;
    }

    if (
      settleTransition &&
      state === "transitioning-contact-promo-video-reverse"
    ) {
      setPromoVideoState();
      return;
    }

    if (
      settleTransition &&
      state === "transitioning-faq-contact-forward"
    ) {
      setContactState();
      return;
    }

    if (
      settleTransition &&
      state === "transitioning-contact-faq-reverse"
    ) {
      setFaqState();
      return;
    }

    if (
      settleTransition &&
      requestedScene === undefined &&
      state === "trusted"
    ) {
      setTrustedState();
      return;
    }

    if (
      settleTransition &&
      requestedScene === undefined &&
      state === "profile-rotated-3"
    ) {
      setProfileRotated3State();
      return;
    }

    if (
      settleTransition &&
      requestedScene === undefined &&
      state === "profile-rotated-2"
    ) {
      setProfileRotated2State();
      return;
    }

    if (
      settleTransition &&
      requestedScene === undefined &&
      state === "profile-rotated"
    ) {
      setProfileRotatedState();
      return;
    }

    if (
      settleTransition &&
      requestedScene === undefined &&
      state === "profile"
    ) {
      setProfileState();
      return;
    }

    if (
      settleTransition &&
      state === "transitioning-trusted-faq-forward"
    ) {
      if (trustedFaqTimeline) {
        setFaqState();
      } else {
        setTrustedState();
      }

      return;
    }

    if (
      settleTransition &&
      state === "transitioning-faq-trusted-reverse"
    ) {
      setTrustedState();
      return;
    }

    if (
      settleTransition &&
      state === "transitioning-profile-trusted-forward"
    ) {
      void settleProfileTrustedForward();
      return;
    }

    if (
      settleTransition &&
      state === "transitioning-trusted-profile-reverse"
    ) {
      setProfileRotated3State();
      return;
    }

    if (
      settleTransition &&
      state === "transitioning-profile-rotation-3-forward"
    ) {
      void settleProfileRotation3Forward();
      return;
    }

    if (
      settleTransition &&
      state === "transitioning-profile-rotation-3-reverse"
    ) {
      setProfileRotated2State();
      return;
    }

    if (
      settleTransition &&
      state === "transitioning-profile-rotation-2-forward"
    ) {
      void settleProfileRotation2Forward();
      return;
    }

    if (
      settleTransition &&
      state === "transitioning-profile-rotation-2-reverse"
    ) {
      setProfileRotatedState();
      return;
    }

    if (
      settleTransition &&
      state === "transitioning-profile-rotation-forward"
    ) {
      void settleProfileRotationForward();
      return;
    }

    if (
      settleTransition &&
      state === "transitioning-profile-rotation-reverse"
    ) {
      setProfileState();
      return;
    }

    if (requestedScene === "hero") {
      setHeroState();
      return;
    }

    if (requestedScene === "mission") {
      setMissionState();
      return;
    }

    if (requestedScene === "profile") {
      setProfileState();
      return;
    }

    if (!settleTransition && correctStableCompactScroll()) {
      return;
    }

    const scrollOffset = window.scrollY - getExperienceStartY();

    if (isTransitioning()) {
      if (settleTransition) {
        if (state === "transitioning-mission-profile-forward") {
          setProfileState();
          return;
        }

        if (state === "transitioning-mission-profile-reverse") {
          setMissionState();
          return;
        }

        if (
          scrollOffset > RESTORED_SCROLL_THRESHOLD ||
          state === "transitioning-hero-mission-forward"
        ) {
          setMissionState();
          return;
        }

        setHeroState();
        return;
      }

      correctTransitionScroll();
      return;
    }

    if (scrollOffset > RESTORED_SCROLL_THRESHOLD) {
      if (state === "hero" || state === "initializing") {
        setMissionState();
      }
      return;
    }

    if (
      scrollOffset < -RESTORED_SCROLL_THRESHOLD ||
      topPolicy === "hero"
    ) {
      setHeroState();
    }
  };

  function scheduleScrollReconciliation({
    requestedScene,
    settleTransition = false,
    settleCompactResize = false,
    topPolicy = "preserve",
  } = {}) {
    if (requestedScene) {
      pendingRequestedScene = requestedScene;
    }

    pendingSettleTransition ||= settleTransition;
    pendingCompactResizeSettlement ||=
      settleCompactResize && isCompactMissionViewport();

    if (topPolicy === "hero") {
      pendingTopPolicy = "hero";
    }

    if (reconciliationFrame !== undefined) {
      return;
    }

    reconciliationFrame = requestAnimationFrame(() => {
      reconciliationFrame = undefined;

      const reconciliationOptions = {
        requestedScene: pendingRequestedScene,
        settleTransition: pendingSettleTransition,
        topPolicy: pendingTopPolicy,
      };
      const shouldSettleCompactResize = pendingCompactResizeSettlement;

      pendingRequestedScene = undefined;
      pendingSettleTransition = false;
      pendingCompactResizeSettlement = false;
      pendingTopPolicy = "preserve";

      if (shouldSettleCompactResize) {
        if (!settleCompactResizeBoundary()) {
          return;
        }

        if (reconciliationOptions.settleTransition) {
          reconcileScroll(reconciliationOptions);
        }

        reconcileResizeGeometry();

        if (!reconciliationOptions.settleTransition) {
          reconcileScroll(reconciliationOptions);
        }

        return;
      }

      reconcileScroll(reconciliationOptions);
    });
  }

  const scheduleRestoredScrollReconciliation = (options = {}) => {
    const pendingOptions = pendingRestoredReconciliationOptions ?? {};

    if (options.requestedScene) {
      pendingOptions.requestedScene = options.requestedScene;
    }

    pendingOptions.settleTransition ||=
      options.settleTransition === true;
    pendingOptions.settleCompactResize ||=
      options.settleCompactResize === true;

    if (options.topPolicy === "hero") {
      pendingOptions.topPolicy = "hero";
    }

    pendingRestoredReconciliationOptions = pendingOptions;
    cancelAnimationFrame(restoredScrollFrame);
    restoredScrollFrame = requestAnimationFrame(() => {
      restoredScrollFrame = requestAnimationFrame(() => {
        restoredScrollFrame = undefined;
        const reconciliationOptions =
          pendingRestoredReconciliationOptions;

        pendingRestoredReconciliationOptions = undefined;
        scheduleScrollReconciliation(reconciliationOptions);
      });
    });
  };

  const handleScroll = () => {
    scheduleScrollReconciliation();
  };

  const handleHashChange = () => {
    scheduleRestoredScrollReconciliation({
      requestedScene: getHashRequestedScene(),
    });
  };

  const handlePageShow = (event) => {
    if (event.persisted) {
      clearCompactGestureGate({ restoreOwnership: true });

      if (!isCompactMissionViewport()) {
        reconcileProfileStorePortal();
        reconcileProfilePhonePortal();
        clearCompactMissionGridRowsLockIfPortalsRestored();
      }

      const hasLateProductionOwnership =
        activeFaqContactRequestId !== undefined ||
        state === "promo-video" ||
        state === "contact" ||
        state === "transitioning-faq-promo-video-forward" ||
        state === "transitioning-promo-video-faq-reverse" ||
        state === "transitioning-promo-video-contact-forward" ||
        state === "transitioning-contact-promo-video-reverse";

      if (!hasLateProductionOwnership) {
        if (
          promoContactIsPrepared ||
          promoContactTimeline?.isActive() ||
          (promoContactTimeline?.progress() ?? 0) > 0
        ) {
          resetPromoContactDebugToFaqEndpoint();
        }

        if (faqPromoIsPrepared) {
          faqPromoTimeline?.pause();
          blurFocusWithin([promoVideoRoot]);
          resetFaqPromoToFaqEndpoint();
        }
      }

      invalidateProfileTrustedRequest();
      invalidateTrustedFaqRequest();
      invalidateFaqContactRequest();
      profileTrustedImageReadyPromise = undefined;

      if (
        state === "transitioning-profile-trusted-forward" ||
        state === "transitioning-trusted-profile-reverse"
      ) {
        profileTrustedTimeline?.pause();
      }

      if (
        state === "transitioning-faq-promo-video-forward" ||
        state === "transitioning-promo-video-faq-reverse" ||
        state === "transitioning-trusted-faq-forward" ||
        state === "transitioning-faq-trusted-reverse"
      ) {
        faqPromoTimeline?.pause();
        trustedFaqTimeline?.pause();
      }

      if (
        state === "transitioning-promo-video-contact-forward" ||
        state === "transitioning-contact-promo-video-reverse" ||
        state === "transitioning-faq-contact-forward" ||
        state === "transitioning-contact-faq-reverse" ||
        promoContactTimeline?.isActive() ||
        faqContactTimeline?.isActive()
      ) {
        promoContactTimeline?.pause();
        faqContactTimeline?.pause();
      }
    }

    const shouldPreserveProfileRotation =
      event.persisted &&
      (state === "contact" ||
        state === "promo-video" ||
        state === "transitioning-faq-promo-video-forward" ||
        state === "transitioning-promo-video-faq-reverse" ||
        state === "transitioning-promo-video-contact-forward" ||
        state === "transitioning-contact-promo-video-reverse" ||
        state === "transitioning-faq-contact-forward" ||
        state === "transitioning-contact-faq-reverse" ||
        state === "faq" ||
        state === "transitioning-trusted-faq-forward" ||
        state === "transitioning-faq-trusted-reverse" ||
        state === "trusted" ||
        state === "transitioning-profile-trusted-forward" ||
        state === "transitioning-trusted-profile-reverse" ||
        state === "profile-rotated-3" ||
        state === "profile-rotated-2" ||
        state === "profile-rotated" ||
        state === "transitioning-profile-rotation-3-forward" ||
        state === "transitioning-profile-rotation-3-reverse" ||
        state === "transitioning-profile-rotation-2-forward" ||
        state === "transitioning-profile-rotation-2-reverse" ||
        state === "transitioning-profile-rotation-forward" ||
        state === "transitioning-profile-rotation-reverse");

    scheduleRestoredScrollReconciliation({
      requestedScene: shouldPreserveProfileRotation
        ? undefined
        : getHashRequestedScene(),
      settleTransition: event.persisted,
      settleCompactResize: event.persisted,
      topPolicy: event.persisted ? "preserve" : "hero",
    });
  };

  const createProfileRotationTimeline = () =>
    gsap
      .timeline({ paused: true })
      .addLabel("profile", 0)
      .set(
        getProfileRotationAlternateTreatments(),
        { visibility: "visible" },
        0.001,
      )
      .fromTo(
        profileRotationIncomingMotion,
        {
          x: () => getProfileRotationGeometry().incomingFrom.x,
          y: () => getProfileRotationGeometry().incomingFrom.y,
          scale: () => getProfileRotationGeometry().incomingFrom.scale,
          immediateRender: false,
        },
        {
          x: 0,
          y: 0,
          scale: 1,
          duration: PROFILE_ROTATION_DURATION,
          ease: "power3.inOut",
        },
        0,
      )
      .fromTo(
        profileRotationUpperBlurMotion,
        {
          x: 0,
          y: 0,
          scale: 1,
          immediateRender: false,
        },
        {
          x: () => getProfileRotationGeometry().upperToMain.x,
          y: () => getProfileRotationGeometry().upperToMain.y,
          scale: () => getProfileRotationGeometry().upperToMain.scale,
          duration: PROFILE_ROTATION_DURATION,
          ease: "power3.inOut",
        },
        0,
      )
      .fromTo(
        profileRotationUpperMainMotion,
        {
          x: () => getProfileRotationGeometry().upperMainFromUpper.x,
          y: () => getProfileRotationGeometry().upperMainFromUpper.y,
          scale: () => getProfileRotationGeometry().upperMainFromUpper.scale,
          immediateRender: false,
        },
        {
          x: 0,
          y: 0,
          scale: 1,
          duration: PROFILE_ROTATION_DURATION,
          ease: "power3.inOut",
        },
        0,
      )
      .fromTo(
        profileRotationMainClearMotion,
        {
          x: 0,
          y: 0,
          scale: 1,
          immediateRender: false,
        },
        {
          x: () => getProfileRotationGeometry().mainToLower.x,
          y: () => getProfileRotationGeometry().mainToLower.y,
          scale: () => getProfileRotationGeometry().mainToLower.scale,
          duration: PROFILE_ROTATION_DURATION,
          ease: "power3.inOut",
        },
        0,
      )
      .fromTo(
        profileRotationMainLowerMotion,
        {
          x: () => getProfileRotationGeometry().mainLowerFromMain.x,
          y: () => getProfileRotationGeometry().mainLowerFromMain.y,
          scale: () => getProfileRotationGeometry().mainLowerFromMain.scale,
          immediateRender: false,
        },
        {
          x: 0,
          y: 0,
          scale: 1,
          duration: PROFILE_ROTATION_DURATION,
          ease: "power3.inOut",
        },
        0,
      )
      .fromTo(
        profileRotationLowerBlurMotion,
        {
          x: 0,
          y: 0,
          scale: 1,
          immediateRender: false,
        },
        {
          x: () => getProfileRotationGeometry().lowerToOutside.x,
          y: () => getProfileRotationGeometry().lowerToOutside.y,
          scale: () => getProfileRotationGeometry().lowerToOutside.scale,
          duration: PROFILE_ROTATION_DURATION,
          ease: "power3.inOut",
        },
        0,
      )
      .fromTo(
        profileRotationIncomingTreatment,
        {
          opacity: 0,
          immediateRender: false,
        },
        {
          opacity: 1,
          duration: PROFILE_ROTATION_CROSSFADE_DURATION,
          ease: "power2.inOut",
        },
        PROFILE_ROTATION_CROSSFADE_START,
      )
      .fromTo(
        profileRotationUpperBlurViewport,
        {
          opacity: 1,
          immediateRender: false,
        },
        {
          opacity: 0,
          duration: PROFILE_ROTATION_CROSSFADE_DURATION,
          ease: "power2.inOut",
        },
        PROFILE_ROTATION_CROSSFADE_START,
      )
      .fromTo(
        profileRotationUpperMainTreatment,
        {
          opacity: 0,
          immediateRender: false,
        },
        {
          opacity: 1,
          duration: PROFILE_ROTATION_CROSSFADE_DURATION,
          ease: "power2.inOut",
        },
        PROFILE_ROTATION_CROSSFADE_START,
      )
      .fromTo(
        profileRotationMainClearViewport,
        {
          opacity: 1,
          immediateRender: false,
        },
        {
          opacity: 0,
          duration: PROFILE_ROTATION_CROSSFADE_DURATION,
          ease: "power2.inOut",
        },
        PROFILE_ROTATION_CROSSFADE_START,
      )
      .fromTo(
        profileRotationMainLowerTreatment,
        {
          opacity: 0,
          immediateRender: false,
        },
        {
          opacity: 1,
          duration: PROFILE_ROTATION_CROSSFADE_DURATION,
          ease: "power2.inOut",
        },
        PROFILE_ROTATION_CROSSFADE_START,
      )
      .addLabel("rotated", PROFILE_ROTATION_DURATION);

  const createProfileRotation2Timeline = () =>
    gsap
      .timeline({ paused: true })
      .addLabel("rotated", 0)
      .set(
        getProfileRotation2AlternateTreatments(),
        { visibility: "visible" },
        0.001,
      )
      .fromTo(
        profileRotation2LowerUpperMotion,
        {
          x: () => getProfileRotation2Geometry().lowerUpperFromOutside.x,
          y: () => getProfileRotation2Geometry().lowerUpperFromOutside.y,
          scale: () =>
            getProfileRotation2Geometry().lowerUpperFromOutside.scale,
          immediateRender: false,
        },
        {
          x: 0,
          y: 0,
          scale: 1,
          duration: PROFILE_ROTATION_DURATION,
          ease: "power3.inOut",
        },
        0,
      )
      .fromTo(
        profileRotation2IncomingUpperOutgoingMotion,
        {
          x: 0,
          y: 0,
          scale: 1,
          immediateRender: false,
        },
        {
          x: () => getProfileRotation2Geometry().incomingUpperToMain.x,
          y: () => getProfileRotation2Geometry().incomingUpperToMain.y,
          scale: () =>
            getProfileRotation2Geometry().incomingUpperToMain.scale,
          duration: PROFILE_ROTATION_DURATION,
          ease: "power3.inOut",
        },
        0,
      )
      .fromTo(
        profileRotation2IncomingMainMotion,
        {
          x: () => getProfileRotation2Geometry().incomingMainFromUpper.x,
          y: () => getProfileRotation2Geometry().incomingMainFromUpper.y,
          scale: () =>
            getProfileRotation2Geometry().incomingMainFromUpper.scale,
          immediateRender: false,
        },
        {
          x: 0,
          y: 0,
          scale: 1,
          duration: PROFILE_ROTATION_DURATION,
          ease: "power3.inOut",
        },
        0,
      )
      .fromTo(
        profileRotation2UpperMainOutgoingMotion,
        {
          x: 0,
          y: 0,
          scale: 1,
          immediateRender: false,
        },
        {
          x: () => getProfileRotation2Geometry().upperMainToLower.x,
          y: () => getProfileRotation2Geometry().upperMainToLower.y,
          scale: () =>
            getProfileRotation2Geometry().upperMainToLower.scale,
          duration: PROFILE_ROTATION_DURATION,
          ease: "power3.inOut",
        },
        0,
      )
      .fromTo(
        profileRotation2UpperLowerMotion,
        {
          x: () => getProfileRotation2Geometry().upperLowerFromMain.x,
          y: () => getProfileRotation2Geometry().upperLowerFromMain.y,
          scale: () =>
            getProfileRotation2Geometry().upperLowerFromMain.scale,
          immediateRender: false,
        },
        {
          x: 0,
          y: 0,
          scale: 1,
          duration: PROFILE_ROTATION_DURATION,
          ease: "power3.inOut",
        },
        0,
      )
      .fromTo(
        profileRotation2MainLowerOutgoingMotion,
        {
          x: 0,
          y: 0,
          scale: 1,
          immediateRender: false,
        },
        {
          x: () => getProfileRotation2Geometry().mainLowerToOutside.x,
          y: () => getProfileRotation2Geometry().mainLowerToOutside.y,
          scale: () =>
            getProfileRotation2Geometry().mainLowerToOutside.scale,
          duration: PROFILE_ROTATION_DURATION,
          ease: "power3.inOut",
        },
        0,
      )
      .fromTo(
        profileRotation2LowerUpperTreatment,
        {
          opacity: 0,
          immediateRender: false,
        },
        {
          opacity: 1,
          duration: PROFILE_ROTATION_CROSSFADE_DURATION,
          ease: "power2.inOut",
        },
        PROFILE_ROTATION_CROSSFADE_START,
      )
      .fromTo(
        profileRotation2IncomingUpperOutgoingViewport,
        {
          opacity: 1,
          immediateRender: false,
        },
        {
          opacity: 0,
          duration: PROFILE_ROTATION_CROSSFADE_DURATION,
          ease: "power2.inOut",
        },
        PROFILE_ROTATION_CROSSFADE_START,
      )
      .fromTo(
        profileRotation2IncomingMainTreatment,
        {
          opacity: 0,
          immediateRender: false,
        },
        {
          opacity: 1,
          duration: PROFILE_ROTATION_CROSSFADE_DURATION,
          ease: "power2.inOut",
        },
        PROFILE_ROTATION_CROSSFADE_START,
      )
      .fromTo(
        profileRotation2UpperMainOutgoingViewport,
        {
          opacity: 1,
          immediateRender: false,
        },
        {
          opacity: 0,
          duration: PROFILE_ROTATION_CROSSFADE_DURATION,
          ease: "power2.inOut",
        },
        PROFILE_ROTATION_CROSSFADE_START,
      )
      .fromTo(
        profileRotation2UpperLowerTreatment,
        {
          opacity: 0,
          immediateRender: false,
        },
        {
          opacity: 1,
          duration: PROFILE_ROTATION_CROSSFADE_DURATION,
          ease: "power2.inOut",
        },
        PROFILE_ROTATION_CROSSFADE_START,
      )
      .addLabel("rotated-2", PROFILE_ROTATION_DURATION);

  const createProfileRotation3Timeline = () =>
    gsap
      .timeline({ paused: true })
      .addLabel("rotated-2", 0)
      .set(
        getProfileRotation3AlternateTreatments(),
        { visibility: "visible" },
        0.001,
      )
      .fromTo(
        profileRotation3MainUpperMotion,
        {
          x: () => getProfileRotation3Geometry().mainUpperFromOutside.x,
          y: () => getProfileRotation3Geometry().mainUpperFromOutside.y,
          scale: () =>
            getProfileRotation3Geometry().mainUpperFromOutside.scale,
          immediateRender: false,
        },
        {
          x: 0,
          y: 0,
          scale: 1,
          duration: PROFILE_ROTATION_DURATION,
          ease: "power3.inOut",
        },
        0,
      )
      .fromTo(
        profileRotation3LowerUpperOutgoingMotion,
        {
          x: 0,
          y: 0,
          scale: 1,
          immediateRender: false,
        },
        {
          x: () => getProfileRotation3Geometry().lowerUpperToMain.x,
          y: () => getProfileRotation3Geometry().lowerUpperToMain.y,
          scale: () => getProfileRotation3Geometry().lowerUpperToMain.scale,
          duration: PROFILE_ROTATION_DURATION,
          ease: "power3.inOut",
        },
        0,
      )
      .fromTo(
        profileRotation3LowerMainMotion,
        {
          x: () => getProfileRotation3Geometry().lowerMainFromUpper.x,
          y: () => getProfileRotation3Geometry().lowerMainFromUpper.y,
          scale: () => getProfileRotation3Geometry().lowerMainFromUpper.scale,
          immediateRender: false,
        },
        {
          x: 0,
          y: 0,
          scale: 1,
          duration: PROFILE_ROTATION_DURATION,
          ease: "power3.inOut",
        },
        0,
      )
      .fromTo(
        profileRotation3IncomingMainOutgoingMotion,
        {
          x: 0,
          y: 0,
          scale: 1,
          immediateRender: false,
        },
        {
          x: () => getProfileRotation3Geometry().incomingMainToLower.x,
          y: () => getProfileRotation3Geometry().incomingMainToLower.y,
          scale: () =>
            getProfileRotation3Geometry().incomingMainToLower.scale,
          duration: PROFILE_ROTATION_DURATION,
          ease: "power3.inOut",
        },
        0,
      )
      .fromTo(
        profileRotation3IncomingLowerMotion,
        {
          x: () => getProfileRotation3Geometry().incomingLowerFromMain.x,
          y: () => getProfileRotation3Geometry().incomingLowerFromMain.y,
          scale: () =>
            getProfileRotation3Geometry().incomingLowerFromMain.scale,
          immediateRender: false,
        },
        {
          x: 0,
          y: 0,
          scale: 1,
          duration: PROFILE_ROTATION_DURATION,
          ease: "power3.inOut",
        },
        0,
      )
      .fromTo(
        profileRotation3UpperLowerOutgoingMotion,
        {
          x: 0,
          y: 0,
          scale: 1,
          immediateRender: false,
        },
        {
          x: () => getProfileRotation3Geometry().upperLowerToOutside.x,
          y: () => getProfileRotation3Geometry().upperLowerToOutside.y,
          scale: () =>
            getProfileRotation3Geometry().upperLowerToOutside.scale,
          duration: PROFILE_ROTATION_DURATION,
          ease: "power3.inOut",
        },
        0,
      )
      .fromTo(
        profileRotation3MainUpperTreatment,
        {
          opacity: 0,
          immediateRender: false,
        },
        {
          opacity: 1,
          duration: PROFILE_ROTATION_CROSSFADE_DURATION,
          ease: "power2.inOut",
        },
        PROFILE_ROTATION_CROSSFADE_START,
      )
      .fromTo(
        profileRotation3LowerUpperOutgoingViewport,
        {
          opacity: 1,
          immediateRender: false,
        },
        {
          opacity: 0,
          duration: PROFILE_ROTATION_CROSSFADE_DURATION,
          ease: "power2.inOut",
        },
        PROFILE_ROTATION_CROSSFADE_START,
      )
      .fromTo(
        profileRotation3LowerMainTreatment,
        {
          opacity: 0,
          immediateRender: false,
        },
        {
          opacity: 1,
          duration: PROFILE_ROTATION_CROSSFADE_DURATION,
          ease: "power2.inOut",
        },
        PROFILE_ROTATION_CROSSFADE_START,
      )
      .fromTo(
        profileRotation3IncomingMainOutgoingViewport,
        {
          opacity: 1,
          immediateRender: false,
        },
        {
          opacity: 0,
          duration: PROFILE_ROTATION_CROSSFADE_DURATION,
          ease: "power2.inOut",
        },
        PROFILE_ROTATION_CROSSFADE_START,
      )
      .fromTo(
        profileRotation3IncomingLowerTreatment,
        {
          opacity: 0,
          immediateRender: false,
        },
        {
          opacity: 1,
          duration: PROFILE_ROTATION_CROSSFADE_DURATION,
          ease: "power2.inOut",
        },
        PROFILE_ROTATION_CROSSFADE_START,
      )
      .addLabel("rotated-3", PROFILE_ROTATION_DURATION);

  const createProfileTrustedTimeline = () => {
    const getPreparedProfileTrustedTravelY = () =>
      Number.isFinite(profileTrustedTravelYCache)
        ? profileTrustedTravelYCache
        : 0;

    return gsap
      .timeline({ paused: true })
      .addLabel("profile-final", 0)
      .set(
        trustedRoot,
        {
          opacity: 0,
          visibility: "hidden",
          immediateRender: false,
        },
        0,
      )
      .set(
        [trustedTitle, trustedDescription, trustedShape, trustedPhoneGroup],
        { opacity: 0, immediateRender: false },
        0,
      )
      .set(
        trustedTitleMotion,
        { y: -80, immediateRender: false },
        0,
      )
      .set(
        [trustedShapeMotion, trustedPhoneMotion],
        { y: 96, immediateRender: false },
        0,
      )
      .fromTo(
        missionScene,
        {
          opacity: 1,
          immediateRender: false,
        },
        {
          opacity: 0,
          duration: 0.6,
          ease: "power2.inOut",
        },
        0.06,
      )
      .fromTo(
        trustedMotion,
        {
          y: getPreparedProfileTrustedTravelY,
          immediateRender: false,
        },
        {
          y: 0,
          duration: 1,
          ease: "power3.inOut",
        },
        0,
      )
      .addLabel("trusted-expose", 0.001)
      .set(
        trustedRoot,
        {
          visibility: "visible",
          immediateRender: false,
        },
        "trusted-expose",
      )
      .fromTo(
        trustedRoot,
        {
          opacity: 0,
          immediateRender: false,
        },
        {
          opacity: 1,
          duration: 0.56,
          ease: "power2.inOut",
        },
        0.04,
      )
      .addLabel("trusted-content", 0.12)
      .fromTo(
        trustedShape,
        {
          opacity: 0,
          immediateRender: false,
        },
        {
          opacity: 1,
          duration: 0.52,
          ease: "power2.out",
        },
        "trusted-content",
      )
      .fromTo(
        trustedPhoneGroup,
        {
          opacity: 0,
          immediateRender: false,
        },
        {
          opacity: 1,
          duration: 0.6,
          ease: "power2.out",
        },
        0.16,
      )
      .fromTo(
        [trustedShapeMotion, trustedPhoneMotion],
        {
          y: 96,
          immediateRender: false,
        },
        {
          y: 0,
          duration: 0.28,
          ease: "power3.out",
        },
        0.68,
      )
      .addLabel("trusted-copy", 0.28)
      .fromTo(
        trustedTitleMotion,
        {
          y: -80,
          immediateRender: false,
        },
        {
          y: 0,
          duration: 0.24,
          ease: "power3.out",
        },
        0.72,
      )
      .fromTo(
        trustedTitle,
        {
          opacity: 0,
          immediateRender: false,
        },
        {
          opacity: 1,
          duration: 0.34,
          ease: "power2.out",
        },
        "trusted-copy",
      )
      .fromTo(
        trustedDescription,
        {
          opacity: 0,
          immediateRender: false,
        },
        {
          opacity: 1,
          duration: 0.32,
          ease: "power2.out",
        },
        0.36,
      )
      .addLabel("trusted", 1);
  };

  const createTrustedFaqTimeline = () =>
    gsap
      .timeline({ paused: true })
      .addLabel("trusted", 0)
      .set(
        faqRoot,
        {
          opacity: 0,
          visibility: "hidden",
          immediateRender: false,
        },
        0,
      )
      .fromTo(
        trustedRoot,
        {
          opacity: 1,
          immediateRender: false,
        },
        {
          opacity: 0,
          duration: 0.72,
          ease: "power2.inOut",
        },
        "trusted",
      )
      .addLabel("faq-expose", 0.001)
      .set(
        faqRoot,
        {
          visibility: "visible",
          immediateRender: false,
        },
        "faq-expose",
      )
      .addLabel("faq-fade", 0.08)
      .fromTo(
        faqRoot,
        {
          opacity: 0,
          immediateRender: false,
        },
        {
          opacity: 1,
          duration: 0.72,
          ease: "power2.inOut",
        },
        "faq-fade",
      )
      .addLabel("faq", 0.8);

  const createFaqPromoTimeline = () =>
    gsap
      .timeline({ paused: true })
      .set(
        promoVideoRoot,
        {
          opacity: 0,
          visibility: "hidden",
          immediateRender: false,
        },
        0,
      )
      .set(
        promoVideoRoot,
        {
          visibility: "visible",
          immediateRender: false,
        },
        0.001,
      )
      .fromTo(
        promoVideoRoot,
        {
          opacity: 0,
        },
        {
          opacity: 1,
          duration: 0.72,
          ease: "power2.inOut",
          immediateRender: false,
        },
        0.001,
      )
      .fromTo(
        faqRoot,
        {
          opacity: 1,
        },
        {
          opacity: 0,
          duration: 0.72,
          ease: "power2.inOut",
          immediateRender: false,
        },
        0.08,
      );

  const createPromoContactTimeline = () =>
    gsap
      .timeline({ paused: true })
      .set(
        contactRoot,
        {
          opacity: 0,
          visibility: "hidden",
          immediateRender: false,
        },
        0,
      )
      .set(
        contactMotion,
        {
          yPercent: 100,
          y: 2,
          immediateRender: false,
        },
        0,
      )
      .set(
        contactTitleMotion,
        {
          x: 0,
          y: 0,
          xPercent: 28,
          scale: 1,
          rotation: 0,
          immediateRender: false,
        },
        0,
      )
      .fromTo(
        promoVideoRoot,
        {
          opacity: 1,
        },
        {
          opacity: 0,
          duration: 0.42,
          ease: "power2.inOut",
          immediateRender: false,
        },
        0,
      )
      .set(
        contactRoot,
        {
          visibility: "visible",
          immediateRender: false,
        },
        0.001,
      )
      .fromTo(
        contactRoot,
        {
          opacity: 0,
        },
        {
          opacity: 1,
          duration: 0.36,
          ease: "power2.inOut",
          immediateRender: false,
        },
        0.02,
      )
      .fromTo(
        contactMotion,
        {
          yPercent: 100,
          y: 2,
        },
        {
          yPercent: 0,
          y: 0,
          duration: 0.99,
          ease: "power3.inOut",
          immediateRender: false,
        },
        0.06,
      )
      .fromTo(
        contactTitleMotion,
        {
          xPercent: 28,
        },
        {
          xPercent: 0,
          duration: 0.84,
          ease: "power3.inOut",
          immediateRender: false,
        },
        0.14,
      )
      .set(
        promoVideoRoot,
        {
          visibility: "hidden",
          immediateRender: false,
        },
        1.05,
      );

  const createFaqContactTimeline = () =>
    gsap
      .timeline({ paused: true })
      .addLabel("faq", 0)
      .set(
        contactRoot,
        {
          opacity: 0,
          visibility: "hidden",
          immediateRender: false,
        },
        0,
      )
      .set(
        contactMotion,
        {
          yPercent: 100,
          y: 2,
          immediateRender: false,
        },
        0,
      )
      .set(
        contactTitleMotion,
        {
          x: 0,
          y: 0,
          xPercent: 28,
          scale: 1,
          rotation: 0,
          immediateRender: false,
        },
        0,
      )
      .fromTo(
        faqRoot,
        {
          opacity: 1,
        },
        {
          opacity: 0,
          duration: 0.42,
          ease: "power2.inOut",
          immediateRender: false,
        },
        "faq",
      )
      .addLabel("contact-expose", 0.001)
      .set(
        contactRoot,
        {
          visibility: "visible",
          immediateRender: false,
        },
        "contact-expose",
      )
      .addLabel("contact-fade", 0.02)
      .fromTo(
        contactRoot,
        {
          opacity: 0,
        },
        {
          opacity: 1,
          duration: 0.36,
          ease: "power2.inOut",
          immediateRender: false,
        },
        "contact-fade",
      )
      .addLabel("contact-rise", 0.06)
      .fromTo(
        contactMotion,
        {
          yPercent: 100,
          y: 2,
        },
        {
          yPercent: 0,
          y: 0,
          duration: 0.99,
          ease: "power3.inOut",
          immediateRender: false,
        },
        "contact-rise",
      )
      .fromTo(
        contactTitleMotion,
        {
          xPercent: 28,
        },
        {
          xPercent: 0,
          duration: 0.84,
          ease: "power3.inOut",
          immediateRender: false,
        },
        0.14,
      )
      .addLabel("contact", 1.05);

  const prepareTrustedFaqTimeline = () => {
    if (
      !trustedFaqTimeline ||
      trustedFaqTimeline.isActive() ||
      !hasStableTrustedFaqContext() ||
      !hasTrustedFaqHooks()
    ) {
      throw new Error("Stable Trusted endpoint is unavailable.");
    }

    validateNeutralFaqMotion();
    trustedFaqTimeline.pause();
    gsap.set(trustedRoot, { opacity: 1 });
    gsap.set(faqRoot, { opacity: 0, visibility: "hidden" });
    trustedFaqTimeline.progress(0, true).pause();

    return true;
  };

  const hasExpectedFaqPromoOpacity = (element, expectedOpacity) =>
    Math.abs(
      getNumericGsapProperty(element, "opacity") - expectedOpacity,
    ) <= 0.001;

  const hasStableFaqPromoSourceContext = () => {
    if (
      state !== "faq" ||
      !faqPromoTimeline ||
      !hasFaqPromoHooks() ||
      !hasSettledFaqContactEarlierEndpoint() ||
      !faqContactTimeline ||
      !hasFaqContactHooks() ||
      faqContactTimeline.isActive() ||
      faqContactTimeline.progress() !== 0 ||
      activeFaqContactRequestId !== undefined
    ) {
      return false;
    }

    try {
      return validateFaqContactStableEndpoint() === "prepared";
    } catch {
      return false;
    }
  };

  const validateUnpreparedFaqPromoEndpoint = () => {
    if (
      !hasStableFaqPromoSourceContext() ||
      faqPromoIsPrepared ||
      faqPromoOwnsInteraction ||
      faqPromoTimeline.isActive() ||
      faqPromoTimeline.progress() !== 0 ||
      !hasExpectedFaqPromoOpacity(faqRoot, 1) ||
      getComputedStyle(faqRoot).visibility !== "visible" ||
      faqRoot.inert ||
      faqRoot.style.pointerEvents !== "auto" ||
      !hasExpectedFaqPromoOpacity(promoVideoRoot, 0) ||
      getComputedStyle(promoVideoRoot).visibility !== "hidden" ||
      promoVideoRoot.inert ||
      promoVideoRoot.style.pointerEvents
    ) {
      throw new Error("Unprepared FAQ/Promo endpoint is invalid.");
    }

    return true;
  };

  const validateFaqPromoProgressZero = () => {
    if (
      !hasStableFaqPromoSourceContext() ||
      !faqPromoIsPrepared ||
      !faqPromoOwnsInteraction ||
      faqPromoTimeline.isActive() ||
      faqPromoTimeline.progress() !== 0 ||
      !hasExpectedFaqPromoOpacity(faqRoot, 1) ||
      getComputedStyle(faqRoot).visibility !== "visible" ||
      faqRoot.inert ||
      faqRoot.style.pointerEvents !== "auto" ||
      !hasExpectedFaqPromoOpacity(promoVideoRoot, 0) ||
      getComputedStyle(promoVideoRoot).visibility !== "hidden" ||
      !promoVideoRoot.inert ||
      promoVideoRoot.style.pointerEvents
    ) {
      throw new Error("Prepared FAQ/Promo endpoint is invalid.");
    }

    return true;
  };

  const validateFaqPromoProgressOne = () => {
    if (
      state !== "faq" ||
      !faqPromoTimeline ||
      !hasFaqPromoHooks() ||
      faqPromoTimeline.isActive() ||
      !faqPromoIsPrepared ||
      !faqPromoOwnsInteraction ||
      faqPromoTimeline.progress() !== 1 ||
      !hasSettledFaqContactEarlierEndpoint() ||
      !faqContactTimeline ||
      faqContactTimeline.isActive() ||
      faqContactTimeline.progress() !== 0 ||
      activeFaqContactRequestId !== undefined ||
      !hasExpectedFaqPromoOpacity(faqRoot, 0) ||
      !faqRoot.inert ||
      faqRoot.style.pointerEvents ||
      !hasExpectedFaqPromoOpacity(promoVideoRoot, 1) ||
      getComputedStyle(promoVideoRoot).visibility !== "visible" ||
      promoVideoRoot.inert ||
      promoVideoRoot.style.pointerEvents !== "auto"
    ) {
      throw new Error("Completed FAQ/Promo endpoint is invalid.");
    }

    return true;
  };

  const setFaqPromoProgressZero = () => {
    if (!faqPromoTimeline || !hasFaqPromoHooks()) {
      return false;
    }

    blurFocusWithin([promoVideoRoot]);
    faqPromoTimeline.progress(0, true).pause();
    gsap.set(faqRoot, { opacity: 1, visibility: "visible" });
    gsap.set(promoVideoRoot, { opacity: 0, visibility: "hidden" });
    setFaqSceneInert(false);
    setPromoVideoSceneInert(true);
    faqRoot.style.pointerEvents = "auto";
    promoVideoRoot.style.removeProperty("pointer-events");
    return true;
  };

  const setFaqPromoProgressOne = () => {
    if (!faqPromoTimeline || !hasFaqPromoHooks()) {
      return false;
    }

    faqPromoTimeline.progress(1, true).pause();
    gsap.set(faqRoot, { opacity: 0, visibility: "visible" });
    gsap.set(promoVideoRoot, { opacity: 1, visibility: "visible" });
    setFaqSceneInert(true);
    setPromoVideoSceneInert(false);
    faqRoot.style.removeProperty("pointer-events");
    promoVideoRoot.style.pointerEvents = "auto";
    return true;
  };

  const resetFaqPromoToFaqEndpoint = () => {
    if (!faqPromoTimeline || !faqPromoIsPrepared) {
      return false;
    }

    faqPromoTimeline.pause();
    return setFaqPromoProgressZero();
  };

  const prepareFaqPromoTimeline = () => {
    if (!hasStableFaqPromoSourceContext()) {
      return false;
    }

    try {
      if (faqPromoIsPrepared) {
        if (!faqPromoOwnsInteraction) {
          captureFaqPromoInteractionOwnership();
          setFaqPromoProgressZero();
        }

        validateFaqPromoProgressZero();
        return true;
      }

      validateUnpreparedFaqPromoEndpoint();
      captureFaqPromoInteractionOwnership();
      faqPromoTimeline.pause();
      faqPromoIsPrepared = true;
      setFaqPromoProgressZero();
      validateFaqPromoProgressZero();
      return true;
    } catch (error) {
      reportFaqPromoError(error);
      faqPromoTimeline?.pause();
      faqPromoIsPrepared = false;
      restoreFaqPromoInteractionOwnership();
      gsap.set(faqRoot, { opacity: 1, visibility: "visible" });
      gsap.set(promoVideoRoot, {
        clearProps: "opacity,visibility",
      });
      return false;
    }
  };

  const hasStablePromoContactTimelineContext = () =>
    state === "faq" &&
    Boolean(promoContactTimeline) &&
    hasPromoContactHooks() &&
    hasSettledFaqContactEarlierEndpoint() &&
    faqPromoTimeline?.progress() === 1 &&
    !faqPromoTimeline.isActive() &&
    faqPromoIsPrepared &&
    faqPromoOwnsInteraction &&
    faqContactTimeline?.progress() === 0 &&
    !faqContactTimeline.isActive() &&
    faqContactIsPrepared &&
    !faqContactOwnsInert &&
    activeTrustedFaqRequestId === undefined &&
    activeFaqContactRequestId === undefined &&
    transitionScrollY === undefined &&
    !isCorrectingScroll;

  const validateContactTitleRotation = () => {
    const rotation = getNumericGsapProperty(contactTitle, "rotation");

    if (!Number.isFinite(rotation) || Math.abs(rotation + 9.5) > 0.001) {
      throw new Error("Contact title rotation endpoint is invalid.");
    }
  };

  const validateUnpreparedPromoContactEndpoint = () => {
    if (
      !hasStablePromoContactTimelineContext() ||
      promoContactIsPrepared ||
      promoContactOwnsInteraction ||
      promoContactTimeline.isActive() ||
      promoContactTimeline.progress() !== 0
    ) {
      throw new Error("Unprepared Promo/Contact endpoint is invalid.");
    }

    validateFaqPromoProgressOne();

    if (validateFaqContactStableEndpoint() !== "prepared") {
      throw new Error("Contact concealed endpoint is unavailable.");
    }

    validateContactTitleRotation();
    return true;
  };

  const validatePromoContactProgressZero = () => {
    if (
      !hasStablePromoContactTimelineContext() ||
      !promoContactIsPrepared ||
      !promoContactOwnsInteraction ||
      promoContactTimeline.isActive() ||
      promoContactTimeline.progress() !== 0 ||
      !hasExpectedFaqPromoOpacity(faqRoot, 0) ||
      !faqRoot.inert ||
      faqRoot.style.pointerEvents ||
      !hasExpectedFaqPromoOpacity(promoVideoRoot, 1) ||
      getComputedStyle(promoVideoRoot).visibility !== "visible" ||
      promoVideoRoot.inert ||
      promoVideoRoot.style.pointerEvents !== "auto" ||
      !hasExpectedFaqPromoOpacity(contactRoot, 0) ||
      getComputedStyle(contactRoot).visibility !== "hidden" ||
      !contactRoot.inert ||
      contactRoot.style.pointerEvents
    ) {
      throw new Error("Prepared Promo/Contact endpoint is invalid.");
    }

    validatePreparedContactMotion();
    validateContactTitleMotion(28);
    validateContactTitleRotation();
    return true;
  };

  const validatePromoContactProgressOne = () => {
    if (
      !hasStablePromoContactTimelineContext() ||
      !promoContactIsPrepared ||
      !promoContactOwnsInteraction ||
      promoContactTimeline.isActive() ||
      promoContactTimeline.progress() !== 1 ||
      !hasExpectedFaqPromoOpacity(faqRoot, 0) ||
      !faqRoot.inert ||
      faqRoot.style.pointerEvents ||
      !hasExpectedFaqPromoOpacity(promoVideoRoot, 0) ||
      getComputedStyle(promoVideoRoot).visibility !== "hidden" ||
      !promoVideoRoot.inert ||
      promoVideoRoot.style.pointerEvents ||
      !hasExpectedFaqPromoOpacity(contactRoot, 1) ||
      getComputedStyle(contactRoot).visibility !== "visible" ||
      contactRoot.inert ||
      contactRoot.style.pointerEvents !== "auto"
    ) {
      throw new Error("Completed Promo/Contact endpoint is invalid.");
    }

    validateCompletedContactMotion();
    validateContactTitleRotation();
    return true;
  };

  const setPromoContactProgressZero = () => {
    if (!promoContactTimeline || !hasPromoContactHooks()) {
      return false;
    }

    setContactSceneInert(true);
    promoContactTimeline.progress(0, true).pause();
    gsap.set(faqRoot, { opacity: 0, visibility: "visible" });
    gsap.set(promoVideoRoot, { opacity: 1, visibility: "visible" });
    gsap.set(contactRoot, { opacity: 0, visibility: "hidden" });
    gsap.set(contactMotion, { yPercent: 100, y: 2 });
    gsap.set(contactTitleMotion, {
      x: 0,
      y: 0,
      xPercent: 28,
      scale: 1,
      rotation: 0,
    });
    setFaqSceneInert(true);
    setPromoVideoSceneInert(false);
    faqRoot.style.removeProperty("pointer-events");
    promoVideoRoot.style.pointerEvents = "auto";
    contactRoot.style.removeProperty("pointer-events");
    return true;
  };

  const setPromoContactProgressOne = () => {
    if (!promoContactTimeline || !hasPromoContactHooks()) {
      return false;
    }

    blurFocusWithin([promoVideoRoot]);
    promoContactTimeline.progress(1, true).pause();
    gsap.set(faqRoot, { opacity: 0, visibility: "visible" });
    gsap.set(promoVideoRoot, { opacity: 0, visibility: "hidden" });
    gsap.set(contactRoot, { opacity: 1, visibility: "visible" });
    gsap.set(contactMotion, { yPercent: 0, y: 0 });
    gsap.set(contactTitleMotion, {
      x: 0,
      y: 0,
      xPercent: 0,
      scale: 1,
      rotation: 0,
    });
    setFaqSceneInert(true);
    setPromoVideoSceneInert(true);
    setContactSceneInert(false);
    faqRoot.style.removeProperty("pointer-events");
    promoVideoRoot.style.removeProperty("pointer-events");
    contactRoot.style.pointerEvents = "auto";
    return true;
  };

  const resetPromoContactToPromoEndpoint = () => {
    if (!promoContactTimeline || !promoContactIsPrepared) {
      return false;
    }

    promoContactTimeline.pause();
    return setPromoContactProgressZero();
  };

  const preparePromoContactTimeline = () => {
    if (!hasStablePromoContactTimelineContext()) {
      return false;
    }

    try {
      if (promoContactIsPrepared) {
        if (!promoContactOwnsInteraction) {
          capturePromoContactInteractionOwnership();
          setPromoContactProgressZero();
        }

        validatePromoContactProgressZero();
        return true;
      }

      validateUnpreparedPromoContactEndpoint();
      capturePromoContactInteractionOwnership();
      promoContactTimeline.pause();
      promoContactIsPrepared = true;
      setPromoContactProgressZero();
      validatePromoContactProgressZero();
      return true;
    } catch (error) {
      reportPromoContactError(error);
      promoContactTimeline?.pause();
      promoContactIsPrepared = false;
      gsap.set(promoVideoRoot, { opacity: 1, visibility: "visible" });
      gsap.set(contactRoot, { opacity: 0, visibility: "hidden" });
      gsap.set(contactMotion, { yPercent: 100, y: 2 });
      gsap.set(contactTitleMotion, {
        x: 0,
        y: 0,
        xPercent: 28,
        scale: 1,
        rotation: 0,
      });
      restorePromoContactInteractionOwnership();
      return false;
    }
  };

  const resetPromoContactDebugToFaqEndpoint = () => {
    if (!promoContactTimeline || !promoContactIsPrepared) {
      return false;
    }

    promoContactTimeline.pause();
    blurFocusWithin([promoVideoRoot, contactRoot]);
    resetPromoContactToPromoEndpoint();
    restorePromoContactInteractionOwnership();
    promoContactIsPrepared = false;

    if (faqPromoIsPrepared) {
      resetFaqPromoToFaqEndpoint();
    }

    return true;
  };

  const setFaqContactProgressZero = () => {
    if (!faqContactTimeline || !hasFaqContactHooks()) {
      restoreFaqContactInertOwnership();
      return false;
    }

    return resetFaqContactToFaqEndpoint({ invalidateRequest: false });
  };

  const setFaqContactProgressOne = () => {
    if (!faqContactTimeline || !hasFaqContactHooks()) {
      return false;
    }

    faqContactTimeline.progress(1, true).pause();
    gsap.set(faqRoot, { opacity: 0 });
    gsap.set(contactRoot, { opacity: 1, visibility: "visible" });
    gsap.set(contactMotion, { yPercent: 0, y: 0 });
    gsap.set(contactTitleMotion, {
      x: 0,
      y: 0,
      xPercent: 0,
      scale: 1,
      rotation: 0,
    });
    return true;
  };

  const validateFaqContactStableEndpoint = () => {
    if (!faqContactTimeline || faqContactTimeline.isActive()) {
      throw new Error("Contact timeline endpoint is not stable.");
    }

    const progress = faqContactTimeline.progress();

    if (progress === 0) {
      if (faqContactOwnsInert) {
        throw new Error("Contact concealed endpoint ownership is invalid.");
      }

      if (faqContactIsPrepared) {
        validatePreparedContactMotion();
        validateContactTitleMotion(28);
        return "prepared";
      }

      validateNeutralContactMotion();
      validateContactTitleMotion(0);
      return "unprepared";
    }

    if (progress === 1) {
      if (!faqContactIsPrepared || !faqContactOwnsInert) {
        throw new Error("Contact completed endpoint ownership is invalid.");
      }

      validateCompletedContactMotion();
      return "completed";
    }

    throw new Error("Contact timeline endpoint is not stable.");
  };

  const hasLegacyFaqContactProgressZero = () =>
    Boolean(faqContactTimeline) &&
    hasFaqContactHooks() &&
    !faqContactTimeline.isActive() &&
    faqContactTimeline.progress() === 0 &&
    faqContactIsPrepared &&
    !faqContactOwnsInert;

  const validateProductionFaqEndpoint = () => {
    if (
      state !== "faq" ||
      !hasPromoProductionHooks() ||
      !faqPromoTimeline ||
      !promoContactTimeline ||
      !faqPromoIsPrepared ||
      !promoContactIsPrepared ||
      faqPromoTimeline.isActive() ||
      faqPromoTimeline.progress() !== 0 ||
      promoContactTimeline.isActive() ||
      promoContactTimeline.progress() !== 0 ||
      !hasLegacyFaqContactProgressZero() ||
      transitionScrollY !== undefined ||
      !hasSettledFaqContactEarlierEndpoint() ||
      !hasExpectedFaqPromoOpacity(faqRoot, 1) ||
      getComputedStyle(faqRoot).visibility !== "visible" ||
      faqRoot.inert ||
      faqRoot.style.pointerEvents !== "auto" ||
      !hasExpectedFaqPromoOpacity(promoVideoRoot, 0) ||
      getComputedStyle(promoVideoRoot).visibility !== "hidden" ||
      !promoVideoRoot.inert ||
      promoVideoRoot.style.pointerEvents ||
      !hasExpectedFaqPromoOpacity(contactRoot, 0) ||
      getComputedStyle(contactRoot).visibility !== "hidden" ||
      !contactRoot.inert ||
      contactRoot.style.pointerEvents
    ) {
      throw new Error("Stable FAQ production endpoint is invalid.");
    }

    validatePreparedContactMotion();
    validateContactTitleMotion(28);
    validateContactTitleRotation();
  };

  const validateProductionPromoEndpoint = () => {
    if (
      state !== "promo-video" ||
      !hasPromoProductionHooks() ||
      !faqPromoTimeline ||
      !promoContactTimeline ||
      !faqPromoIsPrepared ||
      !promoContactIsPrepared ||
      faqPromoTimeline.isActive() ||
      faqPromoTimeline.progress() !== 1 ||
      promoContactTimeline.isActive() ||
      promoContactTimeline.progress() !== 0 ||
      !hasLegacyFaqContactProgressZero() ||
      transitionScrollY !== undefined ||
      !hasSettledFaqContactEarlierEndpoint() ||
      !hasExpectedFaqPromoOpacity(faqRoot, 0) ||
      getComputedStyle(faqRoot).visibility !== "hidden" ||
      !faqRoot.inert ||
      faqRoot.style.pointerEvents ||
      !hasExpectedFaqPromoOpacity(promoVideoRoot, 1) ||
      getComputedStyle(promoVideoRoot).visibility !== "visible" ||
      promoVideoRoot.inert ||
      promoVideoRoot.style.pointerEvents !== "auto" ||
      !hasExpectedFaqPromoOpacity(contactRoot, 0) ||
      getComputedStyle(contactRoot).visibility !== "hidden" ||
      !contactRoot.inert ||
      contactRoot.style.pointerEvents
    ) {
      throw new Error("Stable Promo production endpoint is invalid.");
    }

    validatePreparedContactMotion();
    validateContactTitleMotion(28);
    validateContactTitleRotation();
  };

  const validateProductionContactEndpoint = () => {
    if (
      state !== "contact" ||
      !hasPromoProductionHooks() ||
      !faqPromoTimeline ||
      !promoContactTimeline ||
      !faqPromoIsPrepared ||
      !promoContactIsPrepared ||
      faqPromoTimeline.isActive() ||
      faqPromoTimeline.progress() !== 1 ||
      promoContactTimeline.isActive() ||
      promoContactTimeline.progress() !== 1 ||
      !hasLegacyFaqContactProgressZero() ||
      transitionScrollY !== undefined ||
      !hasSettledFaqContactEarlierEndpoint() ||
      !hasExpectedFaqPromoOpacity(faqRoot, 0) ||
      getComputedStyle(faqRoot).visibility !== "hidden" ||
      !faqRoot.inert ||
      faqRoot.style.pointerEvents ||
      !hasExpectedFaqPromoOpacity(promoVideoRoot, 0) ||
      getComputedStyle(promoVideoRoot).visibility !== "hidden" ||
      !promoVideoRoot.inert ||
      promoVideoRoot.style.pointerEvents ||
      !hasExpectedFaqPromoOpacity(contactRoot, 1) ||
      getComputedStyle(contactRoot).visibility !== "visible" ||
      contactRoot.inert ||
      contactRoot.style.pointerEvents !== "auto"
    ) {
      throw new Error("Stable Contact production endpoint is invalid.");
    }

    validateCompletedContactMotion();
    validateContactTitleRotation();
  };

  const hasValidFaqContactFaqEndpointForEarlierReverse = () => {
    if (
      !faqContactTimeline ||
      !hasFaqContactHooks() ||
      activeFaqContactRequestId !== undefined ||
      !contactRoot.inert ||
      contactRoot.style.pointerEvents
    ) {
      return false;
    }

    try {
      validateProductionFaqEndpoint();
      return true;
    } catch {
      return false;
    }
  };

  const prepareFaqContactTimeline = () => {
    if (
      !faqContactTimeline ||
      !hasFaqContactHooks() ||
      !hasStableFaqContactContext() ||
      faqContactTimeline.progress() !== 0
    ) {
      return false;
    }

    try {
      validateFaqContactStableEndpoint();
    } catch (error) {
      reportFaqContactError(error);
      return false;
    }

    try {
      captureFaqContactInertOwnership();
      faqContactTimeline.pause();
      gsap.set(faqRoot, { opacity: 1 });
      gsap.set(contactRoot, { opacity: 0, visibility: "hidden" });
      gsap.set(contactMotion, { yPercent: 100, y: 2 });
      gsap.set(contactTitleMotion, {
        x: 0,
        y: 0,
        xPercent: 28,
        scale: 1,
        rotation: 0,
      });
      faqContactTimeline.progress(0, true).pause();
      faqContactIsPrepared = true;
      return true;
    } catch (error) {
      reportFaqContactError(error);
      faqContactTimeline.pause();
      gsap.set(faqRoot, { opacity: 1 });
      gsap.set(contactRoot, { opacity: 0, visibility: "hidden" });
      gsap.set(contactTitleMotion, { clearProps: "transform" });
      restoreFaqContactInertOwnership();
      return false;
    }
  };

  const prepareFaqPromoProductionTimeline = () => {
    try {
      validateProductionFaqEndpoint();
      restorePromoContactInteractionOwnership();
      restoreFaqPromoInteractionOwnership();
      faqPromoIsPrepared = true;
      setFaqPromoProgressZero();
      validateProductionFaqEndpoint();
      return true;
    } catch (error) {
      reportFaqPromoError(error);
      return false;
    }
  };

  const preparePromoContactProductionTimeline = () => {
    try {
      validateProductionPromoEndpoint();
      restorePromoContactInteractionOwnership();
      restoreFaqPromoInteractionOwnership();
      promoContactIsPrepared = true;
      setPromoContactProgressZero();
      gsap.set(faqRoot, { opacity: 0, visibility: "hidden" });
      validateProductionPromoEndpoint();
      return true;
    } catch (error) {
      reportPromoContactError(error);
      return false;
    }
  };

  const settleProfileRotation2TimelineForward = () => {
    if (state === "transitioning-profile-rotation-2-forward") {
      setProfileRotated2State();
    }
  };

  const settleProfileRotation2TimelineReverse = () => {
    if (state === "transitioning-profile-rotation-2-reverse") {
      setProfileRotatedState();
    }
  };

  const settleProfileRotation3TimelineForward = () => {
    if (state === "transitioning-profile-rotation-3-forward") {
      setProfileRotated3State();
    }
  };

  const settleProfileRotation3TimelineReverse = () => {
    if (state === "transitioning-profile-rotation-3-reverse") {
      setProfileRotated2State();
    }
  };

  const settleProfileTrustedTimelineForward = () => {
    if (state === "transitioning-profile-trusted-forward") {
      setTrustedState();
    }
  };

  const settleProfileTrustedTimelineReverse = () => {
    if (state === "transitioning-trusted-profile-reverse") {
      setProfileRotated3State();
    }
  };

  const hasValidTrustedFaqCompletion = (
    expectedState,
    expectedProgress,
  ) =>
    activeTrustedFaqRequestId !== undefined &&
    activeTrustedFaqRequestId === trustedFaqRequestId &&
    state === expectedState &&
    trustedFaqTimeline?.progress() === expectedProgress &&
    hasSettledProfileTrustedProfileEndpoint() &&
    profileTrustedTimeline?.progress() === 1 &&
    !profileTrustedTimeline.isActive();

  const settleTrustedFaqTimelineForward = () => {
    if (
      hasValidTrustedFaqCompletion(
        "transitioning-trusted-faq-forward",
        1,
      )
    ) {
      setFaqState();
    }
  };

  const settleTrustedFaqTimelineReverse = () => {
    if (
      hasValidTrustedFaqCompletion(
        "transitioning-faq-trusted-reverse",
        0,
      )
    ) {
      setTrustedState();
    }
  };

  const settleFaqPromoTimelineForward = () => {
    if (activeFaqContactRequestId !== undefined) {
      if (state !== "transitioning-faq-promo-video-forward") {
        return;
      }

      if (
        activeFaqContactRequestId === faqContactRequestId &&
        hasValidFaqPromoProductionCompletion(1)
      ) {
        setPromoVideoState();
      } else {
        rollbackFaqPromoForward();
      }

      return;
    }

    if (
      state !== "faq" ||
      !faqPromoIsPrepared ||
      !faqPromoOwnsInteraction ||
      !faqPromoTimeline ||
      faqPromoTimeline.progress() !== 1 ||
      faqPromoTimeline.isActive()
    ) {
      return;
    }

    setFaqPromoProgressOne();
  };

  const settleFaqPromoTimelineReverse = () => {
    if (activeFaqContactRequestId !== undefined) {
      if (state !== "transitioning-promo-video-faq-reverse") {
        return;
      }

      if (
        activeFaqContactRequestId === faqContactRequestId &&
        hasValidFaqPromoProductionCompletion(0)
      ) {
        setFaqState();
      } else {
        rollbackFaqPromoReverse();
      }

      return;
    }

    if (
      state !== "faq" ||
      !faqPromoIsPrepared ||
      !faqPromoOwnsInteraction ||
      !faqPromoTimeline ||
      faqPromoTimeline.progress() !== 0 ||
      faqPromoTimeline.isActive()
    ) {
      return;
    }

    setFaqPromoProgressZero();
  };

  const settlePromoContactTimelineForward = () => {
    if (activeFaqContactRequestId !== undefined) {
      if (state !== "transitioning-promo-video-contact-forward") {
        return;
      }

      if (
        activeFaqContactRequestId === faqContactRequestId &&
        hasValidPromoContactProductionCompletion(1)
      ) {
        setContactState();
      } else {
        rollbackPromoContactForward();
      }

      return;
    }

    if (
      state !== "faq" ||
      !promoContactIsPrepared ||
      !promoContactOwnsInteraction ||
      !promoContactTimeline ||
      promoContactTimeline.progress() !== 1 ||
      promoContactTimeline.isActive()
    ) {
      return;
    }

    setPromoContactProgressOne();
  };

  const settlePromoContactTimelineReverse = () => {
    if (activeFaqContactRequestId !== undefined) {
      if (state !== "transitioning-contact-promo-video-reverse") {
        return;
      }

      if (
        activeFaqContactRequestId === faqContactRequestId &&
        hasValidPromoContactProductionCompletion(0)
      ) {
        setPromoVideoState();
      } else {
        rollbackPromoContactReverse();
      }

      return;
    }

    if (
      state !== "faq" ||
      !promoContactIsPrepared ||
      !promoContactOwnsInteraction ||
      !promoContactTimeline ||
      promoContactTimeline.progress() !== 0 ||
      promoContactTimeline.isActive()
    ) {
      return;
    }

    setPromoContactProgressZero();
  };

  const hasValidFaqPromoProductionCompletion = (expectedProgress) => {
    if (
      !faqPromoTimeline ||
      !hasPromoProductionHooks() ||
      faqPromoTimeline.progress() !== expectedProgress ||
      faqPromoTimeline.isActive() ||
      !hasSettledFaqContactEarlierEndpoint() ||
      !hasLegacyFaqContactProgressZero() ||
      promoContactTimeline?.progress() !== 0 ||
      promoContactTimeline.isActive() ||
      !faqRoot.inert ||
      !promoVideoRoot.inert ||
      !contactRoot.inert ||
      faqRoot.style.pointerEvents ||
      promoVideoRoot.style.pointerEvents ||
      contactRoot.style.pointerEvents
    ) {
      return false;
    }

    if (
      expectedProgress === 1 &&
      (!hasExpectedFaqPromoOpacity(faqRoot, 0) ||
        !hasExpectedFaqPromoOpacity(promoVideoRoot, 1))
    ) {
      return false;
    }

    if (
      expectedProgress === 0 &&
      (!hasExpectedFaqPromoOpacity(faqRoot, 1) ||
        !hasExpectedFaqPromoOpacity(promoVideoRoot, 0))
    ) {
      return false;
    }

    try {
      validatePreparedContactMotion();
      validateContactTitleMotion(28);
      validateContactTitleRotation();
      return true;
    } catch {
      return false;
    }
  };

  const hasValidPromoContactProductionCompletion = (
    expectedProgress,
  ) => {
    if (
      !promoContactTimeline ||
      !hasPromoProductionHooks() ||
      promoContactTimeline.progress() !== expectedProgress ||
      promoContactTimeline.isActive() ||
      !hasSettledFaqContactEarlierEndpoint() ||
      !hasLegacyFaqContactProgressZero() ||
      faqPromoTimeline?.progress() !== 1 ||
      faqPromoTimeline.isActive() ||
      !faqRoot.inert ||
      !promoVideoRoot.inert ||
      !contactRoot.inert ||
      faqRoot.style.pointerEvents ||
      promoVideoRoot.style.pointerEvents ||
      contactRoot.style.pointerEvents
    ) {
      return false;
    }

    try {
      if (expectedProgress === 1) {
        if (
          !hasExpectedFaqPromoOpacity(promoVideoRoot, 0) ||
          !hasExpectedFaqPromoOpacity(contactRoot, 1)
        ) {
          return false;
        }

        validateCompletedContactMotion();
        validateContactTitleRotation();
        return true;
      }

      if (
        !hasExpectedFaqPromoOpacity(promoVideoRoot, 1) ||
        !hasExpectedFaqPromoOpacity(contactRoot, 0)
      ) {
        return false;
      }

      validatePreparedContactMotion();
      validateContactTitleMotion(28);
      validateContactTitleRotation();
      return true;
    } catch {
      return false;
    }
  };

  const settleFaqContactTimelineForward = () => {
    // Legacy FAQ/Contact playback remains debug-only.
  };

  const settleFaqContactTimelineReverse = () => {
    if (activeFaqContactRequestId !== undefined) {
      return;
    }

    if (
      state === "faq" &&
      faqContactTimeline?.progress() === 0 &&
      hasStableFaqContactBaseContext()
    ) {
      setFaqContactProgressZero();
    }
  };

  const isProfileRotation3DebugCompatible = () =>
    state === "profile-rotated-2" &&
    profileRotationTimeline?.progress() === 1 &&
    profileRotation2Timeline?.progress() === 1 &&
    !heroMissionTimeline.isActive() &&
    !missionProfileTimeline.isActive() &&
    !profileRotationTimeline.isActive() &&
    !profileRotation2Timeline.isActive();

  const runProfileRotation3DebugAction = async (expectedProgress, action) => {
    if (
      !profileRotation3Timeline ||
      !isProfileRotation3DebugCompatible() ||
      profileRotation3Timeline.isActive() ||
      profileRotation3Timeline.progress() !== expectedProgress
    ) {
      return false;
    }

    const requestId = ++profileRotation3RequestId;
    const profileRequestId = profileRotationRequestId;
    const profileRotation2Request = profileRotation2RequestId;
    const imagesAreReady = await ensureProfileRotationImagesReady();

    if (
      requestId !== profileRotation3RequestId ||
      profileRequestId !== profileRotationRequestId ||
      profileRotation2Request !== profileRotation2RequestId ||
      !isProfileRotation3DebugCompatible() ||
      profileRotation3Timeline.isActive() ||
      profileRotation3Timeline.progress() !== expectedProgress
    ) {
      return false;
    }

    if (!imagesAreReady) {
      restoreProfileRotation3StartEndpoint();
      return false;
    }

    try {
      if (!profileRotation3IsPrepared) {
        prepareProfileRotation3Geometry();
      }

      if (
        requestId !== profileRotation3RequestId ||
        profileRequestId !== profileRotationRequestId ||
        profileRotation2Request !== profileRotation2RequestId ||
        !isProfileRotation3DebugCompatible() ||
        profileRotation3Timeline.isActive() ||
        profileRotation3Timeline.progress() !== expectedProgress
      ) {
        return false;
      }

      action(profileRotation3Timeline);
      return true;
    } catch (error) {
      reportProfileRotationError(error);
      restoreProfileRotation3StartEndpoint();
      return false;
    }
  };

  const isProfileRotation2DebugCompatible = () =>
    state === "profile-rotated" &&
    profileRotationTimeline?.progress() === 1 &&
    !heroMissionTimeline.isActive() &&
    !missionProfileTimeline.isActive() &&
    !profileRotationTimeline.isActive();

  const runProfileRotation2DebugAction = async (expectedProgress, action) => {
    if (
      !profileRotation2Timeline ||
      profileRotation3Timeline?.isActive() ||
      (profileRotation3Timeline?.progress() ?? 0) !== 0 ||
      !isProfileRotation2DebugCompatible() ||
      profileRotation2Timeline.isActive() ||
      profileRotation2Timeline.progress() !== expectedProgress
    ) {
      return false;
    }

    const requestId = ++profileRotation2RequestId;
    const profileRequestId = profileRotationRequestId;
    const imagesAreReady = await ensureProfileRotationImagesReady();

    if (
      requestId !== profileRotation2RequestId ||
      profileRequestId !== profileRotationRequestId ||
      !isProfileRotation2DebugCompatible() ||
      profileRotation2Timeline.isActive() ||
      profileRotation2Timeline.progress() !== expectedProgress
    ) {
      return false;
    }

    if (!imagesAreReady) {
      restoreProfileRotation2StartEndpoint();
      return false;
    }

    try {
      if (!profileRotation2IsPrepared) {
        prepareProfileRotation2Geometry();
      }

      if (
        requestId !== profileRotation2RequestId ||
        profileRequestId !== profileRotationRequestId ||
        !isProfileRotation2DebugCompatible() ||
        profileRotation2Timeline.isActive() ||
        profileRotation2Timeline.progress() !== expectedProgress
      ) {
        return false;
      }

      action(profileRotation2Timeline);
      return true;
    } catch (error) {
      reportProfileRotationError(error);
      restoreProfileRotation2StartEndpoint();
      return false;
    }
  };

  const runProfileRotationDebugAction = async (action) => {
    if (
      !profileRotationTimeline ||
      profileRotation3Timeline?.isActive() ||
      (profileRotation3Timeline?.progress() ?? 0) !== 0 ||
      profileRotation2Timeline?.isActive() ||
      (profileRotation2Timeline?.progress() ?? 0) !== 0
    ) {
      return false;
    }

    const requestId = profileRotationRequestId;
    const imagesAreReady = await ensureProfileRotationImagesReady();

    if (requestId !== profileRotationRequestId || state !== "profile") {
      return false;
    }

    if (!imagesAreReady) {
      restoreProfileRotationProfileEndpoint();
      return false;
    }

    try {
      if (!profileRotationIsPrepared) {
        prepareProfileRotationGeometry();
      }

      if (requestId !== profileRotationRequestId || state !== "profile") {
        return false;
      }

      action(profileRotationTimeline);
      return true;
    } catch (error) {
      reportProfileRotationError(error);
      restoreProfileRotationProfileEndpoint();
      return false;
    }
  };

  const isProfileTrustedDebugCompatible = () =>
    Boolean(profileTrustedTimeline) &&
    hasStableProfileTrustedStartEndpoint() &&
    !profileTrustedTimeline.isActive();

  const isTrustedFaqDebugCompatible = () =>
    Boolean(trustedFaqTimeline) && hasStableTrustedFaqContext();

  const playTrustedFaqDebug = () => {
    if (!isTrustedFaqDebugCompatible()) {
      return false;
    }

    if (trustedFaqTimeline.isActive()) {
      if (!trustedFaqTimeline.reversed()) {
        return false;
      }

      trustedFaqTimeline.play();
      return true;
    }

    if (trustedFaqTimeline.progress() === 1) {
      return false;
    }

    try {
      if (trustedFaqTimeline.progress() === 0) {
        prepareTrustedFaqTimeline();
        trustedFaqTimeline.play(0);
      } else {
        trustedFaqTimeline.play();
      }

      return true;
    } catch (error) {
      reportTrustedFaqError(error);
      return false;
    }
  };

  const reverseTrustedFaqDebug = () => {
    if (
      !isTrustedFaqDebugCompatible() ||
      trustedFaqTimeline.progress() === 0 ||
      (trustedFaqTimeline.isActive() && trustedFaqTimeline.reversed())
    ) {
      return false;
    }

    trustedFaqTimeline.reverse();
    return true;
  };

  const setTrustedFaqDebugEndpoint = (progress) => {
    if (
      !isTrustedFaqDebugCompatible() ||
      trustedFaqTimeline.isActive() ||
      (progress !== 0 && progress !== 1)
    ) {
      return false;
    }

    try {
      if (trustedFaqTimeline.progress() === 0) {
        prepareTrustedFaqTimeline();
      }

      trustedFaqTimeline.progress(progress, true).pause();

      if (progress === 0) {
        gsap.set(trustedRoot, { opacity: 1 });
        gsap.set(faqRoot, { opacity: 0, visibility: "hidden" });
      }

      return true;
    } catch (error) {
      reportTrustedFaqError(error);
      return false;
    }
  };

  const isFaqContactDebugCompatible = () =>
    Boolean(faqContactTimeline) &&
    hasFaqContactHooks() &&
    hasStableFaqContactBaseContext() &&
    activeFaqContactRequestId === undefined &&
    faqPromoTimeline?.progress() === 0 &&
    !faqPromoTimeline.isActive() &&
    promoContactTimeline?.progress() === 0 &&
    !promoContactTimeline.isActive();

  const playFaqContactDebug = () => {
    if (!isFaqContactDebugCompatible()) {
      return false;
    }

    if (faqContactTimeline.isActive()) {
      if (!faqContactOwnsInert || !faqContactTimeline.reversed()) {
        return false;
      }

      faqContactTimeline.play();
      return true;
    }

    let endpoint;

    try {
      endpoint = validateFaqContactStableEndpoint();
    } catch (error) {
      reportFaqContactError(error);
      return false;
    }

    if (endpoint === "completed") {
      return false;
    }

    if (!prepareFaqContactTimeline()) {
      return false;
    }

    faqContactTimeline.play();
    return true;
  };

  const reverseFaqContactDebug = () => {
    if (!isFaqContactDebugCompatible()) {
      return false;
    }

    if (faqContactTimeline.isActive()) {
      if (!faqContactOwnsInert || faqContactTimeline.reversed()) {
        return false;
      }

      faqContactTimeline.reverse();
      return true;
    }

    try {
      if (validateFaqContactStableEndpoint() !== "completed") {
        return false;
      }
    } catch (error) {
      reportFaqContactError(error);
      return false;
    }

    faqContactTimeline.reverse();
    return true;
  };

  const setFaqContactDebugEndpoint = (progress) => {
    if (
      !isFaqContactDebugCompatible() ||
      faqContactTimeline.isActive() ||
      (progress !== 0 && progress !== 1)
    ) {
      return false;
    }

    let endpoint;

    try {
      endpoint = validateFaqContactStableEndpoint();
    } catch (error) {
      reportFaqContactError(error);
      return false;
    }

    if (progress === 0) {
      if (endpoint === "unprepared") {
        return false;
      }

      return setFaqContactProgressZero();
    }

    if (endpoint !== "completed") {
      if (!prepareFaqContactTimeline()) {
        return false;
      }
    }

    if (!faqContactOwnsInert) {
      return false;
    }

    return setFaqContactProgressOne();
  };

  const isFaqPromoDebugCompatible = () =>
    Boolean(faqPromoTimeline) &&
    hasFaqPromoHooks() &&
    hasStableFaqPromoSourceContext();

  const playFaqPromoDebug = () => {
    if (!isFaqPromoDebugCompatible()) {
      return false;
    }

    if (faqPromoTimeline.isActive()) {
      if (!faqPromoOwnsInteraction || !faqPromoTimeline.reversed()) {
        return false;
      }

      setFaqPromoTransitionInteraction();
      faqPromoTimeline.play();
      return true;
    }

    if (faqPromoTimeline.progress() === 1) {
      return false;
    }

    if (!faqPromoIsPrepared || !faqPromoOwnsInteraction) {
      if (!prepareFaqPromoTimeline()) {
        return false;
      }
    } else {
      try {
        validateFaqPromoProgressZero();
      } catch (error) {
        reportFaqPromoError(error);
        return false;
      }
    }

    setFaqPromoTransitionInteraction();
    faqPromoTimeline.play(0);
    return true;
  };

  const reverseFaqPromoDebug = () => {
    if (!isFaqPromoDebugCompatible()) {
      return false;
    }

    if (faqPromoTimeline.isActive()) {
      if (!faqPromoOwnsInteraction || faqPromoTimeline.reversed()) {
        return false;
      }

      blurFocusWithin([promoVideoRoot]);
      setFaqPromoTransitionInteraction();
      faqPromoTimeline.reverse();
      return true;
    }

    try {
      validateFaqPromoProgressOne();
    } catch (error) {
      reportFaqPromoError(error);
      return false;
    }

    blurFocusWithin([promoVideoRoot]);
    setFaqPromoTransitionInteraction();
    faqPromoTimeline.reverse();
    return true;
  };

  const setFaqPromoDebugEndpoint = (progress) => {
    if (
      !isFaqPromoDebugCompatible() ||
      faqPromoTimeline.isActive() ||
      (progress !== 0 && progress !== 1)
    ) {
      return false;
    }

    if (!faqPromoIsPrepared || !faqPromoOwnsInteraction) {
      if (progress === 0 || !prepareFaqPromoTimeline()) {
        return false;
      }
    } else {
      try {
        if (faqPromoTimeline.progress() === 0) {
          validateFaqPromoProgressZero();
        } else if (faqPromoTimeline.progress() === 1) {
          validateFaqPromoProgressOne();
        } else {
          return false;
        }
      } catch (error) {
        reportFaqPromoError(error);
        return false;
      }
    }

    if (progress === 0) {
      blurFocusWithin([promoVideoRoot]);
      return setFaqPromoProgressZero();
    }

    return setFaqPromoProgressOne();
  };

  const isPromoContactDebugCompatible = () =>
    Boolean(promoContactTimeline) &&
    hasPromoContactHooks() &&
    hasStablePromoContactTimelineContext();

  const playPromoContactDebug = () => {
    if (!isPromoContactDebugCompatible()) {
      return false;
    }

    if (promoContactTimeline.isActive()) {
      if (
        !promoContactOwnsInteraction ||
        !promoContactTimeline.reversed()
      ) {
        return false;
      }

      blurFocusWithin([promoVideoRoot]);
      setPromoContactTransitionInteraction();
      promoContactTimeline.play();
      return true;
    }

    if (promoContactTimeline.progress() === 1) {
      return false;
    }

    if (!promoContactIsPrepared || !promoContactOwnsInteraction) {
      if (!preparePromoContactTimeline()) {
        return false;
      }
    } else {
      try {
        validatePromoContactProgressZero();
      } catch (error) {
        reportPromoContactError(error);
        return false;
      }
    }

    blurFocusWithin([promoVideoRoot]);
    setPromoContactTransitionInteraction();
    promoContactTimeline.play(0);
    return true;
  };

  const reversePromoContactDebug = () => {
    if (!isPromoContactDebugCompatible()) {
      return false;
    }

    if (promoContactTimeline.isActive()) {
      if (
        !promoContactOwnsInteraction ||
        promoContactTimeline.reversed()
      ) {
        return false;
      }

      gsap.set(promoVideoRoot, { visibility: "visible" });
      setPromoContactTransitionInteraction();
      promoContactTimeline.reverse();
      return true;
    }

    try {
      validatePromoContactProgressOne();
    } catch (error) {
      reportPromoContactError(error);
      return false;
    }

    gsap.set(promoVideoRoot, { visibility: "visible" });
    setPromoContactTransitionInteraction();
    promoContactTimeline.reverse();
    return true;
  };

  const setPromoContactDebugEndpoint = (progress) => {
    if (
      !isPromoContactDebugCompatible() ||
      promoContactTimeline.isActive() ||
      (progress !== 0 && progress !== 1)
    ) {
      return false;
    }

    if (!promoContactIsPrepared || !promoContactOwnsInteraction) {
      if (progress === 0 || !preparePromoContactTimeline()) {
        return false;
      }
    } else {
      try {
        if (promoContactTimeline.progress() === 0) {
          validatePromoContactProgressZero();
        } else if (promoContactTimeline.progress() === 1) {
          validatePromoContactProgressOne();
        } else {
          return false;
        }
      } catch (error) {
        reportPromoContactError(error);
        return false;
      }
    }

    if (progress === 0) {
      setContactSceneInert(true);
      gsap.set(promoVideoRoot, { visibility: "visible" });
      return setPromoContactProgressZero();
    }

    blurFocusWithin([promoVideoRoot]);
    return setPromoContactProgressOne();
  };

  const runProfileTrustedReadyAction = async (
    expectedProgress,
    action,
  ) => {
    if (
      !isProfileTrustedDebugCompatible() ||
      profileTrustedTimeline.progress() !== expectedProgress
    ) {
      return false;
    }

    const requestId = ++profileTrustedRequestId;
    const imagesAreReady = await ensureProfileTrustedImageReady();

    if (
      requestId !== profileTrustedRequestId ||
      !isProfileTrustedDebugCompatible() ||
      profileTrustedTimeline.progress() !== expectedProgress
    ) {
      return false;
    }

    if (!imagesAreReady) {
      restoreProfileTrustedStartEndpoint();
      return false;
    }

    try {
      prepareProfileTrustedTimeline();

      if (
        requestId !== profileTrustedRequestId ||
        !isProfileTrustedDebugCompatible() ||
        profileTrustedTimeline.progress() !== 0
      ) {
        restoreProfileTrustedStartEndpoint();
        return false;
      }

      action(profileTrustedTimeline);
      return true;
    } catch (error) {
      reportProfileTrustedError(error);
      restoreProfileTrustedStartEndpoint();
      return false;
    }
  };

  const installProfileRotationDebugHelper = () => {
    if (!import.meta.env.DEV || !profileRotationTimeline) {
      return;
    }

    profileRotationDebug = Object.freeze({
      play: () =>
        state === "profile" &&
        !profileRotation3Timeline?.isActive() &&
        (profileRotation3Timeline?.progress() ?? 0) === 0 &&
        !profileRotation2Timeline?.isActive() &&
        (profileRotation2Timeline?.progress() ?? 0) === 0
          ? startProfileRotationForward()
          : Promise.resolve(false),
      reverse: () =>
        Promise.resolve(
          state === "profile-rotated" &&
            !profileRotation3Timeline?.isActive() &&
            (profileRotation3Timeline?.progress() ?? 0) === 0 &&
            !profileRotation2Timeline?.isActive() &&
            (profileRotation2Timeline?.progress() ?? 0) === 0
            ? startProfileRotationReverse()
            : false,
        ),
      toProfile: () => {
        if (
          (state !== "profile" && state !== "profile-rotated") ||
          profileRotation3Timeline?.isActive() ||
          (profileRotation3Timeline?.progress() ?? 0) !== 0 ||
          profileRotation2Timeline?.isActive() ||
          (profileRotation2Timeline?.progress() ?? 0) !== 0
        ) {
          return Promise.resolve(false);
        }

        setProfileState();
        return Promise.resolve(true);
      },
      toRotated: () => {
        if (
          profileRotation3Timeline?.isActive() ||
          (profileRotation3Timeline?.progress() ?? 0) !== 0 ||
          profileRotation2Timeline?.isActive() ||
          (profileRotation2Timeline?.progress() ?? 0) !== 0
        ) {
          return Promise.resolve(false);
        }

        if (state === "profile-rotated") {
          return Promise.resolve(true);
        }

        if (state !== "profile") {
          return Promise.resolve(false);
        }

        return runProfileRotationDebugAction(() => {
          setProfileRotatedState();
        });
      },
      playSecond: () =>
        state === "profile-rotated" &&
        !profileRotation3Timeline?.isActive() &&
        (profileRotation3Timeline?.progress() ?? 0) === 0
          ? startProfileRotation2Forward()
          : Promise.resolve(false),
      reverseSecond: () =>
        Promise.resolve(
          state === "profile-rotated-2" &&
            !profileRotation3Timeline?.isActive() &&
            (profileRotation3Timeline?.progress() ?? 0) === 0
            ? startProfileRotation2Reverse()
            : false,
        ),
      toRotated1: () => {
        if (
          isTransitioning() ||
          profileRotation3Timeline?.isActive() ||
          (profileRotation3Timeline?.progress() ?? 0) !== 0 ||
          profileRotation2Timeline?.isActive()
        ) {
          return Promise.resolve(false);
        }

        if (state === "profile-rotated") {
          return Promise.resolve(true);
        }

        if (state !== "profile-rotated-2") {
          return Promise.resolve(false);
        }

        setProfileRotatedState();
        return Promise.resolve(true);
      },
      toRotated2: () => {
        if (isTransitioning() || profileRotation3Timeline?.isActive()) {
          return Promise.resolve(false);
        }

        if (
          state === "profile-rotated-3" &&
          profileRotationTimeline?.progress() === 1 &&
          profileRotation2Timeline?.progress() === 1 &&
          profileRotation3Timeline?.progress() === 1
        ) {
          setProfileRotated2State();
          return Promise.resolve(true);
        }

        if ((profileRotation3Timeline?.progress() ?? 0) !== 0) {
          return Promise.resolve(false);
        }

        if (state === "profile-rotated-2") {
          return Promise.resolve(
            !isTransitioning() &&
              profileRotationTimeline?.progress() === 1 &&
              profileRotation2Timeline?.progress() === 1 &&
              profileRotation3Timeline?.progress() === 0 &&
              !profileRotationTimeline?.isActive() &&
              !profileRotation2Timeline?.isActive(),
          );
        }

        if (state !== "profile-rotated") {
          return Promise.resolve(false);
        }

        return runProfileRotation2DebugAction(0, () => {
          setProfileRotated2State();
        });
      },
      playThird: () =>
        state === "profile-rotated-2"
          ? startProfileRotation3Forward()
          : Promise.resolve(false),
      reverseThird: () =>
        Promise.resolve(
          state === "profile-rotated-3"
            ? startProfileRotation3Reverse()
            : false,
        ),
      toRotated3: () => {
        if (state === "profile-rotated-3") {
          return Promise.resolve(
            !isTransitioning() &&
              profileRotationTimeline?.progress() === 1 &&
              profileRotation2Timeline?.progress() === 1 &&
              profileRotation3Timeline?.progress() === 1 &&
              !profileRotationTimeline?.isActive() &&
              !profileRotation2Timeline?.isActive() &&
              !profileRotation3Timeline?.isActive(),
          );
        }

        if (state !== "profile-rotated-2") {
          return Promise.resolve(false);
        }

        return runProfileRotation3DebugAction(0, () => {
          setProfileRotated3State();
        });
      },
      playTrusted: () =>
        runProfileTrustedReadyAction(0, (timeline) => {
          timeline.play(0);
        }),
      reverseTrusted: () => {
        if (
          !isProfileTrustedDebugCompatible() ||
          profileTrustedTimeline.progress() !== 1
        ) {
          return Promise.resolve(false);
        }

        invalidateProfileTrustedRequest();
        profileTrustedTimeline.reverse();
        return Promise.resolve(true);
      },
      toProfileFinal: () => {
        if (!isProfileTrustedDebugCompatible()) {
          return Promise.resolve(false);
        }

        invalidateProfileTrustedRequest();

        try {
          prepareProfileTrustedTimeline();
          return Promise.resolve(true);
        } catch (error) {
          reportProfileTrustedError(error);
          restoreProfileTrustedStartEndpoint();
          return Promise.resolve(false);
        }
      },
      toTrusted: () =>
        runProfileTrustedReadyAction(0, (timeline) => {
          timeline.progress(1, true).pause();
        }),
      playFaq: () => Promise.resolve(playTrustedFaqDebug()),
      reverseFaq: () => Promise.resolve(reverseTrustedFaqDebug()),
      toFaq: () => Promise.resolve(setTrustedFaqDebugEndpoint(1)),
      toTrustedFromFaq: () =>
        Promise.resolve(setTrustedFaqDebugEndpoint(0)),
      playContact: () => Promise.resolve(playFaqContactDebug()),
      reverseContact: () =>
        Promise.resolve(reverseFaqContactDebug()),
      toContact: () =>
        Promise.resolve(setFaqContactDebugEndpoint(1)),
      toFaqFromContact: () =>
        Promise.resolve(setFaqContactDebugEndpoint(0)),
      playPromo: () => Promise.resolve(playFaqPromoDebug()),
      reversePromo: () => Promise.resolve(reverseFaqPromoDebug()),
      toPromo: () => Promise.resolve(setFaqPromoDebugEndpoint(1)),
      toFaqFromPromo: () =>
        Promise.resolve(setFaqPromoDebugEndpoint(0)),
      playPromoContact: () =>
        Promise.resolve(playPromoContactDebug()),
      reversePromoContact: () =>
        Promise.resolve(reversePromoContactDebug()),
      toContactFromPromo: () =>
        Promise.resolve(setPromoContactDebugEndpoint(1)),
      toPromoFromContact: () =>
        Promise.resolve(setPromoContactDebugEndpoint(0)),
      progress: () => profileRotationTimeline?.progress() ?? 0,
      state: () => state,
      secondProgress: () => profileRotation2Timeline?.progress() ?? 0,
      thirdProgress: () => profileRotation3Timeline?.progress() ?? 0,
      trustedProgress: () => profileTrustedTimeline?.progress() ?? 0,
      faqProgress: () => trustedFaqTimeline?.progress() ?? 0,
      contactProgress: () => faqContactTimeline?.progress() ?? 0,
      promoProgress: () => faqPromoTimeline?.progress() ?? 0,
      promoContactProgress: () =>
        promoContactTimeline?.progress() ?? 0,
    });

    window.__profileRotationDebug = profileRotationDebug;
  };

  const reconcileProfileRotationResize = () => {
    if (!profileRotationTimeline || !profileRotationIsPrepared) {
      return true;
    }

    const progress = profileRotationTimeline.progress();
    const wasActive = profileRotationTimeline.isActive();
    const wasReversed = profileRotationTimeline.reversed();

    try {
      profileRotationTimeline.pause();
      profileRotationTimeline.progress(0, true).pause();
      heroMissionTimeline.progress(1, true).pause();
      missionProfileTimeline.progress(1, true).pause();
      setProfileRotationMotionWrappersNeutral();
      profileRotationGeometryCache = undefined;
      profileRotationGeometryCache = measureProfileRotationGeometry();
      profileRotationTimeline.invalidate();
      profileRotationTimeline.progress(progress, true).pause();

      if (wasActive) {
        if (wasReversed) {
          profileRotationTimeline.reverse();
        } else {
          profileRotationTimeline.play();
        }
      }

      return true;
    } catch (error) {
      reportProfileRotationError(error);
      restoreProfileRotationProfileEndpoint();
      return false;
    }
  };

  const reconcileProfileRotation2Resize = () => {
    if (!profileRotation2Timeline || !profileRotation2IsPrepared) {
      return reconcileProfileRotationResize();
    }

    const progress = profileRotation2Timeline.progress();
    const wasActive = profileRotation2Timeline.isActive();
    const wasReversed = profileRotation2Timeline.reversed();

    try {
      profileRotation2Timeline.pause();
      profileRotation2Timeline.progress(0, true).pause();
      setProfileRotation2MotionWrappersNeutral();
      profileRotation2GeometryCache = undefined;

      if (!reconcileProfileRotationResize()) {
        restoreProfileRotation2StartEndpoint();
        return false;
      }

      heroMissionTimeline.progress(1, true).pause();
      missionProfileTimeline.progress(1, true).pause();
      profileRotationTimeline.progress(1, true).pause();
      setProfileRotation2MotionWrappersNeutral();
      profileRotation2GeometryCache = measureProfileRotation2Geometry();
      profileRotation2Timeline.invalidate();
      profileRotation2Timeline.progress(progress, true).pause();

      if (wasActive) {
        if (wasReversed) {
          profileRotation2Timeline.reverse();
        } else {
          profileRotation2Timeline.play();
        }
      }

      return true;
    } catch (error) {
      reportProfileRotationError(error);
      restoreProfileRotation2StartEndpoint();
      profileRotationTimeline.progress(1, true).pause();
      return false;
    }
  };

  const reconcileProfileRotation3Resize = () => {
    if (!profileRotation3Timeline || !profileRotation3IsPrepared) {
      return reconcileProfileRotation2Resize();
    }

    const progress = profileRotation3Timeline.progress();
    const wasActive = profileRotation3Timeline.isActive();
    const wasReversed = profileRotation3Timeline.reversed();

    try {
      profileRotation3Timeline.pause();
      profileRotation3Timeline.progress(0, true).pause();
      setProfileRotation3MotionWrappersNeutral();
      profileRotation3GeometryCache = undefined;

      if (!reconcileProfileRotation2Resize()) {
        restoreProfileRotation3StartEndpoint();
        return false;
      }

      heroMissionTimeline.progress(1, true).pause();
      missionProfileTimeline.progress(1, true).pause();
      profileRotationTimeline.progress(1, true).pause();
      profileRotation2Timeline.progress(1, true).pause();
      setProfileRotation3MotionWrappersNeutral();
      profileRotation3GeometryCache = measureProfileRotation3Geometry();
      profileRotation3Timeline.invalidate();
      profileRotation3Timeline.progress(progress, true).pause();

      if (wasActive) {
        if (wasReversed) {
          profileRotation3Timeline.reverse();
        } else {
          profileRotation3Timeline.play();
        }
      }

      return true;
    } catch (error) {
      reportProfileRotationError(error);
      restoreProfileRotation3StartEndpoint();
      profileRotationTimeline.progress(1, true).pause();
      profileRotation2Timeline.progress(1, true).pause();
      return false;
    }
  };

  const reconcileProfileTrustedResize = () => {
    const progress = profileTrustedTimeline.progress();
    const wasActive = profileTrustedTimeline.isActive();
    const wasReversed = profileTrustedTimeline.reversed();
    const previousTravelY = profileTrustedTravelYCache;

    try {
      profileTrustedTimeline.pause();
      profileTrustedTimeline.progress(0, true).pause();
      heroMissionTimeline.invalidate();
      heroMissionTimeline.progress(1, true).pause();
      invalidateMissionProfileTimeline();
      missionProfileTimeline.progress(1, true).pause();

      if (!reconcileProfileRotation3Resize()) {
        restoreProfileTrustedStartEndpoint();
        return false;
      }

      profileTrustedTravelYCache = undefined;
      profileTrustedTravelYCache = measureProfileTrustedTravelY();
      profileTrustedTimeline.invalidate();
      applyProfileTrustedStartState();
      profileTrustedTimeline.progress(progress, true).pause();
      profileTrustedTimeline.reversed(wasReversed);
      profileTrustedIsPrepared = true;
      reassertProfileTrustedAccessibility();

      if (wasActive) {
        if (wasReversed) {
          profileTrustedTimeline.reverse();
        } else {
          profileTrustedTimeline.play();
        }
      }

      return true;
    } catch (error) {
      reportProfileTrustedError(error);
      profileTrustedTravelYCache = previousTravelY;
      restoreProfileTrustedStartEndpoint();
      return false;
    }
  };

  const reconcileTrustedFaqResize = () => {
    const progress = trustedFaqTimeline.progress();
    const wasActive = trustedFaqTimeline.isActive();
    const wasReversed = trustedFaqTimeline.reversed();
    const controllerState = state;
    const requestId = trustedFaqRequestId;
    const activeRequestId = activeTrustedFaqRequestId;

    try {
      trustedFaqTimeline.pause();
      trustedFaqTimeline.progress(0, true).pause();

      if (!reconcileProfileTrustedResize()) {
        return false;
      }

      if (
        state !== controllerState ||
        trustedFaqRequestId !== requestId ||
        activeTrustedFaqRequestId !== activeRequestId
      ) {
        return false;
      }

      trustedFaqTimeline.progress(progress, true).pause();
      trustedFaqTimeline.reversed(wasReversed);
      reassertProfileTrustedAccessibility();

      if (wasActive) {
        if (wasReversed) {
          trustedFaqTimeline.reverse();
        } else {
          trustedFaqTimeline.play();
        }
      }

      return true;
    } catch (error) {
      reportTrustedFaqError(error);
      return false;
    }
  };

  const reconcileFaqContactResize = () => {
    const progress = faqContactTimeline.progress();
    const wasActive = faqContactTimeline.isActive();
    const wasReversed = faqContactTimeline.reversed();
    const controllerState = state;
    const requestId = faqContactRequestId;
    const activeRequestId = activeFaqContactRequestId;
    const ownedInert = faqContactOwnsInert;
    const faqWasInert = faqRoot.inert;
    const contactWasInert = contactRoot.inert;
    const faqPointerEvents = faqRoot.style.pointerEvents;
    const contactPointerEvents = contactRoot.style.pointerEvents;

    const ownershipWasValid =
      (controllerState === "faq" &&
        !faqWasInert &&
        contactWasInert &&
        faqPointerEvents === "auto" &&
        !contactPointerEvents) ||
      (controllerState === "transitioning-faq-contact-forward" &&
        !faqWasInert &&
        contactWasInert &&
        !faqPointerEvents &&
        !contactPointerEvents &&
        ownedInert) ||
      (controllerState === "contact" &&
        faqWasInert &&
        !contactWasInert &&
        !faqPointerEvents &&
        contactPointerEvents === "auto" &&
        !ownedInert) ||
      (controllerState === "transitioning-contact-faq-reverse" &&
        faqWasInert &&
        contactWasInert &&
        !faqPointerEvents &&
        !contactPointerEvents &&
        !ownedInert);

    if (!ownershipWasValid) {
      return false;
    }

    try {
      faqContactTimeline.pause();

      if (!reconcileTrustedFaqResize()) {
        return false;
      }

      if (
        state !== controllerState ||
        faqContactRequestId !== requestId ||
        activeFaqContactRequestId !== activeRequestId ||
        faqContactOwnsInert !== ownedInert
      ) {
        return false;
      }

      faqContactTimeline.progress(progress, true).pause();
      faqContactTimeline.reversed(wasReversed);
      reassertProfileTrustedAccessibility();

      if (
        faqContactRequestId !== requestId ||
        activeFaqContactRequestId !== activeRequestId ||
        faqContactOwnsInert !== ownedInert
      ) {
        return false;
      }

      if (wasActive) {
        if (wasReversed) {
          faqContactTimeline.reverse();
        } else {
          faqContactTimeline.play();
        }
      }

      return true;
    } catch (error) {
      reportFaqContactError(error);
      return false;
    }
  };

  const reconcileFaqPromoResize = () => {
    const progress = faqPromoTimeline.progress();
    const wasActive = faqPromoTimeline.isActive();
    const wasReversed = faqPromoTimeline.reversed();
    const controllerState = state;
    const requestId = faqContactRequestId;
    const activeRequestId = activeFaqContactRequestId;
    const requestOwnershipWasValid =
      activeRequestId !== undefined &&
      activeRequestId === requestId &&
      (controllerState === "transitioning-faq-promo-video-forward" ||
        controllerState === "transitioning-promo-video-faq-reverse");

    if (
      !requestOwnershipWasValid ||
      !hasLegacyFaqContactProgressZero() ||
      promoContactTimeline.isActive() ||
      promoContactTimeline.progress() !== 0
    ) {
      return false;
    }

    try {
      faqPromoTimeline.pause();

      if (!reconcileTrustedFaqResize()) {
        return false;
      }

      if (
        state !== controllerState ||
        faqContactRequestId !== requestId ||
        activeFaqContactRequestId !== activeRequestId
      ) {
        return false;
      }

      faqPromoTimeline.progress(progress, true).pause();
      faqPromoTimeline.reversed(wasReversed);
      reassertProfileTrustedAccessibility();

      if (
        state !== controllerState ||
        faqContactRequestId !== requestId ||
        activeFaqContactRequestId !== activeRequestId
      ) {
        return false;
      }

      if (wasActive) {
        if (wasReversed) {
          faqPromoTimeline.reverse();
        } else {
          faqPromoTimeline.play();
        }
      }

      return true;
    } catch (error) {
      reportFaqPromoError(error);
      return false;
    }
  };

  const reconcilePromoContactResize = () => {
    const progress = promoContactTimeline.progress();
    const faqPromoProgress = faqPromoTimeline.progress();
    const wasActive = promoContactTimeline.isActive();
    const wasReversed = promoContactTimeline.reversed();
    const controllerState = state;
    const requestId = faqContactRequestId;
    const activeRequestId = activeFaqContactRequestId;
    const isStableEndpoint =
      controllerState === "promo-video" || controllerState === "contact";
    const isProductionTransition =
      controllerState === "transitioning-promo-video-contact-forward" ||
      controllerState === "transitioning-contact-promo-video-reverse";
    const requestOwnershipWasValid =
      (isStableEndpoint && activeRequestId === undefined) ||
      (isProductionTransition &&
        activeRequestId !== undefined &&
        activeRequestId === requestId);

    if (
      !requestOwnershipWasValid ||
      !hasLegacyFaqContactProgressZero() ||
      faqPromoTimeline.isActive() ||
      faqPromoProgress !== 1
    ) {
      return false;
    }

    try {
      promoContactTimeline.pause();

      if (!reconcileTrustedFaqResize()) {
        return false;
      }

      if (
        state !== controllerState ||
        faqContactRequestId !== requestId ||
        activeFaqContactRequestId !== activeRequestId
      ) {
        return false;
      }

      faqPromoTimeline.progress(faqPromoProgress, true).pause();
      promoContactTimeline.progress(progress, true).pause();
      promoContactTimeline.reversed(wasReversed);
      reassertProfileTrustedAccessibility();

      if (
        state !== controllerState ||
        faqContactRequestId !== requestId ||
        activeFaqContactRequestId !== activeRequestId
      ) {
        return false;
      }

      if (wasActive) {
        if (wasReversed) {
          promoContactTimeline.reverse();
        } else {
          promoContactTimeline.play();
        }
      }

      return true;
    } catch (error) {
      reportPromoContactError(error);
      return false;
    }
  };

  const restoreLateSceneResizeFallback = (controllerState) => {
    invalidateFaqContactRequest();
    faqPromoTimeline?.pause();
    promoContactTimeline?.pause();

    if (
      controllerState === "contact" ||
      controllerState === "transitioning-promo-video-contact-forward"
    ) {
      setContactState();
      return;
    }

    if (
      controllerState === "promo-video" ||
      controllerState === "transitioning-contact-promo-video-reverse"
    ) {
      setPromoVideoState();
      return;
    }

    if (controllerState === "transitioning-faq-promo-video-forward") {
      setPromoVideoState();
      return;
    }

    setFaqState();
  };

  const restoreFaqContactResizeFallback = (controllerState) => {
    invalidateFaqContactRequest();
    faqContactTimeline?.pause();

    if (controllerState === "contact") {
      try {
        validateProductionContactEndpoint();
        setContactState();
        return;
      } catch {
        // Fall through to the safe FAQ endpoint.
      }
    }

    setFaqState();
  };

  const restoreTrustedFaqResizeFallback = () => {
    invalidateTrustedFaqRequest();
    trustedFaqTimeline?.pause();
    setTrustedState();
  };

  const restoreProfileTrustedResizeFallback = () => {
    restoreProfileTrustedStartEndpoint();

    if (hasSettledProfileTrustedProfileEndpoint()) {
      setProfileRotated3State();
    } else {
      setProfileRotated2State();
    }
  };

  const reconcileResizeGeometry = () => {
    const gridRowsRefresh =
      refreshCompactMissionGridRowsForResize();
    const didReconcileStore = reconcileProfileStorePortal();
    const didReconcilePhone = reconcileProfilePhonePortal();

    if (gridRowsRefresh) {
      resumeMissionProfileTimelineAfterResize({
        ...gridRowsRefresh,
        didRefresh:
          didReconcileStore &&
          didReconcilePhone &&
          hasCompactMissionGridRowsLock(),
      });
    }

    if (!isCompactMissionViewport()) {
      clearCompactMissionGridRowsLockIfPortalsRestored();
    }

    const hasLateProductionOwnership =
      state === "promo-video" ||
      state === "contact" ||
      state === "transitioning-faq-promo-video-forward" ||
      state === "transitioning-promo-video-faq-reverse" ||
      state === "transitioning-promo-video-contact-forward" ||
      state === "transitioning-contact-promo-video-reverse";

    if (
      hasLateProductionOwnership &&
      promoContactTimeline &&
      (state === "promo-video" ||
        state === "contact" ||
        state === "transitioning-promo-video-contact-forward" ||
        state === "transitioning-contact-promo-video-reverse")
    ) {
      const controllerState = state;

      if (!reconcilePromoContactResize()) {
        restoreLateSceneResizeFallback(controllerState);
      }

      return;
    }

    if (
      hasLateProductionOwnership &&
      faqPromoTimeline &&
      (state === "transitioning-faq-promo-video-forward" ||
        state === "transitioning-promo-video-faq-reverse")
    ) {
      const controllerState = state;

      if (!reconcileFaqPromoResize()) {
        restoreLateSceneResizeFallback(controllerState);
      }

      return;
    }

    if (!hasLateProductionOwnership) {
      if (
        promoContactIsPrepared &&
        (promoContactTimeline?.isActive() ||
          (promoContactTimeline?.progress() ?? 0) > 0)
      ) {
        resetPromoContactDebugToFaqEndpoint();
      }

      if (
        faqPromoIsPrepared &&
        (faqPromoTimeline?.isActive() ||
          (faqPromoTimeline?.progress() ?? 0) > 0)
      ) {
        faqPromoTimeline?.pause();
        blurFocusWithin([promoVideoRoot]);
        resetFaqPromoToFaqEndpoint();
      }
    }

    const contactTimelineIsActive =
      faqContactTimeline?.isActive() ?? false;
    const contactProgress = faqContactTimeline?.progress() ?? 0;

    if (
      faqContactTimeline &&
      (state === "faq" ||
        state === "contact" ||
        state === "transitioning-faq-contact-forward" ||
        state === "transitioning-contact-faq-reverse" ||
        contactTimelineIsActive ||
        contactProgress > 0)
    ) {
      const controllerState = state;

      if (!reconcileFaqContactResize()) {
        restoreFaqContactResizeFallback(controllerState);
      }

      return;
    }

    const faqTimelineIsActive =
      trustedFaqTimeline?.isActive() ?? false;
    const faqProgress = trustedFaqTimeline?.progress() ?? 0;

    if (
      trustedFaqTimeline &&
      (state === "trusted" ||
        state === "faq" ||
        state === "transitioning-trusted-faq-forward" ||
        state === "transitioning-faq-trusted-reverse" ||
        faqTimelineIsActive ||
        faqProgress > 0)
    ) {
      if (!reconcileTrustedFaqResize()) {
        restoreTrustedFaqResizeFallback();
      }

      return;
    }

    const trustedTimelineIsActive =
      profileTrustedTimeline?.isActive() ?? false;
    const trustedProgress = profileTrustedTimeline?.progress() ?? 0;
    const isWaitingForTrustedForward =
      state === "transitioning-profile-trusted-forward" &&
      !trustedTimelineIsActive &&
      trustedProgress === 0;

    if (profileTrustedTimeline && !isWaitingForTrustedForward) {
      invalidateProfileTrustedRequest();
    }

    if (
      profileTrustedTimeline &&
      (state === "trusted" ||
        state === "transitioning-profile-trusted-forward" ||
        state === "transitioning-trusted-profile-reverse" ||
        trustedTimelineIsActive ||
        trustedProgress > 0)
    ) {
      if (!reconcileProfileTrustedResize()) {
        restoreProfileTrustedResizeFallback();
      }

      return;
    }

    if (
      state === "transitioning-profile-rotation-3-forward" ||
      state === "transitioning-profile-rotation-3-reverse"
    ) {
      heroMissionTimeline.invalidate();
      heroMissionTimeline.progress(1, true).pause();
      invalidateMissionProfileTimeline();
      missionProfileTimeline.progress(1, true).pause();

      if (!reconcileProfileRotation3Resize()) {
        setProfileRotated2State();
      }

      return;
    }

    if (
      state === "transitioning-profile-rotation-2-forward" ||
      state === "transitioning-profile-rotation-2-reverse"
    ) {
      heroMissionTimeline.invalidate();
      heroMissionTimeline.progress(1, true).pause();
      invalidateMissionProfileTimeline();
      missionProfileTimeline.progress(1, true).pause();

      if (!reconcileProfileRotation2Resize()) {
        setProfileRotatedState();
      }

      return;
    }

    if (
      state === "transitioning-profile-rotation-forward" ||
      state === "transitioning-profile-rotation-reverse"
    ) {
      heroMissionTimeline.invalidate();
      heroMissionTimeline.progress(1, true).pause();
      invalidateMissionProfileTimeline();
      missionProfileTimeline.progress(1, true).pause();

      if (!reconcileProfileRotationResize()) {
        setProfileState();
      }

      return;
    }

    if (
      state === "transitioning-mission-profile-forward" ||
      state === "transitioning-mission-profile-reverse"
    ) {
      const progress = missionProfileTimeline.progress();
      const wasActive = missionProfileTimeline.isActive();
      const wasReversed = missionProfileTimeline.reversed();

      heroMissionTimeline.invalidate();
      heroMissionTimeline.progress(1, true).pause();
      invalidateMissionProfileTimeline();
      missionProfileTimeline.progress(progress, true).pause();
      profileRotationTimeline?.progress(0, true).pause();
      profileRotationGeometryCache = undefined;

      if (wasActive) {
        if (wasReversed) {
          missionProfileTimeline.reverse();
        } else {
          missionProfileTimeline.play();
        }
      }

      return;
    }

    if (state === "hero") {
      heroMissionTimeline.invalidate();
      invalidateMissionProfileTimeline();
      heroMissionTimeline.progress(0, true).pause();
      missionProfileTimeline.progress(0, true).pause();
      profileRotationTimeline?.progress(0, true).pause();
      profileRotationGeometryCache = undefined;
      return;
    }

    if (state === "mission") {
      restoreCompactMissionTop();
      heroMissionTimeline.invalidate();
      invalidateMissionProfileTimeline();
      heroMissionTimeline.progress(1, true).pause();
      missionProfileTimeline.progress(0, true).pause();
      profileRotationTimeline?.progress(0, true).pause();
      profileRotationGeometryCache = undefined;
      return;
    }

    if (state === "profile") {
      heroMissionTimeline.invalidate();
      invalidateMissionProfileTimeline();
      heroMissionTimeline.progress(1, true).pause();
      missionProfileTimeline.progress(1, true).pause();
      profileRotationTimeline?.progress(0, true).pause();

      if (!reconcileProfileRotationResize()) {
        setProfileState();
      }

      return;
    }

    if (state === "profile-rotated") {
      heroMissionTimeline.invalidate();
      invalidateMissionProfileTimeline();
      heroMissionTimeline.progress(1, true).pause();
      missionProfileTimeline.progress(1, true).pause();
      profileRotation2Timeline?.progress(0, true).pause();
      profileRotation2GeometryCache = undefined;
      profileRotation2IsPrepared = false;

      if (!reconcileProfileRotationResize()) {
        setProfileState();
      }

      return;
    }

    if (state === "profile-rotated-2") {
      heroMissionTimeline.invalidate();
      invalidateMissionProfileTimeline();
      heroMissionTimeline.progress(1, true).pause();
      missionProfileTimeline.progress(1, true).pause();
      profileRotation3Timeline?.progress(0, true).pause();
      profileRotation3GeometryCache = undefined;
      profileRotation3IsPrepared = false;

      if (!reconcileProfileRotation2Resize()) {
        setProfileRotatedState();
      }

      return;
    }

    if (state === "profile-rotated-3") {
      heroMissionTimeline.invalidate();
      invalidateMissionProfileTimeline();
      heroMissionTimeline.progress(1, true).pause();
      missionProfileTimeline.progress(1, true).pause();

      if (!reconcileProfileRotation3Resize()) {
        setProfileRotated2State();
      }
    }
  };

  let viewportWidth = window.innerWidth;
  let viewportHeight = heroScene.offsetHeight;
  let resizeFrame;
  let disposed = false;
  const handleContentLayoutChange = () => {
    if (disposed) {
      return;
    }
    profileRotationImagesReadyPromise = undefined;
    profileTrustedImageReadyPromise = undefined;
    cancelAnimationFrame(resizeFrame);
    resizeFrame = requestAnimationFrame(reconcileViewportResize);
  };
  const handleResize = () => {
    cancelAnimationFrame(resizeFrame);
    resizeFrame = requestAnimationFrame(() => {
      const width = window.innerWidth;
      const height = heroScene.offsetHeight;
      if (
        window.matchMedia("(pointer: coarse)").matches &&
        width === viewportWidth && height === viewportHeight
      ) {
        return;
      }
      viewportWidth = width;
      viewportHeight = height;
      reconcileViewportResize();
    });
  };

  const reconcileViewportResize = () => {
    if (!isCompactMissionViewport()) {
      clearCompactGestureGate({ restoreOwnership: true });
      pendingCompactResizeSettlement = false;

      if (pendingRestoredReconciliationOptions) {
        pendingRestoredReconciliationOptions.settleCompactResize = false;
      }

      reconcileResizeGeometry();
      return;
    }

    scheduleRestoredScrollReconciliation({
      settleCompactResize: true,
    });
  };

  const cleanup = () => {
    const promoMotionRuleWasActive =
      document.documentElement.classList.contains(EXPERIENCE_MOTION_CLASS);

    clearCompactGestureGate();
    invalidateFaqContactRequest();
    invalidateTrustedFaqRequest();
    invalidateProfileTrustedRequest();
    invalidateProfileRotation3Request();
    invalidateProfileRotation2Request();
    invalidateProfileRotationRequest();
    window.removeEventListener("keydown", handleKeydown);
    window.removeEventListener("hashchange", handleHashChange);
    window.removeEventListener("pageshow", handlePageShow);
    window.removeEventListener("resize", handleResize);
    disposed = true;
    window.removeEventListener("website-content-updated", handleContentLayoutChange);
    cancelAnimationFrame(resizeFrame);
    window.removeEventListener("scroll", handleScroll);
    scrollToTopButton?.removeEventListener("click", handleScrollToTop);
    promoVideoActivation?.removeEventListener(
      "click",
      activatePromoVideoInteraction,
    );
    document.removeEventListener(
      "fullscreenchange",
      handlePromoVideoFullscreenChange,
    );
    document.removeEventListener(
      "webkitfullscreenchange",
      handlePromoVideoFullscreenChange,
    );
    cancelPendingExperienceReconciliation();
    releaseTransitionScrollLock();
    setScrollToTopVisible(false);
    blockingObserver?.kill();
    missionIntentObserver?.kill();
    missionProfileTimeline?.pause();
    restoreProfilePhonePortal({ remeasure: false });
    restoreProfileStorePortal({ remeasure: false });
    clearCompactMissionGridRowsLockIfPortalsRestored();

    if (promoContactTimeline) {
      promoContactTimeline.eventCallback("onComplete", null);
      promoContactTimeline.eventCallback("onReverseComplete", null);
      promoContactTimeline.pause();
      blurFocusWithin([promoVideoRoot, contactRoot]);

      if (promoContactIsPrepared) {
        resetPromoContactToPromoEndpoint();
      }

      restorePromoContactInteractionOwnership();
      promoContactTimeline.kill();
    }

    promoContactTimeline = null;
    promoContactIsPrepared = false;
    promoContactOwnsInteraction = false;
    promoContactOriginalPromoInert = undefined;
    promoContactOriginalContactInert = undefined;
    promoContactOriginalPromoPointerEvents = undefined;
    promoContactOriginalContactPointerEvents = undefined;

    if (faqPromoTimeline) {
      faqPromoTimeline.eventCallback("onComplete", null);
      faqPromoTimeline.eventCallback("onReverseComplete", null);
      faqPromoTimeline.pause();
      blurFocusWithin([promoVideoRoot]);

      if (faqPromoIsPrepared) {
        setFaqPromoProgressZero();
      }

      restoreFaqPromoInteractionOwnership();
      faqPromoTimeline.kill();
    }

    if (promoVideoRoot instanceof Element && promoMotionRuleWasActive) {
      gsap.set(promoVideoRoot, {
        clearProps: "opacity,visibility",
      });
    }

    faqPromoTimeline = null;
    faqPromoIsPrepared = false;
    faqPromoOwnsInteraction = false;
    faqPromoOriginalFaqInert = undefined;
    faqPromoOriginalPromoInert = undefined;
    faqPromoOriginalFaqPointerEvents = undefined;
    faqPromoOriginalPromoPointerEvents = undefined;

    if (faqContactTimeline) {
      faqContactTimeline.eventCallback("onComplete", null);
      faqContactTimeline.eventCallback("onReverseComplete", null);
      faqContactTimeline.pause();
      faqContactTimeline.progress(0, true).pause();
      gsap.set(faqRoot, { opacity: 1 });
      gsap.set(contactRoot, { opacity: 0, visibility: "hidden" });
      gsap.set(contactMotion, { yPercent: 100, y: 2 });
      gsap.set(contactTitleMotion, {
        x: 0,
        y: 0,
        xPercent: 28,
        scale: 1,
        rotation: 0,
      });
      setContactSceneInteractive(false);
      restoreFaqContactInertOwnership();
      setContactSceneInert(true);
      faqContactTimeline.kill();
    }

    restoreFaqContactInertOwnership();
    setContactSceneInteractive(false);
    setContactSceneInert(true);

    if (contactRoot instanceof Element) {
      gsap.set(contactRoot, { clearProps: "opacity,visibility" });
    }

    if (contactMotion instanceof Element) {
      gsap.set(contactMotion, { clearProps: "transform" });
    }

    if (contactTitleMotion instanceof Element) {
      gsap.set(contactTitleMotion, { clearProps: "transform" });
    }

    faqContactTimeline = null;
    faqContactIsPrepared = false;
    activeFaqContactRequestId = undefined;
    faqContactOriginalInert = undefined;

    if (trustedFaqTimeline) {
      trustedFaqTimeline.eventCallback("onComplete", null);
      trustedFaqTimeline.eventCallback("onReverseComplete", null);
      trustedFaqTimeline.pause();
      trustedFaqTimeline.progress(0, true).pause();
      gsap.set(trustedRoot, { opacity: 1 });
      trustedFaqTimeline.kill();
    }

    if (faqRoot instanceof Element) {
      gsap.set(faqRoot, { clearProps: "opacity,visibility" });
      setFaqSceneInteractive(false);
    }

    trustedFaqTimeline = null;

    if (profileTrustedTimeline) {
      profileTrustedTimeline.eventCallback("onComplete", null);
      profileTrustedTimeline.eventCallback("onReverseComplete", null);
      profileTrustedTimeline.kill();
    }

    clearProfileTrustedRuntimeProperties();
    profileTrustedTravelYCache = undefined;
    profileTrustedImageReadyPromise = undefined;
    profileTrustedIsPrepared = false;
    profileTrustedTimeline = undefined;
    heroMissionTimeline?.kill();
    missionProfileTimeline?.kill();

    if (profileRotation3Timeline) {
      profileRotation3Timeline.eventCallback("onComplete", null);
      profileRotation3Timeline.eventCallback("onReverseComplete", null);
      profileRotation3Timeline.kill();
    }

    clearProfileRotation3RuntimeProperties();
    profileRotation3GeometryCache = undefined;
    profileRotation3IsPrepared = false;
    profileRotation3Timeline = undefined;

    if (profileRotation2Timeline) {
      profileRotation2Timeline.eventCallback("onComplete", null);
      profileRotation2Timeline.eventCallback("onReverseComplete", null);
      profileRotation2Timeline.kill();
    }

    clearProfileRotation2RuntimeProperties();
    profileRotation2GeometryCache = undefined;
    profileRotation2IsPrepared = false;
    profileRotation2Timeline = undefined;

    if (profileRotationTimeline) {
      profileRotationTimeline.eventCallback("onComplete", null);
      profileRotationTimeline.eventCallback("onReverseComplete", null);
      profileRotationTimeline.kill();
    }

    clearProfileRotationRuntimeProperties();

    if (window.__profileRotationDebug === profileRotationDebug) {
      delete window.__profileRotationDebug;
    }

    profileRotationDebug = undefined;
    profileRotationGeometryCache = undefined;
    profileRotationImagesReadyPromise = undefined;
    profileRotationIsPrepared = false;
    profileRotationTimeline = undefined;
    document.documentElement.classList.remove(EXPERIENCE_MOTION_CLASS);
    cleanupPromoVideoInteraction();

    if (promoVideoRoot instanceof Element && !promoMotionRuleWasActive) {
      gsap.set(promoVideoRoot, {
        clearProps: "opacity,visibility",
      });
    }

    missionScene.inert = false;
    setTrustedSceneInert(false);
    setFaqSceneInert(false);
    setPromoVideoSceneInert(false);
    setContactSceneInert(false);
    setContactSceneInteractive(false);
    setElementsInert(missionOnlyElements, false);
    profileView.inert = false;
    gsap.set(heroScene, { clearProps: "opacity" });
    gsap.set(siteHeader, { clearProps: "opacity,visibility" });
    gsap.set(missionScene, { clearProps: "transform" });
    gsap.set(missionDiagonalMotion, { clearProps: "transform" });
    gsap.set(missionDiagonalMotion, { clearProps: "opacity" });
    gsap.set(missionTitle, { clearProps: "transform" });
    gsap.set(missionTitle, { clearProps: "opacity" });
    gsap.set(missionDescription, { clearProps: "opacity" });
    gsap.set(missionPhone, { clearProps: "transform" });
    gsap.set(missionContent, { clearProps: "transform" });
    gsap.set(profilePhoneMotion, { clearProps: "transform" });
    gsap.set(profileStoreMotion, { clearProps: "transform,width" });
    gsap.set(profileTitleMotion, { clearProps: "transform" });
    gsap.set(profileTitleClip, { clearProps: "visibility" });
    gsap.set(profileView, { clearProps: "opacity" });
    gsap.set(profileDescription, { clearProps: "opacity" });
    gsap.set(profileDescription, { clearProps: "visibility" });
    gsap.set(profileBackground, { clearProps: "visibility" });
    gsap.set(
      [profileDecorativePhoneUpper, profileDecorativePhoneLower],
      { clearProps: "opacity,transform,visibility" },
    );
  };

  try {
    document.documentElement.classList.add(EXPERIENCE_MOTION_CLASS);
    promoVideoActivation?.addEventListener(
      "click",
      activatePromoVideoInteraction,
    );
    document.addEventListener(
      "fullscreenchange",
      handlePromoVideoFullscreenChange,
    );
    document.addEventListener(
      "webkitfullscreenchange",
      handlePromoVideoFullscreenChange,
    );
    resetPromoVideoInteraction();
    setMissionSceneInert(true);
    setTrustedSceneInert(true);
    setFaqSceneInert(true);
    setPromoVideoSceneInert(true);
    setContactSceneInert(true);
    setContactSceneInteractive(false);

    if (!hasValidInitialProfilePhoneGeometry()) {
      throw new Error("Shared-phone Profile motion owner is not neutral.");
    }

    if (!hasValidInitialProfileStoreGeometry()) {
      throw new Error("Shared-store Profile motion owner is not neutral.");
    }

    if (!hasValidInitialProfileTitleGeometry()) {
      throw new Error("Profile title motion owner is not neutral.");
    }

    heroMissionTimeline = gsap
      .timeline({
        paused: true,
        onComplete: setMissionState,
        onReverseComplete: setHeroState,
      })
      .addLabel("hero", 0)
      .addLabel("transition", 0)
      .fromTo(
        heroScene,
        {
          opacity: 1,
          immediateRender: false,
        },
        {
          opacity: 0,
          duration: 0.75,
          ease: "power2.out",
        },
        "transition",
      )
      .fromTo(
        siteHeader,
        {
          autoAlpha: 1,
          immediateRender: false,
        },
        {
          autoAlpha: 0,
          duration: 0.75,
          ease: "power2.out",
        },
        "transition",
      )
      .fromTo(
        missionScene,
        {
          yPercent: 100,
          y: () => getViewportHeight() - missionScene.offsetHeight,
        },
        {
          yPercent: 0,
          y: 0,
          duration: 1.6,
          ease: "power3.inOut",
        },
        "transition",
      )
      .fromTo(
        missionDiagonalMotion,
        {
          y: getMissionBoundaryStartY,
          immediateRender: false,
        },
        {
          y: 0,
          duration: 1.6,
          ease: "power3.inOut",
        },
        "transition",
      )
      .fromTo(
        missionTitle,
        {
          x: getMissionTitleStartX,
          immediateRender: false,
        },
        {
          x: 0,
          duration: 1.6,
          ease: "power3.inOut",
        },
        "transition",
      )
      .fromTo(
        missionPhone,
        {
          x: getMissionPhoneStartX,
          y: getMissionPhoneStartY,
          immediateRender: false,
        },
        {
          x: 0,
          y: 0,
          duration: 1.5,
          ease: "power3.inOut",
        },
        "transition",
      )
      .fromTo(
        missionContent,
        {
          x: () => window.innerWidth * 0.169365,
          y: () => getViewportHeight() * 0.144422,
          immediateRender: false,
        },
        {
          x: 0,
          y: 0,
          duration: 1.5,
          ease: "power3.inOut",
        },
        "transition",
      )
      .addLabel("mission", 1.6);

    missionProfileTimeline = gsap
      .timeline({
        paused: true,
        onComplete: setProfileState,
        onReverseComplete: settleMissionProfileTimelineReverse,
      })
      .addLabel("profile-background", 0)
      .set(
        profileBackground,
        { visibility: "visible" },
        "profile-background",
      )
      .set(
        profileDescription,
        { opacity: 0, clearProps: "visibility" },
        "profile-background",
      )
      .set(
        profileDescription,
        { visibility: "visible" },
        "profile-background+=0.2",
      )
      .set(
        profileTitleMotion,
        { x: getProfileTitleStartX },
        "profile-background",
      )
      .set(
        profileTitleClip,
        { clearProps: "visibility" },
        "profile-background",
      )
      .set(
        profileTitleClip,
        { visibility: "visible" },
        "profile-background+=0.1",
      )
      .fromTo(
        profileView,
        {
          opacity: 0,
          immediateRender: false,
        },
        {
          opacity: 1,
          duration: MISSION_PROFILE_TRANSITION_DURATION,
          ease: "power2.inOut",
        },
        "profile-background",
      )
      .fromTo(
        missionDiagonalMotion,
        {
          opacity: 1,
          immediateRender: false,
        },
        {
          opacity: 0,
          duration: MISSION_PROFILE_TRANSITION_DURATION,
          ease: "power2.inOut",
        },
        "profile-background",
      )
      .fromTo(
        missionTitle,
        {
          opacity: 1,
          immediateRender: false,
        },
        {
          opacity: 0,
          duration: MISSION_PROFILE_TRANSITION_DURATION,
          ease: "power2.inOut",
        },
        "profile-background",
      )
      .fromTo(
        missionDescription,
        {
          opacity: 1,
          immediateRender: false,
        },
        {
          opacity: 0,
          duration: MISSION_PROFILE_TRANSITION_DURATION,
          ease: "power2.inOut",
        },
        "profile-background",
      )
      .fromTo(
        profilePhoneMotion,
        {
          x: 0,
          y: 0,
          scale: 1,
          immediateRender: false,
        },
        {
          x: () => getProfilePhoneTransform().x,
          y: () => getProfilePhoneTransform().y,
          scale: () => getProfilePhoneTransform().scale,
          duration: MISSION_PROFILE_TRANSITION_DURATION,
          ease: "power3.inOut",
        },
        "profile-background",
      )
      .fromTo(
        profileStoreMotion,
        {
          x: 0,
          y: 0,
          immediateRender: false,
        },
        {
          x: () => getProfileStoreTransform().x,
          y: () => getProfileStoreTransform().y,
          duration: MISSION_PROFILE_TRANSITION_DURATION,
          ease: "power3.inOut",
        },
        "profile-background",
      )
      .fromTo(
        profileStoreWidthState,
        {
          value: () => measureProfileStoreWidths().sourceWidth,
          immediateRender: false,
        },
        {
          value: () => measureProfileStoreWidths().targetWidth,
          duration: MISSION_PROFILE_TRANSITION_DURATION,
          ease: "power3.inOut",
          onUpdate: syncProfileStoreWidth,
        },
        "profile-background",
      )
      .fromTo(
        profileDescription,
        {
          opacity: 0,
          immediateRender: false,
        },
        {
          opacity: 1,
          duration: 0.6,
          ease: "power2.out",
        },
        "profile-background+=0.2",
      )
      .fromTo(
        profileTitleMotion,
        {
          x: getProfileTitleStartX,
          immediateRender: false,
        },
        {
          x: 0,
          duration: 0.7,
          ease: "power3.inOut",
        },
        "profile-background+=0.1",
      )
      .set(
        profileDecorativePhoneUpper,
        { visibility: "visible" },
        0.05,
      )
      .fromTo(
        profileDecorativePhoneUpper,
        {
          opacity: 0,
          x: 24,
          y: -12,
          immediateRender: false,
        },
        {
          opacity: 1,
          x: 0,
          y: 0,
          duration: 0.65,
          ease: "power2.out",
        },
        0.05,
      )
      .set(
        profileDecorativePhoneLower,
        { visibility: "visible" },
        0.1,
      )
      .fromTo(
        profileDecorativePhoneLower,
        {
          opacity: 0,
          x: 32,
          y: 16,
          immediateRender: false,
        },
        {
          opacity: 1,
          x: 0,
          y: 0,
          duration: 0.7,
          ease: "power2.out",
        },
        0.1,
      );

    if (hasProfileRotationHooks()) {
      profileRotationTimeline = createProfileRotationTimeline();
      profileRotationTimeline.eventCallback(
        "onComplete",
        setProfileRotatedState,
      );
      profileRotationTimeline.eventCallback(
        "onReverseComplete",
        setProfileState,
      );

      if (hasProfileRotation2Hooks()) {
        profileRotation2Timeline = createProfileRotation2Timeline();
        profileRotation2Timeline.eventCallback(
          "onComplete",
          settleProfileRotation2TimelineForward,
        );
        profileRotation2Timeline.eventCallback(
          "onReverseComplete",
          settleProfileRotation2TimelineReverse,
        );

        if (hasProfileRotation3Hooks()) {
          profileRotation3Timeline = createProfileRotation3Timeline();
          profileRotation3Timeline.eventCallback(
            "onComplete",
            settleProfileRotation3TimelineForward,
          );
          profileRotation3Timeline.eventCallback(
            "onReverseComplete",
            settleProfileRotation3TimelineReverse,
          );
        } else if (import.meta.env.DEV) {
          reportProfileRotationError(
            new Error("Required Phase 12B hooks are unavailable."),
          );
        }
      } else if (import.meta.env.DEV) {
        reportProfileRotationError(
          new Error("Required Phase 11B hooks are unavailable."),
        );
      }

      if (profileRotation3Timeline) {
        if (hasProfileTrustedHooks()) {
          try {
            validateNeutralTrustedMotion();
            profileTrustedTimeline = createProfileTrustedTimeline();
            profileTrustedTimeline.eventCallback(
              "onComplete",
              settleProfileTrustedTimelineForward,
            );
            profileTrustedTimeline.eventCallback(
              "onReverseComplete",
              settleProfileTrustedTimelineReverse,
            );
          } catch (error) {
            reportProfileTrustedError(error);
            profileTrustedTimeline = undefined;
          }
        } else {
          reportProfileTrustedError(
            new Error("Required Phase 12B Trusted hooks are unavailable."),
          );
        }
      }

      if (profileTrustedTimeline) {
        if (hasTrustedFaqHooks()) {
          try {
            trustedFaqTimeline = createTrustedFaqTimeline();
            trustedFaqTimeline.eventCallback(
              "onComplete",
              settleTrustedFaqTimelineForward,
            );
            trustedFaqTimeline.eventCallback(
              "onReverseComplete",
              settleTrustedFaqTimelineReverse,
            );
          } catch (error) {
            reportTrustedFaqError(error);
            trustedFaqTimeline = null;
          }
        } else {
          reportTrustedFaqError(
            new Error("Required Phase 13C FAQ hooks are unavailable."),
          );
        }
      }

      if (trustedFaqTimeline) {
        if (hasFaqContactHooks()) {
          try {
            faqContactTimeline = createFaqContactTimeline();
            faqContactTimeline.eventCallback(
              "onComplete",
              settleFaqContactTimelineForward,
            );
            faqContactTimeline.eventCallback(
              "onReverseComplete",
              settleFaqContactTimelineReverse,
            );
          } catch (error) {
            reportFaqContactError(error);
            faqContactTimeline = null;
          }
        } else {
          reportFaqContactError(
            new Error("Required Phase 14B Contact hooks are unavailable."),
          );
        }
      }

      if (trustedFaqTimeline && hasFaqPromoHooks()) {
        try {
          faqPromoTimeline = createFaqPromoTimeline();
          faqPromoTimeline.eventCallback(
            "onComplete",
            settleFaqPromoTimelineForward,
          );
          faqPromoTimeline.eventCallback(
            "onReverseComplete",
            settleFaqPromoTimelineReverse,
          );
        } catch (error) {
          reportFaqPromoError(error);
          faqPromoTimeline = null;
        }
      } else if (trustedFaqTimeline && import.meta.env.DEV) {
        reportFaqPromoError(
          new Error("Required Phase 15B Promo hooks are unavailable."),
        );
      }

      if (
        faqPromoTimeline &&
        faqContactTimeline &&
        hasPromoContactHooks()
      ) {
        try {
          promoContactTimeline = createPromoContactTimeline();
          promoContactTimeline.eventCallback(
            "onComplete",
            settlePromoContactTimelineForward,
          );
          promoContactTimeline.eventCallback(
            "onReverseComplete",
            settlePromoContactTimelineReverse,
          );
        } catch (error) {
          reportPromoContactError(error);
          promoContactTimeline = null;
        }
      } else if (
        (faqPromoTimeline || faqContactTimeline) &&
        import.meta.env.DEV
      ) {
        reportPromoContactError(
          new Error("Required Phase 15C hooks are unavailable."),
        );
      }

      installProfileRotationDebugHelper();
    } else if (import.meta.env.DEV) {
      reportProfileRotationError(
        new Error("Required Phase 10B hooks are unavailable."),
      );
    }

    blockingObserver = Observer.create({
      type: "wheel,touch",
      preventDefault: true,
      allowClicks: true,
      lockAxis: true,
      tolerance: OBSERVER_TOLERANCE,
      wheelSpeed: -1,
      onUp: startForwardTransition,
      onWheel: markCompactBlockingGestureInput,
      onPress: markCompactBlockingGestureInput,
      onRelease: handleCompactBlockingGestureStop,
      onStop: handleCompactBlockingGestureStop,
    });

    missionIntentObserver = Observer.create({
      type: "wheel,touch",
      preventDefault: false,
      passive: false,
      allowClicks: true,
      lockAxis: true,
      tolerance: OBSERVER_TOLERANCE,
      wheelSpeed: -1,
      debounce: false,
      onUp: routeForwardTransition,
      onDown: routeReverseTransition,
      onPress: () => { nativeScrollGestureOwner = undefined; },
      onRelease: releaseNativeScrollGesture,
      onStop: releaseNativeScrollGesture,
    });

    window.addEventListener("keydown", handleKeydown);
    window.addEventListener("hashchange", handleHashChange);
    window.addEventListener("pageshow", handlePageShow);
    window.addEventListener("resize", handleResize);
    window.addEventListener("website-content-updated", handleContentLayoutChange);
    // Font loading can change title/copy geometry without a viewport resize.
    document.fonts?.ready.then(handleContentLayoutChange);
    window.addEventListener("scroll", handleScroll, { passive: true });
    scrollToTopButton?.addEventListener("click", handleScrollToTop);

    const requestedScene = getHashRequestedScene();
    reconcileScroll({ requestedScene, topPolicy: "hero" });
    scheduleRestoredScrollReconciliation({
      requestedScene,
      topPolicy: "hero",
    });

    return cleanup;
  } catch (error) {
    if (import.meta.env.DEV) {
      console.error("Experience initialization failed", error);
    }
    cleanup();
    return initStaticScrollToTop();
  }
};
