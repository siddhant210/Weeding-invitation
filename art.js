// ===== vector art library for the invitation =====
function rng(a){return function(){a|=0;a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}

const ART={};

// ---------- palace backdrop ----------
ART.palace=function(){
 const R=rng(7);
 let s=`<svg width="1080" height="1920" viewBox="0 0 1080 1920"><defs>
 <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F7DDBD"/><stop offset=".5" stop-color="#FBE9D3"/><stop offset="1" stop-color="#F6DCC0"/></linearGradient>
 <radialGradient id="open" cx=".5" cy=".42" r=".7"><stop offset="0" stop-color="#FFFEF9"/><stop offset=".55" stop-color="#FFF7EA"/><stop offset="1" stop-color="#FBE7CC"/></radialGradient>
 <linearGradient id="stone" x1="0" x2="1"><stop offset="0" stop-color="#E9C49A"/><stop offset=".5" stop-color="#F8E2C4"/><stop offset="1" stop-color="#E4BC90"/></linearGradient>
 <pattern id="jaali" width="34" height="34" patternUnits="userSpaceOnUse"><rect width="34" height="34" fill="#F1D3AE"/><circle cx="17" cy="9" r="6" fill="#FFF6E8"/><circle cx="17" cy="25" r="6" fill="#FFF6E8"/><circle cx="9" cy="17" r="6" fill="#FFF6E8"/><circle cx="25" cy="17" r="6" fill="#FFF6E8"/><circle cx="17" cy="17" r="3" fill="#E2B587"/></pattern>
 <pattern id="dent" width="22" height="20" patternUnits="userSpaceOnUse"><rect width="22" height="20" fill="#F3D6B2"/><rect x="3" y="3" width="16" height="14" rx="3" fill="#E7BF93"/></pattern>
 </defs>`;
 s+=`<rect width="1080" height="1920" fill="url(#wall)"/>`;
 // top carved frieze with rosettes
 s+=`<rect width="1080" height="270" fill="#F3D3AD"/><rect y="250" width="1080" height="22" fill="url(#dent)"/>`;
 const ros=(cx,cy,r)=>{let g=`<g><circle cx="${cx}" cy="${cy}" r="${r}" fill="#FAE6CB" stroke="#D3A274" stroke-width="2"/><circle cx="${cx}" cy="${cy}" r="${r*.62}" fill="#F3D3AD" stroke="#D3A274" stroke-width="1.5"/>`;
  for(let k=0;k<12;k++){g+=`<ellipse cx="${cx}" cy="${cy-r*.8}" rx="${r*.14}" ry="${r*.22}" fill="#FDF1DF" stroke="#D3A274" stroke-width="1.2" transform="rotate(${k*30} ${cx} ${cy})"/>`;}
  for(let k=0;k<8;k++){g+=`<ellipse cx="${cx}" cy="${cy-r*.38}" rx="${r*.1}" ry="${r*.2}" fill="#FAE6CB" stroke="#C9956A" stroke-width="1" transform="rotate(${k*45} ${cx} ${cy})"/>`;}
  return g+`<circle cx="${cx}" cy="${cy}" r="${r*.16}" fill="#E8B987" stroke="#C08A5A"/></g>`};
 for(let x=60;x<1080;x+=120)s+=ros(x,74,52);
 for(let x=0;x<=1080;x+=120)s+=ros(x,192,40);
 // filigree band
 let fb='M0 132';for(let x=0;x<1080;x+=30)fb+=` q15 -16 30 0`;s+=`<path d="${fb}" stroke="#D3A274" stroke-width="2" fill="none"/>`;
 // ===== big cusped arch =====
 const L=170,Rr=910,sp=780,ap=300;
 const bez=(p0,p1,p2,p3,t)=>{const u=1-t;return [u*u*u*p0[0]+3*u*u*t*p1[0]+3*u*t*t*p2[0]+t*t*t*p3[0],u*u*u*p0[1]+3*u*u*t*p1[1]+3*u*t*t*p2[1]+t*t*t*p3[1]]};
 const left=t=>bez([L,sp],[L,sp-300],[440,ap+40],[540,ap],t);
 const right=t=>bez([540,ap],[640,ap+40],[Rr,sp-300],[Rr,sp],t);
 const pts=[];for(let i=0;i<=8;i++)pts.push(left(i/8));for(let i=1;i<=8;i++)pts.push(right(i/8));
 let arch=`M${L} 1720 L${L} ${sp}`;
 for(let i=1;i<pts.length;i++){const a=pts[i-1],b=pts[i];const mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2;const dx=540-mx,dy=760-my,dl=Math.hypot(dx,dy);arch+=` Q${mx+dx/dl*26} ${my+dy/dl*26} ${b[0]} ${b[1]}`;}
 arch+=` L${Rr} 1720Z`;
 // frame band (outer)
 s+=`<path d="M${L-70} 1720 L${L-70} ${sp} C${L-70} ${sp-360} 420 ${ap-40} 540 ${ap-70} C660 ${ap-40} ${Rr+70} ${sp-360} ${Rr+70} ${sp} L${Rr+70} 1720Z" fill="url(#stone)" stroke="#C9956A" stroke-width="3"/>`;
 s+=`<path d="M${L-38} 1720 L${L-38} ${sp} C${L-38} ${sp-330} 430 ${ap-12} 540 ${ap-36} C650 ${ap-12} ${Rr+38} ${sp-330} ${Rr+38} ${sp} L${Rr+38} 1720Z" fill="none" stroke="#D9AE80" stroke-width="10" stroke-dasharray="2 10"/>`;
 s+=`<path d="${arch}" fill="url(#open)" stroke="#C9956A" stroke-width="4"/>`;
 // keystone ornament
 s+=`<g transform="translate(540 ${ap-58})"><path d="M-30 0 Q0 -40 30 0 Q0 24 -30 0Z" fill="#FAE6CB" stroke="#C9956A" stroke-width="2"/><circle r="8" fill="#E8B987" stroke="#C08A5A"/></g>`;
 // inner depth: faded colonnade
 s+=`<g opacity=".28">`;
 for(const x of [300,440,640,780]){s+=`<rect x="${x-14}" y="${sp+40}" width="28" height="${1700-sp-40}" fill="#EBCBA4"/><rect x="${x-22}" y="${sp+30}" width="44" height="16" fill="#E2B98E"/>`;}
 s+=`<path d="M286 ${sp+40} Q370 ${sp-80} 454 ${sp+40} M626 ${sp+40} Q710 ${sp-80} 794 ${sp+40}" stroke="#E2B98E" stroke-width="10" fill="none"/><path d="M454 ${sp+40} Q540 ${sp-110} 626 ${sp+40}" stroke="#E2B98E" stroke-width="12" fill="none"/></g>`;
 // floor
 s+=`<path d="M${L} 1560 L${Rr} 1560 L${Rr} 1720 L${L} 1720Z" fill="#F5E2C9" opacity=".7"/>`;
 // pillars
 const pillar=(x)=>{let g=`<g><rect x="${x-62}" y="${sp-10}" width="124" height="${1720-sp+10}" fill="url(#stone)" stroke="#C9956A" stroke-width="3"/>`;
  g+=`<rect x="${x-40}" y="${sp+70}" width="80" height="560" fill="url(#jaali)" stroke="#C9956A" stroke-width="2"/>`;
  g+=`<rect x="${x-40}" y="${sp+680}" width="80" height="230" fill="url(#jaali)" stroke="#C9956A" stroke-width="2"/>`;
  g+=`<rect x="${x-76}" y="${sp-30}" width="152" height="34" rx="6" fill="#F8E2C4" stroke="#C9956A" stroke-width="2"/><rect x="${x-70}" y="${sp+6}" width="140" height="20" fill="url(#dent)"/>`;
  g+=`<path d="M${x-62} ${sp+40} q20 -20 0 -10 M${x+62} ${sp+40} q-20 -20 0 -10" stroke="#C9956A" stroke-width="2" fill="none"/>`;
  return g+`</g>`};
 s+=pillar(95)+pillar(985);
 // string lights hanging in arch
 for(let i=0;i<9;i++){const x=260+i*70;const len=60+((i*53)%5)*26+(i==4?0:0);s+=`<g class="twinkle" data-i="${i}"><line x1="${x}" y1="${ap+60+Math.abs(4-i)*40}" x2="${x}" y2="${ap+60+Math.abs(4-i)*40+len}" stroke="#D8B06A" stroke-width="1.3"/><path transform="translate(${x} ${ap+60+Math.abs(4-i)*40+len})" d="M0 -9 L2.5 -2.5 L9 0 L2.5 2.5 L0 9 L-2.5 2.5 L-9 0 L-2.5 -2.5Z" fill="#E9BE5A"/></g>`;}
 s+=`</svg>`;return s;
};

// ---------- lantern ----------
ART.lantern=function(id){return `<svg width="120" height="330" viewBox="0 0 120 330"><defs><radialGradient id="lg${id}" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#FFF6D6"/><stop offset=".6" stop-color="#FFD98A"/><stop offset="1" stop-color="#F0B04A"/></radialGradient><linearGradient id="lm${id}" x1="0" x2="1"><stop offset="0" stop-color="#8a5a14"/><stop offset=".5" stop-color="#F3D27A"/><stop offset="1" stop-color="#8a5a14"/></linearGradient></defs>
<line x1="60" y1="0" x2="60" y2="120" stroke="#9C7A3C" stroke-width="2.5"/>
<circle cx="60" cy="122" r="7" fill="none" stroke="url(#lm${id})" stroke-width="3"/>
<path d="M60 128 L28 166 H92Z" fill="url(#lm${id})"/>
<path d="M34 166 H86 L94 178 H26Z" fill="#7A4A12"/>
<path d="M30 178 H90 L84 268 H36Z" fill="url(#lg${id})" stroke="url(#lm${id})" stroke-width="4"/>
<path d="M50 178 L46 268 M70 178 L74 268 M30 222 H90" stroke="url(#lm${id})" stroke-width="3"/>
<path d="M36 268 H84 L76 282 H44Z" fill="url(#lm${id})"/>
<path d="M52 282 Q60 312 68 282Z" fill="url(#lm${id})"/><circle cx="60" cy="314" r="5" fill="#C2185B"/>
</svg>`};

// ---------- white lily foliage cluster ----------
ART.foliage=function(seed,flip){const R=rng(seed);let s=`<svg width="300" height="420" viewBox="0 0 300 420" style="${flip?'transform:scaleX(-1)':''}">`;
 for(let i=0;i<14;i++){const x=40+R()*200,y=60+R()*320,a=-60+R()*120,l=60+R()*70;s+=`<path transform="translate(${x} ${y}) rotate(${a})" d="M0 0 Q${l*.25} ${-l*.22} 0 ${-l} Q${-l*.25} ${-l*.22} 0 0Z" fill="${R()>.5?'#9DB88A':'#7FA08A'}" opacity=".95"/>`;}
 const lily=(x,y,r,rot)=>{let g=`<g transform="translate(${x} ${y}) rotate(${rot})">`;for(let k=0;k<6;k++)g+=`<path transform="rotate(${k*60})" d="M0 0 Q${r*.35} ${-r*.45} 0 ${-r} Q${-r*.35} ${-r*.45} 0 0Z" fill="#FFFFFF" stroke="#E6D3BB" stroke-width="1.2"/>`;
  for(let k=0;k<6;k++)g+=`<line x1="0" y1="0" x2="${Math.cos(k)*r*.4}" y2="${Math.sin(k)*r*.4}" stroke="#D8A43A" stroke-width="1.4"/>`;return g+`<circle r="${r*.12}" fill="#F2C14E"/></g>`};
 for(let i=0;i<7;i++)s+=lily(50+R()*200,70+R()*300,24+R()*22,R()*60);
 for(let i=0;i<10;i++)s+=`<circle cx="${30+R()*240}" cy="${40+R()*340}" r="${3+R()*4}" fill="#FFF" stroke="#E6D3BB"/>`;
 return s+`</svg>`};

// ---------- lotus pond ----------
ART.lotusFlower=function(x,y,sc,id){let g=`<g transform="translate(${x} ${y}) scale(${sc})">`;
 const pet=(a,l,w,c1,c2)=>`<path transform="rotate(${a})" d="M0 0 Q${w} ${-l*.5} 0 ${-l} Q${-w} ${-l*.5} 0 0Z" fill="url(#lp)" stroke="#D8447A" stroke-width="1"/>`;
 [-70,-45,45,70].forEach(a=>g+=pet(a,58,20));[-30,30].forEach(a=>g+=pet(a,66,22));[-12,12].forEach(a=>g+=pet(a,72,22));g+=pet(0,76,20);
 g+=`<ellipse cx="0" cy="-6" rx="16" ry="6" fill="#F7C948"/>`;
 return g+`</g>`};
ART.pond=function(layer){const R=rng(11+layer);let s=`<svg width="1080" height="420" viewBox="0 0 1080 420" style="overflow:visible"><defs><linearGradient id="lp" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".45" stop-color="#F8BBD0"/><stop offset="1" stop-color="#E5467F"/></linearGradient><radialGradient id="lf"><stop offset="0" stop-color="#9FB9A6"/><stop offset="1" stop-color="#5E8670"/></radialGradient></defs>`;
 const n=layer==0?16:layer==1?11:6, sc=layer==0?.55:layer==1?.85:1.25, base=layer==0?250:layer==1?320:390;
 for(let i=0;i<n;i++){const x=(i+.5)*1080/n+(R()-.5)*60,y=base+(R()-.5)*40;
  // leaf pad
  s+=`<path transform="translate(${x+(R()-.5)*60} ${y+14*sc}) scale(${sc})" d="M0 0 m-70 0 a70 22 0 1 0 140 0 a70 22 0 1 0 -140 0 M0 0 L28 -20 L8 -22Z" fill="url(#lf)" stroke="#4E715E" stroke-width="1.5" fill-rule="evenodd"/>`;
  // standing leaf
  if(R()>.5){const lx=x+(R()-.5)*90;s+=`<path d="M${lx} ${y+10} Q${lx-6} ${y-80*sc} ${lx+4} ${y-110*sc}" stroke="#6E9A7E" stroke-width="${3*sc}" fill="none"/><path transform="translate(${lx+4} ${y-110*sc}) rotate(${(R()-.5)*50}) scale(${sc})" d="M-46 0 Q0 -40 46 0 Q0 18 -46 0Z" fill="url(#lf)" stroke="#4E715E" stroke-width="1.5"/>`;}
  if(R()>.25){const fx=x+(R()-.5)*40,h=(30+R()*90)*sc;s+=`<path d="M${fx} ${y+8} Q${fx+5} ${y-h*.5} ${fx} ${y-h}" stroke="#6E9A7E" stroke-width="${3*sc}" fill="none"/>`;s+=ART.lotusFlower(fx,y-h,sc*(.8+R()*.4));}
  else{const bx=x+(R()-.5)*40,h=(40+R()*80)*sc;s+=`<path d="M${bx} ${y+8} Q${bx-4} ${y-h*.5} ${bx} ${y-h}" stroke="#6E9A7E" stroke-width="${3*sc}" fill="none"/><path transform="translate(${bx} ${y-h}) scale(${sc})" d="M0 0 Q16 -22 0 -46 Q-16 -22 0 0Z" fill="url(#lp)" stroke="#D8447A"/>`;}
 }
 return s+`</svg>`};

// ---------- butterflies ----------
ART.butterfly=function(c1,c2){return `<svg width="70" height="56" viewBox="-35 -28 70 56" style="overflow:visible"><g class="wl"><path d="M0 0 C-10 -26 -34 -30 -32 -10 C-30 2 -12 2 0 0Z" fill="${c1}" stroke="#3a2a40" stroke-width="1.2"/><path d="M0 2 C-14 6 -26 22 -14 24 C-6 25 -2 14 0 2Z" fill="${c2}" stroke="#3a2a40" stroke-width="1.2"/><circle cx="-20" cy="-12" r="3" fill="#fff" opacity=".8"/></g><g class="wr"><path d="M0 0 C10 -26 34 -30 32 -10 C30 2 12 2 0 0Z" fill="${c1}" stroke="#3a2a40" stroke-width="1.2"/><path d="M0 2 C14 6 26 22 14 24 C6 25 2 14 0 2Z" fill="${c2}" stroke="#3a2a40" stroke-width="1.2"/><circle cx="20" cy="-12" r="3" fill="#fff" opacity=".8"/></g><path d="M0 -10 V14" stroke="#2a1a30" stroke-width="3" stroke-linecap="round"/><path d="M0 -10 q-6 -10 -10 -12 M0 -10 q6 -10 10 -12" stroke="#2a1a30" stroke-width="1.2" fill="none"/></svg>`};

// ---------- marigold garland (top toran + side strands) ----------
ART.garland=function(){let s=`<svg width="1080" height="560" viewBox="0 0 1080 560"><defs><radialGradient id="go"><stop offset="0" stop-color="#FFE07A"/><stop offset=".5" stop-color="#FF9F1C"/><stop offset="1" stop-color="#E06A00"/></radialGradient><radialGradient id="gy"><stop offset="0" stop-color="#FFF5B8"/><stop offset=".5" stop-color="#FFCB1F"/><stop offset="1" stop-color="#E09A00"/></radialGradient></defs>`;
 const fl=(x,y,r,k)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="url(#${k?'gy':'go'})"/><circle cx="${x}" cy="${y}" r="${r-2}" fill="none" stroke="${k?'#CC8A00':'#C2500A'}" stroke-width="3.5" stroke-dasharray="2.5 3"/><circle cx="${x}" cy="${y}" r="${r*.55}" fill="none" stroke="${k?'#E0A000':'#D66000'}" stroke-width="2.5" stroke-dasharray="2 3"/>`;
 const leaf=(x,y,a)=>`<path transform="translate(${x} ${y}) rotate(${a})" d="M0 0 Q12 26 0 58 Q-12 26 0 0Z" fill="#3E8E3A" stroke="#1F5E20" stroke-width="1.2"/>`;
 // mango leaves row
 for(let x=150;x<940;x+=30)s+=`<g class="gl">${leaf(x,14,0)}</g>`;
 // swags
 const pts=[140,410,670,940];
 for(let i=0;i<3;i++){const a=pts[i],b=pts[i+1];for(let k=0;k<=16;k++){const u=k/16,x=a+(b-a)*u,y=26+Math.sin(u*Math.PI)*92;s+=fl(x,y,19,(k+i)%2);}}
 s+=`<rect x="140" y="0" width="800" height="14" fill="#C9962E"/>`;
 // side strands (thick, double)
 for(const x of [70,120,960,1010]){s+=`<g class="gs" style="transform-origin:${x}px 0px">`;for(let k=0;k<18;k++)s+=fl(x,14+k*30,18,(k+(x>500?1:0))%2);s+=leaf(x-4,556,-10)+leaf(x+4,556,10)+`</g>`;}
 return s+`</svg>`};

// ---------- gold filigree divider ----------
ART.divider=function(w,c){c=c||'#B8862B';return `<svg width="${w||460}" height="50" viewBox="0 0 460 50" fill="none" stroke="${c}" stroke-width="2" stroke-linecap="round"><path d="M230 8 Q246 25 230 42 Q214 25 230 8Z" fill="${c}" fill-opacity=".35"/><circle cx="230" cy="25" r="3.5" fill="${c}"/>
<path d="M210 25 Q190 6 170 25 Q150 44 130 25 Q118 14 104 22 M250 25 Q270 6 290 25 Q310 44 330 25 Q342 14 356 22"/>
<path d="M104 22 Q90 30 70 25 H14 M356 22 Q370 30 390 25 H446"/><circle cx="10" cy="25" r="3" fill="${c}"/><circle cx="450" cy="25" r="3" fill="${c}"/>
<path d="M170 25 q0 -12 10 -12 M290 25 q0 -12 -10 -12 M130 25 q0 12 -10 12 M330 25 q0 12 10 12"/></svg>`};

// ---------- ganesha emblem ----------
ART.ganesh=function(){return `<svg width="260" height="290" viewBox="0 0 200 224" fill="none" stroke-linecap="round" stroke-linejoin="round"><defs><linearGradient id="gg" x1="0" x2="1"><stop offset="0" stop-color="#9C6B12"/><stop offset=".5" stop-color="#E8B84A"/><stop offset="1" stop-color="#9C6B12"/></linearGradient></defs>
<path d="M74 66 Q76 34 100 18 Q124 34 126 66Z" fill="url(#gg)" stroke="#8a5a14" stroke-width="2"/>
<path d="M80 50 H120 M84 38 H116" stroke="#FFF2C8" stroke-width="2"/><circle cx="100" cy="14" r="5" fill="url(#gg)"/><circle cx="100" cy="56" r="4" fill="#C2185B"/>
<path d="M70 66 H130" stroke="url(#gg)" stroke-width="6"/>
<path d="M72 70 C38 52 22 102 46 124 C56 132 68 128 74 118" stroke="#B0124F" stroke-width="6"/>
<path d="M128 70 C162 52 178 102 154 124 C144 132 132 128 126 118" stroke="#B0124F" stroke-width="6"/>
<path d="M76 72 Q100 64 124 72 Q130 96 118 110" stroke="#B0124F" stroke-width="6"/>
<path d="M95 78 V90 M105 78 V90 M95 90 Q100 96 105 90" stroke="#C2185B" stroke-width="3"/>
<path d="M82 98 q6 -5 12 0 M106 98 q6 -5 12 0" stroke="#B0124F" stroke-width="3.5"/>
<path d="M100 104 C100 132 84 146 80 166 C76 188 98 200 112 190 C124 181 118 164 106 168 C98 171 100 180 106 181" stroke="#B0124F" stroke-width="7"/>
<path d="M118 112 q12 4 14 16" stroke="#E8B84A" stroke-width="5"/>
<path d="M60 150 Q66 132 82 128" stroke="#B0124F" stroke-width="5"/><path d="M140 150 Q134 132 118 128" stroke="#B0124F" stroke-width="5"/>
<path d="M52 196 Q100 222 148 196" stroke="url(#gg)" stroke-width="4"/>
<path d="M138 168 q14 -6 20 6 q-8 10 -20 -6Z" fill="url(#gg)" stroke="#8a5a14"/>
</svg>`};

// ---------- floral wreath ring ----------
ART.wreath=function(){const R=rng(3);let s=`<svg width="560" height="560" viewBox="0 0 560 560" style="overflow:visible"><defs><linearGradient id="wr" x1="0" x2="1"><stop offset="0" stop-color="#B8862B"/><stop offset=".5" stop-color="#F3D27A"/><stop offset="1" stop-color="#B8862B"/></linearGradient><radialGradient id="rose"><stop offset="0" stop-color="#FFE0E8"/><stop offset=".6" stop-color="#F48FB1"/><stop offset="1" stop-color="#D81B60"/></radialGradient><radialGradient id="peach"><stop offset="0" stop-color="#FFF3E0"/><stop offset=".6" stop-color="#FFCC80"/><stop offset="1" stop-color="#F57C00"/></radialGradient></defs>
<circle cx="280" cy="280" r="230" fill="#FFFDF8" fill-opacity=".85" stroke="url(#wr)" stroke-width="5"/><circle cx="280" cy="280" r="214" stroke="url(#wr)" stroke-width="1.5" stroke-dasharray="3 6" fill="none"/>`;
 for(let i=0;i<22;i++){const a=(110+i*7.2)*Math.PI/180,r=232+(R()-.5)*16;const x=280+Math.cos(a)*r,y=280+Math.sin(a)*r;s+=`<path transform="translate(${x} ${y}) rotate(${a*57.3+(R()-.5)*80})" d="M0 0 Q14 -12 34 0 Q14 12 0 0Z" fill="${R()>.5?'#7FA08A':'#9DB88A'}"/>`;}
 const rose=(x,y,r,g)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="url(#${g})"/><path d="M${x-r*.5} ${y} q${r*.5} ${-r*.6} ${r} 0 q${-r*.5} ${r*.5} ${-r} 0" stroke="#fff" stroke-opacity=".6" stroke-width="2" fill="none"/><circle cx="${x}" cy="${y}" r="${r*.3}" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2"/>`;
 [[150,460,30,'rose'],[200,500,24,'peach'],[260,516,34,'rose'],[320,512,26,'peach'],[380,494,30,'rose'],[420,450,22,'peach'],[110,410,20,'peach'],[456,400,18,'rose']].forEach(f=>s+=rose(...f));
 return s+`</svg>`};

// ---------- kalash ----------
ART.kalash=function(sz){return `<svg width="${sz||200}" height="${sz||200}" viewBox="0 0 120 120"><defs><linearGradient id="kg" x1="0" x2="1"><stop offset="0" stop-color="#8a5a14"/><stop offset=".45" stop-color="#ffe9a0"/><stop offset="1" stop-color="#a06a18"/></linearGradient></defs><ellipse cx="60" cy="22" rx="13" ry="15" fill="#8B5A2B" stroke="#5a3a18"/><g fill="#3E8B3A" stroke="#245a22" stroke-width=".8"><path d="M47 38 Q28 26 16 34 Q31 44 47 42Z"/><path d="M73 38 Q92 26 104 34 Q89 44 73 42Z"/><path d="M51 40 Q40 18 28 20 Q35 38 52 43Z"/><path d="M69 40 Q80 18 92 20 Q85 38 68 43Z"/></g><path d="M38 44 H82 L78 50 H42Z" fill="url(#kg)"/><path d="M45 50 Q43 56 49 59 H71 Q77 56 75 50Z" fill="url(#kg)"/><path d="M50 59 Q20 66 25 88 Q31 109 60 109 Q89 109 95 88 Q100 66 70 59Z" fill="url(#kg)" stroke="#7a4e12"/><path d="M28 80 Q60 93 92 80" stroke="#C2185B" stroke-width="3" fill="none"/><path d="M53 92 h14 M60 85 v14 M53 92 v-5 M67 92 v5 M60 85 h5 M60 99 h-5" stroke="#C2185B" stroke-width="2.2"/><path d="M44 109 L40 116 H80 L76 109Z" fill="url(#kg)"/></svg>`};

ART.swastik=function(sz,c){c=c||'#C2185B';return `<svg width="${sz||70}" height="${sz||70}" viewBox="0 0 40 40"><g stroke="${c}" stroke-width="3.6" stroke-linecap="square" fill="none"><path d="M20 4 V36 M4 20 H36 M20 4 H32 M36 20 V32 M20 36 H8 M4 20 V8"/></g><g fill="#E0A82E"><circle cx="12" cy="12" r="2.6"/><circle cx="28" cy="12" r="2.6"/><circle cx="12" cy="28" r="2.6"/><circle cx="28" cy="28" r="2.6"/></g></svg>`};

// ---------- gold rings ----------
ART.rings=function(){return `<svg width="260" height="170" viewBox="0 0 260 170"><defs><linearGradient id="rg1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFF4C2"/><stop offset=".35" stop-color="#E7B43E"/><stop offset=".7" stop-color="#9C6B12"/><stop offset="1" stop-color="#F3D27A"/></linearGradient></defs>
<ellipse cx="100" cy="100" rx="64" ry="44" fill="none" stroke="url(#rg1)" stroke-width="15"/><ellipse cx="100" cy="100" rx="64" ry="44" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2" stroke-dasharray="40 200"/>
<ellipse cx="160" cy="96" rx="60" ry="42" fill="none" stroke="url(#rg1)" stroke-width="12"/>
<path d="M100 56 L84 40 L94 26 H106 L116 40Z" fill="#E8F7FF" stroke="#9FC3D9" stroke-width="2"/><path d="M84 40 H116 M94 26 L100 40 L106 26" stroke="#9FC3D9" stroke-width="1.5" fill="none"/>
<path class="spark" d="M124 22 l3 9 l9 3 l-9 3 l-3 9 l-3 -9 l-9 -3 l9 -3Z" fill="#FFF"/>
<circle cx="200" cy="70" r="7" fill="#E5467F"/><path d="M196 62 q4 -10 12 -6" stroke="#3E8E3A" stroke-width="3" fill="none"/></svg>`};

// ---------- haldi bowl ----------
ART.haldi=function(){return `<svg width="240" height="190" viewBox="0 0 240 190"><defs><linearGradient id="hb" x1="0" x2="1"><stop offset="0" stop-color="#8a5a14"/><stop offset=".45" stop-color="#F3D27A"/><stop offset="1" stop-color="#8a5a14"/></linearGradient><radialGradient id="hp" cx=".5" cy=".3"><stop offset="0" stop-color="#FFE57A"/><stop offset="1" stop-color="#F2A900"/></radialGradient></defs>
<path d="M120 60 Q100 20 130 4 Q140 30 120 60Z" fill="#3E8E3A" stroke="#1F5E20"/><path d="M120 62 Q90 40 64 46 Q84 72 120 62Z" fill="#4CAF50" stroke="#1F5E20"/><path d="M124 62 Q154 36 180 44 Q160 72 124 62Z" fill="#3E8E3A" stroke="#1F5E20"/>
<ellipse cx="120" cy="88" rx="96" ry="22" fill="url(#hp)"/><path d="M40 90 Q70 60 120 62 Q170 60 200 90" fill="url(#hp)"/>
<path d="M22 88 H218 Q212 152 120 154 Q28 152 22 88Z" fill="url(#hb)" stroke="#7a4e12" stroke-width="2"/><path d="M34 108 Q120 130 206 108" stroke="#C2185B" stroke-width="4" fill="none"/>
<path d="M90 154 L82 172 H158 L150 154Z" fill="url(#hb)"/><ellipse cx="120" cy="174" rx="44" ry="7" fill="#8a5a14"/>
<circle cx="190" cy="70" r="13" fill="#FF9F1C" stroke="#C2500A" stroke-width="3" stroke-dasharray="2 3"/><circle cx="50" cy="72" r="11" fill="#FFCB1F" stroke="#CC8A00" stroke-width="3" stroke-dasharray="2 3"/></svg>`};

// ---------- mandap ----------
ART.mandap=function(){return `<svg width="520" height="440" viewBox="0 0 520 440"><defs><linearGradient id="md" x1="0" x2="1"><stop offset="0" stop-color="#D81B60"/><stop offset=".5" stop-color="#F06292"/><stop offset="1" stop-color="#C2185B"/></linearGradient><linearGradient id="my" x1="0" x2="1"><stop offset="0" stop-color="#F9A825"/><stop offset=".5" stop-color="#FFE082"/><stop offset="1" stop-color="#F9A825"/></linearGradient><radialGradient id="fire" cx=".5" cy=".85" r=".7"><stop offset="0" stop-color="#FFF8D0"/><stop offset=".35" stop-color="#FFD54F"/><stop offset=".7" stop-color="#FF7043"/><stop offset="1" stop-color="#E53935" stop-opacity="0"/></radialGradient></defs>
<path d="M60 80 L260 10 L460 80Z" fill="url(#md)"/><path d="M60 80 L260 10 L460 80" stroke="#AD1457" stroke-width="3" fill="none"/>
<path d="M120 80 L260 10 L400 80Z" fill="url(#my)" opacity=".75"/>
<path d="M50 80 H470 V104 H50Z" fill="#AD1457"/>
${Array.from({length:10},(_,i)=>`<path d="M${50+i*42} 104 q21 26 42 0Z" fill="#F48FB1"/>`).join('')}
<rect x="76" y="104" width="16" height="300" fill="url(#my)"/><rect x="428" y="104" width="16" height="300" fill="url(#my)"/>
<path d="M50 104 Q70 230 84 250 Q104 230 100 104Z" fill="url(#md)" opacity=".95"/><path d="M470 104 Q450 230 436 250 Q416 230 420 104Z" fill="url(#md)" opacity=".95"/>
<path d="M84 250 Q72 330 60 404 H108 Q96 330 84 250Z" fill="url(#md)"/><path d="M436 250 Q448 330 460 404 H412 Q424 330 436 250Z" fill="url(#md)"/>
<circle cx="84" cy="250" r="9" fill="#FFD54F"/><circle cx="436" cy="250" r="9" fill="#FFD54F"/>
<rect x="170" y="370" width="180" height="34" fill="#EC407A"/><rect x="196" y="340" width="128" height="30" fill="#F06292"/><rect x="222" y="314" width="76" height="26" fill="#F8BBD0"/>
<g class="fire" style="transform-origin:260px 314px"><path d="M260 190 Q300 250 286 290 Q276 316 260 316 Q244 316 234 290 Q220 250 260 190Z" fill="url(#fire)"/><path d="M260 236 Q280 270 272 294 Q266 310 260 310 Q254 310 248 294 Q240 270 260 236Z" fill="#FFF3B0"/></g>
<path d="M40 404 H480" stroke="#C2185B" stroke-width="4"/></svg>`};

// ---------- namaste hands ----------
ART.namaste=function(){return `<svg width="170" height="200" viewBox="0 0 170 200"><defs><linearGradient id="sk" x1="0" x2="1"><stop offset="0" stop-color="#E7A97C"/><stop offset="1" stop-color="#F5C9A4"/></linearGradient></defs>
<path d="M84 18 Q74 18 70 34 L58 112 Q54 132 66 142 L84 150Z" fill="url(#sk)" stroke="#B9774C" stroke-width="2"/><path d="M86 18 Q96 18 100 34 L112 112 Q116 132 104 142 L86 150Z" fill="url(#sk)" stroke="#B9774C" stroke-width="2"/>
<path d="M70 60 Q62 70 60 96 M100 60 Q108 70 110 96" stroke="#B9774C" stroke-width="2" fill="none"/>
<path d="M62 142 L52 168 H84 L84 150Z" fill="#C2185B"/><path d="M108 142 L118 168 H86 L86 150Z" fill="#C2185B"/><path d="M52 168 H118 V182 H52Z" fill="#E0A82E"/>
<circle cx="78" cy="100" r="3" fill="#C2185B" opacity=".5"/><circle cx="92" cy="100" r="3" fill="#C2185B" opacity=".5"/></svg>`};

