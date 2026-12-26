const $=q=>document.querySelector(q), $$=q=>document.querySelectorAll(q);
const langs=['de','en','es','zh'];
const browserLang=navigator.language.slice(0,2);
const url=new URL(location.href);
let lang=url.searchParams.get('lang')||browserLang;
if(!langs.includes(lang))lang="en";
const local=s=>s.includes('|')?s.split('|')[langs.indexOf(lang)]:s;
const t=k=>local(copy[k]);
const story=$('#story'), stage=$('.stage'), theater=$('.theater');
const modal=$('dialog'), full=$('dialog img');
const pair=$('.pair');
function centerPair(){
 stage.style.setProperty('--lift',((stage.clientHeight-pair.clientHeight)/2-pair.offsetTop)+'px');
}
const layout=new ResizeObserver(centerPair);
layout.observe(stage);
layout.observe(pair);
layout.observe($('.intro'));
centerPair();
const motion=matchMedia('(prefers-reduced-motion: reduce)');
let device=innerWidth<700?'phone':'pad', selected=0;
let visible=false, video, manualPause=false;
const deviceName=id=>id==='pad'?'iPad':'iPhone';
const source=(id,target=device)=>'assets/screens/'+lang+'/'+target+'/'+id+'.webp';

function loadVideo(){
 const box=$('.recording');
 const previous=box.querySelector('video');
 if(video && video!==previous){
  video.pause();
  video.removeAttribute('src');
  video.load();
 }
 const resume=previous ? previous.currentTime : 0;
 const playing=previous && (!previous.paused || (video!==previous && !manualPause && !motion.matches));
 previous?.pause();
 const next=document.createElement('video');
 next.controls=true;
 next.muted=true;
 next.playsInline=true;
 next.preload='metadata';
 const prefix=lang==='de'?'':lang+'-';
 const asset='assets/'+prefix+device+'-'+document.documentElement.dataset.theme;
 next.poster=asset+(lang==='de'?'.png':'.webp');
 next.lang=document.documentElement.lang;
 next.src=asset+'.mp4';
 next.setAttribute('aria-label','PLC Viewer by JFK-Solutions · '+deviceName(device));
 next.onloadedmetadata=()=>{
  if(video!==next)return;
  if(resume>0)next.currentTime=Math.min(resume,next.duration);
  if(visible && (playing || (!manualPause && !motion.matches)))next.play().catch(()=>{});
 };
 next.onpause=()=>{if(visible && video===next)manualPause=true};
 next.onplay=()=>{manualPause=false};
 video=next;
 if(!previous)box.append(next);
 else {
  next.preload='auto';
  const display=()=>{if(video===next)box.replaceChildren(next)};
  next.onloadeddata=()=>{if(!next.seeking)display()};
  next.onseeked=display;
  next.onerror=display;
 }
}

function detail(){
 const [id,title,desc]=shots[selected];
 full.src=source(id);
 full.alt=local(title)+' · '+deviceName(device);
 $('dialog p').textContent=local(desc);
}
function gallery(){
 $$('.switch button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.id===device));
 $('#gallery').dataset.device=device;
 shots.forEach(([id,title,desc],i)=>{
  let card=$('#gallery').children[i];
  if(!card){
   card=document.createElement('button');
   card.innerHTML='<span class="preview"><img loading="lazy" alt=""></span><b></b><span></span>';
   card.onclick=()=>{
    selected=i;detail();modal.showModal();
   };
   $('#gallery').append(card);
  }
  card.querySelector('img').src=source(id);
  card.querySelector('b').textContent=local(title);
  card.lastChild.textContent=local(desc);
 });
 if(modal.open)detail();
}
for(const parent of $$('.switch')){
 for(const id of ['pad','phone']){
  const b=document.createElement('button');
  b.dataset.id=id;b.textContent=deviceName(id);
  b.onclick=()=>{
   if(device===id)return;
   device=id;
   gallery();
   loadVideo();
  };
  parent.append(b);
 }
}
modal.onclick=e=>{if(e.target===modal)modal.close()};
modal.onkeydown=e=>{
 if(!['ArrowLeft','ArrowRight'].includes(e.key))return;
 selected=(selected+(e.key==='ArrowRight'?1:-1)+shots.length)%shots.length;
 detail();
};
function render(){
 document.documentElement.lang=lang==='zh'?'zh-Hans':lang;
 document.title='PLC Viewer by JFK-Solutions · '+t('title');
 $('meta[name=description]').content=t('lead');
 $('#lang').value=lang;
 $$('#lang option').forEach(o=>o.lang=o.value);
 $$('[data-t]').forEach(e=>e.textContent=t(e.dataset.t));
 $$('[data-link]').forEach(a=>a.href=a.dataset.link+'.html#'+lang);
 $('.brand').href='?lang='+lang;
 $('dialog button').setAttribute('aria-label',t('close'));
 const euro=new Intl.NumberFormat(lang,{style:'currency',currency:'EUR'});
 const monthlyCents=799, annualCents=7999;
 $('#monthly').textContent=euro.format(monthlyCents/100);
 $('#annual').textContent=euro.format(annualCents/100);
 $('#saving').textContent=t('saving').replace('{amount}',euro.format((12*monthlyCents-annualCents)/100));
 $('#faq').innerHTML=faq.map(([q,a])=>'<details><summary>'+local(q)+'</summary>'+local(a)+'</details>').join('');
 syncHero();
 gallery();
}
$('#lang').onchange=e=>{
 lang=e.target.value;
 const next=new URL(location.href);next.searchParams.set('lang',lang);
 history.replaceState(null,'',next);
 render();
 loadVideo();
};
render();
function syncHero(){
 const dark=document.documentElement.dataset.theme==='dark';
 $('.pair .phone img').src=source(dark?'watch':'hero','phone');
 $('.pair .tablet img').src=source(dark?'hero':'cem','pad');
}
addEventListener('themechange',()=>{
 syncHero();
 loadVideo();
});
loadVideo();
const clamp=x=>Math.min(1,Math.max(0,x));
let queued=false;
function position(){
 queued=false;
 const rect=story.getBoundingClientRect();
 const p=clamp(-rect.top/Math.max(1,rect.height-stage.offsetHeight));
 const progress=motion.matches ? 1 : p;
 stage.style.setProperty('--shift',clamp(progress*1.6));
 stage.style.setProperty('--reveal',clamp((progress-.55)/.4));
 stage.style.setProperty('--night',clamp((progress-.25)/.55));
 theater.inert=progress<.9;
 $('.intro').inert=!motion.matches && progress>.48;
 const inView=progress>=.94 && rect.bottom>stage.offsetHeight*.52;
 if(visible!==inView){
  visible=inView;
  if(!visible)video.pause();
  else if(!manualPause && !motion.matches && !video.ended)video.play().catch(()=>{});
 }
}
function schedule(){
 if(queued)return;
 queued=true;requestAnimationFrame(position);
}
addEventListener('scroll',schedule,{passive:true});
addEventListener('resize',schedule);
motion.addEventListener('change',schedule);
position();
