/* Native scrolling; one measured scene progress per visible composition. */
(() => {
  const media = matchMedia('(prefers-reduced-motion: reduce)');
  const body = document.body;
  const hero = document.querySelector('.hero');
  const scenes = [...document.querySelectorAll('.mission-art,.profile-display,.identity-card,.social-card,.workflow,.trust-art')];
  const active = new Set();
  let frame = 0;
  const disabled = () => media.matches || body.classList.contains('motion-paused');
  const clamp = n => Math.max(0, Math.min(1,n));
  if (!disabled()) body.classList.add('motion-ready');
  function update() {
    frame=0;
    const off = disabled();
    hero.style.setProperty('--hero-out',off ? 0 : clamp(scrollY/hero.offsetHeight));
    active.forEach(el=>{
      const r=el.getBoundingClientRect();
      el.style.setProperty('--scene',off ? 1 : clamp((innerHeight*.94-r.top)/(innerHeight*.65)));
    });
  }
  function schedule(){if(!frame)frame=requestAnimationFrame(update);}
  const observer = new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){active.add(entry.target);if(entry.intersectionRatio>.2)entry.target.classList.add('journey-active');}
      else active.delete(entry.target);
    });schedule();
  },{threshold:[0,.2,.5]});
  scenes.forEach(el=>observer.observe(el));
  addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule);
  function motionPreference(){
    if(disabled()){
      scenes.forEach(el=>{el.style.setProperty('--scene',1);el.classList.add('journey-active');});
    }
    schedule();
  }
  document.querySelector('.motion-control').addEventListener('click',motionPreference);
  media.addEventListener('change',motionPreference);
  schedule();
})();
