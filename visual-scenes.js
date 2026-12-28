/* Original Biome connection field. No text animation or copied reference assets. */
(() => {
  const media = matchMedia('(prefers-reduced-motion: reduce)');
  const paused = () => media.matches || document.body.classList.contains('motion-paused');
  const tabs=[...document.querySelectorAll('[data-screen]')];
  const product = document.querySelector('.profile-main');
  const names = {profile:'Personal Biome profile', story:'Create a story in Biome Aura', post:'Create a post in Biome Aura'};
  const panel=document.querySelector('#profile-stage');
  const captions = {
    profile: 'Choose a profile photo, write your bio and add your public social links.',
    story: 'Capture a moment from your day and share it as a story.',
    post: 'Choose a photo or video, add a caption and publish it to your profile.'
  };
  const caption = document.querySelector('#profile-caption');
  let visible = false;
  let manual = false;
  let timer;
  function cycleScreens() {
    clearInterval(timer);
    if (!visible || manual || paused() || document.hidden) return;
    timer = setInterval(() => {
      const current = tabs.findIndex(tab => tab.getAttribute('aria-selected') === 'true');
      select(tabs[(current + 1) % tabs.length]);
    }, 3500);
  }
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    panel.classList.toggle('in-view', visible);
    cycleScreens();
  }, { threshold: .3 }).observe(panel);
  function takeControl() { manual = true; clearInterval(timer); }
  tabs.forEach(tab => {
    tab.addEventListener('click', takeControl);
    tab.addEventListener('focus', takeControl);
  });
  document.addEventListener('visibilitychange', cycleScreens);
  media.addEventListener('change', cycleScreens);
  let swapAnimation;
  function select(tab){
    if(tab.getAttribute('aria-selected')==='true')return;
    tabs.forEach(t=>{const selected=t===tab;t.setAttribute('aria-selected',String(selected));t.tabIndex=selected?0:-1;});
    panel.setAttribute('aria-labelledby',tab.id);
    panel.dataset.screen = tab.dataset.screen;
    caption.textContent = captions[tab.dataset.screen];
    swapAnimation?.cancel();
    product.src = 'concept-assets/' + tab.dataset.screen + '.png';
    product.alt = names[tab.dataset.screen];
    if (!paused()) {
      swapAnimation = product.animate([{ opacity: .55 }, { opacity: 1 }], { duration: 360 });
    }
  }
  tabs.forEach((tab,i)=>{
    tab.addEventListener('click',()=>select(tab));
    tab.addEventListener('keydown',event=>{
      if(!['ArrowRight','ArrowLeft','Home','End'].includes(event.key))return;
      event.preventDefault();
      const index=event.key==='Home'?0:event.key==='End'?tabs.length-1:(i+(event.key==='ArrowRight'?1:tabs.length-1))%tabs.length;
      select(tabs[index]);tabs[index].focus();
    });
  });

})();

document.querySelectorAll('[data-demo]').forEach(link => {
  link.addEventListener('click', () => {
    document.querySelector('[data-screen="' + link.dataset.demo + '"]').click();
  });
});

(() => {
  const list = document.querySelector('.portfolio-tabs');
  const tabs = [...list.querySelectorAll('[role=tab]')];
  const scenes = document.querySelectorAll('.portfolio-scene');
  const art = document.querySelector('.portfolio-art');
  const section = list.closest('section');
  const symbols = section.querySelectorAll('.bmid-symbol');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const dialog = document.querySelector('#info-dialog');
  let selected = 0;
  let visible = false;
  let timer;

  function schedule() {
    clearTimeout(timer);
    if (!visible || document.hidden || reduced.matches || dialog.open ||
        document.body.classList.contains('motion-paused') || section.contains(document.activeElement)) return;
    timer = setTimeout(() => select((selected + 1) % tabs.length), 8000);
  }
  function select(index) {
    tabs.forEach((tab, i) => {
      const active = i === index;
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
      document.getElementById(tab.getAttribute('aria-controls')).hidden = !active;
      scenes[i].classList.toggle('current', active);
      symbols[i].classList.toggle('is-active', active);
    });
    selected = index;
    list.style.setProperty('--tab', index);
    schedule();
  }
  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => select(index));
    tab.addEventListener('keydown', event => {
      const targets = { Home: 0, End: tabs.length - 1, ArrowLeft: (index + tabs.length - 1) % tabs.length, ArrowRight: (index + 1) % tabs.length };
      if (!(event.key in targets)) return;
      event.preventDefault();
      select(targets[event.key]);
      tabs[targets[event.key]].focus();
    });
  });
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    section.classList.toggle('in-view', visible);
    if (visible) art.classList.add('lit');
    schedule();
  }).observe(art);
  section.addEventListener('focusin', schedule);
  section.addEventListener('focusout', () => queueMicrotask(schedule));
  dialog.addEventListener('close', schedule);
  document.addEventListener('visibilitychange', schedule);
  reduced.addEventListener('change', schedule);
})();

new IntersectionObserver(([entry]) => {
  entry.target.classList.toggle('in-view', entry.isIntersecting);
}).observe(document.querySelector('#marketplace'));

const symbolObserver = new IntersectionObserver(entries => {
  for (const entry of entries) entry.target.classList.toggle('symbols-visible', entry.isIntersecting);
});
document.querySelectorAll('.section-symbols').forEach(layer => symbolObserver.observe(layer.parentElement));

const registrationCards = document.querySelectorAll('.registration-pass');
const roleArrival = new IntersectionObserver(entries => {
  for (const entry of entries) {
    entry.target.classList.toggle('assembling', entry.isIntersecting);
  }
}, { threshold: .12 });
const introOverlay = document.querySelector('.biome-intro');
const introAnimation = introOverlay?.getAnimations()[0];
function observeRegistration() {
  registrationCards.forEach(card => roleArrival.observe(card));
}
function dismissIntro() {
  introOverlay?.remove();
}
function finishIntro() {
  dismissIntro();
  document.removeEventListener('focusin', dismissIntro);
  observeRegistration();
}
if (introAnimation) {
  document.addEventListener('focusin', dismissIntro, { once: true });
  introAnimation.finished.then(finishIntro, finishIntro);
} else {
  finishIntro();
}

const heroScene = document.querySelector('.campaign-hero');
const finePointer = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
heroScene.addEventListener('pointermove', event => {
  if (!finePointer.matches || document.body.classList.contains('motion-paused')) return;
  const bounds = heroScene.getBoundingClientRect();
  const position = (event.clientX - bounds.left) / bounds.width - .5;
  heroScene.style.setProperty('--device-tilt', position * 9 + 'deg');
});
heroScene.addEventListener('pointerleave', () => heroScene.style.removeProperty('--device-tilt'));

const reviewDetails = document.querySelector('.review-details');
const reviewArrival = new IntersectionObserver(([entry], observer) => {
  if (!entry.isIntersecting) return;
  reviewDetails.classList.add('in-view');
  reviewDetails.closest('#trusted').classList.add('review-visible');
  observer.disconnect();
}, { threshold: .45 });
reviewArrival.observe(reviewDetails);

const faqConversation = document.querySelector('.faq-conversation');
const faqReply = faqConversation.querySelector('.faq-reply');
const faqArrival = new IntersectionObserver(([entry], observer) => {
  if (!entry.isIntersecting) return;
  faqConversation.classList.add('conversation-visible');
  observer.disconnect();
});
faqArrival.observe(faqConversation);
document.querySelector('.faq-list').addEventListener('toggle', event => {
  if (!event.target.open || document.body.classList.contains('motion-paused') ||
      matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  faqReply.querySelectorAll('circle').forEach((dot, index) => {
    dot.getAnimations().forEach(animation => animation.cancel());
    dot.animate([{ opacity: .35 }, { opacity: 1, transform: 'translateY(-3px)' }, { opacity: 1 }],
      { duration: 420, delay: 85 * index, easing: 'ease-in-out' });
  });
  faqReply.getAnimations().forEach(animation => animation.cancel());
  faqReply.animate([
    { transform: 'translateY(0)' },
    { transform: 'translateY(-6px)', offset: .4 },
    { transform: 'translateY(0)' }
  ], { duration: 550, easing: 'ease-in-out' });
}, true);

const filmSection = document.querySelector('#promotional-video');
const filmCopy = filmSection.querySelector('.film-copy');
const watchLink = filmCopy.querySelector('a');
const player = filmSection.querySelector('.film-player');
const screenArea = player.querySelector('.film-screen');
const closeFilm = player.querySelector('button');

const filmPanel = player.parentElement;
player.hidden = false;
player.inert = true;
let panelResize;

function showFilm(playing) {
  const startHeight = filmPanel.getBoundingClientRect().height;
  panelResize?.cancel();
  filmPanel.classList.toggle('is-playing', playing);
  filmCopy.inert = playing;
  player.inert = !playing;
  if (document.body.classList.contains('motion-paused') ||
      matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const endHeight = filmPanel.getBoundingClientRect().height;
  panelResize = filmPanel.animate([
    { height: startHeight + 'px', minHeight: '0' },
    { height: endHeight + 'px', minHeight: '0' }
  ], { duration: 480, easing: 'cubic-bezier(.22,.75,.25,1)' });
}

// Some mobile browsers give the cross-origin player a smaller viewport than its iframe.
const youtubeOrigin = 'https://www.youtube-nocookie.com';
window.addEventListener('message', event => {
  const frame = screenArea.querySelector('iframe');
  if (event.origin !== youtubeOrigin || !frame || event.source !== frame.contentWindow ||
      typeof event.data !== 'string' || frame.dataset.measured) return;
  let message;
  try { message = JSON.parse(event.data); } catch { return; }
  const size = message?.info?.size;
  if (message.event !== 'initialDelivery' || !size?.width || !size.height) return;
  frame.dataset.measured = 'true';
  const ratio = window.devicePixelRatio;
  if (ratio <= 1 || Math.abs(size.width * ratio - screenArea.clientWidth) > 3 ||
      Math.abs(size.height * ratio - screenArea.clientHeight) > 3) return;
  frame.style.width = frame.style.height = (ratio * 100) + '%';
});

watchLink.addEventListener('click', event => {
  if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  const frame = document.createElement('iframe');
  frame.title = 'Discover Biome Aura video player';
  frame.allow = 'autoplay; encrypted-media; fullscreen; picture-in-picture';
  frame.allowFullscreen = true;
  frame.referrerPolicy = 'strict-origin-when-cross-origin';
  const videoId = new URL(watchLink.href).searchParams.get('v');
  const embed = new URL('/embed/' + encodeURIComponent(videoId), youtubeOrigin);
  embed.search = new URLSearchParams({ autoplay: '1', playsinline: '1', enablejsapi: '1', origin: location.origin });
  frame.addEventListener('load', () => {
    frame.contentWindow?.postMessage(JSON.stringify({ event: 'listening', id: 'biome-film', channel: 'widget' }), youtubeOrigin);
  });
  frame.src = embed.href;
  showFilm(true);
  screenArea.replaceChildren(frame);
  frame.focus({ preventScroll: true });
});

closeFilm.addEventListener('click', () => {
  screenArea.replaceChildren();
  showFilm(false);
  watchLink.focus({ preventScroll: true });
});

const supportForm = document.querySelector('.support-form');
supportForm.addEventListener('submit', event => {
  event.preventDefault();
  const fields = new FormData(supportForm);
  const subject = encodeURIComponent('Biome Aura enquiry from ' + fields.get('name'));
  const body = encodeURIComponent(fields.get('message') + '\n\n' + fields.get('name') + '\n' + fields.get('email'));
  const draft = document.createElement('a');
  draft.href = supportForm.action + '?subject=' + subject + '&body=' + body;
  draft.target = '_blank';
  draft.rel = 'noopener';
  draft.click();
});

document.querySelectorAll('.market-role ol').forEach(roadmap => {
  const steps = [...roadmap.children];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  let visible = false;
  let timer;
  function update() {
    clearInterval(timer);
    steps.forEach(step => step.classList.remove('roadmap-current'));
    if (!visible || reduce.matches || document.hidden || document.body.classList.contains('motion-paused')) {
      return;
    }
    let index = 0;
    steps[index].classList.add('roadmap-current');
    timer = setInterval(() => {
      steps[index].classList.remove('roadmap-current');
      index = (index + 1) % steps.length;
      steps[index].classList.add('roadmap-current');
    }, 2400);
  }
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    update();
  }).observe(roadmap);
  reduce.addEventListener('change', update);
  document.addEventListener('visibilitychange', update);
});

const marketPanelObserver = new IntersectionObserver(entries => {
  for (const entry of entries) {
    entry.target.classList.toggle('float-visible', entry.isIntersecting);
  }
});
document.querySelectorAll('.market-role').forEach(panel => marketPanelObserver.observe(panel));
