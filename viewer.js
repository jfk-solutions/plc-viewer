const sets = {
 online:[
 ['cem','CEM','Ursachen und Wirkungen','Die grünen Linien zeigen den aktiven Pfad. Gestrichelte blaue Verbindungen kennzeichnen inaktive Signale.'],
 ['kop','KOP','Kontakte und Bausteine','Prüfe den Signalfluss im Kontaktplan und sieh dir die Werte an den Anschlüssen an.'],
 ['fup','FUP','Logik im Funktionsplan','Verfolge die Verknüpfungen zwischen Ein- und Ausgängen.'],
 ['scl','SCL','Werte über dem Code','Klammern ordnen die Prozesswerte direkt den Variablen im Ausdruck zu.'],
 ['awl','AWL','Status je Anweisung','Vergleiche das Verknüpfungsergebnis mit Operanden und verfügbaren Registerwerten.'],
 ['graph','GRAPH','Schritte und Transitionen','Prüfe den aktiven Schritt und die Kontakte der nächsten Übergangsbedingung.'],
 ['split','Geteilte Ansicht','Zwei Bausteine im Blick','Vergleiche auf dem iPad zum Beispiel SCL und AWL nebeneinander.'],
 ['interface','Schnittstelle','Parameter des Bausteins','Prüfe Namen und Datentypen der Ein- und Ausgänge.']
 ],
 ki:[['phone-ai','Chat','Beispielgespräch zur Freigabe'],['sessions','Sitzungen','Gespeicherte Gespräche'],['settings','Lokal','Lokale KI und Diktat'],['api','API','Eigener API-Zugang']],
 mobile:[['watch','Werte','Beobachtungstabelle'],['alarms','Alarme','Programmmeldungen'],['paths','Aufrufpfade','Pfad und Instanz wählen'],['program','Programm','Bausteinsuche'],['overview','Verbindung','SPS-Verbindungen']]
};
for (const box of document.querySelectorAll('.gallery')){
 const set=sets[box.dataset.set];
 box.innerHTML='<div class="choices"></div><div class="stage"><button class="device" data-zoom><img loading="lazy" alt=""></button><div aria-live="polite"><h3></h3><p></p><button class="expand" data-zoom>Vergrößern ⤢</button></div></div>';
 const choices=box.querySelector('.choices');
 for (const [file,label,title,description] of set){
  const button=document.createElement('button');
  button.textContent=label;
  button.onclick=()=>{
   for (const child of choices.children) child.setAttribute('aria-pressed',String(child===button));
   const img=box.querySelector('img');
   img.alt=title;img.src='assets/'+file+'.png';
   box.querySelector('h3').textContent=title;
   box.querySelector('p').textContent=description||'';
  };
  choices.append(button);
 }
 choices.firstChild.click();
}
const modal=document.querySelector('dialog'), full=modal.querySelector('img');
for(const trigger of document.querySelectorAll('[data-zoom]')){
 trigger.onclick=()=>{
  const img=trigger.querySelector('img')||trigger.closest('.stage').querySelector('img');
  full.src=img.src;full.alt=img.alt;full.classList.remove('large');
  modal.showModal();modal.scrollTo(0,0);
 };
}
full.onclick=()=>full.classList.toggle('large');
modal.onclick=e=>{if(e.target===modal)modal.close()};
