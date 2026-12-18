/* Academy: a habit-building training app for one young player. Data stays on this device. */
const KEY='academy.v1',$=s=>document.querySelector(s),esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pad=n=>String(n).padStart(2,'0'),iso=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`,today=()=>iso(new Date());
const pd=s=>{const[y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d)},addD=(s,n)=>{const d=pd(s);d.setDate(d.getDate()+n);return iso(d)},days=(a,b)=>Math.round((pd(b)-pd(a))/864e5);
const dow=s=>pd(s).getDay(),wk=s=>addD(s,-((dow(s)+6)%7));
const DN=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'],DL=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
const fmt=s=>pd(s).toLocaleDateString(undefined,{weekday:'short',month:'short',day:'numeric'});
const t12=t=>{if(!t)return'';const[h,m]=t.split(':').map(Number);return`${(h%12)||12}:${pad(m)}${h<12?'am':'pm'}`};
const nid=()=>Math.random().toString(36).slice(2,9);
const STATS={PAC:'Pace',VIS:'Vision',DEF:'Defence',STA:'Stamina',TEC:'Technique',IQ:'Game IQ'};
const STATWHY={PAC:'mornings',VIS:'homework and planning',DEF:'getting ready',STA:'energy and play',TEC:'piano',IQ:'math brain'};
const WD=[1,2,3,4,5],ALL=[0,1,2,3,4,5,6];
function fresh(){const t=today();return{v:1,created:t,setup:false,pin:'',name:'',
  hero:{style:'sharp',skin:1,hair:'wild',hairC:0,eyes:'focus',eyeC:1,mouth:'grin',gear:{},kit:0,kit2:5,pattern:'plain',num:10,band:'none',bandC:5,useDrawing:false,drawing:0},drawings:[],
  routines:{
    morning:[{id:'wake',t:'Wake up on time',ic:'⏰',st:'PAC',days:WD,school:1},{id:'teeth',t:'Brush teeth',ic:'🪥',st:'PAC',days:ALL},{id:'dress',t:'Get dressed',ic:'👕',st:'PAC',days:WD,school:1},{id:'bkfst',t:'Breakfast',ic:'🥣',st:'STA',days:ALL},{id:'bag',t:'Bag packed',ic:'🎒',st:'DEF',days:WD,school:1}],
    after:[{id:'hw',t:'Homework done',ic:'📚',st:'VIS',days:WD,school:1},{id:'play',t:'Play outside or with friends',sub:'Screen-free time',ic:'🏃',st:'STA',days:ALL}],
    evening:[{id:'screens',t:'Screens off',ic:'📵',st:'DEF',days:ALL},{id:'bed',t:'In bed on time',ic:'😴',st:'PAC',days:ALL}]},
  events:[],school:null,
  log:{},xp:{PAC:0,VIS:0,DEF:0,STA:0,TEC:0,IQ:0},homework:[],rewards:[],mastered:{},focus:{},stage:0,
  season:{name:'Season 1',start:t,end:addD(t,91)},weather:{mode:'device'},wxc:null,sync:{url:'',last:''},sound:true,seenStage:1,talks:{}}}
let K;try{K=JSON.parse(localStorage.getItem(KEY))}catch(e){}
if(!K||!K.v)K=fresh();
if(!K.hero.gear)K.hero.gear={};
function save(){try{localStorage.setItem(KEY,JSON.stringify(K))}catch(e){toast('Storage is full. Ask a grown-up to remove a drawing.')}}
let VIEW='today',SUB=null,OPEN={};
/* ---------- rules ---------- */
const stage=()=>K.stage||Math.min(4,1+Math.floor(Math.max(0,days(K.created,today()))/7)+(days(K.created,today())>=28?1:0));
const rating=x=>50+Math.round(49*(1-Math.exp(-(x||0)/150)));
const ovr=()=>Math.round(Object.keys(STATS).reduce((a,k)=>a+rating(K.xp[k]),0)/6);
function allItems(){return[...K.routines.morning,...K.routines.after,...K.routines.evening]}
function wxCold(){const w=K.wxc;if(w&&w.d===today())return w.min<50||w.pop>=50||(w.code>=71&&w.code<=86);const m=new Date().getMonth();return m>=10||m<=2}
const noSchool=d=>{const S=K.school;if(!S||!S.off)return false;return S.off.includes(d)||d>S.last||d<S.first};
function applies(it,d){if(!(it.days||ALL).includes(dow(d)))return false;if(it.school&&noSchool(d))return false;if(it.auto==='cold'&&d===today())return wxCold();return true}
const dayLog=d=>K.log[d]||(K.log[d]={d:[]});
function dayItems(d){return allItems().filter(it=>applies(it,d))}
function dayScore(d){const its=dayItems(d),l=(K.log[d]||{d:[]}).d;if(!its.length)return{n:0,of:0,won:false};const n=its.filter(i=>l.includes(i.id)).length;return{n,of:its.length,won:n/its.length>=.7}}
function weekRes(w){const out=[];let won=0;for(let i=0;i<7;i++){const d=addD(w,i),s=dayScore(d),fut=d>today();out.push({d,won:!fut&&s.won,fut,s});if(!fut&&s.won)won++}
  let rest=0;out.forEach(o=>{if(!o.fut&&!o.won&&o.d!==today()&&rest<2){o.rest=true;rest++}});return{days:out,won,done:addD(w,6)<today()}}
function matchOf(w){const a=weekRes(w),b=weekRes(addD(w,-7));const us=a.won,them=w>K.created&&wk(K.created)<w?b.won:3;
  const r=us>=4?'win':a.done?(us>=them?'draw':'loss'):'live';return{us,them,r,a}}
function totalWins(){let n=0;for(let w=wk(K.created);w<wk(today());w=addD(w,7))if(matchOf(w).r==='win')n++;return n}
function masteryCheck(){const t=today();allItems().forEach(it=>{if(K.mastered[it.id])return;let ap=0,dn=0;for(let i=1;i<=21;i++){const d=addD(t,-i);if(d<K.created)break;if(applies(it,d)){ap++;if((K.log[d]||{d:[]}).d.includes(it.id))dn++}}
  if(ap>=12&&dn/ap>=.85){K.mastered[it.id]=t;K.xp[it.st]=(K.xp[it.st]||0)+10;save();setTimeout(()=>celebrate('MASTERED!',`${it.t} is now part of who you are. No more points needed for this one.`),600)}})}
/* ---------- weather ---------- */
async function loadWx(force){const w=K.weather;if(!force&&K.wxc&&K.wxc.d===today()&&Date.now()-K.wxc.at<36e5)return;
  let lat=w.lat,lon=w.lon;
  if(w.mode==='device'){try{const p=await new Promise((res,rej)=>navigator.geolocation.getCurrentPosition(res,rej,{timeout:8000,maximumAge:36e5}));lat=p.coords.latitude;lon=p.coords.longitude;K.weather.lat=lat;K.weather.lon=lon}catch(e){if(lat==null)return}}
  if(lat==null)return;
  try{const r=await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max&temperature_unit=fahrenheit&timezone=auto&forecast_days=1`);const j=await r.json();
    K.wxc={d:today(),at:Date.now(),now:Math.round(j.current.temperature_2m),code:j.daily.weather_code[0],max:Math.round(j.daily.temperature_2m_max[0]),min:Math.round(j.daily.temperature_2m_min[0]),pop:j.daily.precipitation_probability_max[0]||0};save();if(VIEW==='today')render()}catch(e){}}
function wxAdvice(w){const a=[];if(w.min<50||(w.code>=71&&w.code<=86))a.push('Jacket today');if(w.pop>=50)a.push('Bring a raincoat');if(w.max>=85)a.push('Take a water bottle');if(!a.length)a.push('No jacket needed');return a.join(' · ')}
/* ---------- actions ---------- */
let actx;function blip(up){if(!K.sound)return;try{actx=actx||new (window.AudioContext||window.webkitAudioContext)();const o=actx.createOscillator(),g=actx.createGain();o.type='triangle';o.frequency.value=up?660:440;o.frequency.exponentialRampToValueAtTime(up?990:330,actx.currentTime+.12);g.gain.value=.08;g.gain.exponentialRampToValueAtTime(.0001,actx.currentTime+.18);o.connect(g).connect(actx.destination);o.start();o.stop(actx.currentTime+.2)}catch(e){}}
const PRAISE={PAC:['Quick start. That is how pros begin the day.','On time again. Your Pace is climbing.'],VIS:['You saw what was coming and planned for it.','Smart thinking. Vision up.'],DEF:['Ready before you need it. Great defending.','Nothing forgotten. Solid.'],STA:['Fuel and energy: done.','Good energy builds stamina.'],TEC:['Practice is how technique grows. Nice work.','Your fingers are getting quicker.'],IQ:['Your math brain is training hard.','Tough problems make a sharper mind.']};
function toggle(id){const t=today(),l=dayLog(t),it=allItems().find(i=>i.id===id);if(!it)return;const i=l.d.indexOf(id);
  if(i>=0){l.d.splice(i,1);if(!K.mastered[id])K.xp[it.st]=Math.max(0,(K.xp[it.st]||0)-pts(it));save();render();return}
  l.d.push(id);if(!K.mastered[id])K.xp[it.st]=(K.xp[it.st]||0)+pts(it);save();blip(true);
  const sc=dayScore(t);render();
  if(sc.n===sc.of){celebrate('TRAINING COMPLETE!','Every drill done today. See you tomorrow, '+(K.name||'champ')+'.')}
  else{pop(['NICE!','GOAL!','YES!','BOOM!'][Math.floor(Math.random()*4)]);toast(K.mastered[id]?'Mastered habit. Still counts for your day.':PRAISE[it.st][l.d.length%2])}}
const pts=it=>K.focus[wk(today())]===it.id?6:3;
function pop(txt){const d=document.createElement('div');d.className='pop';d.innerHTML=`<div class="bam">${txt}</div>`;$('#layer').appendChild(d);setTimeout(()=>d.remove(),750)}
let tt;function toast(m){clearTimeout(tt);$('#layer').querySelector('.toast')?.remove();const d=document.createElement('div');d.className='toast';d.setAttribute('role','status');d.textContent=m;$('#layer').appendChild(d);tt=setTimeout(()=>d.remove(),3200)}
const CQ=[];function celebrate(h,p){if($('#sh')){CQ.push([h,p]);return}sheet(`<div class="done-hero"><h1>${esc(h)}</h1><p style="font-size:19px">${esc(p)}</p><div style="margin:16px 0">${cardHTML()}</div><button class="btn pri full" data-a="close">Done</button></div>`)}
/* ---------- render ---------- */
function render(){
  const app=$('#app');
  if(!K.setup){app.innerHTML=setupHTML();$('#tabs').innerHTML='';return}
  const st=stage();
  if(st>K.seenStage){K.seenStage=st;save();setTimeout(()=>celebrate('NEW TRAINING UNLOCKED!',st===2?'Homework Helper: break homework into small steps.':st===3?'Focus Timer and Team Talk: short focus sessions, and a weekly plan with your coach at home.':'Plan Ahead: get ready for tests and projects step by step.'),300)}
  const top=`<div class="top"><button class="mini" data-a="tab" data-id="hero" aria-label="Your hero">${heroImg(K,{uid:'m'})}</button><div class="logo" id="logo"><h1>ACADEMY</h1><small>${esc(K.name||'Rising star')} · ${esc(K.season.name)}</small></div><div class="ovr"><b>${ovr()}</b><span>OVR</span></div></div>`;
  app.innerHTML=top+(VIEW==='today'?vToday():VIEW==='hw'?vHw():VIEW==='hero'?vHero():vMatch());
  const T=[['today','🗓️','Today'],['hw','📚','Homework',st<2],['hero','🦸','Hero'],['match','🏆','Match']];
  $('#tabs').innerHTML=T.map(([id,ic,n,lk])=>`<button class="${VIEW===id?'on':''}${lk?' lock':''}" data-a="tab" data-id="${id}" aria-label="${n}${lk?' (locked)':''}"><i>${lk?'🔒':ic}</i>${n}</button>`).join('');
  if(VIEW==='hero'&&SUB==='draw')initPad();
  bindLogo();
}
function evToday(d){return K.events.filter(e=>(e.days||[]).includes(dow(d))&&!(e.school&&noSchool(d)))}
function vToday(){
  const t=today(),sc=dayScore(t),l=dayLog(t).d,h=new Date().getHours(),w=K.wxc&&K.wxc.d===t?K.wxc:null;
  if(sc.of&&sc.n===sc.of&&!SUB)return`<div class="panel done-hero"><h1>TRAINING COMPLETE</h1><p style="font-size:19px;margin:6px 0 16px">Every drill done for ${DL[dow(t)]}. Rest up, ${esc(K.name||'champ')}. See you tomorrow.</p>${cardHTML()}<p style="margin-top:16px"><button class="btn sm" data-a="showlist">Show today's list</button></p></div>${schedHTML(t)}`;
  const cur=h<12?'morning':h<17?'after':'evening';
  const sec=(key,title)=>{const its=K.routines[key].filter(i=>applies(i,t));if(!its.length)return'';const n=its.filter(i=>l.includes(i.id)).length,open=OPEN[key]!=null?OPEN[key]:key===cur;
    return`<button class="sec" data-a="fold" data-id="${key}" aria-expanded="${open}" style="background:none;border:0;width:100%;padding:0;text-align:left"><h2>${title}</h2><div class="prog" aria-label="${n} of ${its.length}"><i style="width:${n/its.length*100}%"></i></div><b class="hf" style="font-size:22px">${n}/${its.length}</b><span style="font-size:22px">${open?'▾':'▸'}</span></button>
    ${open?(n<its.length||key===cur?its.map(drillHTML).join(''):`<p class="note">All done ✓</p>`):''}`};
  const wxp=`<div class="panel wx">${w?wxIcon(w.code):wxIcon(2)}<div style="flex:1">${w?`<b>${w.now}°</b> <span class="note">${WXT(w.code)} · high ${w.max}° low ${w.min}°${w.pop>=20?` · ${w.pop}% rain`:''}</span><p style="color:var(--ink);font-weight:900">${wxAdvice(w)}</p>`:`<b class="hf" style="font-size:26px">Weather</b><p>${K.weather.lat!=null||K.weather.mode==='device'?'Tap Load to get today\'s weather.':'Ask a grown-up to set your town.'}</p>`}</div>${w?'':`<button class="btn sm" data-a="wx">Load</button>`}</div>`;
  const plan=stage()>=4?K.homework.filter(x=>!x.done).flatMap(x=>x.steps.filter(s=>!s.done&&s.date&&s.date<=t).map(s=>({x,s}))):[];
  return`${wxp}${schedHTML(t)}
  ${plan.length?`<div class="sec"><h2>Plan ahead</h2></div>${plan.map(({x,s})=>`<button class="drill go" data-a="tab" data-id="hw"><span class="bx">🗺️</span><span class="tx"><b>${esc(s.t)}</b><span>${esc(x.t)} · due ${fmt(x.due)}</span></span></button>`).join('')}`:''}
  ${sec('morning','Morning drills')}${sec('after','After school')}${sec('evening','Evening')}
  ${K.focus[wk(t)]?`<p class="note">⭐ Focus drill this week: <b>${esc((allItems().find(i=>i.id===K.focus[wk(t)])||{}).t||'')}</b> earns double.</p>`:''}`;
}
function drillHTML(it){const l=dayLog(today()).d,on=l.includes(it.id),m=K.mastered[it.id],f=K.focus[wk(today())]===it.id;
  let sub=it.sub||'';if(it.id==='hw'&&stage()>=2){const o=K.homework.filter(x=>!x.done).length;sub=o?`${o} on your list. Tap Homework to break it up.`:sub}
  if(it.id==='weather'&&K.wxc&&K.wxc.d===today())sub=wxAdvice(K.wxc);
  return`<button class="drill${on?' done':''}${m?' mast':''}" data-a="drill" data-id="${it.id}" aria-pressed="${on}"><span class="bx">${on?'✓':it.ic}</span><span class="tx"><b>${esc(it.t)}</b>${sub?`<span>${esc(sub)}</span>`:''}</span><span class="st" title="${STATS[it.st]}">${m?'★':f?'⭐ ':''}${it.st}</span></button>`}
function schedHTML(d){const ev=evToday(d),off=!!K.school&&WD.includes(dow(d))&&noSchool(d)&&d<=K.school.last&&d>=K.school.first,mn=!!K.school&&(K.school.min||[]).includes(d);if(!ev.length&&!off&&!mn)return'';return`<div class="chips" style="margin:4px 0 6px">${off?'<span class="chip" style="background:#fff1d6"><i>🎉</i>No school today</span>':''}${mn?'<span class="chip" style="background:#fff1d6"><i>⏰</i>Early dismissal</span>':''}${ev.map(e=>`<span class="chip ${e.cls||''}"><i>${e.ic}</i>${esc(e.t)}${e.start?` · ${t12(e.start)}`:''}${e.leave?` (leave ${t12(e.leave)})`:''}</span>`).join('')}</div>`}
function cardHTML(){const o=ovr(),[c1,c2,tx]=cardColors(o),H=K.hero;
  return`<div class="card" style="background:linear-gradient(160deg,${c1},${c2} 60%,${c1})"><div class="ov" style="color:${tx}"><b>${o}</b><span>ST</span></div><div class="por">${heroImg(K,{uid:'c',bgC:'#fff6e8'})}</div>
  <div class="nm">${esc((K.name||'ROOKIE').toUpperCase())}</div><div class="stats">${Object.keys(STATS).map(k=>`<div><b>${rating(K.xp[k])}</b><span>${k}</span></div>`).join('')}</div></div>`}
/* ---------- homework ---------- */
const SUBJ=['Math','Reading','Writing','Science','Social Studies','Extra math','Spelling','Other'];
const TPL={hw:['Read the instructions','Do the first part','Do the rest','Check it over','Put it in your bag'],test:['Find what the test covers','Review your notes','Practice questions','Quiz yourself','Pack what you need'],project:['Understand the task','Gather materials','Make a first draft','Finish and polish','Pack it for school']};
function vHw(){const st=stage();
  if(st<2)return`<div class="panel lockcard"><div class="big">🔒</div><h2 style="justify-content:center">Homework Helper</h2><p>Unlocks in ${7-days(K.created,today())} days. Keep training!</p></div>`;
  const open=K.homework.filter(x=>!x.done).sort((a,b)=>(a.due||'9').localeCompare(b.due||'9')),done=K.homework.filter(x=>x.done).slice(-5).reverse();
  return`<div class="row" style="justify-content:space-between"><h2>Homework</h2><button class="btn pri" data-a="hwadd">+ Add</button></div>
  ${open.length?open.map(hwHTML).join(''):`<div class="panel" style="text-align:center"><p style="font-size:19px">Nothing on your list. Got homework? Tap <b>+ Add</b> and break it into steps.</p></div>`}
  ${done.length?`<h2>Finished <small>nice work</small></h2>${done.map(x=>`<div class="trophy"><i>✅</i>${esc(x.t)}<span class="note" style="margin-left:auto">${esc(x.subj||'')}</span></div>`).join('')}`:''}`}
function hwHTML(x){const n=x.steps.filter(s=>s.done).length,late=x.due&&x.due<today();
  return`<div class="hw"><h4>${x.kind==='test'?'📝':x.kind==='project'?'🛠️':'📚'} ${esc(x.t)}<small>${esc(x.subj||'')}${x.due?` · ${late?'was due':'due'} ${x.due===today()?'today':x.due===addD(today(),1)?'tomorrow':fmt(x.due)}`:''}</small></h4>
  <div class="prog" style="max-width:none;margin:8px 0"><i style="width:${n/x.steps.length*100}%"></i></div>
  ${x.steps.map((s,i)=>`<div class="step${s.done?' done':''}"><button class="bx" data-a="step" data-id="${x.id}" data-i="${i}" aria-label="Step ${i+1}${s.done?' done':''}">${s.done?'✓':i+1}</button><span>${esc(s.t)}${s.date&&!s.done?` <small class="note">· ${s.date===today()?'today':fmt(s.date)}</small>`:''}</span>${stage()>=3&&!s.done?`<button class="btn sm" data-a="focus" data-id="${x.id}" data-i="${i}" aria-label="Start focus timer">▶ Focus</button>`:''}</div>`).join('')}
  <div class="row" style="margin-top:8px"><button class="btn sm" data-a="hwedit" data-id="${x.id}">Edit</button></div></div>`}
function hwForm(x){x=x||{t:'',subj:'',due:addD(today(),1),kind:'hw',steps:TPL.hw.map(t=>({t}))};const st=stage();
  sheet(`<h3>${x.id?'Edit':'New'} homework</h3><form id="hwf" data-id="${x.id||''}">
  <label class="f">What is it?<input id="hwt" value="${esc(x.t)}" placeholder="Math worksheet page 42" required></label>
  <div class="note" style="margin-bottom:6px">Subject</div><div class="opts">${SUBJ.map(s=>`<button type="button" class="opt${x.subj===s?' on':''}" data-a="subj" data-v="${esc(s)}">${esc(s)}</button>`).join('')}</div>
  ${st>=4?`<div class="note" style="margin-bottom:6px">Type</div><div class="opts">${[['hw','Homework'],['test','Test'],['project','Project']].map(([k,n])=>`<button type="button" class="opt${x.kind===k?' on':''}" data-a="kind" data-v="${k}">${n}</button>`).join('')}</div>`:''}
  <div class="note" style="margin-bottom:6px">Due</div><div class="opts">${[[today(),'Today'],[addD(today(),1),'Tomorrow']].map(([d,n])=>`<button type="button" class="opt${x.due===d?' on':''}" data-a="due" data-v="${d}">${n}</button>`).join('')}<input type="date" id="hwd" value="${x.due||''}" style="border:3px solid var(--ink);border-radius:12px;padding:6px 10px;min-height:48px"></div>
  <div class="note" style="margin-bottom:6px">Steps (small is better)</div><div id="steps">${x.steps.map(s=>stepInput(s.t)).join('')}</div>
  <button type="button" class="btn sm" data-a="addstep">+ Step</button>
  <div class="row" style="margin-top:16px">${x.id?`<button type="button" class="btn sm" data-a="hwdel" data-id="${x.id}">Delete</button>`:''}<span style="flex:1"></span><button type="button" class="btn" data-a="close">Cancel</button><button class="btn pri">Save</button></div></form>`);
  window._hw={subj:x.subj,kind:x.kind||'hw'}}
const stepInput=t=>`<div class="row" style="margin-bottom:8px"><input class="stepin" value="${esc(t)}" style="flex:1;border:3px solid var(--ink);border-radius:12px;padding:10px;min-height:48px;font-weight:700"><button type="button" class="btn sm" data-a="rmstep" aria-label="Remove step">✕</button></div>`;
function planSteps(x){if(stage()<4||!x.due||x.kind==='hw')return;const n=x.steps.length,span=Math.max(1,days(today(),x.due));x.steps.forEach((s,i)=>{if(!s.done)s.date=addD(today(),Math.min(span-1,Math.floor(i*span/n)))})}
/* focus timer */
let TM=null;
function focusSheet(id,i){const x=K.homework.find(h=>h.id===id);if(!x)return;
  sheet(`<h3>Focus: ${esc(x.steps[i].t)}</h3><p class="note">Pick a time. Put other screens away. You can do this.</p><div class="opts" style="justify-content:center">${[10,15,20].map(m=>`<button class="opt" style="min-width:90px;font-size:20px" data-a="tgo" data-id="${id}" data-i="${i}" data-m="${m}">${m} min</button>`).join('')}</div><div id="tbox"></div><button class="btn full" data-a="tstop" style="margin-top:12px">Close</button>`)}
function startTimer(id,i,m){TM={id,i,end:Date.now()+m*6e4,len:m*6e4};tick()}
function tick(){const b=$('#tbox');if(!TM||!b){TM=null;return}const left=Math.max(0,TM.end-Date.now()),f=left/TM.len,mm=Math.floor(left/6e4),ss=Math.floor(left%6e4/1e3),C=2*Math.PI*100;
  b.innerHTML=`<div class="timer"><svg viewBox="0 0 240 240"><circle cx="120" cy="120" r="100" fill="#fff" stroke="#14121a" stroke-width="6"/><circle cx="120" cy="120" r="100" fill="none" stroke="#12b5a6" stroke-width="14" stroke-dasharray="${C}" stroke-dashoffset="${C*(1-f)}" transform="rotate(-90 120 120)" stroke-linecap="round"/><text x="120" y="138" text-anchor="middle" font-family="Bangers,Impact" font-size="56">${mm}:${pad(ss)}</text></svg></div>`;
  if(left<=0){const x=K.homework.find(h=>h.id===TM.id);blip(true);setTimeout(()=>blip(true),220);b.innerHTML=`<div class="timer"><h2 style="justify-content:center">TIME!</h2><p>Did you finish this step?</p><div class="row" style="justify-content:center"><button class="btn ok" data-a="tdone" data-id="${TM.id}" data-i="${TM.i}">Yes, done!</button><button class="btn" data-a="tgo" data-id="${TM.id}" data-i="${TM.i}" data-m="5">5 more minutes</button></div><p class="note">Then take a 5 minute break. Stretch, get water.</p></div>`;TM=null;return}
  setTimeout(tick,500)}
/* ---------- hero ---------- */
function vHero(){
  if(SUB==='build')return builderHTML();
  if(SUB==='draw')return drawHTML();
  const ms=allItems().filter(i=>K.mastered[i.id]);
  return`<div style="margin:6px 0 18px">${cardHTML()}</div>
  <div class="row" style="justify-content:center;margin-bottom:10px"><button class="btn pri" data-a="sub" data-id="build">Change look</button><button class="btn" data-a="sub" data-id="draw">✏️ Draw</button></div>
  <h2>Your stats</h2><div class="panel">${Object.keys(STATS).map(k=>{const r=rating(K.xp[k]);return`<div style="display:flex;align-items:center;gap:10px;margin:6px 0"><b class="hf" style="width:44px;font-size:22px">${k}</b><div class="prog" style="max-width:none"><i style="width:${(r-40)/59*100}%;background:var(--acc)"></i></div><b class="hf" style="font-size:24px;width:36px;text-align:right">${r}</b></div><div class="note" style="margin:-4px 0 6px 54px">${STATS[k]}: ${STATWHY[k]}</div>`}).join('')}</div>
  <h2>Trophy cabinet</h2>${ms.length?ms.map(i=>`<div class="trophy"><i>🏅</i>Mastered: ${esc(i.t)}<span class="note" style="margin-left:auto">${fmt(K.mastered[i.id])}</span></div>`).join(''):`<p class="note">Do a drill most days for 3 weeks and it becomes Mastered, earning a trophy here.</p>`}
  ${K.drawings.length?`<h2>Your drawings</h2><div class="gal">${K.drawings.map((d,i)=>`<button data-a="pickdraw" data-i="${i}" class="${K.hero.useDrawing&&K.hero.drawing===i?'on':''}" aria-label="Drawing ${i+1}"><img src="${d}" alt=""></button>`).join('')}</div><p class="note">Tap a drawing to use it on your player card. Tap it again to switch back.</p>`:''}`}
const HN={tousled:'Tousled',part:'Side part',flat:'Flat-top',tied:'Tied back',hightop:'High-top fade',fade:'Short fade',waves:'360 waves',cornrows:'Cornrows',twists:'Twists',locs:'Locs',surge:'⚡ Surge'};
function styleLists(st){return st==='soft'||st==='sharp'?STY[st]:{hairs:ART.hairs,eyes:ART.eyes,mouths:ART.mouths}}
function builderHTML(){const H=K.hero,G=H.gear||(H.gear={}),wins=totalWins(),cl=!(H.style==='soft'||H.style==='sharp'),L=styleLists(H.style),
  gv=(k)=>k==='aura'?!!H.aura:G[k],
  gOp=(k,opts,locks={})=>opts.map(([v,n])=>{const w=locks[v]||0,lk=wins<w,cur=gv(k);const on=k==='mark'||k==='glasses'||k==='pet'?(cur||'none')===v:(k==='aura'?cur===v:(+cur||0)===+v);return`<button class="opt${on?' on':''}${lk?' lk':''}" data-a="${lk?'lockgear':'gset'}" data-k="${k}" data-v="${v}" data-w="${w}">${lk?'🔒 ':''}${n}</button>`}).join(''),row=(lab,html)=>`<div class="note" style="margin:10px 0 6px">${lab}</div><div class="opts">${html}</div>`;
  const sw=(key,arr)=>arr.map((c,i)=>`<button class="sw${H[key]===i?' on':''}" style="background:${c}" data-a="hset" data-k="${key}" data-v="${i}" aria-label="Colour ${i+1}"></button>`).join('');
  const op=(key,arr,names)=>arr.map((v,i)=>`<button class="opt${H[key]===v?' on':''}" data-a="hset" data-k="${key}" data-v="${v}">${names?names[i]:v[0].toUpperCase()+v.slice(1)}</button>`).join('');
  return`<div class="row" style="justify-content:space-between"><h2>Build your hero</h2><button class="btn ok" data-a="sub" data-id="">Done</button></div>
  <div class="panel" style="padding:8px;max-width:320px;margin:0 auto 12px"><div style="aspect-ratio:1/1">${heroSVG(H,{uid:'b'})}</div></div>
  <label class="f">Player name<input id="pname" value="${esc(K.name)}" maxlength="14" placeholder="Your name"></label>
  ${row('Art style',[['soft','Soft'],['sharp','Sharp'],['classic','Classic']].map(([v,n])=>`<button class="opt${(H.style||'classic')===v?' on':''}" data-a="hstyle" data-v="${v}">${n}</button>`).join(''))}
  ${row('Hair',op('hair',L.hairs,L.hairs.map(h=>HN[h]||h[0].toUpperCase()+h.slice(1))))}
  ${H.hair==='surge'?row('Power-up aura',gOp('aura',[[false,'Off'],[true,'⚡ Aura']],{true:GEAR.unlock.aura})):''}
  ${row('Hair colour',sw('hairC',ART.hairC))}${row('Eyes',op('eyes',L.eyes))}${row('Eye colour',sw('eyeC',ART.eyeC))}
  ${row('Mouth',op('mouth',L.mouths,cl?['Grin','Smile','Focused','Shout']:null))}${row('Skin',sw('skin',ART.skins))}
  <h2 style="margin-top:18px">Wizard school</h2>
  ${row('Glasses',gOp('glasses',[['none','None'],['round','Round'],['square','Square']]))}
  ${row('Face',gOp('mark',[['none','None'],['freckles','Freckles'],['star','Star mark']]))}
  ${row('Scarf',`<button class="opt${!(G.scarf>=0)?' on':''}" data-a="gset" data-k="scarf" data-v="-1">None</button>`+GEAR.scarves.map((x,i)=>`<button class="opt${G.scarf===i?' on':''}" data-a="gset" data-k="scarf" data-v="${i}"><i class="scf" style="background:linear-gradient(90deg,${x.c[0]} 50%,${x.c[1]} 50%)"></i>${x.n}</button>`).join(''))}
  ${row('Robe',gOp('robe',[[0,'None'],[1,'Robe']]))}${G.robe?row('Robe colour',GEAR.robes.map((c,i)=>`<button class="sw${(G.robeC||0)===i?' on':''}" style="background:${c}" data-a="gset" data-k="robeC" data-v="${i}" aria-label="Robe colour ${i+1}"></button>`).join('')):''}
  ${row('Hat',gOp('hat',[[0,'None'],[1,'Wizard hat']]))}
  ${row('Sparkles (win matches to unlock)',gOp('spark',[[0,'Off'],[1,'✨ Sparkles']],{1:GEAR.unlock.spark}))}
  ${row('Owl friend (win matches to unlock)',gOp('pet',[['none','None'],['owl','🦉 Owl']],{owl:GEAR.unlock.owl}))}
  <h2 style="margin-top:18px">Kit</h2>
  ${row('Kit colour',sw('kit',ART.kitC))}${row('Second colour',sw('kit2',ART.kitC))}
  ${row('Kit pattern (win matches to unlock)',ART.patterns.map(p=>`<button class="opt${H.pattern===p.id?' on':''}${wins<p.w?' lk':''}" data-a="${wins<p.w?'lockpat':'hset'}" data-k="pattern" data-v="${p.id}" data-w="${p.w}">${wins<p.w?'🔒 ':''}${p.n}</button>`).join(''))}
  ${row('Headband',`<button class="opt${H.band==='none'?' on':''}" data-a="hset" data-k="band" data-v="none">None</button><button class="opt${H.band==='band'?' on':''}" data-a="hset" data-k="band" data-v="band">Headband</button>`)}
  ${H.band==='band'?row('Headband colour',sw('bandC',ART.kitC)):''}
  <label class="f">Shirt number<input id="pnum" type="number" min="1" max="99" value="${H.num}" inputmode="numeric"></label>`}
function drawHTML(){return`<div class="row" style="justify-content:space-between"><h2>Sketchbook</h2><button class="btn" data-a="sub" data-id="">Back</button></div>
  <canvas id="pad" class="pad" width="800" height="800" aria-label="Drawing area"></canvas>
  <div class="opts" style="margin-top:10px">${['#14121a','#e8463c','#ff6b1a','#f2b632','#2fa84f','#2f6fe0','#7b4be0','#f08ab0','#8a5a2e','#ffffff'].map((c,i)=>`<button class="sw${i===0?' on':''}" style="background:${c}" data-a="pcol" data-v="${c}" aria-label="Colour"></button>`).join('')}</div>
  <div class="opts">${[[4,'Thin'],[10,'Medium'],[22,'Thick']].map(([s,n],i)=>`<button class="opt${i===1?' on':''}" data-a="psize" data-v="${s}">${n}</button>`).join('')}<button class="opt" data-a="perase">Eraser</button><button class="opt" data-a="pundo">Undo</button><button class="opt" data-a="pclear">Clear</button></div>
  <div class="row"><button class="btn ok" data-a="psave">Save drawing</button><span class="note">Draw your hero, your kit or anything you like.</span></div>`}
let PAD=null;
function initPad(){const c=$('#pad');if(!c)return;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,800,800);x.lineCap=x.lineJoin='round';
  PAD={c,x,col:'#14121a',size:10,erase:false,hist:[],down:false};
  const P=e=>{const r=c.getBoundingClientRect();return[(e.clientX-r.left)*800/r.width,(e.clientY-r.top)*800/r.height]};
  c.onpointerdown=e=>{c.setPointerCapture(e.pointerId);PAD.hist.push(x.getImageData(0,0,800,800));if(PAD.hist.length>15)PAD.hist.shift();PAD.down=true;const[a,b]=P(e);PAD.last=[a,b];x.beginPath();x.arc(a,b,PAD.size/2*(e.pressure>0&&e.pointerType==='pen'?e.pressure*1.6:1),0,7);x.fillStyle=PAD.erase?'#fff':PAD.col;x.fill()};
  c.onpointermove=e=>{if(!PAD.down)return;const[a,b]=P(e);x.strokeStyle=PAD.erase?'#fff':PAD.col;x.lineWidth=PAD.size*(e.pressure>0&&e.pointerType==='pen'?e.pressure*1.6:1);x.beginPath();x.moveTo(...PAD.last);x.lineTo(a,b);x.stroke();PAD.last=[a,b]};
  c.onpointerup=c.onpointercancel=()=>{PAD.down=false}}
/* ---------- match ---------- */
function vMatch(){const t=today(),w=wk(t),m=matchOf(w),st=stage();
  const res={win:'WIN!',draw:'DRAW',loss:'Comeback next week',live:'Match in progress'}[m.r];
  const weeks=[];for(let x=wk(K.season.start);x<=w&&x<=wk(K.season.end);x=addD(x,7))weeks.push(x);
  const wins=weeks.filter(x=>matchOf(x).r==='win').length,left=Math.max(0,Math.ceil(days(t,K.season.end)/7));
  const totalW=totalWins();
  return`<h2>This week's match</h2><div class="panel"><div class="match"><div class="tm"><div class="mini">${heroImg(K,{uid:'a'})}</div>YOU</div><div class="sc">${m.us} - ${m.them}</div><div class="tm"><div class="mini" style="filter:grayscale(1)">${heroImg(K,{uid:'g'})}</div>LAST WEEK'S YOU</div></div>
  <p style="text-align:center;font:400 30px var(--hf);margin:4px 0">${res}</p><p class="note" style="text-align:center;margin:0">A winning day = most drills done. 4 winning days wins the match. Up to 2 rest days a week never count against you.</p>
  <div class="wk">${m.a.days.map(o=>`<div class="${o.won?'w':o.rest?'r':''}${o.d===t?' t':''}"><i>${o.won?'⚽':o.rest?'💤':o.fut?'·':'–'}</i>${DN[dow(o.d)]}</div>`).join('')}</div></div>
  <div class="row"><button class="btn pri" data-a="manga" data-id="${w}">📖 This week's manga</button>${m.a.done||weeks.length>1?`<button class="btn" data-a="manga" data-id="${addD(w,-7)}">Last week's</button>`:''}</div>
  ${st>=3?`<h2>Team talk <small>Sundays, with your coach at home</small></h2><div class="panel"><p style="margin:0 0 10px">Look back at the week together, then pick one <b>focus drill</b> for next week. It earns double points.</p><button class="btn ok" data-a="talk">Start team talk</button></div>`:''}
  <h2>${esc(K.season.name)} <small>${wins} wins · ${left} weeks left</small></h2><div class="panel">${weeks.slice(-8).map(x=>{const r=matchOf(x);return`<div style="display:flex;justify-content:space-between;padding:4px 0;border-bottom:2px dashed #e4dccb"><span>Week of ${fmt(x)}</span><b>${r.r==='win'?'⚽ Win':r.r==='live'?'Playing':r.r==='draw'?'Draw':'Comeback'} · ${r.us}</b></div>`}).join('')}</div>
  ${K.rewards.length?`<h2>Rewards <small>${totalW} match wins</small></h2>${K.rewards.map(r=>`<div class="trophy"><i>${totalW>=r.wins?'🎁':'🔒'}</i>${esc(r.t)}<span class="note" style="margin-left:auto">${totalW>=r.wins?'Earned! Tell your coach':`${r.wins-totalW} more wins`}</span></div>`).join('')}`:''}`}
function mangaData(w){const m=matchOf(w),gain={},t=today();const end=addD(w,6);
  for(let i=0;i<7;i++){const d=addD(w,i);if(d>t)break;((K.log[d]||{}).d||[]).forEach(id=>{const it=allItems().find(x=>x.id===id);if(it)gain[it.st]=(gain[it.st]||0)+1})}
  const best=Object.entries(gain).sort((a,b)=>b[1]-a[1])[0]||['PAC',0],ch=Math.floor(days(wk(K.created),w)/7)+1;
  const pianoN=(()=>{let n=0;for(let i=0;i<7;i++)if(((K.log[addD(w,i)]||{}).d||[]).includes('piano'))n++;return n})(),hwN=K.homework.filter(x=>x.done&&x.doneAt>=w&&x.doneAt<=end).length;
  const nm=(K.name||'Our hero').toUpperCase();
  const title=m.r==='win'?pick([`${nm} TAKES CONTROL`,'THE UNSTOPPABLE WEEK','A NEW LEVEL']):m.r==='live'?pick(['THE MATCH IS ON',`${nm} WARMS UP`]):pick(['THE COMEBACK BEGINS','RISE AGAIN']);
  const mid=hwN?{icon:'📚',line:`${hwN} homework ${hwN>1?'missions':'mission'} cleared, one step at a time!`,tag:'VISION RISING'}:pianoN?{icon:'🎹',line:`Piano practice ${pianoN} ${pianoN>1?'times':'time'}. Those fingers are getting faster!`,tag:'TECHNIQUE UP'}:{icon:'⚽',line:'Every drill counts. The training never stops!',tag:'KEEP GOING'};
  return{ch,title,dates:`${fmt(w)} to ${fmt(end)}`,statUp:`+${best[1]}`,statName:STATS[best[0]].toUpperCase(),statLine:`${best[1]} ${{PAC:'quick-start',VIS:'planning and homework',DEF:'get-ready',STA:'energy',TEC:'piano',IQ:'math'}[best[0]]} drills this week!`,icon:mid.icon,midLine:mid.line,midTag:mid.tag,us:m.us,them:m.them,result:m.r==='win'?'VICTORY!':m.r==='live'?'TO BE CONTINUED...':m.r==='draw'?'A HARD-FOUGHT DRAW':'NEXT WEEK, THE COMEBACK!'}}
const pick=a=>a[Math.floor(Math.random()*a.length)];
function heroMarkupFor(){return K.hero.useDrawing&&K.drawings[K.hero.drawing]?`<image href="${K.drawings[K.hero.drawing]}" width="200" height="200"/>`:heroSVG(K.hero,{uid:'mg',sized:true,bg:false})}
function talkSheet(){const w=wk(today()),nw=addD(w,7),m=matchOf(w),its=allItems();
  sheet(`<h3>Team talk</h3><p><b>This week:</b> ${m.us} winning days. ${m.us>=4?'That is a win. Great job.':'Every week is practice.'}</p>
  <p class="note">Coach: ask what went well, and what got in the way. Then pick one focus drill together.</p>
  <div class="note" style="margin:10px 0 6px">Focus drill for next week (double points)</div><div class="opts">${its.filter(i=>!K.mastered[i.id]).map(i=>`<button class="opt${K.focus[nw]===i.id?' on':''}" data-a="focuspick" data-id="${i.id}">${i.ic} ${esc(i.t)}</button>`).join('')}</div>
  <button class="btn ok full" data-a="talkdone" style="margin-top:10px">Lock in next week</button>`)}
/* ---------- setup and parent ---------- */
function setupHTML(){return`<div class="panel" style="margin-top:30px"><h1>ACADEMY</h1><p style="font-size:19px">Grown-up setup. This takes one minute.</p>
  <form id="setupf"><label class="f">Player's name<input id="sname" maxlength="14" required></label>
  <label class="f">Grown-up PIN (4 digits, keep it secret)<input id="spin" inputmode="numeric" pattern="[0-9]{4}" maxlength="4" required></label>
  <label class="f">Family setup file (optional)<input type="file" id="sfile" accept="application/json,.json"></label><p class="note" id="sfnote">Adds your child's schedule, routines, school calendar and weather town. It stays on this iPad.</p>
  <p class="note">To open grown-up settings later, press and hold the word ACADEMY at the top for 2 seconds.</p>
  <button class="btn pri full">Start</button></form></div>`}
let lp;function bindLogo(){const l=$('#logo');if(!l)return;const st=()=>{lp=setTimeout(pinSheet,1800)},en=()=>clearTimeout(lp);l.onpointerdown=st;l.onpointerup=l.onpointerleave=l.onpointercancel=en}
function pinSheet(){sheet(`<h3>Grown-ups only</h3><form id="pinf"><label class="f">PIN<input id="pin" type="password" inputmode="numeric" maxlength="4" autocomplete="off"></label><div class="row"><button type="button" class="btn" data-a="close">Cancel</button><button class="btn pri">Open</button></div></form>`);setTimeout(()=>$('#pin')?.focus(),50)}
function parentSheet(sec){const S=sec||'routines',tab=(id,n)=>`<button class="opt${S===id?' on':''}" data-a="psec" data-id="${id}">${n}</button>`;
  let body='';
  if(S==='routines')body=['morning','after','evening'].map(k=>`<h2>${{morning:'Morning',after:'After school',evening:'Evening'}[k]}</h2>${K.routines[k].map(it=>`<div class="hw"><div class="row"><b style="flex:1">${it.ic} ${esc(it.t)}</b><span class="note">${it.st}</span><button class="btn sm" data-a="redit" data-k="${k}" data-id="${it.id}">Edit</button></div><div class="note">${(it.days||ALL).length===7?'Every day':(it.days||[]).map(d=>DN[d]).join(', ')}${it.auto==='cold'?' · only on cold or rainy days':''}${K.mastered[it.id]?' · mastered':''}</div></div>`).join('')}<button class="btn sm" data-a="radd" data-k="${k}">+ Add to ${k==='after'?'after school':k}</button>`).join('');
  else if(S==='schedule')body=K.events.map(e=>`<div class="hw"><div class="row"><b style="flex:1">${e.ic} ${esc(e.t)}</b><button class="btn sm" data-a="eedit" data-id="${e.id}">Edit</button></div><div class="note">${(e.days||[]).length?(e.days.map(d=>DN[d]).join(', ')):'No days set'}${e.start?` · ${t12(e.start)}`:''}${e.end?`–${t12(e.end)}`:''}${e.leave?` · leave ${t12(e.leave)}`:''}</div></div>`).join('')+`<button class="btn sm" data-a="eadd">+ Add event</button>`;
  else if(S==='rewards')body=`<p class="note">Real-world rewards you agree on together, earned with match wins. Keep them small and shared, like choosing the Friday movie.</p>${K.rewards.map((r,i)=>`<div class="hw row"><b style="flex:1">${esc(r.t)}</b><span class="note">${r.wins} wins</span><button class="btn sm" data-a="rwdel" data-i="${i}">Remove</button></div>`).join('')}<form id="rwf" class="grid2"><input id="rwt" placeholder="Choose Friday dinner" style="border:3px solid var(--ink);border-radius:12px;padding:10px"><input id="rww" type="number" min="1" value="3" style="border:3px solid var(--ink);border-radius:12px;padding:10px"><button class="btn sm">Add reward</button></form>`;
  else if(S==='season')body=`<form id="seaf"><label class="f">Season name<input id="sea_n" value="${esc(K.season.name)}"></label><div class="grid2"><label class="f">Starts<input type="date" id="sea_s" value="${K.season.start}"></label><label class="f">Ends<input type="date" id="sea_e" value="${K.season.end}"></label></div>
    <label class="f">Training stage (new features unlock weekly; choose one to skip ahead)<select id="sea_st"><option value="0"${!K.stage?' selected':''}>Automatic (now stage ${stage()})</option>${[1,2,3,4].map(n=>`<option value="${n}"${K.stage===n?' selected':''}>Stage ${n}: ${['Routines','+ Homework Helper','+ Focus Timer and Team Talk','+ Plan Ahead'][n-1]}</option>`).join('')}</select></label>
    <label class="f">Sounds<select id="sea_snd"><option value="1"${K.sound?' selected':''}>On</option><option value="0"${!K.sound?' selected':''}>Off</option></select></label><button class="btn pri">Save</button></form>`;
  else if(S==='school')body=`<p class="note">${esc(K.school.name)}. School-day drills (wake-up, bag, homework) skip themselves on these days. Dates come from published copies of the district calendar. Please check them against the official calendar.</p>
    <form id="scf" class="grid2"><label class="f">First day<input type="date" id="sc_f" value="${K.school.first}"></label><label class="f">Last day<input type="date" id="sc_l" value="${K.school.last}"></label><button class="btn sm">Save dates</button></form>
    <h2>Days off</h2>${K.school.off.slice().sort().map(d=>`<div class="hw row"><b style="flex:1">${fmt(d)}</b><button class="btn sm" data-a="offdel" data-v="${d}">Remove</button></div>`).join('')}
    <form id="offf" class="row"><input type="date" id="offd" style="border:3px solid var(--ink);border-radius:12px;padding:10px;min-height:48px"><button class="btn sm">Add day off</button></form>`;
  else if(S==='weather')body=`<p class="note">Weather comes from Open-Meteo (free, no account). The jacket drill only appears on cold or rainy days.</p><div class="opts"><button class="opt${K.weather.mode==='device'?' on':''}" data-a="wxmode" data-v="device">Use iPad location</button><button class="opt${K.weather.mode==='place'?' on':''}" data-a="wxmode" data-v="place">Choose a town</button></div>
    ${K.weather.mode==='place'?`<form id="wxf" class="row"><input id="wxq" placeholder="Town or ZIP" value="${esc(K.weather.name||'')}" style="flex:1;border:3px solid var(--ink);border-radius:12px;padding:10px;min-height:48px"><button class="btn sm">Find</button></form>`:''}<p class="note">${K.weather.name?'Using: '+esc(K.weather.name):''}</p>`;
  else if(S==='link')body=`<p class="note">Sends a short weekly summary to your Google Sheet. Nothing about this shows in the app.</p><form id="syf"><label class="f">Summary link (Apps Script web app URL)<input id="syu" value="${esc(K.sync.url)}" placeholder="https://script.google.com/macros/s/.../exec"></label><button class="btn pri">Save</button> <button type="button" class="btn" data-a="sendnow">Send now</button></form><p class="note">${K.sync.last?'Last sent '+esc(K.sync.last):'Not sent yet'}</p>`;
  else if(S==='data')body=`<div class="row"><button class="btn" data-a="export">Download backup</button><label class="btn" style="display:inline-flex;align-items:center">Restore backup<input type="file" id="imp" accept="application/json" hidden></label></div><p class="note">A backup or a family setup file both work here.</p><form id="pinch" class="row" style="margin-top:14px"><input id="npin" inputmode="numeric" maxlength="4" placeholder="New PIN" style="border:3px solid var(--ink);border-radius:12px;padding:10px;width:140px"><button class="btn sm">Change PIN</button></form><p style="margin-top:20px"><button class="btn sm" data-a="reset">Reset everything</button></p>`;
  sheet(`<div class="row" style="justify-content:space-between"><h3>Grown-up settings</h3><button class="btn sm" data-a="close">Close</button></div><div class="opts">${tab('routines','Routines')}${tab('schedule','Schedule')}${tab('rewards','Rewards')}${tab('season','Season')}${K.school?tab('school','School'):''}${tab('weather','Weather')}${tab('link','Family link')}${tab('data','Data')}</div>${body}`);PSEC=S}
let PSEC='routines';
function routineForm(k,it){it=it||{id:'',t:'',ic:'✅',st:'STA',days:ALL.slice()};
  sheet(`<h3>${it.id?'Edit':'New'} drill</h3><form id="rf" data-k="${k}" data-id="${it.id}"><div class="grid2"><label class="f">Name<input id="rt" value="${esc(it.t)}" required></label><label class="f">Icon (emoji)<input id="ric" value="${esc(it.ic)}" maxlength="4"></label></div>
  <label class="f">Detail (optional)<input id="rsub" value="${esc(it.sub||'')}"></label>
  <label class="f">Builds stat<select id="rst">${Object.keys(STATS).map(s=>`<option value="${s}"${it.st===s?' selected':''}>${STATS[s]} (${s})</option>`).join('')}</select></label>
  <div class="note" style="margin-bottom:6px">Days</div><div class="opts" id="rdays">${DN.map((d,i)=>`<button type="button" class="opt${(it.days||ALL).includes(i)?' on':''}" data-a="dtog" data-v="${i}">${d}</button>`).join('')}</div>
  <div class="row">${it.id?`<button type="button" class="btn sm" data-a="rdel" data-k="${k}" data-id="${it.id}">Remove</button>`:''}<span style="flex:1"></span><button type="button" class="btn" data-a="psec" data-id="routines">Back</button><button class="btn pri">Save</button></div></form>`)}
function eventForm(e){e=e||{id:'',t:'',ic:'📅',days:[],start:'',end:'',leave:''};
  sheet(`<h3>${e.id?'Edit':'New'} event</h3><form id="ef" data-id="${e.id}"><div class="grid2"><label class="f">Name<input id="et" value="${esc(e.t)}" required></label><label class="f">Icon<input id="eic" value="${esc(e.ic)}" maxlength="4"></label></div>
  <div class="note" style="margin-bottom:6px">Days</div><div class="opts" id="rdays">${DN.map((d,i)=>`<button type="button" class="opt${(e.days||[]).includes(i)?' on':''}" data-a="dtog" data-v="${i}">${d}</button>`).join('')}</div>
  <div class="grid2"><label class="f">Starts<input type="time" id="es" value="${e.start||''}"></label><label class="f">Ends<input type="time" id="ee" value="${e.end||''}"></label></div><label class="f">Leave home at (optional)<input type="time" id="el" value="${e.leave||''}"></label>
  <div class="row">${e.id?`<button type="button" class="btn sm" data-a="edel" data-id="${e.id}">Remove</button>`:''}<span style="flex:1"></span><button type="button" class="btn" data-a="psec" data-id="schedule">Back</button><button class="btn pri">Save</button></div></form>`)}
/* ---------- family link (silent weekly summary) ---------- */
function summary(w){const m=matchOf(w),it={};allItems().forEach(i=>{let ap=0,dn=0;for(let k=0;k<7;k++){const d=addD(w,k);if(d>today())break;if(applies(i,d)){ap++;if(((K.log[d]||{}).d||[]).includes(i.id))dn++}}it[i.t]=`${dn}/${ap}`});
  return{player:K.name,week:w,winningDays:m.us,lastWeek:m.them,result:m.r,ovr:ovr(),stats:Object.fromEntries(Object.keys(STATS).map(k=>[k,rating(K.xp[k])])),drills:it,
    homework:{open:K.homework.filter(x=>!x.done).length,overdue:K.homework.filter(x=>!x.done&&x.due&&x.due<today()).length,finishedThisWeek:K.homework.filter(x=>x.done&&x.doneAt>=w).length},mastered:Object.keys(K.mastered).length,stage:stage(),sentAt:new Date().toISOString()}}
async function sync(force){if(!K.sync.url)return;const t=today();if(!force&&K.sync.last===t)return;const w=wk(t);
  try{await fetch(K.sync.url,{method:'POST',mode:'no-cors',headers:{'Content-Type':'text/plain'},body:JSON.stringify({weeks:[summary(addD(w,-7)),summary(w)]})});K.sync.last=t;save()}catch(e){}}
/* ---------- sheets and events ---------- */
function sheet(html){closeSheet();const b=document.createElement('div');b.className='sheetbg';b.id='sh';b.innerHTML=`<div class="sheet" role="dialog" aria-modal="true">${html}</div>`;b.onclick=e=>{if(e.target===b)closeSheet()};$('#layer').appendChild(b)}
function closeSheet(){$('#sh')?.remove();TM=null;if(CQ.length){const[h,p]=CQ.shift();setTimeout(()=>celebrate(h,p),250)}}
document.addEventListener('click',async ev=>{const b=ev.target.closest('[data-a]');if(!b)return;const a=b.dataset.a,id=b.dataset.id;
  if(a==='tab'){VIEW=id;SUB=null;closeSheet();render();scrollTo(0,0)}
  else if(a==='drill')toggle(id);
  else if(a==='showlist'){SUB='list';render()}
  else if(a==='fold'){const h=new Date().getHours(),cur=h<12?'morning':h<17?'after':'evening';OPEN[id]=!(OPEN[id]!=null?OPEN[id]:id===cur);render()}
  else if(a==='close'){closeSheet();render()}
  else if(a==='wx'){if(K.weather.mode==='device'||K.weather.lat!=null)loadWx(true);else toast('Ask a grown-up to set your town.')}
  else if(a==='sub'){SUB=id||null;render();scrollTo(0,0)}
  else if(a==='hset'){const k=b.dataset.k,v=b.dataset.v;K.hero[k]=isNaN(+v)||k==='num'?v:+v;if(['hair','eyes','mouth','pattern','band'].includes(k))K.hero[k]=v;K.hero.useDrawing=false;save();const y=scrollY;render();scrollTo(0,y)}
  else if(a==='lockpat')toast(`Win ${b.dataset.w} matches to unlock this pattern.`);
  else if(a==='lockgear')toast(`Win ${b.dataset.w} matches to unlock this.`);
  else if(a==='hstyle'){const H=K.hero,v=b.dataset.v;H.style=v==='classic'?undefined:v;const L=styleLists(H.style);if(!L.hairs.includes(H.hair))H.hair=L.hairs[0];if(!L.eyes.includes(H.eyes))H.eyes=L.eyes[0];if(!L.mouths.includes(H.mouth))H.mouth=L.mouths[0];H.useDrawing=false;save();const y=scrollY;render();scrollTo(0,y)}
  else if(a==='gset'){const H=K.hero,k=b.dataset.k,v=b.dataset.v;if(k==='aura')H.aura=v==='true';else H.gear[k]=['glasses','mark','pet'].includes(k)?v:+v;H.useDrawing=false;save();const y=scrollY;render();scrollTo(0,y)}
  else if(a==='pickdraw'){const i=+b.dataset.i;K.hero.useDrawing=!(K.hero.useDrawing&&K.hero.drawing===i);K.hero.drawing=i;save();render()}
  else if(a==='pcol'){PAD.col=b.dataset.v;PAD.erase=false;document.querySelectorAll('[data-a=pcol]').forEach(x=>x.classList.toggle('on',x===b))}
  else if(a==='psize'){PAD.size=+b.dataset.v;document.querySelectorAll('[data-a=psize]').forEach(x=>x.classList.toggle('on',x===b))}
  else if(a==='perase'){PAD.erase=true}
  else if(a==='pundo'){const h=PAD.hist.pop();if(h)PAD.x.putImageData(h,0,0)}
  else if(a==='pclear'){PAD.hist.push(PAD.x.getImageData(0,0,800,800));PAD.x.fillStyle='#fff';PAD.x.fillRect(0,0,800,800)}
  else if(a==='psave'){const t=document.createElement('canvas');t.width=t.height=400;t.getContext('2d').drawImage(PAD.c,0,0,400,400);K.drawings.push(t.toDataURL('image/jpeg',.82));if(K.drawings.length>8)K.drawings.shift();save();SUB=null;render();toast('Saved to your Hero page.')}
  else if(a==='hwadd')hwForm();
  else if(a==='hwedit')hwForm(K.homework.find(x=>x.id===id));
  else if(a==='subj'||a==='kind'){window._hw[a]=b.dataset.v;b.parentElement.querySelectorAll('.opt').forEach(x=>x.classList.toggle('on',x===b));if(a==='kind'&&!$('#hwf').dataset.id){$('#steps').innerHTML=TPL[b.dataset.v].map(stepInput).join('')}}
  else if(a==='due'){$('#hwd').value=b.dataset.v;b.parentElement.querySelectorAll('.opt').forEach(x=>x.classList.toggle('on',x===b))}
  else if(a==='addstep'){$('#steps').insertAdjacentHTML('beforeend',stepInput(''));$('#steps').lastElementChild.querySelector('input').focus()}
  else if(a==='rmstep')b.parentElement.remove();
  else if(a==='hwdel'){K.homework=K.homework.filter(x=>x.id!==id);save();closeSheet();render()}
  else if(a==='step'){const x=K.homework.find(h=>h.id===id),s=x.steps[+b.dataset.i];s.done=!s.done;if(s.done){blip(true);K.xp.VIS+=1}
    if(x.steps.every(s=>s.done)){x.done=true;x.doneAt=today();K.xp.VIS+=3;save();render();pop('CLEARED!');toast('Homework cleared. Breaking it into steps worked!');
      if(!K.homework.some(h=>!h.done&&h.due&&h.due<=addD(today(),1))&&!dayLog(today()).d.includes('hw')&&allItems().some(i=>i.id==='hw'&&applies(i,today())))toggle('hw');return}
    save();render()}
  else if(a==='focus')focusSheet(id,+b.dataset.i);
  else if(a==='tgo')startTimer(id,+b.dataset.i,+b.dataset.m);
  else if(a==='tstop'){closeSheet()}
  else if(a==='tdone'){const x=K.homework.find(h=>h.id===id);closeSheet();if(x&&!x.steps[+b.dataset.i].done){const el=document.querySelector(`[data-a=step][data-id="${id}"][data-i="${b.dataset.i}"]`);el?el.click():0}}
  else if(a==='manga'){const md=mangaData(id);sheet(`<div class="manga">${mangaPage(md,heroMarkupFor())}</div><button class="btn full" data-a="close" style="margin-top:12px">Close</button>`)}
  else if(a==='talk')talkSheet();
  else if(a==='focuspick'){K.focus[addD(wk(today()),7)]=id;save();b.parentElement.querySelectorAll('.opt').forEach(x=>x.classList.toggle('on',x===b))}
  else if(a==='talkdone'){K.talks[wk(today())]=today();save();closeSheet();render();toast('Next week is locked in. Good team talk.')}
  else if(a==='psec')parentSheet(id);
  else if(a==='redit')routineForm(b.dataset.k,K.routines[b.dataset.k].find(x=>x.id===id));
  else if(a==='radd')routineForm(b.dataset.k);
  else if(a==='dtog')b.classList.toggle('on');
  else if(a==='rdel'){K.routines[b.dataset.k]=K.routines[b.dataset.k].filter(x=>x.id!==id);save();parentSheet('routines')}
  else if(a==='eedit')eventForm(K.events.find(x=>x.id===id));
  else if(a==='eadd')eventForm();
  else if(a==='edel'){K.events=K.events.filter(x=>x.id!==id);save();parentSheet('schedule')}
  else if(a==='offdel'){K.school.off=K.school.off.filter(d=>d!==b.dataset.v);save();parentSheet('school')}
  else if(a==='rwdel'){K.rewards.splice(+b.dataset.i,1);save();parentSheet('rewards')}
  else if(a==='wxmode'){K.weather.mode=b.dataset.v;K.wxc=null;save();parentSheet('weather');if(K.weather.mode==='device')loadWx(true)}
  else if(a==='sendnow'){await sync(true);toast(K.sync.last===today()?'Summary sent.':'Could not send. Check the link.');parentSheet('link')}
  else if(a==='export'){const blob=new Blob([JSON.stringify(K)],{type:'application/json'}),u=URL.createObjectURL(blob),l=document.createElement('a');l.href=u;l.download=`academy-backup-${today()}.json`;l.click();setTimeout(()=>URL.revokeObjectURL(u),2000)}
  else if(a==='reset'){if(confirmReset()){localStorage.removeItem(KEY);K=fresh();closeSheet();render()}}
});
let resetArm=0;function confirmReset(){if(Date.now()-resetArm<4000)return true;resetArm=Date.now();toast('Tap Reset again to erase everything on this iPad.');return false}
document.addEventListener('input',ev=>{if(ev.target.id==='pname'){K.name=ev.target.value.trim();save();const s=document.querySelector('.top small');if(s)s.textContent=`${K.name||'Rising star'} · ${K.season.name}`}
  if(ev.target.id==='pnum'){const n=Math.max(1,Math.min(99,+ev.target.value||1));K.hero.num=n;save()}});
document.addEventListener('change',ev=>{if(ev.target.id==='pnum'){const y=scrollY;render();scrollTo(0,y)}
  if(ev.target.id==='sfile'){const f=ev.target.files[0];if(!f)return;f.text().then(t=>{try{const j=JSON.parse(t);if(!j.academySetup)throw 0;window._fam=j;$('#sfnote').textContent='Setup file loaded: '+(j.events||[]).length+' schedule items, '+Object.values(j.routines||{}).flat().length+' drills.'}catch(e){window._fam=null;$('#sfnote').textContent='That is not an Academy setup file.'}})}
  if(ev.target.id==='imp'){const f=ev.target.files[0];if(!f)return;f.text().then(t=>{try{const j=JSON.parse(t);if(j.academySetup){['routines','events','school','weather'].forEach(k=>{if(j[k])K[k]=j[k]});if(j.season)K.season=Object.assign({},K.season,j.season);K.wxc=null;save();closeSheet();render();loadWx(true);toast('Family setup loaded.');return}if(!j.v||!j.routines)throw 0;K=j;save();closeSheet();render();toast('Backup restored.')}catch(e){toast('That file is not an Academy backup.')}})}});
document.addEventListener('submit',async ev=>{ev.preventDefault();const f=ev.target;
  if(f.id==='setupf'){const p=$('#spin').value;if(!/^\d{4}$/.test(p)){toast('PIN must be 4 digits.');return}K.name=$('#sname').value.trim();K.pin=p;if(window._fam){const F=window._fam;['routines','events','school','weather'].forEach(k=>{if(F[k])K[k]=F[k]});if(F.season)K.season=Object.assign({},K.season,F.season)}K.setup=true;save();VIEW='hero';SUB='build';render();loadWx(true);toast('Now let '+(K.name||'your player')+' build a hero!')}
  else if(f.id==='pinf'){if($('#pin').value===K.pin)parentSheet(PSEC);else{toast('Wrong PIN.');$('#pin').value=''}}
  else if(f.id==='hwf'){const steps=[...f.querySelectorAll('.stepin')].map(i=>i.value.trim()).filter(Boolean);if(!$('#hwt').value.trim()||!steps.length){toast('Add a name and at least one step.');return}
    let x=K.homework.find(h=>h.id===f.dataset.id);const old=x?x.steps:[];
    const nx={id:x?x.id:nid(),t:$('#hwt').value.trim(),subj:window._hw.subj||'',kind:window._hw.kind||'hw',due:$('#hwd').value,steps:steps.map((t,i)=>({t,done:!!(old[i]&&old[i].t===t&&old[i].done)})),done:false,created:x?x.created:today()};
    planSteps(nx);if(x)Object.assign(x,nx);else K.homework.push(nx);save();closeSheet();render();toast(x?'Updated.':'Added. One step at a time!')}
  else if(f.id==='rf'){const k=f.dataset.k,days=[...f.querySelectorAll('#rdays .opt.on')].map(b=>+b.dataset.v);const it={id:f.dataset.id||nid(),t:$('#rt').value.trim(),ic:$('#ric').value.trim()||'✅',sub:$('#rsub').value.trim(),st:$('#rst').value,days};
    const arr=K.routines[k],i=arr.findIndex(x=>x.id===it.id);if(i>=0)arr[i]=Object.assign({},arr[i],it);else arr.push(it);save();parentSheet('routines')}
  else if(f.id==='ef'){const days=[...f.querySelectorAll('#rdays .opt.on')].map(b=>+b.dataset.v),e={id:f.dataset.id||nid(),t:$('#et').value.trim(),ic:$('#eic').value.trim()||'📅',days,start:$('#es').value,end:$('#ee').value,leave:$('#el').value};
    const i=K.events.findIndex(x=>x.id===e.id);if(i>=0)K.events[i]=Object.assign({},K.events[i],e);else K.events.push(e);save();parentSheet('schedule')}
  else if(f.id==='rwf'){const t=$('#rwt').value.trim(),w=+$('#rww').value;if(t&&w>0){K.rewards.push({t,wins:w});save()}parentSheet('rewards')}
  else if(f.id==='seaf'){K.season={name:$('#sea_n').value.trim()||'Season 1',start:$('#sea_s').value||K.season.start,end:$('#sea_e').value||K.season.end};K.stage=+$('#sea_st').value;K.sound=$('#sea_snd').value==='1';save();toast('Saved.');parentSheet('season')}
  else if(f.id==='wxf'){const q=$('#wxq').value.trim();if(!q)return;try{const r=await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(q)}&count=1&language=en&format=json${/^\d{5}$/.test(q)?'&countryCode=US':''}`);const j=await r.json();const g=j.results&&j.results[0];if(!g){toast('Could not find that place.');return}
    K.weather={mode:'place',lat:g.latitude,lon:g.longitude,name:[g.name,g.admin1].filter(Boolean).join(', ')};K.wxc=null;save();loadWx(true);parentSheet('weather')}catch(e){toast('No connection right now.')}}
  else if(f.id==='scf'){K.school.first=$('#sc_f').value||K.school.first;K.school.last=$('#sc_l').value||K.school.last;save();toast('Saved.');parentSheet('school')}
  else if(f.id==='offf'){const d=$('#offd').value;if(d&&!K.school.off.includes(d)){K.school.off.push(d);save()}parentSheet('school')}
  else if(f.id==='syf'){K.sync.url=$('#syu').value.trim();save();toast('Saved.');sync(true)}
  else if(f.id==='pinch'){const p=$('#npin').value;if(/^\d{4}$/.test(p)){K.pin=p;save();toast('PIN changed.')}else toast('PIN must be 4 digits.')}
});
/* ---------- start ---------- */
if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
render();if(K.setup){masteryCheck();loadWx();sync()}
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&K.setup){render();loadWx();sync()}});
