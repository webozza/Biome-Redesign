const menu = document.querySelector('.menu-toggle');
const links = document.querySelector('.nav-links');
menu.addEventListener('click', () => {
  const open = menu.getAttribute('aria-expanded') !== 'true';
  menu.setAttribute('aria-expanded', String(open)); links.classList.toggle('open', open);
});
links.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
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
  creator: ['Make your next<br>creative connection.', 'Explore campaigns, express interest and submit bids. Keep agreed milestones, delivery and feedback together in your workspace.'],
  brand: ['Find the people.<br>Bring your brief to life.', 'Create campaigns, review Creator interest and bids, and manage agreed work through milestones, evidence and delivery review.']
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
function selectRole(tab) {
  tabs.forEach(item => {item.setAttribute('aria-selected',String(item === tab)); item.tabIndex = item === tab ? 0 : -1;});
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
  bmid: ['Your Biome identity', '<p>BMID is a reviewed identity, not an automatic badge from connecting a social account.</p><p>Complete the required identity and supported-social steps, submit an application and follow its status. Admin approval determines access to eligible verified features.</p>'],
  content: ['Content & Box', '<p>BMID Content is internal content. Box covers supported external content.</p><p>Own and Share declarations describe the submission. Share requires acceptance from the tagged verified user. Availability depends on supported platforms and permissions.</p><p>Approval is not proof of copyright ownership or authenticity.</p>'],
  voting: ['A considered community response', '<p>Eligible verified members can respond with Accept, Ignore or Refuse. Eligibility, thresholds and outcomes follow the configured rules.</p><p>Unverified users cannot vote. Group permissions are policy-dependent; Direct Brand business approval alone does not grant voting privileges.</p>'],
  gateway: ['Your Bio Gateway', '<p>Gateway connects eligible approved content under current account and content permissions. Unverified users cannot create a Gateway.</p><p>Final website copy will reflect the agreed Gateway rules and supported platform availability. This concept does not promise new integrations or change content limits.</p>'],
  individual: ['Your Individual journey', '<ol><li>Use your existing linked account or register with the shared Biome identity.</li><li>Complete the required identity and supported-social steps.</li><li>Submit your BMID application for Admin review.</li><li>Continue to eligible verified features and Marketplace roles after approval.</li></ol><p>This concept explains the journey. It does not create an account or submit an application.</p>'],
  group: ['Your Group journey', '<ol><li>Use the existing Group registration journey.</li><li>Provide Group information, supporting documents and the authorised representative’s details.</li><li>Complete Group BMID review.</li><li>Request separate Brand access approval for Marketplace.</li></ol><p>Groups do not have a Creator role. This concept does not submit an application.</p>'],
  brand: ['Direct Brand · planned journey', '<p>The dedicated business approval flow is planned scope and is not enabled in this concept.</p><ol><li>Sign in with the central Biome identity.</li><li>Provide business information and private supporting documents.</li><li>Complete authorised representative and Admin review.</li><li>Receive Brand-only Marketplace access after approval, without an Individual BMID prerequisite.</li></ol><p>Business approval alone does not grant Creator, BMID voting, transfer or Gateway privileges.</p>']
};
const dialog = document.querySelector('#info-dialog');
document.querySelectorAll('[data-info]').forEach(button => button.addEventListener('click', () => {
  const [title, copy] = information[button.dataset.info];
  document.querySelector('#dialog-title').textContent = title;
  document.querySelector('#dialog-copy').innerHTML = copy; dialog.showModal();
}));
dialog.querySelectorAll('.close,.close-bottom').forEach(button => button.addEventListener('click', () => dialog.close()));
dialog.addEventListener('click', event => {if(event.target === dialog) {const box=dialog.getBoundingClientRect(); if(event.clientX<box.left||event.clientX>box.right||event.clientY<box.top||event.clientY>box.bottom) dialog.close();}});
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
const motionButton = document.querySelector('.motion-control');
let pausedMotion = false;
motionButton?.addEventListener('click', () => {
  pausedMotion = !pausedMotion;
  document.body.classList.toggle('motion-paused', pausedMotion);
  motionButton.setAttribute('aria-pressed',String(pausedMotion));
  motionButton.textContent = pausedMotion ? 'Resume motion' : 'Pause motion';
});
const header = document.querySelector('.nav-shell');
const depthArt = [...document.querySelectorAll('[data-depth]')];
let scrollFrame;
function syncScrollEffects() {
  header.classList.toggle('scrolled',window.scrollY > 30);
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  document.documentElement.style.setProperty('--read-progress',String(maxScroll > 0 ? window.scrollY/maxScroll : 0));
  if (!reduceMotion.matches && !pausedMotion && window.innerWidth > 760) {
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
document.querySelector('.contact-card').addEventListener('submit',event=>event.preventDefault());
