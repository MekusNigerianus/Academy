/* Academy art: original anime-style hero, weather icons, manga page. No borrowed characters. */
const ART={
  skins:['#ffe2c9','#f6c9a0','#e2a978','#c68654','#9a5f38','#6b3f24'],
  hairC:['#1d1a20','#4a2e1e','#8a5a2e','#e3b34a','#e2ddd5','#e24a3a','#2f6fe0','#2b9e6a','#7b4be0','#f08ab0'],
  eyeC:['#3b2a1e','#2f6fe0','#2b9e6a','#7b4be0','#d9472b','#e3a23a'],
  kitC:['#e8463c','#2f6fe0','#2fa84f','#f2b632','#14121a','#ffffff','#7b4be0','#ff6b1a','#12b5a6','#f08ab0'],
  hairs:['spiky','messy','swept','buzz','curls','tied'],
  eyes:['bright','sharp','calm','fierce'],
  mouths:['grin','smile','set','shout'],
  patterns:[{id:'plain',n:'Plain',w:0},{id:'hoops',n:'Hoops',w:1},{id:'stripes',n:'Stripes',w:2},{id:'sash',n:'Sash',w:3},{id:'half',n:'Halves',w:4},{id:'gold',n:'Gold trim',w:6}],
  bands:['none','band'],
};
const INK='#14121a';
function shade(hex,amt){const n=parseInt(hex.slice(1),16);let r=n>>16,g=n>>8&255,b=n&255;r=Math.max(0,Math.min(255,r+amt));g=Math.max(0,Math.min(255,g+amt));b=Math.max(0,Math.min(255,b+amt));return'#'+((1<<24)|(r<<16)|(g<<8)|b).toString(16).slice(1)}
function lum(hex){const n=parseInt(hex.slice(1),16);return((n>>16)*.299+(n>>8&255)*.587+(n&255)*.114)}
function eyeSVG(cx,cy,style,col,flip){
  const t=flip?`transform="translate(${2*cx} 0) scale(-1 1)"`:'';
  let w,iris,lid,low='';
  if(style==='bright'){w=`<ellipse cx="${cx}" cy="${cy}" rx="10" ry="11.5" fill="#fff"/>`;iris=`<ellipse cx="${cx+1}" cy="${cy+1.5}" rx="7" ry="9.5" fill="${col}"/><ellipse cx="${cx+1}" cy="${cy+4}" rx="5" ry="5" fill="${shade(col,40)}" opacity=".55"/><ellipse cx="${cx+1}" cy="${cy+1.5}" rx="3.4" ry="5" fill="${INK}"/><circle cx="${cx-2.5}" cy="${cy-3.5}" r="3.2" fill="#fff"/><circle cx="${cx+4}" cy="${cy+5}" r="1.5" fill="#fff"/>`;
    lid=`<path d="M${cx-12} ${cy-5} Q${cx-2} ${cy-15} ${cx+12} ${cy-8}" stroke="${INK}" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M${cx+10} ${cy-8} l4 -2" stroke="${INK}" stroke-width="2.5" stroke-linecap="round"/>`;low=`<path d="M${cx-7} ${cy+11} Q${cx} ${cy+13} ${cx+7} ${cy+10}" stroke="${INK}" stroke-width="1.5" fill="none"/>`}
  else if(style==='sharp'){w=`<path d="M${cx-12} ${cy} Q${cx-2} ${cy-11} ${cx+12} ${cy-6} Q${cx+8} ${cy+9} ${cx-2} ${cy+9} Q${cx-9} ${cy+7} ${cx-12} ${cy}Z" fill="#fff"/>`;iris=`<ellipse cx="${cx+1}" cy="${cy+1}" rx="6" ry="7.5" fill="${col}"/><ellipse cx="${cx+1}" cy="${cy+1}" rx="2.8" ry="4" fill="${INK}"/><circle cx="${cx-1.5}" cy="${cy-2.5}" r="2.4" fill="#fff"/>`;
    lid=`<path d="M${cx-13} ${cy} Q${cx-2} ${cy-12} ${cx+13} ${cy-7}" stroke="${INK}" stroke-width="4" fill="none" stroke-linecap="round"/>`;low=`<path d="M${cx-6} ${cy+9} L${cx+6} ${cy+7}" stroke="${INK}" stroke-width="1.4"/>`}
  else if(style==='calm'){w=`<path d="M${cx-11} ${cy-2} Q${cx} ${cy-6} ${cx+11} ${cy-3} Q${cx+9} ${cy+9} ${cx} ${cy+9} Q${cx-9} ${cy+9} ${cx-11} ${cy-2}Z" fill="#fff"/>`;iris=`<ellipse cx="${cx+1}" cy="${cy+2.5}" rx="6.5" ry="6.5" fill="${col}"/><ellipse cx="${cx+1}" cy="${cy+2.5}" rx="3" ry="3.5" fill="${INK}"/><circle cx="${cx-1.5}" cy="${cy+.5}" r="2" fill="#fff"/>`;
    lid=`<path d="M${cx-12} ${cy-2} Q${cx} ${cy-7} ${cx+12} ${cy-3}" stroke="${INK}" stroke-width="4.2" fill="none" stroke-linecap="round"/>`;low=`<path d="M${cx-6} ${cy+10} Q${cx} ${cy+11} ${cx+6} ${cy+9}" stroke="${INK}" stroke-width="1.3" fill="none"/>`}
  else{w=`<path d="M${cx-12} ${cy+1} Q${cx-4} ${cy-8} ${cx+12} ${cy-6} Q${cx+8} ${cy+7} ${cx-1} ${cy+7} Q${cx-8} ${cy+6} ${cx-12} ${cy+1}Z" fill="#fff"/>`;iris=`<ellipse cx="${cx+2}" cy="${cy}" rx="5.5" ry="6.5" fill="${col}"/><ellipse cx="${cx+2}" cy="${cy}" rx="2.4" ry="3.6" fill="${INK}"/><circle cx="${cx}" cy="${cy-2.5}" r="2" fill="#fff"/>`;
    lid=`<path d="M${cx-13} ${cy+1} Q${cx-4} ${cy-10} ${cx+13} ${cy-7}" stroke="${INK}" stroke-width="4.4" fill="none" stroke-linecap="round"/>`;low=`<path d="M${cx-5} ${cy+8} L${cx+7} ${cy+6}" stroke="${INK}" stroke-width="1.4"/>`}
  return`<g ${t}>${w}<g clip-path="url(#ecl${flip?'R':'L'}${style})">${iris}</g>${lid}${low}</g>`;
}
function eyeClip(cx,cy,style,flip){const id=`ecl${flip?'R':'L'}${style}`;let p;
  if(style==='bright')p=`<ellipse cx="${cx}" cy="${cy}" rx="10" ry="11.5"/>`;
  else if(style==='sharp')p=`<path d="M${cx-12} ${cy} Q${cx-2} ${cy-11} ${cx+12} ${cy-6} Q${cx+8} ${cy+9} ${cx-2} ${cy+9} Q${cx-9} ${cy+7} ${cx-12} ${cy}Z"/>`;
  else if(style==='calm')p=`<path d="M${cx-11} ${cy-2} Q${cx} ${cy-6} ${cx+11} ${cy-3} Q${cx+9} ${cy+9} ${cx} ${cy+9} Q${cx-9} ${cy+9} ${cx-11} ${cy-2}Z"/>`;
  else p=`<path d="M${cx-12} ${cy+1} Q${cx-4} ${cy-8} ${cx+12} ${cy-6} Q${cx+8} ${cy+7} ${cx-1} ${cy+7} Q${cx-8} ${cy+6} ${cx-12} ${cy+1}Z"/>`;
  return`<clipPath id="${id}">${p}</clipPath>`}
function hairBack(st,c){const s=`fill="${c}" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"`;
  if(st==='spiky')return`<path ${s} d="M54 100 L42 74 L50 44 L66 26 L100 16 L134 26 L152 44 L160 74 L148 100Z"/>`;
  if(st==='messy'||st==='swept')return`<path ${s} d="M54 104 Q42 62 62 36 Q100 10 140 36 Q160 62 148 104Z"/>`;
  if(st==='curls')return`<ellipse ${s} cx="100" cy="62" rx="56" ry="44"/>`;
  if(st==='tied')return`<path ${s} d="M132 46 Q178 56 172 112 Q168 134 152 146 Q160 112 140 82Z"/><path ${s} d="M56 96 Q48 50 100 32 Q152 50 144 96Z"/><rect x="134" y="52" width="12" height="9" rx="3" transform="rotate(30 140 56)" fill="#f2b632" stroke="${INK}" stroke-width="2"/>`;
  return'';}
function hairFront(st,c){const s=`fill="${c}" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"`,sh=`stroke="#fff" stroke-opacity=".5" stroke-width="3" fill="none" stroke-linecap="round"`;
  if(st==='spiky')return`<path ${s} d="M56 82 L48 54 L64 60 L60 32 L78 46 L82 20 L96 40 L106 14 L114 40 L132 22 L130 48 L150 42 L144 64 L146 84 Q132 58 106 60 Q90 52 76 64 Q64 68 56 82Z"/><path ${sh} d="M84 34 L90 46 M110 26 L112 42"/>`;
  if(st==='messy')return`<path ${s} d="M56 86 Q50 58 62 44 Q60 30 80 30 Q86 18 102 24 Q116 16 126 30 Q146 30 142 50 Q152 62 146 86 Q140 68 128 68 Q130 58 118 58 Q112 66 100 62 Q92 68 84 62 Q76 72 66 68 Q62 76 56 86Z"/><path ${sh} d="M80 38 Q90 32 100 34"/>`;
  if(st==='swept')return`<path ${s} d="M56 88 Q50 40 100 30 Q148 32 148 70 L146 86 Q140 66 128 60 Q110 76 72 72 Q62 76 56 88Z"/><path d="M72 72 Q98 66 126 52" stroke="${INK}" stroke-width="2" fill="none"/><path ${sh} d="M84 42 Q106 36 124 42"/>`;
  if(st==='buzz')return`<path fill="${c}" stroke="${INK}" stroke-width="2.2" d="M60 72 Q62 36 100 34 Q138 36 140 72 Q132 56 100 54 Q68 56 60 72Z"/>`;
  if(st==='curls')return`<g ${s}>${[[62,66,13],[70,48,14],[86,36,14],[104,32,14],[122,38,14],[136,52,13],[140,70,12]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g><path ${sh} d="M96 30 Q104 26 112 30"/>`;
  if(st==='tied')return`<path ${s} d="M58 84 Q56 40 100 34 Q144 40 142 84 Q136 62 118 58 Q104 52 100 60 Q96 52 82 58 Q64 62 58 84Z"/><path ${sh} d="M78 44 Q88 38 96 40"/>`;
  return'';}
function mouthSVG(m){if(m==='grin')return`<path d="M88 114 Q100 126 114 113 Q100 118 88 114Z" fill="#fff" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>`;
  if(m==='smile')return`<path d="M90 115 Q100 122 110 115" stroke="${INK}" stroke-width="2.6" fill="none" stroke-linecap="round"/>`;
  if(m==='set')return`<path d="M92 117 L108 116" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>`;
  return`<path d="M90 112 Q100 110 110 112 Q108 126 100 127 Q92 126 90 112Z" fill="#7a1f28" stroke="${INK}" stroke-width="2.2"/><path d="M93 121 Q100 118 107 121 Q104 126 100 126 Q96 126 93 121Z" fill="#e2585f"/>`;}
function jerseyPattern(p,c2,gold){
  if(p==='hoops')return`<g fill="${c2}">${[150,166,182].map(y=>`<rect x="20" y="${y}" width="160" height="7"/>`).join('')}</g>`;
  if(p==='stripes')return`<g fill="${c2}">${[46,70,94,118,142].map(x=>`<rect x="${x}" y="130" width="9" height="80"/>`).join('')}</g>`;
  if(p==='sash')return`<path d="M40 150 L58 140 L170 200 L140 200Z" fill="${c2}"/>`;
  if(p==='half')return`<rect x="100" y="130" width="80" height="80" fill="${c2}"/>`;
  if(p==='gold')return`<path d="M30 200 Q34 150 70 140" stroke="#f2b632" stroke-width="5" fill="none"/><path d="M170 200 Q166 150 130 140" stroke="#f2b632" stroke-width="5" fill="none"/>`;
  return'';}
function heroSVG(h,opt={}){
  const H=Object.assign({skin:1,hair:'spiky',hairC:0,eyes:'bright',eyeC:1,mouth:'grin',kit:0,kit2:5,pattern:'plain',num:10,band:'none',bandC:5},h||{});
  if(typeof styledHero==='function'&&(H.style==='soft'||H.style==='sharp'))return styledHero(H,opt);
  if(typeof addGear==='function'&&H.gear)return addGear(heroClassic(H,opt),H,opt.uid||'h','classic');
  return heroClassic(H,opt)}
function heroClassic(H,opt={}){
  const sk=ART.skins[H.skin]||ART.skins[1],hc=ART.hairC[H.hairC]||ART.hairC[0],ec=ART.eyeC[H.eyeC]||ART.eyeC[0],k1=ART.kitC[H.kit],k2=ART.kitC[H.kit2],u=opt.uid||'h';
  const bg=opt.bg===false?'':`<rect width="200" height="200" fill="${opt.bgC||'#fff6e8'}"/>${[...Array(14)].map((_,i)=>{const a=i/14*Math.PI*2;return`<path d="M100 96 L${(100+Math.cos(a)*170).toFixed(0)} ${(96+Math.sin(a)*170).toFixed(0)} L${(100+Math.cos(a+.12)*170).toFixed(0)} ${(96+Math.sin(a+.12)*170).toFixed(0)}Z" fill="${opt.rayC||'#ffe2c0'}"/>`}).join('')}`;
  const gold=H.pattern==='gold';
  return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" ${opt.sized?'width="200" height="200"':''} role="img" aria-label="Your hero">
  <defs>${['bright','sharp','calm','fierce'].includes(H.eyes)?eyeClip(82,90,H.eyes,false)+eyeClip(118,90,H.eyes,true).replace(/cx="118"/,'cx="118"'):''}
  <clipPath id="jc${u}"><path d="M30 200 Q34 150 70 140 L100 152 L130 140 Q166 150 170 200Z"/></clipPath></defs>
  ${bg}
  ${H.gear&&H.gear.hat?`<g clip-path="url(#hc${u})">`:''}${hairBack(H.hair,hc)}${H.gear&&H.gear.hat?'</g>':''}
  <path d="M30 200 Q34 150 70 140 L100 152 L130 140 Q166 150 170 200Z" fill="${k1}" stroke="${INK}" stroke-width="3"/>
  <g clip-path="url(#jc${u})">${jerseyPattern(H.pattern,k2,gold)}<path d="M30 200 Q34 150 70 140 L80 144 Q60 170 64 200Z" fill="#000" opacity=".12"/></g>
  <path d="M30 200 Q34 150 70 140 L100 152 L130 140 Q166 150 170 200Z" fill="none" stroke="${INK}" stroke-width="3"/>
  <path d="M86 118 L114 118 L116 146 L100 156 L84 146Z" fill="${sk}" stroke="${INK}" stroke-width="2.5"/><path d="M86 124 Q100 134 114 124 L114 132 Q100 140 86 132Z" fill="#000" opacity=".12"/>
  <path d="M80 142 L100 164 L120 142" fill="none" stroke="${lum(k1)>200?INK:k2}" stroke-width="5" stroke-linejoin="round"/>
  <text x="${H.pattern==='half'?66:100}" y="190" text-anchor="middle" font-family="Bangers,Impact,sans-serif" font-size="22" fill="${H.pattern==='half'?k2:(lum(k1)>200?INK:k2)}" stroke="${INK}" stroke-width=".6">${H.num}</text>
  <ellipse cx="60" cy="94" rx="7" ry="10" fill="${sk}" stroke="${INK}" stroke-width="2.5"/><ellipse cx="140" cy="94" rx="7" ry="10" fill="${sk}" stroke="${INK}" stroke-width="2.5"/>
  <path d="M62 72 Q62 36 100 34 Q138 36 138 72 L136 98 Q128 124 100 136 Q72 124 64 98Z" fill="${sk}" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round"/>
  <path d="M66 100 Q72 120 100 134 Q84 120 80 102Z" fill="#000" opacity=".07"/>
  <ellipse cx="74" cy="106" rx="7" ry="3.5" fill="#ff7a7a" opacity=".35"/><ellipse cx="126" cy="106" rx="7" ry="3.5" fill="#ff7a7a" opacity=".35"/>
  ${eyeSVG(82,90,H.eyes,ec,false)}${eyeSVG(118,90,H.eyes,ec,true)}
  ${H.eyes==='fierce'?`<path d="M68 72 L94 79" stroke="${INK}" stroke-width="4" stroke-linecap="round"/><path d="M132 72 L106 79" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`:H.eyes==='calm'?`<path d="M70 76 Q82 72 94 76" stroke="${INK}" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M130 76 Q118 72 106 76" stroke="${INK}" stroke-width="3" fill="none" stroke-linecap="round"/>`:`<path d="M70 74 Q82 68 94 73" stroke="${INK}" stroke-width="3.4" fill="none" stroke-linecap="round"/><path d="M130 74 Q118 68 106 73" stroke="${INK}" stroke-width="3.4" fill="none" stroke-linecap="round"/>`}
  <path d="M100 100 L98 106 L102 106" stroke="${INK}" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  ${mouthSVG(H.mouth)}
  <!--F-->${H.gear&&H.gear.hat?`<g clip-path="url(#hc${u})">`:''}${hairFront(H.hair,hc)}${H.gear&&H.gear.hat?'</g>':''}
  ${H.band==='band'&&!(H.gear&&H.gear.hat)?`<path d="M60 64 Q100 50 140 64 L140 74 Q100 60 60 74Z" fill="${ART.kitC[H.bandC]}" stroke="${INK}" stroke-width="2.5"/><path d="M140 68 l14 6 -4 -10z" fill="${ART.kitC[H.bandC]}" stroke="${INK}" stroke-width="2"/>`:''}
  </svg>`;
}
function heroImg(K,opt){return K.hero&&K.hero.useDrawing&&K.drawings&&K.drawings[K.hero.drawing]?`<img src="${K.drawings[K.hero.drawing]}" alt="Your hero drawing">`:heroSVG(K.hero,opt)}
function wxIcon(code,isDay=true){
  const sun=`<circle cx="32" cy="30" r="12" fill="#f2b632" stroke="${INK}" stroke-width="3"/>${[...Array(8)].map((_,i)=>{const a=i/8*Math.PI*2;return`<line x1="${32+Math.cos(a)*17}" y1="${30+Math.sin(a)*17}" x2="${32+Math.cos(a)*23}" y2="${30+Math.sin(a)*23}" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`}).join('')}`;
  const cloud=(x=0,y=0,f='#fff')=>`<path transform="translate(${x} ${y})" d="M16 46 Q6 46 6 37 Q6 28 16 28 Q18 17 30 17 Q42 17 44 28 Q56 27 57 37 Q57 46 47 46Z" fill="${f}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`;
  let body;
  if(code<=1)body=sun;
  else if(code<=3)body=`<g transform="translate(-6 -6) scale(.8)">${sun}</g>${cloud(4,6)}`;
  else if(code<=48)body=`${cloud(0,0,'#e8e8ee')}<path d="M10 54 H54 M16 60 H48" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`;
  else if(code<=67||(code>=80&&code<=82))body=`${cloud(0,-4)}${[18,30,42].map(x=>`<line x1="${x}" y1="48" x2="${x-4}" y2="58" stroke="#3aa0ff" stroke-width="3.5" stroke-linecap="round"/>`).join('')}`;
  else if(code<=86)body=`${cloud(0,-4)}${[18,32,46].map(x=>`<text x="${x}" y="60" font-size="13" text-anchor="middle" fill="#3aa0ff">❄</text>`).join('')}`;
  else body=`${cloud(0,-4,'#c9c6d6')}<path d="M32 44 L26 54 H33 L28 63" stroke="#f2b632" stroke-width="3.5" fill="none" stroke-linejoin="round"/>`;
  return`<svg viewBox="0 0 64 64" class="ic" aria-hidden="true">${body}</svg>`;
}
const WXT=c=>c<=1?'Sunny':c<=3?'Partly cloudy':c<=48?'Foggy':c<=57?'Drizzle':c<=67?'Rain':c<=77?'Snow':c<=82?'Showers':c<=86?'Snow showers':'Thunderstorms';
function cardColors(o){return o>=80?['#7b4be0','#12b5a6','#fff']:o>=70?['#f2b632','#ffe7a3',INK]:o>=60?['#c9ccd6','#f1f2f6',INK]:['#c98a4a','#f0c79a',INK]}
/* weekly manga page: four panels, black and white screentone, hero portrait */
function mangaPage(M,heroMarkup){
  const tone=`<pattern id="tone" width="6" height="6" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="1.2" fill="${INK}" opacity=".35"/></pattern><pattern id="tone2" width="5" height="5" patternUnits="userSpaceOnUse"><circle cx="2.5" cy="2.5" r="1.5" fill="${INK}" opacity=".55"/></pattern><filter id="bw"><feColorMatrix type="saturate" values="0"/><feComponentTransfer><feFuncR type="linear" slope="1.25" intercept="-.08"/><feFuncG type="linear" slope="1.25" intercept="-.08"/><feFuncB type="linear" slope="1.25" intercept="-.08"/></feComponentTransfer></filter>`;
  const lines=(cx,cy,w,h,n=30)=>`<g stroke="${INK}" stroke-width="1.4" opacity=".5">${[...Array(n)].map((_,i)=>{const a=i/n*Math.PI*2,r1=Math.min(w,h)*.38,r2=Math.max(w,h);return`<line x1="${(cx+Math.cos(a)*r1).toFixed(1)}" y1="${(cy+Math.sin(a)*r1).toFixed(1)}" x2="${(cx+Math.cos(a)*r2).toFixed(1)}" y2="${(cy+Math.sin(a)*r2).toFixed(1)}"/>`}).join('')}</g>`;
  const bubble=(x,y,w,h,txt,tail)=>`<path d="M${x+14} ${y} H${tail[0]-9} L${tail[0]} ${y-16} L${tail[0]+9} ${y} H${x+w-14} Q${x+w} ${y} ${x+w} ${y+14} V${y+h-14} Q${x+w} ${y+h} ${x+w-14} ${y+h} H${x+14} Q${x} ${y+h} ${x} ${y+h-14} V${y+14} Q${x} ${y} ${x+14} ${y}Z" fill="#fff" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>${wrapT(txt,x+w/2,y+h/2,w-24,20)}`;
  const hero=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})" filter="url(#bw)">${heroMarkup}</g>`;
  const P=(x,y,w,h,inner,id)=>`<clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath><g clip-path="url(#${id})"><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#fff"/>${inner}</g><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="${INK}" stroke-width="5"/>`;
  return`<svg viewBox="0 0 600 820" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Your weekly manga page"><defs>${tone}</defs><rect width="600" height="820" fill="#fff"/>
  ${P(14,14,572,250,`<rect x="14" y="14" width="572" height="250" fill="url(#tone)"/>${lines(450,150,300,250,36)}${hero(330,40,1.15)}
    <rect x="34" y="40" width="250" height="64" fill="${INK}"/><text x="159" y="85" text-anchor="middle" font-family="Bangers,Impact" font-size="40" fill="#fff" letter-spacing="2">CHAPTER ${M.ch}</text>
    ${wrapT(M.title,160,150,240,30,'Bangers,Impact',30)}<text x="160" y="232" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="800" font-size="15" fill="${INK}">${esc2(M.dates)}</text>`,'p1')}
  ${P(14,278,280,260,`${lines(154,408,280,260,26)}<circle cx="154" cy="400" r="78" fill="#fff" stroke="${INK}" stroke-width="4"/>
    <text x="154" y="392" text-anchor="middle" font-family="Bangers,Impact" font-size="56" fill="${INK}">${esc2(M.statUp)}</text><text x="154" y="438" text-anchor="middle" font-family="Bangers,Impact" font-size="30" fill="${INK}">${esc2(M.statName)}</text>
    ${bubble(28,470,252,58,M.statLine,[120,466])}`,'p2')}
  ${P(306,278,280,260,`<rect x="306" y="278" width="280" height="260" fill="url(#tone2)" opacity=".5"/>
    <text x="446" y="350" text-anchor="middle" font-size="60">${M.icon}</text>${bubble(322,380,248,86,M.midLine,[446,376])}
    <text x="446" y="512" text-anchor="middle" font-family="Bangers,Impact" font-size="26" fill="${INK}">${esc2(M.midTag)}</text>`,'p3')}
  ${P(14,552,572,254,`${lines(300,700,572,254,40)}
    <rect x="40" y="580" width="330" height="96" fill="${INK}"/><text x="205" y="612" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="900" font-size="15" fill="#fff" letter-spacing="2">YOU  vs  LAST WEEK'S YOU</text>
    <text x="205" y="662" text-anchor="middle" font-family="Bangers,Impact" font-size="50" fill="#fff">${M.us} - ${M.them}</text>
    ${wrapT(M.result,205,730,320,44,'Bangers,Impact',46)}${hero(392,586,1.08)}`,'p4')}
  </svg>`;
}
function esc2(s){return String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))}
function wrapT(txt,cx,cy,maxW,lh,font='Nunito,sans-serif',size=17){
  const words=String(txt||'').split(/\s+/),cw=size*(font.startsWith('Bangers')?.42:.52),per=Math.max(4,Math.floor(maxW/cw)),out=[];let cur='';
  words.forEach(w=>{if((cur+' '+w).trim().length>per){out.push(cur.trim());cur=w}else cur+=' '+w});if(cur.trim())out.push(cur.trim());
  const y0=cy-(out.length-1)*lh/2+size*.35;
  return out.map((l,i)=>`<text x="${cx}" y="${(y0+i*lh).toFixed(1)}" text-anchor="middle" font-family="${font}" ${font.startsWith('Nunito')?'font-weight="800"':''} font-size="${size}" fill="${INK}">${esc2(l)}</text>`).join('');
}
