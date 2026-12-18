/* Two original hero styles: Soft (storybook, hand-painted feel) and Sharp (bold action manga). No existing characters. */
const STY={
  soft:{hairs:['mop','tousled','part','bun','long','curly'],eyes:['round','gentle','bright'],mouths:['smile','grin','calm','open']},
  sharp:{hairs:['wild','swept','shaggy','flat','long','tied'],eyes:['focus','fierce','bright'],mouths:['grin','set','shout','smirk']}
};
function softHero(H,u){
  const sk=ART.skins[H.skin]||ART.skins[1],hc=ART.hairC[H.hairC]||ART.hairC[0],ec=ART.eyeC[H.eyeC]||ART.eyeC[0],k1=ART.kitC[H.kit],k2=ART.kitC[H.kit2];
  const ol=shade(sk,-80),hol=shade(hc,-55),hs=`fill="${hc}" stroke="${hol}" stroke-width="2" stroke-linejoin="round"`,hl=`stroke="${shade(hc,55)}" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".7"`;
  const back={mop:`<path ${hs} d="M54 104 Q40 44 100 30 Q160 44 146 104Z"/>`,tousled:`<path ${hs} d="M52 102 Q38 40 100 28 Q162 40 148 102Z"/>`,part:`<path ${hs} d="M56 100 Q44 44 100 32 Q156 44 144 100Z"/>`,
    bun:`<circle cx="100" cy="24" r="17" ${hs}/><path ${hs} d="M58 96 Q48 44 100 36 Q152 44 142 96Z"/>`,long:`<path ${hs} d="M52 104 Q38 44 100 30 Q162 44 148 104 L152 156 Q142 164 132 156 L132 110 L68 110 L68 156 Q58 164 48 156Z"/>`,
    curly:`<g ${hs}>${[[60,80,18],[58,56,18],[74,36,19],[100,28,20],[126,36,19],[142,56,18],[140,80,18]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>`}[H.hair]||'';
  const front={mop:`<path ${hs} d="M56 88 Q52 44 100 36 Q148 44 144 88 Q136 64 124 68 Q118 56 108 62 Q100 54 92 62 Q82 56 76 68 Q64 64 56 88Z"/><path ${hl} d="M80 46 Q96 40 112 44"/>`,
    tousled:`<path ${hs} d="M56 92 Q50 50 72 40 Q96 28 124 38 Q148 48 146 92 Q140 70 130 66 Q132 80 120 84 Q118 64 106 62 Q100 78 88 80 Q92 62 82 62 Q70 70 66 86Z"/><path ${hl} d="M78 46 Q92 38 108 40"/>`,
    part:`<path ${hs} d="M56 90 Q54 42 100 34 Q148 40 146 86 Q138 60 118 56 Q96 56 72 72 Q62 78 56 90Z"/><path d="M118 38 Q116 48 118 56" stroke="${hol}" stroke-width="1.6" fill="none"/><path ${hl} d="M84 46 Q100 40 114 42"/>`,
    bun:`<path ${hs} d="M58 84 Q58 44 100 38 Q142 44 142 84 Q134 62 100 58 Q66 62 58 84Z"/><path ${hl} d="M82 46 Q100 40 118 46"/>`,
    long:`<path ${hs} d="M56 92 Q54 42 100 34 Q148 40 146 92 Q138 62 120 58 Q100 64 86 60 Q66 66 56 92Z"/><path ${hl} d="M80 46 Q98 40 116 44"/>`,
    curly:`<g ${hs}>${[[64,70,11],[72,56,12],[86,46,12],[100,44,12],[114,46,12],[128,56,12],[136,70,11]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>`}[H.hair]||'';
  const sp={mop:'M70 70 Q74 56 82 48 M88 66 Q92 52 98 44 M106 64 Q108 52 114 44 M122 66 Q122 54 128 50 M134 72 Q134 62 138 56',tousled:'M70 78 Q72 60 80 50 M90 72 Q94 56 102 46 M110 70 Q114 54 122 48 M128 72 Q132 60 136 56',part:'M74 70 Q90 56 116 50 M84 66 Q100 54 118 52 M124 56 Q134 60 140 74 M128 60 Q138 66 142 80',bun:'M68 76 Q80 56 100 48 M132 76 Q120 56 100 48 M88 22 Q100 14 112 22',long:'M72 74 Q86 56 104 48 M86 70 Q100 54 118 50 M126 60 Q136 66 140 84 M60 112 Q58 132 60 150 M140 112 Q142 132 140 150'}[H.hair];
  const strandG=sp?`<path d="${sp}" stroke="${hol}" stroke-width="1.4" fill="none" stroke-linecap="round" opacity=".75"/>`:'';
  const eye=(cx,f)=>{const s=H.eyes;const ry=s==='gentle'?5.5:s==='bright'?8:7,rx=s==='bright'?6:5.2;
    return`<ellipse cx="${cx}" cy="${92}" rx="${rx}" ry="${ry}" fill="${shade(ec,-60)}"/>${s==='bright'?`<ellipse cx="${cx}" cy="${94}" rx="${rx-2}" ry="${ry-3}" fill="${ec}" opacity=".6"/>`:''}<circle cx="${cx-1.6*f}" cy="${89}" r="${s==='bright'?2.4:1.8}" fill="#fff"/>
    <path d="M${cx-8} ${92-ry-1} Q${cx} ${92-ry-5} ${cx+8} ${92-ry}" stroke="${ol}" stroke-width="2.2" fill="none" stroke-linecap="round"/>${s==='gentle'?`<path d="M${cx-7} ${96} Q${cx} ${99} ${cx+7} ${96}" stroke="${ol}" stroke-width="1" fill="none" opacity=".6"/>`:''}`};
  const mouth={smile:`<path d="M93 116 Q100 121 107 116" stroke="${ol}" stroke-width="2" fill="none" stroke-linecap="round"/>`,grin:`<path d="M91 114 Q100 124 109 114 Q100 117 91 114Z" fill="#fff" stroke="${ol}" stroke-width="1.8"/>`,
    calm:`<path d="M95 117 L105 117" stroke="${ol}" stroke-width="2" stroke-linecap="round"/>`,open:`<ellipse cx="100" cy="117" rx="5" ry="4" fill="#a8404a" stroke="${ol}" stroke-width="1.6"/>`}[H.mouth]||'';
  return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" role="img" aria-label="Your hero">
  <defs><radialGradient id="sbg${u}" cx=".5" cy=".4"><stop offset="0" stop-color="#fdf6e3"/><stop offset="1" stop-color="#cfe6ef"/></radialGradient>
  <linearGradient id="ssk${u}" x1="0" y1="0" x2=".6" y2="1"><stop offset="0" stop-color="${shade(sk,10)}"/><stop offset="1" stop-color="${shade(sk,-14)}"/></linearGradient>
  <linearGradient id="skit${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${shade(k1,18)}"/><stop offset="1" stop-color="${shade(k1,-22)}"/></linearGradient>
  <clipPath id="sjc${u}"><path d="M32 200 Q36 154 72 144 L100 154 L128 144 Q164 154 168 200Z"/></clipPath></defs>
  <rect width="200" height="200" fill="url(#sbg${u})"/><ellipse cx="40" cy="46" rx="34" ry="12" fill="#fff" opacity=".7"/><ellipse cx="164" cy="30" rx="28" ry="9" fill="#fff" opacity=".6"/>
  ${back}
  <path d="M32 200 Q36 154 72 144 L100 154 L128 144 Q164 154 168 200Z" fill="url(#skit${u})" stroke="${shade(k1,-70)}" stroke-width="2"/>
  <g clip-path="url(#sjc${u})">${jerseyPattern(H.pattern,k2)}</g>
  <path d="M86 118 L114 118 L115 146 L100 155 L85 146Z" fill="url(#ssk${u})" stroke="${ol}" stroke-width="2"/><path d="M86 122 Q100 134 114 122 L114 130 Q100 140 86 130Z" fill="${ol}" opacity=".18"/>
  <path d="M82 145 Q100 160 118 145" fill="none" stroke="${lum(k1)>200?shade(k2,-10):k2}" stroke-width="4" stroke-linecap="round"/>
  <text x="${H.pattern==='half'?66:100}" y="180" text-anchor="middle" font-family="Fredoka,Nunito,sans-serif" font-weight="700" font-size="18" fill="${lum(k1)>200?shade(k2,-30):'#fff'}" stroke="${shade(k1,-70)}" stroke-width="2.4" paint-order="stroke">${H.num}</text>
  <ellipse cx="60" cy="96" rx="7" ry="9" fill="url(#ssk${u})" stroke="${ol}" stroke-width="2"/><ellipse cx="140" cy="96" rx="7" ry="9" fill="url(#ssk${u})" stroke="${ol}" stroke-width="2"/>
  <path d="M60 76 Q60 38 100 36 Q140 38 140 76 Q140 110 122 125 Q110 134 100 134 Q90 134 78 125 Q60 110 60 76Z" fill="url(#ssk${u})" stroke="${ol}" stroke-width="2.2"/>
  <circle cx="74" cy="106" r="7" fill="#ff8f8f" opacity=".28"/><circle cx="126" cy="106" r="7" fill="#ff8f8f" opacity=".28"/>
  ${eye(81,1)}${eye(119,-1)}
  <path d="M73 78 Q81 75 89 78" stroke="${hol}" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M111 78 Q119 75 127 78" stroke="${hol}" stroke-width="2" fill="none" stroke-linecap="round"/>
  <path d="M100 101 Q98 106 101 107" stroke="${ol}" stroke-width="1.4" fill="none" stroke-linecap="round" opacity=".8"/>
  ${mouth}
  ${front}${strandG}
  ${H.band==='band'?`<path d="M58 66 Q100 52 142 66 L142 74 Q100 60 58 74Z" fill="${ART.kitC[H.bandC]}" stroke="${shade(ART.kitC[H.bandC],-60)}" stroke-width="1.8"/>`:''}
  </svg>`;
}
function sharpHero(H,u){
  const sk=ART.skins[H.skin]||ART.skins[1],hc=ART.hairC[H.hairC]||ART.hairC[0],ec=ART.eyeC[H.eyeC]||ART.eyeC[0],k1=ART.kitC[H.kit],k2=ART.kitC[H.kit2];
  const hs=`fill="${hc}" stroke="${INK}" stroke-width="3" stroke-linejoin="miter" stroke-miterlimit="6"`,hsh=`fill="${shade(hc,-45)}"`;
  let back={wild:`<path ${hs} d="M50 104 L30 84 L46 78 L28 56 L50 56 L40 30 L64 40 L66 14 L86 30 L100 6 L114 30 L134 14 L136 40 L160 30 L150 56 L172 56 L154 78 L170 84 L150 104Z"/>`,
    swept:`<path ${hs} d="M52 104 L40 80 L50 74 L38 52 L58 52 L54 30 L76 34 L84 14 L102 26 L124 10 L132 30 L160 22 L150 46 L176 48 L156 70 L170 82 L148 104Z"/>`,
    shaggy:`<path ${hs} d="M48 112 L40 92 L46 86 L36 66 L48 62 L42 42 L60 42 L62 24 L80 30 L92 14 L104 26 L120 14 L126 32 L146 26 L144 44 L162 48 L154 66 L166 72 L156 90 L162 104 L150 108 L144 120 L136 104Z"/>`,
    flat:`<path ${hs} d="M54 100 L48 60 L52 30 L148 30 L152 60 L146 100Z"/>`,
    long:`<path ${hs} d="M50 104 L36 70 L46 64 L40 40 L64 38 L70 16 L100 26 L130 16 L136 38 L160 40 L154 64 L164 70 L150 104 L160 150 L146 140 L142 160 L132 146 L130 112 L70 112 L68 146 L58 160 L54 140 L40 150Z"/>`,
    tied:`<path ${hs} d="M132 50 L176 40 L166 60 L186 70 L162 80 L170 100 L148 92 L138 70Z"/><path ${hs} d="M54 100 L44 70 L52 42 L72 28 L100 22 L128 28 L148 42 L156 70 L146 100Z"/><rect x="132" y="50" width="12" height="10" transform="rotate(-20 138 55)" fill="#e8463c" stroke="${INK}" stroke-width="2"/>`}[H.hair]||'';
  let front={wild:`<path ${hs} d="M56 86 L48 58 L64 64 L58 40 L78 52 L84 28 L98 46 L108 24 L116 48 L132 32 L132 56 L150 50 L144 70 L146 88 L136 70 L124 76 L118 62 L106 74 L98 60 L86 74 L80 62 L68 76Z"/><path ${hsh} d="M118 62 L124 76 L136 70 L144 70 L146 88 L132 74Z"/>`,
    swept:`<path ${hs} d="M56 88 L52 62 L64 50 L60 36 L84 40 L94 26 L108 36 L130 30 L130 44 L152 46 L146 62 L162 72 L140 74 L146 90 L128 76 L104 72 L118 64 L88 68 L74 80Z"/><path ${hsh} d="M128 76 L146 90 L140 74 L162 72 L146 62Z"/>`,
    shaggy:`<path ${hs} d="M54 96 L52 64 L60 46 L80 34 L100 32 L120 34 L140 46 L148 64 L146 96 L138 78 L132 90 L126 74 L116 86 L110 70 L100 84 L92 70 L84 86 L76 72 L68 88 L62 76Z"/><path ${hsh} d="M110 70 L116 86 L126 74 L132 90 L138 78 L146 96 L140 70Z"/>`,
    flat:`<path ${hs} d="M56 80 L54 46 L58 32 L66 40 L72 28 L80 38 L88 26 L96 36 L104 26 L112 36 L120 26 L128 38 L134 28 L142 40 L146 32 L146 80 L136 64 L100 60 L64 64Z"/><path ${hsh} d="M136 64 L146 80 L146 40 L140 50Z"/>`,
    long:`<path ${hs} d="M56 90 L52 60 L66 52 L62 36 L84 42 L92 26 L106 40 L120 28 L124 46 L144 44 L140 60 L150 66 L146 90 L134 72 L120 78 L116 62 L104 76 L96 62 L84 78 L78 64 L68 78Z"/><path ${hsh} d="M116 62 L120 78 L134 72 L146 90 L140 66Z"/>`,
    tied:`<path ${hs} d="M58 86 L54 58 L66 46 L68 32 L88 40 L100 30 L112 40 L132 32 L134 46 L146 58 L142 86 L132 68 L118 72 L110 58 L100 70 L90 58 L82 72 L68 70Z"/><path ${hsh} d="M110 58 L118 72 L132 68 L142 86 L136 60Z"/>`}[H.hair]||'';
  let adefs='';const isAf=typeof AFRO!=='undefined'&&(AFRO.includes(H.hair)||H.hair==='surge');if(isAf){const a=H.hair==='surge'?surgeHair(hc,u,H.aura):afroHair(H.hair,hc,'sharp',u,sk);back=a.back;front=a.front;adefs=a.defs}
  const eye=(cx,flip)=>{const s=H.eyes,t=flip?`transform="translate(${2*cx} 0) scale(-1 1)"`:'';
    const lid=s==='fierce'?`M${cx-13} ${92} L${cx-2} ${82} L${cx+14} ${84} L${cx+18} ${80}`:s==='bright'?`M${cx-12} ${90} Q${cx} ${78} ${cx+13} ${84} L${cx+17} ${81}`:`M${cx-13} ${91} L${cx-3} ${83} L${cx+13} ${85} L${cx+18} ${82}`;
    const wh=s==='fierce'?`M${cx-12} ${92} L${cx-2} ${84} L${cx+13} ${86} L${cx+8} ${97} L${cx-4} ${98}Z`:s==='bright'?`M${cx-11} ${91} Q${cx} ${80} ${cx+12} ${86} Q${cx+11} ${100} ${cx} ${101} Q${cx-9} ${99} ${cx-11} ${91}Z`:`M${cx-12} ${91} L${cx-3} ${84} L${cx+12} ${86} L${cx+9} ${98} L${cx-4} ${99}Z`;
    const id=`se${u}${flip?'R':'L'}`;
    return`<g ${t}><clipPath id="${id}"><path d="${wh}"/></clipPath><path d="${wh}" fill="#fff"/><g clip-path="url(#${id})"><ellipse cx="${cx+1}" cy="${92}" rx="${s==='bright'?7.5:6.5}" ry="${s==='bright'?10:9}" fill="${ec}"/><rect x="${cx-8}" y="${80}" width="18" height="${s==='bright'?9:10}" fill="${shade(ec,-60)}" opacity=".75"/><ellipse cx="${cx+1}" cy="${93}" rx="3" ry="4.5" fill="${INK}"/><rect x="${cx-3}" y="${87}" width="3.4" height="3.4" fill="#fff"/><path d="M${cx-6} ${98} L${cx+8} ${96}" stroke="${shade(ec,60)}" stroke-width="2.4"/></g>
    <path d="${lid}" stroke="${INK}" stroke-width="4.4" fill="none" stroke-linejoin="round" stroke-linecap="round"/><path d="M${cx-3} ${99} L${cx+7} ${97}" stroke="${INK}" stroke-width="1.6"/></g>`};
  const brows=H.eyes==='fierce'?`<path d="M66 66 L94 76 L94 71 L68 62Z" fill="${shade(hc,-30)}" stroke="${INK}" stroke-width="1.5"/><path d="M134 66 L106 76 L106 71 L132 62Z" fill="${shade(hc,-30)}" stroke="${INK}" stroke-width="1.5"/>`:H.eyes==='bright'?`<path d="M68 68 L92 66 L92 70 L70 72Z" fill="${shade(hc,-30)}" stroke="${INK}" stroke-width="1.3"/><path d="M132 68 L108 66 L108 70 L130 72Z" fill="${shade(hc,-30)}" stroke="${INK}" stroke-width="1.3"/>`:`<path d="M67 68 L93 72 L93 68 L69 64Z" fill="${shade(hc,-30)}" stroke="${INK}" stroke-width="1.4"/><path d="M133 68 L107 72 L107 68 L131 64Z" fill="${shade(hc,-30)}" stroke="${INK}" stroke-width="1.4"/>`;
  const mouth={grin:`<path d="M88 113 L112 112 L106 121 L94 121Z" fill="#fff" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/><path d="M90 116 H110" stroke="${INK}" stroke-width="1"/>`,set:`<path d="M92 117 L108 115" stroke="${INK}" stroke-width="2.8" stroke-linecap="round"/>`,
    shout:`<path d="M88 110 L112 110 L108 126 L92 126Z" fill="#6a1a22" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/><path d="M90 112 H110" stroke="#fff" stroke-width="2.4"/><path d="M93 121 L107 121 L106 125 L94 125Z" fill="#d94a55"/>`,smirk:`<path d="M92 117 L104 116 L110 111" stroke="${INK}" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`}[H.mouth]||'';
  return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" role="img" aria-label="Your hero">
  <defs>${adefs}<clipPath id="xjc${u}"><path d="M28 200 Q32 150 68 140 L100 152 L132 140 Q168 150 172 200Z"/></clipPath><clipPath id="xfc${u}"><path d="M62 70 Q62 36 100 34 Q138 36 138 70 L136 94 L118 122 L100 134 L82 122 L64 94Z"/></clipPath></defs>
  <rect width="200" height="200" fill="#fff3e0"/>${[...Array(22)].map((_,i)=>{const a=i/22*Math.PI*2;return`<path d="M100 96 L${(100+Math.cos(a)*170).toFixed(0)} ${(96+Math.sin(a)*170).toFixed(0)} L${(100+Math.cos(a+.06)*170).toFixed(0)} ${(96+Math.sin(a+.06)*170).toFixed(0)}Z" fill="${INK}" opacity=".12"/>`}).join('')}
  ${H.gear&&H.gear.hat?`<g clip-path="url(#hc${u})">`:''}${back}${H.gear&&H.gear.hat?'</g>':''}
  <path d="M28 200 Q32 150 68 140 L100 152 L132 140 Q168 150 172 200Z" fill="${k1}" stroke="${INK}" stroke-width="3.2"/>
  <g clip-path="url(#xjc${u})">${jerseyPattern(H.pattern,k2)}<path d="M28 200 Q32 150 68 140 L84 146 L70 200Z" fill="#000" opacity=".2"/><path d="M118 150 L134 142 L150 200 L132 200Z" fill="#000" opacity=".14"/></g>
  <path d="M28 200 Q32 150 68 140 L100 152 L132 140 Q168 150 172 200Z" fill="none" stroke="${INK}" stroke-width="3.2"/>
  <path d="M86 116 L114 116 L116 146 L100 156 L84 146Z" fill="${sk}" stroke="${INK}" stroke-width="3"/><path d="M86 122 L114 122 L114 136 L100 128 L86 136Z" fill="#000" opacity=".22"/>
  <path d="M78 141 L100 166 L122 141" fill="none" stroke="${lum(k1)>200?INK:k2}" stroke-width="6" stroke-linejoin="miter"/>
  <text x="${H.pattern==='half'?66:100}" y="182" text-anchor="middle" font-family="Bangers,Impact,sans-serif" font-size="24" fill="${lum(k1)>200?INK:'#fff'}" stroke="${INK}" stroke-width="3" paint-order="stroke">${H.num}</text>
  <path d="M54 86 L62 82 L64 106 L58 104Z" fill="${sk}" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/><path d="M146 86 L138 82 L136 106 L142 104Z" fill="${sk}" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>
  <path d="M62 70 Q62 36 100 34 Q138 36 138 70 L136 94 L118 122 L100 134 L82 122 L64 94Z" fill="${sk}"/>
  <g clip-path="url(#xfc${u})"><path d="M118 40 L140 40 L140 130 L100 136 L118 120 L132 96Z" fill="#000" opacity=".14"/><path d="M60 60 Q100 82 140 60 L140 74 Q100 92 60 74Z" fill="#000" opacity=".12"/></g>
  <path d="M62 70 Q62 36 100 34 Q138 36 138 70 L136 94 L118 122 L100 134 L82 122 L64 94Z" fill="none" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/>
  ${eye(81,false)}${eye(119,true)}${brows}
  <path d="M101 98 L97 108 L102 108" stroke="${INK}" stroke-width="1.8" fill="none" stroke-linejoin="round"/>
  ${mouth}
  <!--F-->${H.gear&&H.gear.hat?`<g clip-path="url(#hc${u})">`:''}${isAf?'':`<path d="M60 80 Q58 34 100 31 Q142 34 140 80 Q132 62 100 58 Q68 62 60 80Z" fill="${shade(hc,-28)}"/>`}
  ${front}${H.gear&&H.gear.hat?'</g>':''}
  ${H.band==='band'&&!(H.gear&&H.gear.hat)?`<path d="M58 64 L142 60 L142 70 L58 74Z" fill="${ART.kitC[H.bandC]}" stroke="${INK}" stroke-width="2.6"/><path d="M142 62 L162 54 L156 66 L166 74 L142 70Z" fill="${ART.kitC[H.bandC]}" stroke="${INK}" stroke-width="2.2"/>`:''}
  </svg>`;
}
