gsap.registerPlugin(ScrollTrigger);
const auraMotion = gsap.matchMedia();
function registerAuraMotion() {
  auraMotion.add('(prefers-reduced-motion: no-preference)', () => {
    const compact = matchMedia('(max-width: 760px)').matches;
    const distance = compact ? 18 : 38;
    function enter(selector, from, stagger = 0) {
      const elements = gsap.utils.toArray(selector);
      if (!elements.length) return;
      gsap.from(elements, {
        ...from, stagger, duration: compact ? .7 : 1.05, ease: 'power3.out',
        immediateRender: false,
        scrollTrigger: { trigger: elements[0], start: 'top 88%', toggleActions: 'play reset play reset' }
      });
    }

    // Move the product or supporting layer while the reading surface stays steady.
    enter('#ecosystem .portfolio-art', { scale: .95, y: distance / 2 });
    enter('.market-role .editorial-photo', { y: distance, scale: .98 }, .14);
    enter('#trusted .trust-phones', { x: -distance, rotationY: -6, transformPerspective: 900 });
    enter('#faq details', { x: -distance / 2 }, .045);
    gsap.from('.film-panel .community-photo', {
      scale: 1.07, transformOrigin: '65% 45%', duration: 5, ease: 'power2.out',
      scrollTrigger: { trigger: '.film-panel', start: 'top 88%', once: true }
    });
    gsap.from('#contact .contact-flap', {
      scaleY: -0.65, transformOrigin: 'center top', duration: .85, ease: 'power2.inOut',
      scrollTrigger: { trigger: '#contact .contact-email', start: 'top 90%', once: true }
    });
    gsap.from('#download .download-devices img', {
      y: 32, rotation: -4, opacity: 0, duration: 1.1, stagger: .16, ease: 'power3.out',
      scrollTrigger: { trigger: '.download-devices', start: 'top 95%', once: true }
    });
    enter('#download .store-badge', { y: distance / 2 }, .12);
    enter('.footer-lead nav', { y: distance / 2 }, .10);
    if (matchMedia('(min-width: 761px)').matches) {
      gsap.to('.aura-stage', { y: 28, ease: 'none',
        scrollTrigger: { trigger: '.campaign-hero', start: 'top top', end: 'bottom top', scrub: true }
      });

    }
  });
}
registerAuraMotion();

const mission = document.querySelector('#mission');
const sceneButtons = [...mission.querySelectorAll('.mission-scenes button')];
const scenePhotos = [...mission.querySelectorAll('.mission-backdrop i')];
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
let sceneIndex = 0;
const sceneCount = mission.querySelector(".scene-count");
let sceneProgress;
let sceneVisible = false;

function showScene(index) {
  if (index === sceneIndex) return;
  const previous = sceneIndex;
  sceneIndex = index;
  sceneCount.textContent = (index + 1) + ' | ' + scenePhotos.length;
  sceneCount.setAttribute('aria-label', 'Scene ' + (index + 1) + ' of ' + scenePhotos.length);
  mission.querySelector("#mission-title + p").textContent = sceneButtons[index].dataset.caption;
  sceneButtons.forEach((button, i) => {
    button.setAttribute('aria-pressed', String(i === index));
    scenePhotos[i].classList.toggle('previous', i === previous);
    scenePhotos[i].classList.toggle('current', i === index);
  });
}

function updateSlideshow() {
  sceneProgress?.cancel();
  const staticMode = reducedMotion.matches || document.body.classList.contains('motion-paused');
  const stopped = staticMode || !sceneVisible || document.hidden;
  mission.toggleAttribute('data-still', stopped);
  if (stopped) return;
  sceneProgress = sceneButtons[sceneIndex].querySelector('i').animate(
    [{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }],
    { duration: 6500, easing: 'linear' }
  );
  sceneProgress.onfinish = () => advanceScene(1);
}

function advanceScene(direction) {
  showScene((sceneIndex + direction + scenePhotos.length) % scenePhotos.length);
  updateSlideshow();
}

mission.querySelector('.scene-prev').addEventListener('click', () => advanceScene(-1));
mission.querySelector('.scene-next').addEventListener('click', () => advanceScene(1));
sceneButtons.forEach((button, index) => button.addEventListener('click', () => {
  showScene(index);
  updateSlideshow();
}));
new IntersectionObserver(([entry]) => {
  sceneVisible = entry.isIntersecting;
  updateSlideshow();
}, {threshold: .15}).observe(mission);
reducedMotion.addEventListener('change', updateSlideshow);
document.addEventListener('visibilitychange', updateSlideshow);

// Mission photo entrance, independent of the slideshow's crossfade.
function observeMissionPhoto() {
  const entrance = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) {
      mission.classList.remove('photo-unfolding');
    } else if (entry.intersectionRatio >= .42 ||
               entry.intersectionRect.height >= window.innerHeight * .55) {
      mission.classList.add('photo-unfolding');
    }
  }, { threshold: Array.from({ length: 51 }, (_, i) => i / 50) });
  mission.classList.add('photo-ready');
  entrance.observe(mission);
}
const openingCurtain = document.querySelector('.biome-intro')?.getAnimations()[0];
if (openingCurtain) openingCurtain.finished.then(observeMissionPhoto, observeMissionPhoto);
else observeMissionPhoto();

// Each element gets its own entry point, including on tall mobile sections.
function observeHomepageReveals() {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) {
        entry.target.classList.remove('page-entering');
      } else if (entry.intersectionRatio >= .25) {
        entry.target.classList.add('page-entering');
      }
    }
  }, { threshold: [0, .25] });

  const titles = document.querySelectorAll('main section:not(#mission) h2, #footer .brand');
  const artwork = document.querySelectorAll('#profile .profile-display, #ecosystem .portfolio-art, .market-role .editorial-photo, #trusted .trust-phones, #promotional-video .community-photo');
  for (const element of [...titles, ...artwork]) {
    element.classList.add(element.matches('h2, .brand') ? 'scroll-title' : 'scroll-art');
    observer.observe(element);
  }
}
if (openingCurtain) openingCurtain.finished.then(observeHomepageReveals, observeHomepageReveals);
else observeHomepageReveals();
