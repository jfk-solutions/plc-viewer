(() => {
 const root=document.documentElement;
 const media=matchMedia('(prefers-color-scheme: dark)');
 let preference;
 try{preference=localStorage.getItem('plc-viewer-theme')}catch{}
 function apply(){
  root.dataset.theme=preference || (media.matches?'dark':'light');
  const dark=root.dataset.theme==='dark';
  document.querySelector('meta[name=theme-color]')?.setAttribute('content',dark?'#0c111b':'#ffffff');
  for(const button of document.querySelectorAll('.theme')){
   const labels={de:['Dunkelmodus','Hellmodus'],en:['Dark mode','Light mode'],es:['Modo oscuro','Modo claro'],zh:['深色模式','浅色模式']};
   const label=(labels[root.lang.slice(0,2)]||labels.en)[Number(dark)];
   button.title=label;
   button.setAttribute('aria-label',label);
   button.innerHTML='<svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">'+(dark?'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M19 5l-1.5 1.5m-11 11L5 19"/>':'<path d="M21 13A9 9 0 1 1 11 3a8 8 0 0 0 10 10Z"/>')+'</svg>';
  }
 }
 function update(){apply();window.dispatchEvent(new Event('themechange'))}
 apply();
 media.addEventListener('change',()=>{if(!preference)update()});
 document.addEventListener('DOMContentLoaded',()=>{
  apply();
  new MutationObserver(apply).observe(root,{attributes:true,attributeFilter:['lang']});
  document.querySelectorAll('.theme').forEach(button=>button.onclick=()=>{
   preference=root.dataset.theme==='dark'?'light':'dark';
   try{localStorage.setItem('plc-viewer-theme',preference)}catch{}
   update();
  });
 });
})();
