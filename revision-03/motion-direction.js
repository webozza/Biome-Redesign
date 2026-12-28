/* Native scrolling; one measured scene progress per visible composition. */
(() => {
  const media = matchMedia('(prefers-reduced-motion: reduce)');
  const body = document.body;
  const hero = document.querySelector('.hero');
  const animations = [];
  const scenes = [...document.querySelectorAll('.mission-art,.profile-display,.identity-card,.social-card,.workflow,.trust-art')];
  const active = new Set();
  let frame = 0;
  const disabled = () => media.matches || body.classList.contains('motion-paused');
  const clamp = n => Math.max(0, Math.min(1,n));
  function animate(selector, frames, delay, duration=1200) {
    const element = document.querySelector(selector);
    if (!element || disabled()) return;
    const animation = element.animate(frames,{duration,delay,easing:'cubic-bezier(.16,1,.3,1)',fill:'backwards'});
    animations.push(animation);
  }
  if (!disabled()) {
    body.classList.add('motion-ready');
    animate('.ribbon-main',[{strokeDashoffset:1,opacity:0},{strokeDashoffset:0,opacity:1}],0,2100);
    animate('.ribbon-bloom',[{opacity:0},{opacity:.6}],200,1900);
    animate('.ribbon-secondary',[{opacity:0},{opacity:.45}],600,1700);
    animate('.leaf-back',[{transform:'rotate(-65deg) translate(-20px,20px)',opacity:0},{transform:'rotate(-24deg) translateX(-13px)',opacity:.65}],80,1300);
    animate('.leaf-front',[{transform:'rotate(60deg) translate(20px,20px)',opacity:0},{transform:'rotate(15deg) translateX(9px)',opacity:1}],180,1300);
    animate('.sculpture-core',[{opacity:0,filter:'blur(8px)',transform:'rotate(-8deg) scale(.8)'},{opacity:1,filter:'blur(0)',transform:'rotate(-8deg) scale(1)'}],350,900);
    animate('.hero-copy .eyebrow',[{opacity:0},{opacity:1}],400,800);
    document.querySelectorAll('.headline-line>span').forEach((el,i)=>animations.push(el.animate([{transform:'translateY(110%) rotate(3deg)'},{transform:'translateY(0) rotate(0)'}],{duration:1300,delay:500+i*160,easing:'cubic-bezier(.16,1,.3,1)',fill:'backwards'})));
    animate('.hero-copy>p',[{opacity:0},{opacity:1}],850,900);
    animate('.hero-copy .actions',[{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'translateY(0)'}],1000,900);
    animate('.hero-phone',[{opacity:0,transform:'perspective(900px) translateY(100px) rotateX(22deg) rotate(-2deg)'},{opacity:1,transform:'perspective(900px) translateY(0) rotateX(0) rotate(-7deg)'}],550,1600);
    animate('.phone-post',[{opacity:0,transform:'translate(110px,60px) rotate(-4deg)'},{opacity:1,transform:'translate(0,0) rotate(-18deg)'}],850,1500);
    animate('.phone-story',[{opacity:0,transform:'translate(-110px,60px) rotate(4deg)'},{opacity:1,transform:'translate(0,0) rotate(16deg)'}],950,1500);
    animate('.hero-showcase .identity',[{opacity:0,transform:'translate(20px,25px) rotate(0)'},{opacity:1,transform:'translate(0,0) rotate(-5deg)'}],1250,1200);
    animate('.hero-showcase .connection',[{opacity:0,transform:'translate(-20px,25px) rotate(0)'},{opacity:1,transform:'translate(0,0) rotate(5deg)'}],1400,1200);
  }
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
      animations.forEach(a=>a.cancel());
      scenes.forEach(el=>{el.style.setProperty('--scene',1);el.classList.add('journey-active');});
    }
    schedule();
  }
  document.querySelector('.motion-control').addEventListener('click',motionPreference);
  media.addEventListener('change',motionPreference);
  schedule();
})();
