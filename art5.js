/* Wizard-school accessories (original designs, no characters, crests or house colours) and the style dispatcher. */
const GEAR={
  scarves:[{n:'Ember',c:['#ff7a1a','#1d2a5c']},{n:'Tide',c:['#14a6a0','#c8763a']},{n:'Dusk',c:['#7b4be0','#cfd3dc']},{n:'Spring',c:['#9bd13a','#6a2c7a']},{n:'Rose',c:['#ef6a9a','#3a3a46']}],
  robes:['#23234a','#3b1f4e','#163b3a','#2a2a2e'],
  unlock:{spark:2,owl:4,aura:3}
};
function gearSVG(H,u,mode){
  const g=H.gear||{},o=mode==='soft'?'#3a2a2a':INK,sw=mode==='soft'?1.8:2.8,ey=mode==='sharp'?92:mode==='soft'?93:90;
  const sc=g.scarf>=0&&GEAR.scarves[g.scarf]?GEAR.scarves[g.scarf].c:null,rc=GEAR.robes[g.robeC||0],lin=sc?sc[0]:'#e3b341';
  const star=(x,y,r,f)=>{let p='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rr=i%2?r*.45:r;p+=(i?'L':'M')+(x+Math.cos(a)*rr).toFixed(1)+' '+(y+Math.sin(a)*rr).toFixed(1)}return`<path d="${p}Z" fill="${f}" stroke="${o}" stroke-width="${sw*.5}" stroke-linejoin="round"/>`};
  const defs=`<clipPath id="hc${u}"><path d="M0 200 L0 68 L38 66 Q100 44 162 60 L200 60 L200 200Z"/></clipPath><linearGradient id="gr${u}" x1="0" y1="0" x2=".4" y2="1"><stop offset="0" stop-color="${shade(rc,40)}"/><stop offset="1" stop-color="${shade(rc,-20)}"/></linearGradient>${sc?`<pattern id="gs${u}" width="10" height="10" patternUnits="userSpaceOnUse"><rect width="10" height="10" fill="${sc[0]}"/><rect width="10" height="4" fill="${sc[1]}"/></pattern><pattern id="gs2${u}" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(80)"><rect width="10" height="10" fill="${sc[0]}"/><rect width="10" height="4" fill="${sc[1]}"/></pattern>`:''}`;
  const robe=g.robe?`<path d="M26 200 Q30 150 68 139 L82 146 L90 200Z" fill="url(#gr${u})" stroke="${o}" stroke-width="${sw}" stroke-linejoin="round"/><path d="M174 200 Q170 150 132 139 L118 146 L110 200Z" fill="url(#gr${u})" stroke="${o}" stroke-width="${sw}" stroke-linejoin="round"/>
    <path d="M82 146 L90 200" stroke="${lin}" stroke-width="3"/><path d="M118 146 L110 200" stroke="${lin}" stroke-width="3"/>
    <path d="M64 141 Q100 118 136 141 L128 150 Q100 132 72 150Z" fill="url(#gr${u})" stroke="${o}" stroke-width="${sw}" stroke-linejoin="round"/>
    <path d="M85 160 Q100 166 115 160" stroke="#e3b341" stroke-width="1.8" fill="none"/>${star(85,160,4,'#e3b341')}${star(115,160,4,'#e3b341')}`:'';
  const scarf=sc?`<path d="M70 136 Q100 156 130 136 L134 151 Q100 174 66 151Z" fill="url(#gs2${u})" stroke="${o}" stroke-width="${sw}" stroke-linejoin="round"/>
    <path d="M76 148 L66 194 L84 196 L90 152Z" fill="url(#gs${u})" stroke="${o}" stroke-width="${sw}" stroke-linejoin="round"/>
    <path d="M66 194 L64 199 M71 195 L70 200 M76 195 L76 200 M81 196 L82 200" stroke="${sc[0]}" stroke-width="2"/>
    <path d="M74 146 Q83 140 92 147 Q94 156 84 158 Q74 156 74 146Z" fill="${sc[0]}" stroke="${o}" stroke-width="${sw}" stroke-linejoin="round"/><path d="M77 150 Q83 147 90 151" stroke="${sc[1]}" stroke-width="3" fill="none"/>`:'';
  const gl=g.glasses==='round'?`<g fill="#fff" fill-opacity=".14" stroke="${o}" stroke-width="${sw*.9}"><circle cx="81" cy="${ey}" r="12.5"/><circle cx="119" cy="${ey}" r="12.5"/></g>`
    :g.glasses==='square'?`<g fill="#fff" fill-opacity=".14" stroke="${o}" stroke-width="${sw*.9}"><rect x="67" y="${ey-10}" width="28" height="20" rx="4"/><rect x="105" y="${ey-10}" width="28" height="20" rx="4"/></g>`:'';
  const temples=gl?`<path d="M68.5 ${ey-3} L58 ${ey-1} M131.5 ${ey-3} L142 ${ey-1}" stroke="${o}" stroke-width="${sw*.9}"/>`:'';
  const glasses=gl?`${gl}<path d="M93.5 ${ey-2} Q100 ${ey-6} 106.5 ${ey-2}" stroke="${o}" stroke-width="${sw*.9}" fill="none"/><path d="M74 ${ey-7} L79 ${ey-10}" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".8"/><path d="M112 ${ey-7} L117 ${ey-10}" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".8"/>`:'';
  const mark=g.mark==='freckles'?`<g fill="${o}" opacity=".45">${[[70,106],[75,109],[77,104],[123,104],[125,109],[130,106]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.3"/>`).join('')}</g>`
    :g.mark==='star'?(mode==='sharp'?star(80,108,4.5,'#ffd84a'):star(72,110,4.5,'#ffd84a')):'';
  const hat=g.hat?`<path d="M60 58 Q72 40 84 24 Q94 10 112 6 Q130 2 144 14 Q130 12 122 20 Q118 38 140 56Z" fill="url(#gr${u})" stroke="${o}" stroke-width="${sw}" stroke-linejoin="round"/>
    <path d="M64 52 Q100 40 138 50 L140 58 Q100 48 62 60Z" fill="${lin}" stroke="${o}" stroke-width="${sw*.7}"/>${star(106,51,5,'#e3b341')}
    <path d="M40 60 Q100 38 160 56 Q164 64 150 66 Q100 56 50 70 Q34 70 40 60Z" fill="url(#gr${u})" stroke="${o}" stroke-width="${sw}" stroke-linejoin="round"/>
    <path d="M90 28 Q96 18 108 12" stroke="#fff" stroke-width="2.4" fill="none" opacity=".3" stroke-linecap="round"/>`:'';
  const spark=g.spark?`<g>${star(30,40,6,'#ffe27a')}${star(172,36,5,'#fff6c2')}${star(22,112,4,'#fff6c2')}${star(178,104,6,'#ffe27a')}${star(160,150,3.5,'#fff6c2')}<circle cx="44" cy="72" r="2" fill="#fff6c2"/><circle cx="154" cy="70" r="2" fill="#fff6c2"/></g>`:'';
  const owl=g.pet==='owl'?`<g><path d="M146 168 Q140 140 156 128 L160 118 L166 128 L174 128 L178 118 L182 128 Q196 140 190 168 Q168 178 146 168Z" fill="#8a5a34" stroke="${o}" stroke-width="${sw}" stroke-linejoin="round"/>
    <path d="M154 166 Q152 148 168 146 Q184 148 182 166 Q168 172 154 166Z" fill="#e8cfa6"/><path d="M160 156 l4 3 4-3 M168 160 l4 3 4-3 M162 164 l4 2 4-2" stroke="#b08458" stroke-width="1.3" fill="none"/>
    <circle cx="160" cy="138" r="7" fill="#fff" stroke="${o}" stroke-width="${sw*.7}"/><circle cx="176" cy="138" r="7" fill="#fff" stroke="${o}" stroke-width="${sw*.7}"/><circle cx="160" cy="138" r="3.6" fill="#f2a33a"/><circle cx="176" cy="138" r="3.6" fill="#f2a33a"/><circle cx="160" cy="138" r="1.8" fill="${INK}"/><circle cx="176" cy="138" r="1.8" fill="${INK}"/>
    <path d="M165 143 L168 149 L171 143Z" fill="#f2b632" stroke="${o}" stroke-width="1"/><path d="M158 172 l-2 4 M162 172 v4 M174 172 v4 M178 172 l2 4" stroke="#f2b632" stroke-width="2.2" stroke-linecap="round"/></g>`:'';
  return{defs,robe,scarf,under:mark+temples,face:glasses,top:hat+spark+owl};
}
function styledHero(H,opt={}){
  const u=opt.uid||'h',st=H.style;let s=st==='soft'?softHeroHQ(H,u):st==='sharp'?sharpHeroHQ(H,u):null;
  if(!s)return null;
  if(opt.bg===false){
    s=s.replace(/<rect width="200" height="200" fill="url\(#ssky[^]*?fill="#5f9e5a" opacity="\.9"\/>/,'')
     .replace(/<rect width="200" height="200" fill="url\(#xbg[^"]*\)"\/><circle cx="100" cy="96" r="70" fill="#fff" opacity="\.35"\/>/,'')
     .replace(/<path d="M100 96 L[^"]*" fill="#fff" opacity="\.28"\/>/g,'');
  }
  if(opt.sized)s=s.replace('<svg ','<svg width="200" height="200" ');
  return addGear(s,H,u,st);
}
function addGear(s,H,u,mode){
  const g=H.gear;if(!g)return s;const G=gearSVG(H,u,mode);
  s=s.replace('<defs>','<defs>'+G.defs);
  if(G.robe){const m=s.search(/<path d="M8[46] 11[68] L114 11[68]/);if(m>0)s=s.slice(0,m)+G.robe+s.slice(m)}
  if(G.scarf){const m=s.search(/<ellipse cx="60" cy="9[46]"|<path d="M54 86 L62 82/);if(m>0)s=s.slice(0,m)+G.scarf+s.slice(m)}
  if(G.under)s=s.includes('<!--F-->')?s.replace('<!--F-->',G.under):s;
  const i=s.lastIndexOf('</svg>');return s.slice(0,i)+G.face+G.top+s.slice(i);
}
