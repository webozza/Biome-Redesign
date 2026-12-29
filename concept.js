const menu = document.querySelector('.menu-toggle');
const links = document.querySelector('.nav-links');
const discover = links.querySelector('.nav-discover');
const discoverButton = discover.querySelector('button');
const discoverLinks = discover.querySelector('#discover-links');
function setDiscover(open) {
  discoverButton.setAttribute('aria-expanded', String(open));
  discoverLinks.hidden = !open;
}
discoverButton.addEventListener('click', () => setDiscover(discoverLinks.hidden));
document.addEventListener('click', event => {
  if (!discover.contains(event.target)) setDiscover(false);
});
discover.addEventListener('focusout', event => {
  if (!discover.contains(event.relatedTarget)) setDiscover(false);
});
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return;
  if (!discoverLinks.hidden) {
    setDiscover(false);
    discoverButton.focus();
  } else if (links.classList.contains('open')) {
    links.classList.remove('open');
    menu.setAttribute('aria-expanded', 'false');
    menu.focus();
  }
});
menu.addEventListener('click', () => {
  const open = menu.getAttribute('aria-expanded') !== 'true';
  menu.setAttribute('aria-expanded', String(open)); links.classList.toggle('open', open);
});
links.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  setDiscover(false);
  menu.setAttribute('aria-expanded','false'); links.classList.remove('open');
}));
if (!matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
  document.documentElement.classList.add('js-motion');
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) {entry.target.classList.add('visible'); observer.unobserve(entry.target);}
  }), {threshold:.08});
  document.querySelectorAll('.reveal').forEach(element => observer.observe(element));
}
const information = {
  bmid: ['Your Biome identity', '<p>BMID is optional. You can use your social profile and browse public campaigns while you decide whether to apply.</p><ol class="bmid-steps"><li><strong>Prepare your profile</strong>Complete the identity and supported social-account requirements.</li><li><strong>Submit for review</strong>Send your BMID application and follow its status in the app.</li><li><strong>Use your approved features</strong>Your approved identity and roles determine which portfolio and Marketplace features you can use.</li></ol>'],
  content: ['Content & Box', '<p>BMID Content is internal content. Box covers supported external content.</p><p>Own and Share declarations describe the submission. Share requires acceptance from the tagged verified user. Availability depends on supported platforms and permissions.</p><p>Approval is not proof of copyright ownership or authenticity.</p>'],
  voting: ['Community voting', '<p>Eligible verified members can respond with Accept, Ignore or Refuse. Eligibility, thresholds and outcomes follow the configured rules.</p><p>Unverified users cannot vote. Group permissions are policy-dependent; Direct Brand business approval alone does not grant voting privileges.</p>'],
  gateway: ['Your Bio Gateway', '<p>Gateway connects eligible approved content under current account and content permissions. Unverified users cannot create a Gateway.</p><p>In the app, use an approved BMID Content post as the anchor and choose an eligible approved Box source to link to it.</p>'],
  individual: ['Individual BMID steps', '<ol><li>Use your existing linked account or register with the shared Biome identity.</li><li>Complete the required identity and supported-social steps.</li><li>Submit your BMID application for Admin review.</li><li>After BMID approval, apply separately for Creator or Brand access, or both.</li></ol>'],
  group: ['Group BMID steps', '<ol><li>Register in your group’s name.</li><li>Provide Group information, supporting documents and the authorised representative’s details.</li><li>Complete Group BMID review.</li><li>Request separate Brand access approval for Marketplace.</li></ol><p>Approved Groups can participate as Brands.</p>'],
  brand: ['Planned Brand requirements', '<p>Direct Brand registration is planned. This route will require business and representative review.</p><ol><li>Sign in with the central Biome identity.</li><li>Provide business information and private supporting documents.</li><li>Complete authorised representative and Admin review.</li><li>Receive Brand-only Marketplace access after approval, without an Individual BMID prerequisite.</li></ol><p>Business approval alone does not grant Creator, BMID voting, transfer or Gateway privileges.</p>']
};
const dialog = document.querySelector('#info-dialog');
document.querySelectorAll('[data-info]').forEach(button => button.addEventListener('click', () => {
  dialog.classList.toggle('ecosystem-dialog', Boolean(button.closest('#ecosystem')));
  const [title, copy] = information[button.dataset.info];
  document.querySelector('#dialog-title').textContent = title;
  document.querySelector('#dialog-copy').innerHTML = copy; dialog.showModal();
}));
dialog.querySelectorAll('.close,.close-bottom').forEach(button => button.addEventListener('click', () => dialog.close()));
dialog.addEventListener('click', event => {if(event.target === dialog) {const box=dialog.getBoundingClientRect(); if(event.clientX<box.left||event.clientX>box.right||event.clientY<box.top||event.clientY>box.bottom) dialog.close();}});
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
const header = document.querySelector('.nav-shell');
const depthArt = [...document.querySelectorAll('[data-depth]')];
const scrollJump = document.querySelector('.scroll-jump');
const jumpLabel = scrollJump.querySelector('.jump-label');
const jumpArrow = scrollJump.querySelector('.jump-arrow');
let scrollFrame;
function syncScrollEffects() {
  header.classList.toggle('scrolled',window.scrollY > 30);
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const jumpTarget = window.scrollY >= maxScroll / 2 ? '#home' : '#footer';
  if (scrollJump.getAttribute('href') !== jumpTarget) {
    const toTop = jumpTarget === '#home';
    const label = toTop ? 'Back to top' : 'Go to bottom';
    scrollJump.setAttribute('href', jumpTarget);
    scrollJump.setAttribute('aria-label', label);
    jumpLabel.textContent = label;
    jumpArrow.textContent = toTop ? '↑' : '↓';
  }
  if (!reduceMotion.matches && window.innerWidth > 760) {
    for (const element of depthArt) {
      const rect=element.getBoundingClientRect();
      if (rect.bottom>0 && rect.top<window.innerHeight) {
        const shift=Math.max(-18,Math.min(18,(window.innerHeight/2-rect.top-rect.height/2)*.045));
        element.style.setProperty('--art-shift',`${shift}px`);
      }
    }
  }
  scrollFrame=null;
}
window.addEventListener('scroll',()=>{if(!scrollFrame)scrollFrame=requestAnimationFrame(syncScrollEffects);},{passive:true});
window.addEventListener('resize',syncScrollEffects); syncScrollEffects();

// Replay the reading reveal on entry and pause decorative motion offscreen.
if ('IntersectionObserver' in window) {
  const sectionMotion = new IntersectionObserver(entries => {
    for (const entry of entries) {
      entry.target.classList.toggle('reading-visible', entry.isIntersecting);
    }
  }, { threshold: 0.15 });
  document.querySelectorAll('.identity-intro, .definition-copy, .bmid-maker, .access-photo, .access-layout .access-timeline li, #marketplace [data-reading-reveal]')
    .forEach(element => sectionMotion.observe(element));
}
