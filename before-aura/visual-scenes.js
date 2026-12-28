/* Original Biome connection field. No text animation or copied reference assets. */
(() => {
  const media = matchMedia('(prefers-reduced-motion: reduce)');
  const paused = () => media.matches || document.body.classList.contains('motion-paused');
  const tabs=[...document.querySelectorAll('[data-screen]')];
  const product=document.querySelector('.profile-main');
  const panel=document.querySelector('#profile-stage');
  const screenNames={profile:'Personal Biome profile',story:'Create a story in Biome Aura',post:'Create a post in Biome Aura'};
  let swapAnimation;
  function select(tab){
    if(tab.getAttribute('aria-selected')==='true')return;
    tabs.forEach(t=>{const selected=t===tab;t.setAttribute('aria-selected',String(selected));t.tabIndex=selected?0:-1;});
    panel.setAttribute('aria-labelledby',tab.id);
    product.src=`concept-assets/${tab.dataset.screen}.png`;product.alt=screenNames[tab.dataset.screen];
    swapAnimation?.cancel();
    if(!paused())swapAnimation=product.animate([{opacity:.35,translate:'0 25px',scale:'.94'},{opacity:1,translate:'0 0',scale:'1'}],{duration:650,easing:'cubic-bezier(.16,1,.3,1)'});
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
