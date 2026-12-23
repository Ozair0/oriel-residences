const brand = "Oriel";
const items = [
  [
    "The Garden Flat",
    "1 bedroom · 74 m²",
    "p4",
    "A ground-floor home with a planted patio, oak floors and level access to the courtyard."
  ],
  [
    "The Corner Flat",
    "2 bedrooms · 112 m²",
    "p2",
    "Dual-aspect glazing brings afternoon light deep into the living space. Includes two bathrooms and a covered loggia."
  ],
  [
    "The Roof House",
    "3 bedrooms · 164 m²",
    "p5",
    "A private roof terrace, sheltered dining area and three quiet bedrooms above the tree line."
  ]
];
const cta = "Book a viewing";
const choice = [
  "Appointment",
  "Show apartment",
  "Virtual viewing"
];
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const panel = $('dialog');
const menu = $('.menu');
const nav = $('header nav');
function toggleMenu(open){
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
}
menu.onclick=()=>toggleMenu(!nav.classList.contains('open'));
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggleMenu(false)});
function display(html){
  $('#content').innerHTML = html;
  panel.setAttribute('aria-label', $('#content h2')?.textContent || brand);
  if(!panel.open)panel.showModal();
  panel.scrollTop=0;
  $('.close').focus({preventScroll:true});
}
$('.close').onclick=()=>panel.close();
panel.onclick=e=>{if(e.target===panel && (e.clientX<panel.getBoundingClientRect().left || e.clientX>panel.getBoundingClientRect().right || e.clientY<panel.getBoundingClientRect().top || e.clientY>panel.getBoundingClientRect().bottom))panel.close()};
const key=document.title+'-saved';
let saved=[];
try{saved=JSON.parse(localStorage.getItem(key)||'[]')}catch{}
function saveLabel(i){return saved.includes(i)?'♥ Saved':'♡ Save'}
function markSaved(){
  for (const tile of $$('.tile[data-item]')) tile.classList.toggle('is-kept',saved.includes(Number(tile.dataset.item)));
  for (const button of $$('[data-saved]')) {
    if (!button.dataset.caption) button.dataset.caption=button.textContent.trim();
    button.setAttribute('aria-label',button.dataset.caption+' ('+saved.length+')');
  }
}
saved=Array.isArray(saved)?saved.filter(i=>Number.isInteger(i)&&items[i]):[];
markSaved();
function detail(i,focus){
  const [name,info,photo,body]=items[i];
  const visible=$$('.tile[data-item]').filter(el=>!el.hidden).map(el=>Number(el.dataset.item));
  const choices=visible.includes(i)?visible:items.map((_,j)=>j);
  const index=choices.indexOf(i);
  display(`<img class="detail" src="assets/${photo}.webp" alt="${name}">
    <div class="inner"><div class="switches" ${choices.length===1?'hidden':''}>
    <button aria-label="Previous property" id="prev-property">←</button>
    <span aria-live="polite">${brand} &nbsp; / &nbsp; ${index+1} of ${choices.length}</span>
    <button aria-label="Next property" id="next-property">→</button></div>
    <h2>${name}</h2><b>${info}</b><p>${body}</p><div class="row">
    <button class="action" data-inquire="${name}">${cta} ↗</button>
    <button class="pill" id="save" aria-pressed="${saved.includes(i)}">${saveLabel(i)}</button></div></div>`);
  panel.setAttribute('aria-label',name);
  const change=(step)=>{
    if(choices.length>1)detail(choices[(index+step+choices.length)%choices.length],step>0?'#next-property':'#prev-property');
  };
  $('#next-property').onclick=()=>change(1);
  $('#prev-property').onclick=()=>change(-1);
  if (focus) $(focus).focus({preventScroll:true});
  const picture=$('dialog .detail');
  if(!motion.matches) picture.animate([{opacity:.35},{opacity:1}],{duration:245});
  let start;
  picture.addEventListener('touchstart',e=>{start=e.touches.length===1?e.touches[0]:null},{passive:true});
  picture.addEventListener('touchend',e=>{
    if(!start)return;
    const dx=e.changedTouches[0].clientX-start.clientX;
    const dy=e.changedTouches[0].clientY-start.clientY;
    if(Math.abs(dx)>55 && Math.abs(dx)>2*Math.abs(dy))change(dx<0?1:-1);
    start=null;
  },{passive:true});
  $('#save').onclick=()=>{
    saved=saved.includes(i)?saved.filter(n=>n!==i):saved.concat(i);
    try{localStorage.setItem(key,JSON.stringify(saved))}catch{}
    $('#save').textContent=saveLabel(i);
    $('#save').setAttribute('aria-pressed',saved.includes(i));
    markSaved();
  };
}
panel.addEventListener('keydown',e=>{
  if(!$('#next-property')||e.altKey||e.metaKey||e.ctrlKey)return;
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
    e.preventDefault();
    $(e.key==='ArrowLeft'?'#prev-property':'#next-property').click();
  }
});
function shortlist(){
  display(`<div class="inner"><div class="eyebrow">${brand}</div><h2>Saved places</h2>`+
    (saved.length?saved.map(i=>`<button class="saved-line" data-item="${i}"><img alt="" src="assets/${items[i][2]}.webp"><span>${items[i][0]}<small>${items[i][1]}</small></span>↗</button>`).join(''):'<p>Open a property and select Save to keep it here on this device.</p><button class="action" data-item="0">Browse the collection ↗</button>')+'</div>');
}
function inquiry(topic){
  const today=new Date();
  today.setMinutes(today.getMinutes()-today.getTimezoneOffset());
  const min=today.toISOString().slice(0,10);
  display(`<form class="inner" id="request"><div class="eyebrow">${brand}</div><h2>${topic}</h2><p>Prepare a personal request.</p>
    <label>Your name<input required maxlength="80" name="guest" autocomplete="name" placeholder="Full name"></label>
    <div class="row"><label>Preferred date<input type="date" name="date" required min="${min}"></label>
    <label>${choice[0]}<select name="preference">${choice.slice(1).map(t=>'<option>'+t+'</option>').join('')}</select></label></div>
    <label>Notes<textarea name="notes" maxlength="1200" placeholder="What would you like to know?"></textarea></label>
    <button class="action">Prepare request ↗</button><p class="note">Concept site. You can copy or download your draft. Nothing is sent or booked.</p></form>`);
  $('#request').onsubmit=e=>{
    e.preventDefault();
    const data=new FormData(e.target);
    const draft=[brand+' — '+topic,data.get('guest'), 'Preferred date: '+data.get('date'),choice[0]+': '+data.get('preference'),data.get('notes')].join('\n');
    display('<div class="inner"><div class="eyebrow">Private draft</div><h2>Your request</h2><textarea aria-label="Your request" readonly></textarea><p class="note">Save this draft for your records. No request has been sent.</p><div class="row"><a class="action" download="request.txt">Download draft ↓</a><button id="copy" class="pill">Copy text</button></div></div>');
    $('.inner textarea').value=draft;
    $('.inner a').href='data:text/plain;charset=utf-8,'+encodeURIComponent(draft);
    $('#copy').onclick=async()=>{
      try{await navigator.clipboard.writeText(draft);$('#copy').textContent='Copied'}
      catch{$('.inner textarea').select();$('#copy').textContent='Select and copy'}
    };
  };
}
document.addEventListener('click', e=>{
  if(!e.target.closest('.menu'))toggleMenu(false);
  const el=e.target.closest('button,a');
  if(!el)return;
  if(el.hasAttribute('data-item'))detail(+el.dataset.item);
  if(el.dataset.inquire)inquiry(el.dataset.inquire);
  if(el.hasAttribute('data-saved'))shortlist();
});

(() => {
  const face=$('.hero');
  const lights=$$('[data-light]');
  lights.forEach(b=>b.onclick=()=>{
    face.classList.toggle('daylight',b.dataset.light==='day');
    lights.forEach(el=>el.setAttribute('aria-pressed',el===b));
  });
  const stop=$('#inside'), room=$$('.space'), pictures=$$('.spaces img');
  const captions=[$('.room-text').textContent,
    'A broad window frames the street. Honed stone and soft linen take the edge off the afternoon sun.',
    'The last light glances off the water and into a bedroom tucked away from the street.'];
  let selected=0, frame=0;
  function activate(i){
    if (selected===i) return;
    selected=i;
    pictures.forEach((el,j)=>el.classList.toggle('current',i===j));
    room.forEach((el,j)=>el.setAttribute('aria-pressed',i===j));
    $('.room-text').textContent=captions[i];
    $('.inspect').textContent='View '+items[i][0].replace('The ','the ')+' ↗';
    $('.inspect').dataset.item=i;
    if(!motion.matches) $('.room-text').animate([{opacity:0,translate:'0 6px'},{opacity:1,translate:'0 0'}],{duration:330});
  }
  function sample(){
    frame=0;
    const travel=stop.offsetHeight-$('.salon').offsetHeight;
    if(motion.matches || travel<10)return;
    const value=-stop.getBoundingClientRect().top/travel;
    activate(value<.30?0:value<.69?1:2);
  }
  function queue(){if(!frame)frame=requestAnimationFrame(sample)}
  room.forEach((b,i)=>b.onclick=()=>{
    const travel=stop.offsetHeight-$('.salon').offsetHeight;
    if(!motion.matches && travel>10) window.scrollTo({top:scrollY+stop.getBoundingClientRect().top+(.08+.42*i)*travel,behavior:'instant'});
    activate(i);
  });
  window.addEventListener('scroll',queue,{passive:true});
  window.addEventListener('resize',queue);
  sample();
})();
