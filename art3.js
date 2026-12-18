/* High-detail hero rendering for the Soft and Sharp styles (original designs). */
function softHeroHQ(H,u){
  const sk=ART.skins[H.skin]||ART.skins[1],hc=ART.hairC[H.hairC]||ART.hairC[0],ec=ART.eyeC[H.eyeC]||ART.eyeC[0],k1=ART.kitC[H.kit],k2=ART.kitC[H.kit2];
  const ol=shade(sk,-90),hol=shade(hc,-60),hd=shade(hc,-35),hlt=shade(hc,70);
  const B={mop:'M54 106 Q38 42 100 28 Q162 42 146 106Z',tousled:'M50 104 Q36 40 100 26 Q164 40 150 104Z',part:'M56 102 Q42 42 100 30 Q158 42 144 102Z',bun:'M58 98 Q46 42 100 34 Q154 42 142 98Z',
    long:'M52 104 Q36 42 100 28 Q164 42 148 104 L154 158 Q144 168 132 160 L130 112 L70 112 L68 160 Q56 168 46 158Z',curly:''};
  const F={mop:'M56 90 Q52 44 100 36 Q148 44 144 90 Q138 70 128 70 Q124 58 112 62 Q104 52 94 60 Q84 54 78 66 Q66 64 56 90Z',
    tousled:'M56 94 Q48 52 70 40 Q96 26 126 36 Q150 48 148 94 Q142 72 132 66 Q134 82 120 86 Q118 66 106 62 Q100 80 86 82 Q92 62 80 62 Q68 72 64 88Z',
    part:'M56 92 Q52 42 100 34 Q150 40 148 88 Q140 62 120 56 Q96 56 72 72 Q62 80 56 92Z',bun:'M58 86 Q58 44 100 38 Q142 44 142 86 Q132 62 100 58 Q68 62 58 86Z',
    long:'M56 94 Q52 42 100 34 Q150 40 148 94 Q138 64 120 58 Q100 66 86 60 Q66 68 56 94Z',curly:''};
  const curls=(arr)=>arr.map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="url(#shr${u})" stroke="${hol}" stroke-width="1.6"/><path d="M${x-r*.5} ${y-r*.35} Q${x} ${y-r*.8} ${x+r*.45} ${y-r*.4}" stroke="${hlt}" stroke-width="1.6" fill="none" opacity=".7"/>`).join('');
  let back=H.hair==='curly'?curls([[60,82,18],[56,58,18],[72,38,19],[98,28,21],[126,36,19],[144,58,18],[140,82,18]]):H.hair==='bun'?`<circle cx="100" cy="24" r="18" fill="url(#shr${u})" stroke="${hol}" stroke-width="2"/><path d="M90 16 Q100 10 110 16" stroke="${hlt}" stroke-width="2" fill="none" opacity=".7"/><path d="${B.bun}" fill="url(#shr${u})" stroke="${hol}" stroke-width="2"/>`:`<path d="${B[H.hair]}" fill="url(#shr${u})" stroke="${hol}" stroke-width="2"/>`;
  const strands={mop:'M70 72 Q74 56 82 48 M88 66 Q92 52 98 44 M106 64 Q108 52 114 44 M122 68 Q122 56 128 50 M134 74 Q134 62 138 56',tousled:'M70 80 Q72 60 80 50 M90 74 Q94 56 102 46 M110 72 Q114 54 122 48 M128 74 Q132 60 136 56',
    part:'M74 72 Q90 56 116 50 M84 66 Q100 54 118 52 M124 56 Q134 60 140 76 M128 60 Q138 66 142 82',bun:'M68 78 Q80 56 100 48 M132 78 Q120 56 100 48',long:'M72 76 Q86 56 104 48 M86 70 Q100 54 118 50 M126 60 Q136 66 140 86 M60 114 Q58 134 60 152 M140 114 Q142 134 140 152',curly:''}[H.hair];
  let front=H.hair==='curly'?curls([[64,72,11],[72,58,12],[86,48,12],[100,45,12],[114,48,12],[128,58,12],[136,72,11]]):`<path d="${F[H.hair]}" fill="url(#shr${u})" stroke="${hol}" stroke-width="2" stroke-linejoin="round"/>
    <path d="${F[H.hair]}" fill="url(#shs${u})"/><path d="${strands}" stroke="${hd}" stroke-width="1.5" fill="none" stroke-linecap="round" opacity=".8"/>
    <path d="M76 48 Q100 36 124 46" stroke="${hlt}" stroke-width="5" fill="none" stroke-linecap="round" opacity=".45" filter="url(#sbl${u})"/><path d="M82 46 Q96 40 110 42" stroke="#fff" stroke-width="1.6" fill="none" stroke-linecap="round" opacity=".55"/>`;
  let adefs='';if(typeof AFRO!=='undefined'&&AFRO.includes(H.hair)){const a=afroHair(H.hair,hc,'soft',u,sk);back=a.back;front=a.front;adefs=a.defs}
  const eye=(cx,f)=>{const s=H.eyes,ry=s==='gentle'?6:s==='bright'?8.6:7.4,rx=s==='bright'?6.6:5.8,cy=93;
    return`<ellipse cx="${cx}" cy="${cy+1}" rx="${rx+2.2}" ry="${ry+1.6}" fill="#fff" opacity=".9"/>
    <ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="url(#sir${u})"/><ellipse cx="${cx}" cy="${cy+1.5}" rx="${rx*.48}" ry="${ry*.55}" fill="${shade(ec,-90)}"/>
    <circle cx="${cx-2*f}" cy="${cy-3}" r="${s==='bright'?2.8:2.2}" fill="#fff"/><circle cx="${cx+2.4*f}" cy="${cy+3.4}" r="1.1" fill="#fff" opacity=".85"/>
    <path d="M${cx-9} ${cy-ry+1} Q${cx} ${cy-ry-6.5} ${cx+9.5} ${cy-ry+.5} Q${cx+10.5} ${cy-ry+2} ${cx+9} ${cy-ry+2.5} Q${cx} ${cy-ry-3} ${cx-9} ${cy-ry+3}Z" fill="${ol}"/>
    <path d="M${cx-6.5} ${cy+ry+1.6} Q${cx} ${cy+ry+3.4} ${cx+6.5} ${cy+ry+1.4}" stroke="${ol}" stroke-width="1" fill="none" opacity=".5"/>`};
  const mouth={smile:`<path d="M92 117 Q100 123 108 117" stroke="${ol}" stroke-width="2" fill="none" stroke-linecap="round"/>`,grin:`<path d="M90 115 Q100 126 110 115 Q100 118.5 90 115Z" fill="#fff" stroke="${ol}" stroke-width="1.7" stroke-linejoin="round"/><path d="M94 121 Q100 123.5 106 121" stroke="#e98a8a" stroke-width="1.4" fill="none"/>`,
    calm:`<path d="M95 118 Q100 119 105 118" stroke="${ol}" stroke-width="1.9" stroke-linecap="round" fill="none"/>`,open:`<path d="M94 115 Q100 113 106 115 Q107 123 100 124 Q93 123 94 115Z" fill="#8f2f3a" stroke="${ol}" stroke-width="1.5"/><path d="M96 121 Q100 119 104 121 Q102 123.5 100 123.5 Q98 123.5 96 121Z" fill="#e2707a"/>`}[H.mouth]||'';
  return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" role="img" aria-label="Your hero">
  <defs>${adefs}
  <linearGradient id="ssky${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8ec9ea"/><stop offset=".55" stop-color="#cfe9f4"/><stop offset="1" stop-color="#fbf1dc"/></linearGradient>
  <radialGradient id="ssun${u}" cx=".8" cy=".15" r=".6"><stop offset="0" stop-color="#fff7d6" stop-opacity=".95"/><stop offset="1" stop-color="#fff7d6" stop-opacity="0"/></radialGradient>
  <linearGradient id="ssk${u}" x1=".2" y1="0" x2=".7" y2="1"><stop offset="0" stop-color="${shade(sk,14)}"/><stop offset=".7" stop-color="${sk}"/><stop offset="1" stop-color="${shade(sk,-22)}"/></linearGradient>
  <linearGradient id="shr${u}" x1="0" y1="0" x2=".3" y2="1"><stop offset="0" stop-color="${shade(hc,32)}"/><stop offset=".55" stop-color="${hc}"/><stop offset="1" stop-color="${shade(hc,-30)}"/></linearGradient>
  <linearGradient id="shs${u}" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stop-color="#000" stop-opacity=".22"/><stop offset=".45" stop-color="#000" stop-opacity="0"/></linearGradient>
  <radialGradient id="sir${u}" cx=".5" cy=".7" r=".7"><stop offset="0" stop-color="${shade(ec,55)}"/><stop offset=".55" stop-color="${ec}"/><stop offset="1" stop-color="${shade(ec,-70)}"/></radialGradient>
  <linearGradient id="skit${u}" x1="0" y1="0" x2=".5" y2="1"><stop offset="0" stop-color="${shade(k1,26)}"/><stop offset="1" stop-color="${shade(k1,-26)}"/></linearGradient>
  <filter id="sbl${u}" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="2.2"/></filter>
  <filter id="sbl2${u}" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="5"/></filter>
  <clipPath id="sjc${u}"><path d="M30 200 Q34 154 72 143 L100 153 L128 143 Q166 154 170 200Z"/></clipPath>
  <clipPath id="sfc${u}"><path d="M60 76 Q60 38 100 36 Q140 38 140 76 Q140 110 122 125 Q110 134 100 134 Q90 134 78 125 Q60 110 60 76Z"/></clipPath></defs>
  <rect width="200" height="200" fill="url(#ssky${u})"/><rect width="200" height="200" fill="url(#ssun${u})"/>
  <g filter="url(#sbl2${u})" opacity=".9"><ellipse cx="38" cy="50" rx="36" ry="11" fill="#fff"/><ellipse cx="62" cy="44" rx="20" ry="9" fill="#fff"/><ellipse cx="168" cy="72" rx="30" ry="9" fill="#fff"/></g>
  <path d="M0 158 Q40 132 82 148 T200 140 V200 H0Z" fill="#7fb77a" opacity=".85"/><path d="M0 170 Q60 150 120 166 T200 158 V200 H0Z" fill="#5f9e5a" opacity=".9"/>
  ${H.gear&&H.gear.hat?`<g clip-path="url(#hc${u})">`:''}${back}${H.gear&&H.gear.hat?'</g>':''}
  <path d="M30 200 Q34 154 72 143 L100 153 L128 143 Q166 154 170 200Z" fill="url(#skit${u})" stroke="${shade(k1,-70)}" stroke-width="1.8"/>
  <g clip-path="url(#sjc${u})">${jerseyPattern(H.pattern,k2)}<path d="M30 200 Q34 154 72 143 L84 148 Q64 172 66 200Z" fill="#000" opacity=".14"/><path d="M118 156 Q134 176 132 200" stroke="#000" stroke-width="5" opacity=".08" fill="none" filter="url(#sbl${u})"/><path d="M70 160 Q80 178 76 200" stroke="#fff" stroke-width="4" opacity=".12" fill="none" filter="url(#sbl${u})"/></g>
  <path d="M86 118 L114 118 L115 146 L100 155 L85 146Z" fill="url(#ssk${u})" stroke="${ol}" stroke-width="1.8"/><path d="M86 120 Q100 136 114 120 L114 132 Q100 142 86 132Z" fill="${ol}" opacity=".2" filter="url(#sbl${u})"/>
  <path d="M82 144 Q100 160 118 144" fill="none" stroke="${lum(k1)>200?shade(k2,-10):'#fff'}" stroke-width="4" stroke-linecap="round" opacity=".9"/>
  <text x="${H.pattern==='half'?66:100}" y="182" text-anchor="middle" font-family="Fredoka,Nunito,sans-serif" font-weight="700" font-size="19" fill="${lum(k1)>200?shade(k2,-30):'#fff'}" stroke="${shade(k1,-70)}" stroke-width="2.4" paint-order="stroke">${H.num}</text>
  <ellipse cx="60" cy="96" rx="7" ry="9.5" fill="url(#ssk${u})" stroke="${ol}" stroke-width="1.8"/><path d="M58 92 Q62 96 59 101" stroke="${ol}" stroke-width="1.2" fill="none" opacity=".6"/>
  <ellipse cx="140" cy="96" rx="7" ry="9.5" fill="url(#ssk${u})" stroke="${ol}" stroke-width="1.8"/><path d="M142 92 Q138 96 141 101" stroke="${ol}" stroke-width="1.2" fill="none" opacity=".6"/>
  <path d="M60 76 Q60 38 100 36 Q140 38 140 76 Q140 110 122 125 Q110 134 100 134 Q90 134 78 125 Q60 110 60 76Z" fill="url(#ssk${u})"/>
  <g clip-path="url(#sfc${u})"><path d="${F[H.hair]||'M58 80 Q100 40 142 80 L142 60 L58 60Z'}" transform="translate(2 8)" fill="${shade(sk,-45)}" opacity=".35" filter="url(#sbl${u})"/><ellipse cx="132" cy="100" rx="14" ry="30" fill="#000" opacity=".08" filter="url(#sbl2${u})"/></g>
  <path d="M60 76 Q60 38 100 36 Q140 38 140 76 Q140 110 122 125 Q110 134 100 134 Q90 134 78 125 Q60 110 60 76Z" fill="none" stroke="${ol}" stroke-width="2"/>
  <ellipse cx="73" cy="107" rx="8" ry="5" fill="#ff7b7b" opacity=".32" filter="url(#sbl${u})"/><ellipse cx="127" cy="107" rx="8" ry="5" fill="#ff7b7b" opacity=".32" filter="url(#sbl${u})"/>
  ${eye(81,1)}${eye(119,-1)}
  <path d="M72 79 Q81 74.5 90 78.5 Q81 76.5 72 80.5Z" fill="${hol}" stroke="${hol}" stroke-width="1.2" stroke-linejoin="round"/><path d="M128 79 Q119 74.5 110 78.5 Q119 76.5 128 80.5Z" fill="${hol}" stroke="${hol}" stroke-width="1.2" stroke-linejoin="round"/>
  <path d="M101 100 Q98.5 106 101.5 107.5" stroke="${ol}" stroke-width="1.4" fill="none" stroke-linecap="round" opacity=".75"/><ellipse cx="103" cy="103" rx="1.5" ry="2.4" fill="#fff" opacity=".35"/>
  ${mouth}
  <!--F-->${H.gear&&H.gear.hat?`<g clip-path="url(#hc${u})">`:''}${front}${H.gear&&H.gear.hat?'</g>':''}
  ${H.band==='band'&&!(H.gear&&H.gear.hat)?`<path d="M57 67 Q100 52 143 67 L143 75 Q100 61 57 75Z" fill="${ART.kitC[H.bandC]}" stroke="${shade(ART.kitC[H.bandC],-60)}" stroke-width="1.6"/><path d="M60 69 Q100 56 140 69" stroke="#fff" stroke-width="1.4" fill="none" opacity=".45"/>`:''}
  </svg>`;
}
function sharpHeroHQ(H,u){
  const sk=ART.skins[H.skin]||ART.skins[1],hc=ART.hairC[H.hairC]||ART.hairC[0],ec=ART.eyeC[H.eyeC]||ART.eyeC[0],k1=ART.kitC[H.kit],k2=ART.kitC[H.kit2];
  const sh2=shade(sk,-38),hd=shade(hc,-50),hl=shade(hc,80),rim='#bff3ff';
  const s=sharpHero(H,u);
  // reuse the Sharp geometry, then layer the high-detail rendering on top of it
  const defs=`<radialGradient id="xbg${u}" cx=".5" cy=".42" r=".75"><stop offset="0" stop-color="#fff8e8"/><stop offset=".55" stop-color="#ffd9a6"/><stop offset="1" stop-color="#ff8a4a"/></radialGradient>
   <linearGradient id="xh${u}" x1="0" y1="0" x2=".4" y2="1"><stop offset="0" stop-color="${shade(hc,40)}"/><stop offset=".5" stop-color="${hc}"/><stop offset="1" stop-color="${hd}"/></linearGradient>
   <linearGradient id="xs${u}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${shade(sk,10)}"/><stop offset="1" stop-color="${sk}"/></linearGradient>
   <linearGradient id="xk${u}" x1="0" y1="0" x2=".3" y2="1"><stop offset="0" stop-color="${shade(k1,30)}"/><stop offset="1" stop-color="${shade(k1,-30)}"/></linearGradient>
   <radialGradient id="xi${u}" cx=".5" cy=".75" r=".8"><stop offset="0" stop-color="${shade(ec,90)}"/><stop offset=".45" stop-color="${ec}"/><stop offset="1" stop-color="${shade(ec,-80)}"/></radialGradient>
   <pattern id="xt${u}" width="4" height="4" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill="#14121a" opacity=".5"/></pattern>`;
  let out=s.replace('<defs>','<defs>'+defs)
   .replace(/<rect width="200" height="200" fill="#fff3e0"\/>/,`<rect width="200" height="200" fill="url(#xbg${u})"/><circle cx="100" cy="96" r="70" fill="#fff" opacity=".35"/>`)
   .replace(/fill="\#14121a" opacity="\.12"\/>/g,'fill="#fff" opacity=".28"/>')
   .replace(new RegExp(`fill="${hc}" stroke="${INK}"`,'g'),`fill="url(#xh${u})" stroke="${INK}"`)
   .replace(`<path d="M28 200 Q32 150 68 140 L100 152 L132 140 Q168 150 172 200Z" fill="${k1}"`,`<path d="M28 200 Q32 150 68 140 L100 152 L132 140 Q168 150 172 200Z" fill="url(#xk${u})"`)
   .replace(new RegExp(`fill="${ec}"/>`,'g'),`fill="url(#xi${u})"/>`);
  // cel shadow with screentone on face, rim light, hair shine streaks
  const face=`<g clip-path="url(#xfc${u})"><path d="M130 100 L142 94 L140 132 L104 138 L118 122Z" fill="url(#xt${u})" opacity="1"/><path d="M60 58 Q100 84 140 58 L140 72 Q100 96 60 72Z" fill="${sh2}" opacity=".35"/></g><path d="M137 70 L135 94 L119 121" stroke="${rim}" stroke-width="2.2" fill="none" opacity=".95"/>`;
  const fi=out.indexOf(`<g clip-path="url(#xfc${u})">`),fe=out.indexOf('</g>',fi)+4;out=out.slice(0,fe)+face+out.slice(fe);
  const extra=`
   <g fill="${hl}" opacity=".85"><path d="M86 40 L92 34 L90 48Z"/><path d="M106 34 L112 30 L108 44Z"/><path d="M76 52 L80 46 L80 56Z"/></g>
`;
  const i=out.lastIndexOf('</svg>');
  return out.slice(0,i)+(H.gear&&H.gear.hat?'':extra)+out.slice(i);
}
