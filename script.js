/* ---------- DATA ---------- */
/* themes: [name, isEco] */
const EVENTS = [
 {id:'diwali',name:'Diwali Celebration',desc:'Explore traditional decorations, lights and festive themes.',
  themes:[['Classic Diya Glow',1],['Rangoli & Marigold',1],['Royal Gold Lantern',0],['Fairy-Light Courtyard',0]],
  eco:['Use clay diyas instead of plastic lights','Make rangoli from flower petals and rice','Skip crackers, use LED string lights'],
  ngo:{ideas:['Diya-painting session with seats and large brushes so everyone can join','Story and music evening with sign-language and audio description','Shared sweets table with sugar-free and soft-food options','Rangoli corner at wheelchair height using flower petals'],tip:'Ask local shops to donate clay diyas and leftover flowers.'}},
 {id:'holi',name:'Holi Celebration',desc:'Discover colourful themes and community activities.',
  themes:[['Rainbow Gulal',1],['Pastel Spring Colours',1],['Water-Balloon Fiesta',0],['Music & Colour Mela',0]],
  eco:['Use natural colours from flowers, beetroot and turmeric','Play dry Holi to save water','Serve food on leaf plates'],
  ngo:{ideas:['Natural colour zone with a seated area and shaded rest corner','Sensory tables with scented petals and textured cloth','Dry-colour option for people who avoid water','Quiet room and clear walkways away from the crowd'],tip:'Make the colours together with beneficiaries as a pre-event activity.'}},
 {id:'garba',name:'Garba Night',desc:'Twirl to the Rhythm, Celebrate as One!',
  themes:[['Navratri Chaniya Choli',0],['Dandiya Under Lights',1],['Traditional Village Mela',1],['Retro Bollywood Garba',0]],
  eco:['Reuse last year\'s outfits and decor','Paint reused bamboo sticks for dandiya','Use cloth banners instead of flex'],
  ngo:{ideas:['Easy-step garba circles that include seated dancers','Dhol and clapping rhythm so deaf guests can feel the beat','Dandiya sticks painted together from reused bamboo','A volunteer buddy for every guest who wants one'],tip:'Invite a school or college group to join as dance buddies.'}},
 {id:'fresher',name:"Fresher's Party",desc:'New Beginnings, New Bonds, Unforgettable Memories!',
  themes:[['Retro Disco',0],['Bollywood Nights',0],['Neon Campus Welcome',1],['Green Campus Carnival',1]],
  eco:['Use reusable cups and plates','Make decor from recycled paper','Use digital invites'],
  ngo:{ideas:['Welcome party for new volunteers with simple ice-breaker games','Open-stage talent show for every ability','Large-print and braille name tags','Allergy-friendly snack table'],tip:'Let beneficiaries host a segment so they feel like hosts, not guests.'}},
 {id:'halloween',name:'Halloween Party',desc:'Dress Up, Spook Out, Party On!',
  themes:[['Haunted Mansion',0],['Pumpkin Patch',1],['Costume Carnival',1],['Glow-in-the-Dark Night',0]],
  eco:['Make costumes from old clothes','Use real pumpkins and compost them after','Avoid plastic decorations'],
  ngo:{ideas:['Upcycled costume parade where every costume is celebrated','Pumpkin painting with safe tools and seating','Low-light, low-sound spooky corner with a calm room next to it','Treasure hunt with clear paths and buddy teams'],tip:'Run a costume-making workshop from donated clothes the week before.'}},
 {id:'christmas',name:'Christmas Celebration',desc:'Carols, lights and gifts that bring everyone together.',
  themes:[['Cosy Candle Christmas',1],['Handmade Ornament Tree',1],['Snowy Wonderland',0],['Carol Night Stage',0]],
  eco:['Decorate a live or potted tree','Wrap gifts in cloth or newspaper','Make ornaments from paper and leftover materials'],
  ngo:{ideas:['Tree decorated with handmade paper ornaments by everyone','Carol evening with lyrics on a big screen and sign language','Gift-making stall for cards and bookmarks','Secret Santa using reused or handmade items'],tip:'Ask a bakery to donate cakes and a school to donate card paper.'}},
 {id:'eid',name:'Eid Celebration',desc:'Share joy, food and togetherness with the whole community.',
  themes:[['Lantern & Crescent Night',1],['Henna & Craft Mela',1],['Community Iftar Table',0],['Golden Eid Majlis',0]],
  eco:['Use reusable plates and cutlery','Pack food for neighbours in steel boxes','Use paper or cloth lanterns'],
  ngo:{ideas:['Community meal with seating and tables at different heights','Henna and craft corner reachable for wheelchair users','Eid cards made together and gifted to neighbours','Food-sharing drive using reusable containers'],tip:'Partner with local shops to sponsor meal packs.'}},
 {id:'independence',name:'Independence Day',desc:'Celebrate unity, freedom and community spirit.',
  themes:[['Tricolour Parade',0],['Recycled Flag Craft',1],['Patriotic Open Mic',0],['Tree Plantation Pledge',1]],
  eco:['Use paper flags instead of plastic ones','Plant a tree after the event','Make decor from recycled paper'],
  ngo:{ideas:['Flag hoisting with the anthem in sign language','Tricolour craft from recycled paper at accessible tables','Open mic for songs and poems from every participant','Group tree plantation with raised planters for easy reach'],tip:'Collect old newspapers and cloth in advance for the craft stalls.'}}
];
const PAGES=[['index.html','Home'],['events.html','Events'],['gallery.html','Design Gallery'],['ai-studio.html','AI Studio'],['ngo.html','For NGOs'],['register.html','Register Your Event'],['contact.html','Contact Us']];
const CHECKS=['Step-free entry and a clear wheelchair path','Seating with backrests and rest corners','Sign-language interpreter or written captions','Large-print and braille material','A quiet room for sensory breaks','Accessible washroom nearby','Food options for allergies and soft-food needs','Volunteer buddies briefed in advance','Reusable plates, cups and decor','Waste segregation bins ready'];
const $=(s,r=document)=>r.querySelector(s);
const store={get:(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},set:(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}}};
const MAIL=/^[^@\s]+@[^@\s]+\.[^@\s]+$/;
const eventCard=(e,extra='')=>`<article class="card"><img class="pic" src="images/${e.id}.svg" alt="${e.name}"><div class="body"><h3>${e.name}</h3><p>${e.desc}</p>${extra||`<a class="link" href="gallery.html?event=${e.id}">Explore Designs →</a>`}</div></article>`;
function esc(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}

/* ---------- UNIQUE ART FOR EVERY THEME ---------- */
const ART={
 'Classic Diya Glow':['#2e0f05','#e8812a','diya'],'Rangoli & Marigold':['#7a1230','#ffb300','petals'],
 'Royal Gold Lantern':['#3a0d12','#c9a24b','lantern'],'Fairy-Light Courtyard':['#1b1038','#4a2a6a','lights'],
 'Rainbow Gulal':['#fff6ec','#ffd6e8','splash'],'Pastel Spring Colours':['#e8f5ff','#ffe3f1','petals'],
 'Water-Balloon Fiesta':['#4a90d9','#a5d8ff','balloons'],'Music & Colour Mela':['#2b1055','#e5337a','eq'],
 'Navratri Chaniya Choli':['#8a1c3d','#f29b2f','dancers'],'Dandiya Under Lights':['#1b1038','#d6361f','sticks'],
 'Traditional Village Mela':['#f29b2f','#8a1c3d','bunting'],'Retro Bollywood Garba':['#3a0d12','#e5337a','disco'],
 'Retro Disco':['#2b1055','#7b3fe4','disco'],'Bollywood Nights':['#14061f','#c2185b','stage'],
 'Neon Campus Welcome':['#0b0b2b','#1a1a5e','neon'],'Green Campus Carnival':['#c8e6c9','#66bb6a','sapling'],
 'Haunted Mansion':['#1d1233','#4a2a6a','house'],'Pumpkin Patch':['#2a1a0a','#6b3a1a','pumpkin'],
 'Costume Carnival':['#e5337a','#7b3fe4','mask'],'Glow-in-the-Dark Night':['#0b1b2b','#1a4d5e','ghost'],
 'Cosy Candle Christmas':['#3a0d12','#8a1c1c','candles'],'Handmade Ornament Tree':['#12304a','#1f6a5a','tree'],
 'Snowy Wonderland':['#4a90d9','#e3f2fd','snow'],'Carol Night Stage':['#1a1033','#12304a','stage'],
 'Lantern & Crescent Night':['#0b2f33','#1c6b66','crescent'],'Henna & Craft Mela':['#8a3a1a','#e8a46a','mandala'],
 'Community Iftar Table':['#4a2a1a','#c9a24b','plate'],'Golden Eid Majlis':['#0b2f33','#c9a24b','lantern'],
 'Tricolour Parade':['#e3f2fd','#ffe9cc','tri'],'Recycled Flag Craft':['#d7ccc8','#a1887f','flag'],
 'Patriotic Open Mic':['#000080','#ff9933','mic'],'Tree Plantation Pledge':['#e8f5e9','#a5d6a7','sapling']
};
const ring=(n,f)=>Array.from({length:n},(_,i)=>`<g transform="rotate(${i*360/n} 200 130)">${f(i)}</g>`).join('');
const bunt=c=>`<path d="M0 50Q200 120 400 50" stroke="#fff" fill="none" stroke-width="2"/>`+[1,2,3,4,5,6,7].map(k=>{const t=k/8,x=400*t,y=50+140*t*(1-t);return `<path d="M${x-18} ${y}h36l-18 42z" fill="${c[k%c.length]}"/>`}).join('');
const swag=(y0,cols)=>[1,2,3,4,5,6,7].map(k=>{const t=k/8;return `<circle cx="${400*t}" cy="${y0+20+180*t*(1-t)}" r="10" fill="${cols[k%cols.length]}"/>`}).join('');
const M={
 diya:()=>`<path d="M120 150h160q-8 50-80 50t-80-50z" fill="#b5532a"/><path d="M200 140q-30-40 0-85q30 45 0 85z" fill="#ffd36b"/><path d="M200 135q-13-25 0-48q13 23 0 48z" fill="#fff4c2"/>`,
 petals:()=>ring(8,i=>`<ellipse cx="200" cy="80" rx="16" ry="38" fill="${['#ffb300','#ff7043','#e5337a','#fff'][i%4]}" opacity=".9"/>`)+`<circle cx="200" cy="130" r="14" fill="#7a1230"/>`,
 lantern:()=>`<path d="M200 15v35" stroke="#ffd36b" stroke-width="3"/><rect x="160" y="50" width="80" height="120" rx="30" fill="#e8812a" stroke="#ffd36b" stroke-width="4"/><path d="M160 110h80M200 50v120" stroke="#ffd36b" stroke-width="2"/><rect x="175" y="170" width="50" height="14" fill="#ffd36b"/>`,
 lights:()=>`<path d="M0 60Q200 150 400 60" stroke="#fff" stroke-width="2" fill="none"/>`+swag(50,['#ffd36b','#ff7043','#e5337a','#2ec4b6'])+`<path d="M0 150Q200 240 400 150" stroke="#fff" stroke-width="2" fill="none"/>`+swag(140,['#2ec4b6','#ffd36b','#ff7043','#e5337a']),
 splash:()=>`<g opacity=".85"><circle cx="130" cy="110" r="70" fill="#e5337a"/><circle cx="220" cy="150" r="75" fill="#7b3fe4"/><circle cx="280" cy="90" r="60" fill="#2ec4b6"/><circle cx="170" cy="190" r="45" fill="#ffd23f"/></g>`,
 balloons:()=>[[130,110,'#e5337a'],[200,90,'#ffd23f'],[270,115,'#2ec4b6']].map(([x,y,c])=>`<ellipse cx="${x}" cy="${y}" rx="38" ry="48" fill="${c}"/><path d="M${x} ${y+48}Q${x-8} ${y+80} ${x} 235" stroke="#fff" fill="none" stroke-width="2"/>`).join(''),
 eq:()=>[40,90,60,120,80,110,50].map((h,i)=>`<rect x="${90+i*30}" y="${130-h/2}" width="18" height="${h}" rx="9" fill="${['#ffd23f','#2ec4b6','#fff','#ff7043'][i%4]}"/>`).join(''),
 dancers:()=>ring(6,()=>`<circle cx="200" cy="62" r="11" fill="#3a0d12"/><path d="M200 74l-16 46h32z" fill="#3a0d12"/>`)+`<circle cx="200" cy="130" r="16" fill="#ffd36b"/>`,
 sticks:()=>`<rect x="100" y="120" width="200" height="14" rx="7" fill="#ffd36b" transform="rotate(32 200 127)"/><rect x="100" y="120" width="200" height="14" rx="7" fill="#fff" transform="rotate(-32 200 127)"/><circle cx="200" cy="127" r="12" fill="#e5337a"/>`,
 bunting:()=>bunt(['#e5337a','#ffd23f','#2ec4b6','#fff']),
 tri:()=>bunt(['#ff9933','#fff','#138808']),
 disco:()=>`<path d="M200 0v55" stroke="#fff" stroke-width="3"/><circle cx="200" cy="130" r="70" fill="#cfd8dc"/><path d="M130 130h140M200 60v140M150 80Q200 130 150 180M250 80Q200 130 250 180" stroke="#607d8b" fill="none" stroke-width="2"/><path d="M80 50v26M67 63h26M330 190v26M317 203h26" stroke="#fff" stroke-width="4"/>`,
 stage:()=>`<path d="M80 0L40 230H160z" fill="#fff" opacity=".18"/><path d="M320 0L240 230H360z" fill="#fff" opacity=".18"/><rect x="60" y="205" width="280" height="30" rx="6" fill="#222"/><circle cx="200" cy="150" r="18" fill="#fff"/><rect x="186" y="168" width="28" height="36" fill="#fff"/>`,
 neon:()=>`<circle cx="200" cy="130" r="85" fill="none" stroke="#39ff88" stroke-width="6"/><circle cx="200" cy="130" r="58" fill="none" stroke="#ff3dcb" stroke-width="6"/><circle cx="200" cy="130" r="30" fill="none" stroke="#38d9ff" stroke-width="6"/>`,
 sapling:()=>`<path d="M200 220V120" stroke="#5d4037" stroke-width="8"/><path d="M200 150Q140 140 130 90Q190 90 200 150z" fill="#43a047"/><path d="M200 125Q260 115 275 65Q210 65 200 125z" fill="#2e7d32"/><ellipse cx="200" cy="225" rx="70" ry="12" fill="#5d4037"/>`,
 house:()=>`<circle cx="320" cy="60" r="30" fill="#ffe9a8"/><path d="M90 235V120L145 70L200 40L255 70L310 120V235z" fill="#0d0a1a"/><rect x="175" y="170" width="50" height="65" fill="#e8812a"/><rect x="120" y="140" width="28" height="34" fill="#ffd36b"/><rect x="252" y="140" width="28" height="34" fill="#ffd36b"/>`,
 pumpkin:()=>`<ellipse cx="200" cy="145" rx="85" ry="68" fill="#f08a24"/><ellipse cx="200" cy="145" rx="38" ry="68" fill="#e2741a" opacity=".7"/><rect x="194" y="62" width="12" height="24" fill="#4a7a2a"/><path d="M160 130l16-22l16 22zM208 130l16-22l16 22z" fill="#2a1200"/><path d="M155 165l16 16l14-16l15 16l15-16l14 16l16-16q-45 38-90 0z" fill="#2a1200"/>`,
 mask:()=>`<path d="M110 90q90-40 180 0q10 70-40 90q-30-30-50 0q-20-30-50 0q-50-20-40-90z" fill="#fff"/><ellipse cx="160" cy="125" rx="22" ry="14" fill="#1d1233"/><ellipse cx="240" cy="125" rx="22" ry="14" fill="#1d1233"/><path d="M290 90l50-50M300 105l60-30" stroke="#ffd23f" stroke-width="6"/>`,
 ghost:()=>`<path d="M130 225V110q0-70 70-70t70 70v115l-23-20l-23 20l-24-20l-23 20l-23-20z" fill="#d9ffe9"/><circle cx="175" cy="115" r="12" fill="#0b1b2b"/><circle cx="225" cy="115" r="12" fill="#0b1b2b"/><ellipse cx="200" cy="155" rx="12" ry="16" fill="#0b1b2b"/>`,
 candles:()=>[[130,150,70],[185,105,115],[240,135,85]].map(([x,y,h])=>`<rect x="${x}" y="${y}" width="32" height="${h}" rx="4" fill="#fff4e0"/><path d="M${x+16} ${y-6}q-14-22 0-40q14 18 0 40z" fill="#ffd36b"/>`).join(''),
 tree:()=>`<path d="M200 35L150 105H250z" fill="#1f7a3d"/><path d="M200 85L135 165H265z" fill="#25903f"/><path d="M200 135L120 225H280z" fill="#1f7a3d"/><rect x="190" y="225" width="20" height="20" fill="#6b3a1a"/><circle cx="185" cy="110" r="6" fill="#d6361f"/><circle cx="218" cy="160" r="6" fill="#ffd36b"/><circle cx="170" cy="195" r="6" fill="#4a90d9"/><circle cx="235" cy="205" r="6" fill="#d6361f"/>`,
 snow:()=>ring(3,()=>`<path d="M200 50V210M184 72L200 90L216 72M184 188L200 170L216 188" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/>`),
 crescent:()=>`<circle cx="170" cy="120" r="62" fill="#ffd36b"/><circle cx="194" cy="108" r="55" fill="#10484a"/><path d="M265 80l7 18h19l-15 11 6 18-17-11-17 11 6-18-15-11h19z" fill="#ffd36b"/>`,
 mandala:()=>ring(12,()=>`<circle cx="200" cy="62" r="12" fill="none" stroke="#fff" stroke-width="3"/>`)+ring(8,()=>`<path d="M200 130V92" stroke="#ffd36b" stroke-width="5"/>`)+`<circle cx="200" cy="130" r="22" fill="none" stroke="#fff" stroke-width="4"/>`,
 plate:()=>`<circle cx="200" cy="130" r="95" fill="#f5e6c8"/><circle cx="200" cy="130" r="75" fill="none" stroke="#c9a24b" stroke-width="4"/>`+ring(8,()=>`<ellipse cx="200" cy="82" rx="9" ry="13" fill="#5a2d0c"/>`)+`<circle cx="200" cy="130" r="24" fill="#e8812a"/>`,
 flag:()=>`<rect x="120" y="30" width="8" height="200" fill="#8d6e63"/><rect x="128" y="40" width="160" height="30" fill="#ff9933"/><rect x="128" y="70" width="160" height="30" fill="#fff"/><rect x="128" y="100" width="160" height="30" fill="#138808"/><circle cx="208" cy="85" r="10" fill="none" stroke="#000080" stroke-width="2"/>`,
 mic:()=>`<rect x="170" y="45" width="60" height="105" rx="30" fill="#eee"/><path d="M145 120q0 60 55 60t55-60M200 180v40M165 222h70" stroke="#fff" stroke-width="8" fill="none" stroke-linecap="round"/><circle cx="90" cy="70" r="5" fill="#fff"/><circle cx="320" cy="90" r="5" fill="#fff"/>`
};
function themeImg(id,name){
 const a=ART[name];
 if(!a||!M[a[2]])return `images/${id}.svg`;
 const s=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 260"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a[0]}"/><stop offset="1" stop-color="${a[1]}"/></linearGradient></defs><rect width="400" height="260" fill="url(#g)"/>${M[a[2]]()}</svg>`;
 return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(s);
}

/* ---------- HEADER / FOOTER ---------- */
function buildChrome(){
 const cur=location.pathname.split('/').pop()||'index.html';
 $('#site-header').outerHTML=`<header class="site"><div class="wrap">
  <a class="logo" href="index.html"><img src="images/logo.svg" alt="UtsavSphere"></a>
  <div class="tools"><button aria-label="Search"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#7a1230" stroke-width="2.2" stroke-linecap="round"><circle cx="10" cy="10" r="7"/><path d="M15 15l6 6"/></svg></button><span class="bar"></span><button aria-label="Profile"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#7a1230" stroke-width="2"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="10" r="3.5"/><path d="M5.5 19q6.5-7 13 0"/></svg></button></div>
  <button class="menu-btn" aria-label="Toggle menu" aria-expanded="false">☰</button>
  <nav aria-label="Main"><ul>${PAGES.map(([h,t])=>`<li><a href="${h}" class="${h===cur?'active':''}">${t}</a></li>`).join('')}</ul></nav>
 </div></header>`;
 $('#site-footer').outerHTML=`<footer class="site"><div class="wrap cols">
  <div class="logo"><img src="images/logo.svg" alt="UtsavSphere"></div>
  <div><h4>Quick Links</h4><ul>${PAGES.map(([h,t])=>`<li><a href="${h}">${t}</a></li>`).join('')}</ul></div>
  <div><h4>Connect With Us</h4><div class="social"><a href="#" aria-label="Instagram">IG</a><a href="#" aria-label="Facebook">f</a><a href="#" aria-label="YouTube">▶</a><a href="#" aria-label="LinkedIn">in</a></div></div>
  <div><h4>Stay Updated</h4><p style="font-size:.85rem">Subscribe for the latest events!</p>
   <form class="sub" id="subForm" novalidate><input type="email" id="subMail" placeholder="Enter your email" aria-label="Email"><button class="btn">Subscribe</button></form><div class="err" id="subMsg"></div></div>
 </div><div class="copy">© 2026 UtsavSphere. All rights reserved.</div></footer>`;
 const mb=$('.menu-btn'),nv=$('nav');
 mb.onclick=()=>{const o=nv.classList.toggle('open');mb.setAttribute('aria-expanded',o)};
 $('#subForm').onsubmit=ev=>{ev.preventDefault();const m=$('#subMail').value.trim(),o=$('#subMsg'),ok=MAIL.test(m);
  o.style.color=ok?'#17692e':'#b3261e';o.textContent=ok?'Subscribed! Watch your inbox for event updates.':'Enter a valid email address.';if(ok)$('#subMail').value=''};
}

/* ---------- PAGE LOGIC ---------- */
const page={
 home(){$('#featured').innerHTML=EVENTS.slice(0,5).map(e=>eventCard(e)).join('')},
 events(){$('#eventList').innerHTML=EVENTS.map(e=>eventCard(e,`<p class="eco">🌿 ${e.eco[0]}</p><a class="link" href="gallery.html?event=${e.id}">Explore Designs →</a><a class="link" href="register.html?event=${e.id}">Register this event</a>`)).join('')},
 gallery(){
  const tabs=$('#tabs'),grid=$('#designs'),eco=$('#ecoOnly');let cur=new URLSearchParams(location.search).get('event')||'all';
  const sel=()=>store.get('selections',[]);
  const draw=()=>{
   tabs.innerHTML=[{id:'all',name:'All'},...EVENTS].map(e=>`<button data-id="${e.id}" class="${e.id===cur?'on':''}">${e.name}</button>`).join('');
   const list=EVENTS.filter(e=>cur==='all'||e.id===cur).flatMap(e=>e.themes.map(([t,g])=>({e,t,g}))).filter(x=>!eco.checked||x.g);
   grid.innerHTML=list.length?list.map(({e,t,g})=>{const key=e.id+'|'+t,on=sel().some(s=>s.key===key);
    return `<article class="card ${on?'picked':''}"><img class="pic" src="${themeImg(e.id,t)}" alt="${esc(t)}"><div class="body"><h3>${esc(t)}</h3><p>${e.name}</p>${g?'<span class="badge">🌿 Eco-friendly</span>':''}<button class="link" data-key="${esc(key)}">${on?'✓ Selected (remove)':'Select this theme'}</button></div></article>`}).join(''):'<p>No eco-friendly themes for this event yet.</p>';
  };
  tabs.onclick=ev=>{if(ev.target.dataset.id){cur=ev.target.dataset.id;draw()}};
  eco.onchange=draw;
  grid.onclick=ev=>{const k=ev.target.dataset.key;if(!k)return;let s=sel();
   s=s.some(x=>x.key===k)?s.filter(x=>x.key!==k):[...s,{key:k,event:EVENTS.find(e=>e.id===k.split('|')[0]).name,theme:k.split('|')[1]}];
   store.set('selections',s);draw()};
  draw();
 },
 ai(){
  $('#aiEvent').innerHTML=EVENTS.map(e=>`<option value="${e.id}">${e.name}</option>`).join('');
  const palettes={warm:['#7a1230','#e8812a','#ffd36b','#fdf3ee'],cool:['#1f4e79','#4a90d9','#a5d8ff','#f4faff'],vibrant:['#e5337a','#7b3fe4','#2ec4b6','#ffd23f'],earthy:['#5a3a1a','#8a9a5b','#d9b382','#f6efe3']};
  const decor={traditional:['marigold garlands','brass lamps','handmade rangoli'],modern:['minimal light strips','geometric backdrops','LED photo wall'],fun:['balloon arches','photo booth props','confetti cannons']};
  const pick=a=>a[Math.floor(Math.random()*a.length)];
  $('#aiForm').onsubmit=ev=>{ev.preventDefault();
   const e=EVENTS.find(x=>x.id===$('#aiEvent').value),mode=$('#aiMode').value,mood=$('#aiMood').value,col=$('#aiColor').value,size=$('#aiSize').value||'50';
   const names=['Golden Hour','Midnight Bloom','Festival Spark','Community Glow'];
   $('#ideas').innerHTML=[0,1,2].map(()=>{
    const themes=mode==='eco'?e.themes.filter(t=>t[1]):e.themes;
    let extra='';
    if(mode==='eco')extra=`<p><b>🌿 Eco tip:</b> ${pick(e.eco)}</p>`;
    if(mode==='ngo')extra=`<p><b>🤝 NGO idea:</b> ${pick(e.ngo.ideas)}</p><p><b>🌿 Eco tip:</b> ${pick(e.eco)}</p>`;
    return `<article class="idea"><h3>${pick(names)} – ${e.name}</h3><div class="swatches">${palettes[col].map(c=>`<i style="background:${c}"></i>`).join('')}</div>
    <p><b>Theme:</b> ${esc(pick(themes)[0])}</p><p><b>Decor:</b> ${decor[mood].join(', ')}</p><p><b>Tip:</b> For ${size} guests, set up ${pick(['a welcome corner','a selfie wall','a stage backdrop'])} near the entrance.</p>${extra}</article>`}).join('');
  };
 },
 ngo(){
  const list=$('#ngoEvents'),det=$('#ngoDetail'),checks=$('#checks');
  list.innerHTML=EVENTS.map(e=>eventCard(e,`<button class="link" data-id="${e.id}">View NGO Edition →</button>`)).join('');
  const li=a=>a.map(i=>`<li>${i}</li>`).join('');
  const show=id=>{const e=EVENTS.find(x=>x.id===id);if(!e)return;
   det.innerHTML=`<h2>${e.name}: NGO Edition</h2><h3>Make it enjoyable and memorable</h3><ul>${li(e.ngo.ideas)}</ul><h3>🌿 Eco-friendly choices</h3><ul>${li(e.eco)}</ul><h3>Low-budget tip</h3><p>${e.ngo.tip}</p><p style="margin-top:14px"><a class="btn alt" href="gallery.html?event=${e.id}">See themes</a></p>`;
   det.hidden=false;det.scrollIntoView({behavior:'smooth'})};
  list.onclick=ev=>{const id=ev.target.dataset.id;if(id)show(id)};
  const q=new URLSearchParams(location.search).get('event');if(q)show(q);

  const done=store.get('checks',[]);
  checks.innerHTML=CHECKS.map((t,i)=>`<label class="chk"><input type="checkbox" data-i="${i}" ${done.includes(i)?'checked':''}> ${t}</label>`).join('');
  checks.onchange=()=>store.set('checks',[...checks.querySelectorAll('input:checked')].map(x=>+x.dataset.i));

  $('#oevent').innerHTML=EVENTS.map(e=>`<option>${e.name}</option>`).join('');
  $('#odate').min=new Date().toISOString().split('T')[0];
  $('#ngoForm').onsubmit=ev=>{ev.preventDefault();
   const v=id=>$('#'+id).value.trim(),err=$('#oerr');
   if(v('oname').length<3)return err.textContent='Enter the organisation name.';
   if(!MAIL.test(v('omail')))return err.textContent='Enter a valid email.';
   if(!/^\d{10}$/.test(v('ophone')))return err.textContent='Enter a 10-digit phone number.';
   if(!(+v('obenef')>0))return err.textContent='Enter the number of beneficiaries.';
   if(!v('odate'))return err.textContent='Choose an event date.';
   store.set('registration',{name:v('oname')+' (NGO)',email:v('omail'),phone:v('ophone'),event:v('oevent'),date:v('odate'),guests:v('obenef'),notes:'Group: '+v('ocause')+'. Needs: '+(v('oneeds')||'none stated')});
   location.href='review.html';
  };
 },
 register(){
  const p=new URLSearchParams(location.search).get('event');
  $('#evType').innerHTML=EVENTS.map(e=>`<option value="${e.id}" ${e.id===p?'selected':''}>${e.name}</option>`).join('');
  $('#date').min=new Date().toISOString().split('T')[0];
  $('#regForm').onsubmit=ev=>{ev.preventDefault();let ok=true;
   const rules={name:v=>v.trim().length>=3||'Enter your full name.',email:v=>MAIL.test(v)||'Enter a valid email.',phone:v=>/^\d{10}$/.test(v)||'Enter a 10-digit phone number.',date:v=>!!v||'Choose an event date.',guests:v=>(+v>0)||'Enter the number of guests.'};
   for(const k in rules){const r=rules[k]($('#'+k).value);$('#e-'+k).textContent=r===true?'':r;if(r!==true)ok=false}
   if(!ok)return;
   store.set('registration',{name:$('#name').value,email:$('#email').value,phone:$('#phone').value,event:$('#evType').selectedOptions[0].text,date:$('#date').value,guests:$('#guests').value,notes:$('#notes').value});
   location.href='review.html';
  };
 },
 review(){
  const r=store.get('registration'),s=store.get('selections',[]);
  $('#reg').innerHTML=r?`<dl class="sum"><dt>Name</dt><dd>${esc(r.name)}</dd><dt>Email</dt><dd>${esc(r.email)}</dd><dt>Phone</dt><dd>${esc(r.phone)}</dd><dt>Event</dt><dd>${esc(r.event)}</dd><dt>Date</dt><dd>${esc(r.date)}</dd><dt>Guests</dt><dd>${esc(r.guests)}</dd><dt>Notes</dt><dd>${esc(r.notes)||'—'}</dd></dl>`
   :`<p>No registration yet. <a class="link" href="register.html"><u>Register your event</u></a>.</p>`;
  $('#sel').innerHTML=s.length?`<div class="chips">${s.map(x=>`<span class="chip">${esc(x.event)}: ${esc(x.theme)}</span>`).join('')}</div>`:`<p>No themes selected. <a href="gallery.html"><u>Browse the Design Gallery</u></a>.</p>`;
  $('#clear').onclick=()=>{localStorage.removeItem('registration');localStorage.removeItem('selections');location.reload()};
 },
 contact(){
  $('#conForm').onsubmit=ev=>{ev.preventDefault();const ok=$('#cname').value.trim()&&MAIL.test($('#cmail').value)&&$('#cmsg').value.trim();
   const o=$('#cok');o.style.display='block';o.style.background=ok?'#e7f6ea':'#fde8e6';o.style.color=ok?'#17692e':'#b3261e';
   o.textContent=ok?'Thanks! We have received your message and will reply soon.':'Fill in your name, a valid email and a message.';if(ok)ev.target.reset()};
 }
};
document.addEventListener('DOMContentLoaded',()=>{buildChrome();const f=page[document.body.dataset.page];f&&f()});