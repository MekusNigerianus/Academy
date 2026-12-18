/* Natural hair textures for both hero styles: locs, high-top fade, short fade with part, 360 waves, cornrows, twists. */
const AFRO=['locs','hightop','fade','waves','cornrows','twists'];
STY.soft.hairs.push(...AFRO);STY.sharp.hairs.push(...AFRO);
function afroHair(st,hc,mode,u,sk){
  const sharp=mode==='sharp',ol=sharp?INK:shade(hc,-60),sw=sharp?2.8:1.8,fill=sharp?hc:`url(#shr${u})`,dk=shade(hc,-40),lt=shade(hc,sharp?70:55);
  const defs=`<pattern id="co${u}" width="6" height="6" patternUnits="userSpaceOnUse"><path d="M1 4 q1.5 -3 3 0 q1.5 3 3 0" stroke="${lt}" stroke-width=".9" fill="none" opacity=".55"/></pattern>
    <linearGradient id="fd${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${hc}" stop-opacity="1"/><stop offset=".55" stop-color="${hc}" stop-opacity=".75"/><stop offset="1" stop-color="${hc}" stop-opacity=".12"/></linearGradient>
    <linearGradient id="fs${u}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${hc}" stop-opacity=".22"/><stop offset=".2" stop-color="${hc}" stop-opacity=".85"/><stop offset=".8" stop-color="${hc}" stop-opacity=".85"/><stop offset="1" stop-color="${hc}" stop-opacity=".22"/></linearGradient>`;
  const S=`stroke="${ol}" stroke-width="${sw}" stroke-linejoin="round"`;
  const capPath='M58 84 Q56 34 100 32 Q144 34 142 84 Q134 64 100 62 Q66 64 58 84Z';
  const fadeCap=`<path d="M58 90 Q56 34 100 32 Q144 34 142 90 Q138 76 132 70 L68 70 Q62 76 58 90Z" fill="url(#fs${u})"/>`;
  const lineup=`<path d="M68 70 L72 64 Q100 56 128 64 L132 70" stroke="${dk}" stroke-width="${sharp?2.4:1.6}" fill="none" stroke-linejoin="round"/>`;
  let back='',front='';
  if(st==='hightop'){
    front=`${fadeCap}<path d="M66 68 L63 14 Q64 6 74 6 L126 6 Q136 6 137 14 L134 68 Q100 60 66 68Z" fill="${fill}" ${S}/><path d="M66 68 L63 14 Q64 6 74 6 L126 6 Q136 6 137 14 L134 68 Q100 60 66 68Z" fill="url(#co${u})"/>
      <path d="M118 8 L126 6 Q136 6 137 14 L134 66 L124 64Z" fill="#000" opacity="${sharp?.22:.14}"/><path d="M72 12 L90 10" stroke="${lt}" stroke-width="2" opacity=".6"/>${lineup}`;
  }else if(st==='fade'){
    front=`${fadeCap}<path d="M62 70 Q62 30 100 28 Q138 30 138 70 Q118 60 100 60 Q82 60 62 70Z" fill="${fill}" ${S}/><path d="M62 70 Q62 30 100 28 Q138 30 138 70 Q118 60 100 60 Q82 60 62 70Z" fill="url(#co${u})"/>
      <path d="M84 32 Q80 46 74 62" stroke="${shade(sk,20)}" stroke-width="2" fill="none" stroke-linecap="round"/>${lineup}`;
  }else if(st==='waves'){
    front=`<path d="${capPath}" fill="${fill}" ${S}/><g fill="none" stroke="${lt}" stroke-width="${sharp?1.6:1.3}" opacity=".7" stroke-linecap="round">${[0,1,2,3,4].map(i=>`<path d="M${68+i*2} ${70-i*7} Q${84+i} ${60-i*8} ${100} ${62-i*8} Q${116-i} ${60-i*8} ${132-i*2} ${70-i*7}"/>`).join('')}</g>
      <path d="M58 84 Q56 76 60 70" stroke="${hc}" stroke-width="4" opacity=".5"/><path d="M142 84 Q144 76 140 70" stroke="${hc}" stroke-width="4" opacity=".5"/>${lineup}`;
  }else if(st==='cornrows'){
    const rows=[66,80,94,108,122,136].map((x,i)=>{const b=(x-100)*.25;return`M${x} 66 Q${100+(x-100)*.7} ${40} ${100+b} 24`});
    back=[52,64,76,124,136,148].map(x=>`<path d="M${x} 90 L${x+(x<100?-2:2)} 156" stroke="${hc}" stroke-width="${sharp?6:5.5}" stroke-linecap="round"/><path d="M${x} 92 L${x+(x<100?-2:2)} 154" stroke="${dk}" stroke-width="2" stroke-dasharray="2 3"/>`).join('');
    front=`<path d="${capPath}" fill="${shade(sk,-10)}" ${S}/>${rows.map(d=>`<path d="${d}" stroke="${hc}" stroke-width="${sharp?7:6.5}" fill="none" stroke-linecap="round"/><path d="${d}" stroke="${lt}" stroke-width="1.6" fill="none" stroke-dasharray="2.5 2.5" opacity=".7"/>`).join('')}
      <path d="${capPath}" fill="none" ${S}/>`;
  }else if(st==='twists'){
    const pts=[];for(let r=0;r<4;r++){const y=62-r*10,n=7-r,w=(80-r*10);for(let k=0;k<n;k++)pts.push([100-w/2+k*(w/(n-1||1)),y])}
    back=`<path d="M54 96 Q42 40 100 22 Q158 40 146 96Z" fill="${fill}" ${S}/>`;
    front=`<path d="${capPath}" fill="${fill}"/>${pts.concat([[60,80],[140,80],[58,92],[142,92]]).map(([x,y])=>`<g transform="rotate(${(x-100)*.4} ${x} ${y})"><rect x="${x-4.6}" y="${y-9}" width="9.2" height="16" rx="4.6" fill="${fill}" ${S}/><path d="M${x-3.5} ${y-5} l7 3 M${x-3.5} ${y} l7 3 M${x-3.5} ${y+5} l7 2" stroke="${dk}" stroke-width="1.1"/></g>`).join('')}`;
  }else if(st==='locs'){
    const L=[[50,96,150],[58,92,158],[66,90,162],[134,90,162],[142,92,158],[150,96,150]];
    back=`<path d="M54 98 Q42 36 100 26 Q158 36 146 98Z" fill="${fill}" ${S}/>`+L.map(([x,y,e])=>`<path d="M${x} ${y} Q${x+(x<100?-6:6)} ${(y+e)/2} ${x+(x<100?-2:2)} ${e}" stroke="${ol}" stroke-width="${sharp?11:10}" fill="none" stroke-linecap="round"/><path d="M${x} ${y} Q${x+(x<100?-6:6)} ${(y+e)/2} ${x+(x<100?-2:2)} ${e}" stroke="${hc}" stroke-width="${sharp?7.5:7}" fill="none" stroke-linecap="round"/><path d="M${x} ${y} Q${x+(x<100?-6:6)} ${(y+e)/2} ${x+(x<100?-2:2)} ${e}" stroke="${dk}" stroke-width="7" fill="none" stroke-dasharray="1.4 5" />`).join('');
    const F=[[64,40,58,98],[76,34,70,84],[124,34,130,84],[136,40,142,98],[90,30,84,70],[110,30,116,70]];
    front=`<path d="${capPath}" fill="${fill}" ${S}/><path d="${capPath}" fill="url(#co${u})"/>`+F.map(([x1,y1,x2,y2])=>`<path d="M${x1} ${y1} Q${(x1+x2)/2+(x1<100?-4:4)} ${(y1+y2)/2} ${x2} ${y2}" stroke="${ol}" stroke-width="${sharp?10:9}" fill="none" stroke-linecap="round"/><path d="M${x1} ${y1} Q${(x1+x2)/2+(x1<100?-4:4)} ${(y1+y2)/2} ${x2} ${y2}" stroke="${hc}" stroke-width="${sharp?6.5:6}" fill="none" stroke-linecap="round"/><path d="M${x1} ${y1} Q${(x1+x2)/2+(x1<100?-4:4)} ${(y1+y2)/2} ${x2} ${y2}" stroke="${dk}" stroke-width="6" fill="none" stroke-dasharray="1.3 4.5"/>`).join('')+`<path d="M80 40 Q100 32 120 40" stroke="${lt}" stroke-width="2" fill="none" opacity=".55"/>`;
  }
  return{defs,back,front};
}
/* Original power-up style for Sharp heroes: swept-back crest with light tips; aura is an unlockable extra. */
STY.sharp.hairs.push('surge');
function surgeHair(hc,u,aura){
  const lt=shade(hc,95),S=`stroke="${INK}" stroke-width="2.8" stroke-linejoin="miter" stroke-miterlimit="8"`;
  const backD='M52 104 L42 84 L54 78 L40 58 L60 56 L50 34 L74 38 L72 14 L94 28 L104 4 L116 26 L140 8 L140 32 L170 22 L156 46 L184 50 L160 68 L174 84 L150 104Z';
  const defs=`<filter id="ag${u}" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="3.5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>`;
  const auraG=aura?`<g filter="url(#ag${u})" opacity=".9"><path d="${backD}" transform="translate(100 60) scale(1.16) translate(-100 -60)" fill="none" stroke="#b8ff2e" stroke-width="4"/>
    <path d="M30 70 L40 62 L36 74 L48 66" stroke="#f4ffd6" stroke-width="2.2" fill="none"/><path d="M168 30 L178 22 L174 36 L188 28" stroke="#f4ffd6" stroke-width="2.2" fill="none"/><path d="M160 96 L172 90 L166 102 L180 98" stroke="#f4ffd6" stroke-width="2" fill="none"/></g>`:'';
  const back=`${auraG}<path d="${backD}" fill="${hc}" ${S}/><g fill="${lt}" opacity=".9"><path d="M104 4 L110 15 L100 17Z"/><path d="M140 8 L140 20 L130 18Z"/><path d="M170 22 L162 34 L155 28Z"/><path d="M184 50 L170 56 L168 48Z"/><path d="M72 14 L82 22 L74 25Z"/></g>`;
  const front=`<path d="M58 84 L56 60 L72 50 L70 40 L92 44 L104 32 L116 42 L138 36 L134 50 L152 54 L144 66 L148 86 L136 72 L126 78 L124 64 L110 74 L106 60 L92 72 L90 60 L76 74 L70 64Z" fill="${hc}" ${S}/>
    <g fill="${lt}" opacity=".9"><path d="M138 36 L134 46 L128 42Z"/><path d="M152 54 L146 62 L142 56Z"/><path d="M104 32 L108 40 L100 40Z"/></g><path d="M124 64 L126 78 L136 72 L148 86 L144 66Z" fill="#000" opacity=".22"/>`;
  return{defs,back,front};
}
