(() => {
  const $ = s => document.querySelector(s);
  const all = s => [...document.querySelectorAll(s)];
  const hero = $('#hero'), dialog = $('#viewer'), stage = $('#stage');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  let zh = false, paused = reduce.matches;
  const links = all('nav a'), sections = all('main section');
  const toggle = $('#pause');
  function reflectPlayback(){
    const off = hero.paused;
    toggle.classList.toggle('stopped',off);
    toggle.ariaLabel = zh ? (off?'播放背景视频':'暂停背景视频') : (off?'Play background video':'Pause background video');
  }
  function playback(){
    if(paused || dialog.open || document.hidden || hero.getBoundingClientRect().bottom<=0) hero.pause();
    else hero.play().catch(reflectPlayback);
    reflectPlayback();
  }
  hero.onplay = hero.onpause = reflectPlayback;
  hero.ontimeupdate = () => { $('.progress').style.transform='scaleX('+(hero.currentTime/hero.duration || 0)+')'; };
  toggle.onclick=()=>{ paused=!hero.paused; playback(); };
  document.addEventListener('visibilitychange', playback);
  new IntersectionObserver(playback).observe(hero);
  playback();
  $('#language').onclick = () => {
    zh=!zh;
    document.documentElement.lang = zh?'zh-CN':'en';
    $('#language').ariaLabel=zh?'Switch to English':'切换至中文';
    for (const el of all('[data-zh]')) {
      el.dataset.en ||= el.getAttribute('aria-label');
      el.setAttribute('aria-label',zh?el.dataset.zh:el.dataset.en);
    }
    for (const el of all('[data-alt]')) {
      el.dataset.original ||= el.alt;
      el.alt=zh?el.dataset.alt:el.dataset.original;
    }
    reflectPlayback();
    activeSection();
  };
  function activeSection(){
    let n=0;
    sections.forEach((section,i)=>{ if(section.getBoundingClientRect().top<window.innerHeight*.31)n=i; });
    if (window.scrollY+window.innerHeight>=document.documentElement.scrollHeight-2) n=sections.length-1;
    links.forEach((a,i)=>i===n?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current'));
  }
  window.addEventListener('scroll',activeSection,{passive:true});
  window.addEventListener('resize',activeSection);
  activeSection();
  const clips=all('.clip video');
  const pauseOthers = current=>clips.forEach(v=>{if(v!==current)v.pause();});
  clips.forEach(v=>{v.onplay=()=>pauseOthers(v);});
  const clipObserver=new IntersectionObserver(entries=>entries.forEach(e=>{if(!e.isIntersecting)e.target.pause();}));
  clips.forEach(v=>clipObserver.observe(v));
  function openViewer(media){
    pauseOthers(null);
    stage.replaceChildren(media);
    dialog.showModal();
    playback();
    stage.scrollTop=0;
    stage.scrollLeft=0;
  }
  for(const link of all('.enlarge')){
    link.onclick=e=>{
      if(e.ctrlKey||e.metaKey||e.shiftKey)return;
      e.preventDefault();
      const img=new Image();
      img.src=link.href;
      img.alt=link.querySelector('img').alt;
      img.onclick=event=>{
        const x=event.offsetX/img.clientWidth,y=event.offsetY/img.clientHeight;
        img.classList.toggle('zoom');
        stage.scrollTo(x*img.clientWidth-stage.clientWidth/2,y*img.clientHeight-stage.clientHeight/2);
      };
      openViewer(img);
    };
  }
  $('#close').onclick=()=>dialog.close();
  dialog.onclick=e=>{if(e.target===dialog||e.target===stage)dialog.close();};
  dialog.onclose=()=>{stage.replaceChildren();playback();};
})();
