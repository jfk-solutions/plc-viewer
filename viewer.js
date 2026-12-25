const $=q=>document.querySelector(q), $$=q=>document.querySelectorAll(q);
const langs=['de','en','es','zh'];
const browserLang=navigator.language.slice(0,2);
const url=new URL(location.href);
let lang=url.searchParams.get('lang')||browserLang;
if(!langs.includes(lang))lang="en";
const local=s=>s.includes('|')?s.split('|')[langs.indexOf(lang)]:s;
const t=k=>local(copy[k]);
const phone=matchMedia('(max-width:760px)').matches;
let model=phone?'phone':'tablet', panel='alarm', online=true, free=false, group=phone?1:0, selected=group?10:0;
const icons={
 alarm:'M5 17h14l-2-3V9a5 5 0 0 0-10 0v5z M10 20h4 M12 2v2',
 watch:'M2 12h5l3-9 4 18 3-9h5',
 program:'M2 6v14h20V6H11L9 4H2z M2 9h20',
 ai:'M10 3Q10 12 2 13Q10 13 10 22Q11 13 18 13Q11 12 10 3 M19 2v6 M16 5h6'
};
const mark=k=>'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="'+icons[k]+'"/></svg>';
function showDemo(){
 const d=$('#device');
 $('#demo h2').textContent=free?t('running'):t('case');
 if(!d.classList.contains(model)){
  d.className='frame '+model;
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches)
   d.animate([{transform:'perspective(1200px) rotateY(-12deg) scale(.93)',opacity:.5},{transform:'none',opacity:1}],{duration:420,easing:'ease-out'});
 }
 $$('[data-device]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.device===model));
 $('#clear').checked=free;
 $('#connect').textContent=t(online?'disconnect':'reconnect');
 const rows=['Start','Auslauf_frei','Freigabe','Motor'].map((name,i)=>{
  const v=i===0||free;
  return '<div class="row"><span>'+name+'</span><b class="'+(v?'yes':'no')+'">'+(v?'TRUE':'FALSE')+'</b></div>';
 }).join('');
 const go=(dest,text)=>'<button class="next" data-panel="'+dest+'">'+t(text)+' →</button>';
 const led='<span class="led '+(free?'green':'')+'"></span>';
 const belt=`<svg class="belt ${free?'moving':''}" viewBox="0 0 280 108" aria-hidden="true">
  <path d="M29 79v21m-10 0h20m198-21v21m-10 0h20" stroke="#718195" stroke-width="4"/>
  <rect x="7" y="62" width="250" height="24" rx="12" fill="#dbe4ed" stroke="#53687b" stroke-width="2"/>
  <path d="M19 74h225" stroke="#69849a" stroke-width="7" stroke-linecap="round" stroke-dasharray="1 13" class="rollers"/>
  <path d="M233 15v46" stroke="${free?'#11845d':'#cc4b16'}" stroke-width="3" stroke-dasharray="4 2"/>
  <rect x="224" y="3" width="18" height="14" rx="3" fill="#34465c"/>
  <g class="parcel" fill="#bdd5fa" stroke="#1554b7" stroke-width="2">
  <rect x="205" y="25" width="45" height="36" rx="3"/><path d="M222 25v10h10V25" fill="#fff"/></g></svg>`;
 const state='<div class="alarm">'+led+'<b>'+t(free?'fine':'blocked')+'</b><p>'+t(free?'running':'detail')+'</p></div>';
 const panels={
  alarm:(model==='phone'||innerWidth<=760?belt:'')+state+go('watch','inspect'),
  watch:rows+go('ai','explain'),
  program:'<div class="code">FB10 · SCL<br><br>#Freigabe :=<br> &nbsp; #Start <b>AND</b><br> &nbsp; #Auslauf_frei;<br><br>#Motor := #Freigabe;</div>'+go('watch','inspect'),
  ai:'<div class="question">'+t(free?'change':'why')+'</div><p>'+t(free?'reply':'answer')+'</p>'+go('program','program')
 };
 $('#side').innerHTML=online?'<b>'+t('conveyor')+'</b>'+belt+rows:'';
 $('#panel').innerHTML=online?'<span class="identifier">'+t('conveyor')+' / FB10</span><h3>'+t(panel)+'</h3>'+panels[panel]:'<h3>'+t('offline')+'</h3>'+go('online','reconnect');
 if(!$('#bar').children.length)$('#bar').innerHTML=Object.keys(icons).map(k=>'<button data-panel="'+k+'">'+mark(k)+'<span></span></button>').join('');
 $$('#bar button').forEach(b=>{
  b.querySelector('span').textContent=t(b.dataset.panel);
  b.setAttribute('aria-pressed',online&&b.dataset.panel===panel);
  b.disabled=!online;
 });
}
$('#demo').onclick=e=>{
 const b=e.target.closest('button');
 if(!b)return;
 if(b.dataset.device)model=b.dataset.device;
 else if(b.id==='reset'){free=false;online=true;panel='alarm'}
 else if(b.id==='connect'||b.dataset.panel==='online')online=!online;
 else if(b.dataset.panel)panel=b.dataset.panel;
 showDemo();
 if(!b.isConnected)$('#bar [aria-pressed=true]')?.focus({preventScroll:true});
};
$('#clear').onchange=e=>{free=e.target.checked; showDemo()};
function setImage(){
 const [name,title,description]=shots[selected];
 $('#shot img').src='assets/'+name+'.png';
 $('#shot img').alt=local(title);
 $('#shot').className=group?'mobile':'';
 $('#desc').textContent=local(description);
 $$('#options button').forEach(b=>b.setAttribute('aria-pressed',Number(b.value)===selected));
}
function gallery(){
 $$('#selection button').forEach((b,i)=>{
  b.setAttribute('aria-pressed',i===group);
  b.onclick=()=>{group=i;selected=i?10:0;gallery()};
 });
 $('#options').innerHTML=shots.map((s,i)=>Number(i>=9)===group?'<button value="'+i+'">'+local(s[1])+'</button>':'').join('');
 setImage();
}
$('#options').onclick=e=>{if(e.target.matches('button')){selected=Number(e.target.value);setImage()}};
const modal=$('dialog'), full=$('dialog img');
$$('[data-zoom]').forEach(b=>b.onclick=()=>{
 const img=b.querySelector('img')||$('#shot img');
 full.src=img.src;full.alt=img.alt;full.className='';
 modal.showModal();modal.scrollTo(0,0);
});
full.onclick=()=>full.classList.toggle('large');
modal.onclick=e=>{if(e.target===modal)modal.close()};
function render(){
 document.documentElement.lang=lang==='zh'?'zh-Hans':lang;
 document.title='PLC Viewer · '+t('title');
 $('meta[name=description]').content=t('lead');
 $('#lang').value=lang;
 $$('#lang option').forEach(o=>o.lang=o.value);
 $$('[data-t]').forEach(e=>e.textContent=t(e.dataset.t));
 $$('[data-link]').forEach(a=>a.href=a.dataset.link+'.html#'+lang);
 $('.brand').href='?lang='+lang;
 $('dialog button').setAttribute('aria-label',t('close'));
 const euro=new Intl.NumberFormat(lang,{style:'currency',currency:'EUR'});
 $('#monthly').textContent=euro.format(7.99);
 $('#annual').textContent=euro.format(79.99);
 $('#faq').innerHTML=faq.map(([q,a])=>'<details><summary>'+local(q)+'</summary>'+local(a)+'</details>').join('');
 gallery();showDemo();
}
$('#lang').onchange=e=>{
 lang=e.target.value;
 const next=new URL(location.href);next.searchParams.set('lang',lang);
 history.replaceState(null,'',next);
 render();
};
render();
if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
 const observer=new IntersectionObserver(entries=>entries.forEach(e=>{
  if(e.isIntersecting){e.target.classList.add('enter');observer.unobserve(e.target)}
 }),{threshold:0.06});
 $$('.bench,.gallery,.prices').forEach(e=>observer.observe(e));
}

// Keep the screen flat once the user reaches the controls.
const motion=matchMedia('(prefers-reduced-motion: reduce)');
const opening=$('.opening'), pair=$('.pair');
let pending=false;
function positionDevices(){
 pending=false;
 if(motion.matches){pair.removeAttribute('style');return}
 const y=-opening.getBoundingClientRect().top;
 const progress=Math.min(1,Math.max(0,(y+70)/Math.min(innerHeight*.58,500)));
 const angle=1-progress;
 pair.style.setProperty('--tilt',(-5-8*angle)+'deg');
 pair.style.setProperty('--roll',(1.5+2*angle)+'deg');
 pair.style.setProperty('--rise',(23*angle)+'px');
 pair.style.setProperty('--size',1.025-.055*angle);
}
function schedule(){if(!pending){pending=true;requestAnimationFrame(positionDevices)}}
addEventListener('scroll',schedule,{passive:true});
addEventListener('resize',schedule);
motion.addEventListener('change',schedule);
positionDevices();
