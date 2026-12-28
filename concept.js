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
const roles = {
  creator: ['Find a campaign<br>and submit a bid.', 'Explore campaigns, express interest and submit bids. Keep agreed milestones, delivery and feedback together in your workspace.'],
  brand: ['Publish a brief<br>and choose a Creator.', 'Create campaigns, review Creator interest and bids, and manage agreed work through milestones, evidence and delivery review.']
};
const campaignSteps = {
  creator: [
    ['Find a brief', 'Browse public campaigns and read what the Brand wants to make.'],
    ['Propose your work', 'After role approval, express interest or submit a bid for the brief.'],
    ['Deliver the project', 'Follow the agreed milestones and submit your work for review.']
  ],
  brand: [
    ['Publish a campaign', 'With approved Brand access, describe the brief and the work you need.'],
    ['Choose a Creator', 'Review interest and bids, then agree on the work and milestones.'],
    ['Review delivery', 'Check submitted evidence and give feedback on the agreed deliverables.']
  ]
};
const tabs = [...document.querySelectorAll('[data-role]')];
const browse = document.querySelector('.market-browse');
const browseLink = browse.querySelector('a');
const creatorAction = {
  title: browse.querySelector('h3').textContent,
  description: browse.querySelector('p').textContent,
  url: browseLink.href,
  label: 'Browse campaigns'
};
const brandAction = {
  title: 'Join as a Brand',
  description: 'Explore the registration routes and approval steps for Brand access.',
  url: '#join',
  label: 'Explore Brand eligibility'
};
function selectRole(tab) {
  const isCreator = tab.dataset.role === 'creator';
  const action = isCreator ? creatorAction : brandAction;
  browse.querySelector('h3').textContent = action.title;
  browse.querySelector('p').textContent = action.description;
  browseLink.href = action.url;
  browseLink.target = isCreator ? '_blank' : '_self';
  browseLink.firstChild.textContent = action.label + ' ';
  browseLink.querySelector('span').textContent = isCreator ? '↗' : '↓';
  tabs.forEach(item => {item.setAttribute('aria-selected',String(item === tab)); item.tabIndex = item === tab ? 0 : -1;});
  document.querySelector('#marketplace').dataset.role = tab.dataset.role;
  const panel = document.querySelector('#role-copy');
  panel.setAttribute('aria-labelledby',tab.id);
  panel.querySelector('h3').innerHTML = roles[tab.dataset.role][0];
  panel.querySelector('p').textContent = roles[tab.dataset.role][1];
  document.querySelectorAll('.journey-path > div').forEach((step, index) => {
    const [title, description] = campaignSteps[tab.dataset.role][index];
    step.querySelector('h4').textContent = title;
    step.querySelector('p').textContent = description;
  });
}
tabs.forEach(tab => {
  tab.addEventListener('click', () => selectRole(tab));
  tab.addEventListener('keydown', event => {
    if (['ArrowLeft','ArrowRight','Home','End'].includes(event.key)) {
      event.preventDefault(); const next = event.key === 'Home' ? tabs[0] : event.key === 'End' ? tabs[1] : tabs.find(item => item !== tab);
      selectRole(next); next.focus();
    }
  });
});
selectRole(tabs[0]);
const information = {
  bmid: ['Your Biome identity', '<p>BMID is optional. You can use your social profile and browse public campaigns while you decide whether to apply.</p><ol class="bmid-steps"><li><strong>Prepare your profile</strong>Complete the identity and supported social-account requirements.</li><li><strong>Submit for review</strong>Send your BMID application and follow its status in the app.</li><li><strong>Use your approved features</strong>Your approved identity and roles determine which portfolio and Marketplace features you can use.</li></ol>'],
  content: ['Content & Box', '<p>BMID Content is internal content. Box covers supported external content.</p><p>Own and Share declarations describe the submission. Share requires acceptance from the tagged verified user. Availability depends on supported platforms and permissions.</p><p>Approval is not proof of copyright ownership or authenticity.</p>'],
  voting: ['Community voting', '<p>Eligible verified members can respond with Accept, Ignore or Refuse. Eligibility, thresholds and outcomes follow the configured rules.</p><p>Unverified users cannot vote. Group permissions are policy-dependent; Direct Brand business approval alone does not grant voting privileges.</p>'],
  gateway: ['Your Bio Gateway', '<p>Gateway connects eligible approved content under current account and content permissions. Unverified users cannot create a Gateway.</p><p>In the app, use an approved BMID Content post as the anchor and choose an eligible approved Box source to link to it.</p>'],
  individual: ['Your Individual journey', '<ol><li>Use your existing linked account or register with the shared Biome identity.</li><li>Complete the required identity and supported-social steps.</li><li>Submit your BMID application for Admin review.</li><li>Continue to eligible verified features and Marketplace roles after approval.</li></ol>'],
  group: ['Your Group journey', '<ol><li>Use the existing Group registration journey.</li><li>Provide Group information, supporting documents and the authorised representative’s details.</li><li>Complete Group BMID review.</li><li>Request separate Brand access approval for Marketplace.</li></ol><p>Approved Groups can participate as Brands.</p>'],
  brand: ['Direct Brand · planned journey', '<p>Direct Brand registration is planned. This route will require business and representative review.</p><ol><li>Sign in with the central Biome identity.</li><li>Provide business information and private supporting documents.</li><li>Complete authorised representative and Admin review.</li><li>Receive Brand-only Marketplace access after approval, without an Individual BMID prerequisite.</li></ol><p>Business approval alone does not grant Creator, BMID voting, transfer or Gateway privileges.</p>']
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
    const label = toTop ? 'Back to top' : 'Back to bottom';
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
