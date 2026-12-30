/* 상세 화면 여덟 개. 각 영화는 {html, run} 이고, 네모 하나를 저마다 다르게 쓴다 */
const slider=(id,min,max,v,label)=>`<input type="range" id="${id}" min="${min}" max="${max}" value="${v}" aria-label="${label}">`;
const say=t=>`<p class="say" aria-live="polite">${t}</p>`;
const $1=s=>document.querySelector('#film '+s);
const EYES=(x,y,s,f)=>`<circle cx="${x-6*s}" cy="${y}" r="${2.4*s}" fill="${f}"/><circle cx="${x+6*s}" cy="${y}" r="${2.4*s}" fill="${f}"/>`;
const STAGES={
/* 유전: 인형의 집 단면. 방을 켜면 다른 방에 누군가 서 있다 */
hereditary:{html(){
  const f=[`<path d="M20 100H120V124H20Z" fill="#7a3f1c"/><path d="M20 78H46V100H20Z" fill="#fff0cf"/><path d="M46 88H120V100H46Z" fill="#b8573a"/>`,
  `<path d="M70 0V36" stroke="#3a1c0c" stroke-width="3"/><path d="M48 58L60 34H80L92 58Z" fill="#fff0cf"/><path d="M36 100H104V108H36ZM44 108H50V134H44ZM90 108H96V134H90Z" fill="#7a3f1c"/>`,
  `<rect x="40" y="24" width="60" height="56" fill="#3f5a5c"/><path d="M70 24V80M40 52H100" stroke="#fff0cf" stroke-width="5"/><path d="M28 18H44V90H28ZM96 18H112V90H96Z" fill="#b8573a"/>`,
  `<path d="M30 134L54 20M66 134L90 20M36 108H72M42 82H78M48 54H84M53 30H89" stroke="#7a3f1c" stroke-width="6" fill="none"/>`,
  `<path d="M22 84H118V92H22ZM28 92H34V134H28ZM106 92H112V134H106Z" fill="#7a3f1c"/><path d="M52 60L70 44L88 60V84H52Z" fill="#fff0cf"/><path d="M58 66H68V74H58ZM74 66H84V74H74Z" fill="#7a3f1c"/>`,
  `<path d="M48 46H56V134H48ZM56 92H92V100H56ZM86 100H92V134H86Z" fill="#7a3f1c"/><circle cx="104" cy="34" r="14" fill="#fff0cf"/><path d="M104 26V34H110" stroke="#3a1c0c" stroke-width="3" fill="none"/>`,
  `<path d="M24 60H104V134H24Z" fill="#7a3f1c"/><path d="M24 82H116V92H24Z" fill="#fff0cf"/><path d="M34 82V90M46 82V90M58 82V90M70 82V90M82 82V90M94 82V90" stroke="#3a1c0c" stroke-width="4"/>`,
  `<path d="M14 134V114H40V94H66V74H92V54H130V134Z" fill="#7a3f1c"/><path d="M14 90L92 28H130" stroke="#3a1c0c" stroke-width="4" fill="none"/>`,
  `<path d="M46 26H98V134H46Z" fill="#7a3f1c"/><path d="M54 34H90V76H54ZM54 84H90V126H54Z" fill="#94552b"/><circle cx="90" cy="82" r="4" fill="#fff0cf"/>`];
  const wall=['#d9a860','#c98f4d','#dbb377','#b98243','#d6a45a','#cf9a58','#dcb27a','#c58c4a','#d3a262'];
  return `<div class="stage"><svg viewBox="0 0 560 640" role="group" aria-label="인형의 집"><path d="M20 180L280 14L540 180Z" fill="#3a1c0c"/><path d="M96 176L280 58L464 176Z" fill="#5d2f14"/><path d="M42 176H518V626H42Z" fill="#3a1c0c"/><path d="M400 60H440V118L400 92Z" fill="#3a1c0c"/>`+
  f.map((x,i)=>`<g class="rm" tabindex="0" role="button" aria-pressed="false" aria-label="${i+1}번 방 불 켜기" data-i="${i}" transform="translate(${54+i%3*154} ${188+(i/3|0)*146})"><rect width="144" height="136" fill="${wall[i]}"/><path d="M0 128H144V136H0Z" fill="#5d2f14"/>${x}<rect class="off" width="144" height="136" fill="#1b0c05"/><g class="gh">${MAN(110,84,.36,'#000')}${EYES(110,58,.62,'#f3cf8c')}</g></g>`).join('')+
  `</svg>${say('불이 꺼진 방을 눌러 보세요.')}</div>`},
 run(){const r=[...document.querySelectorAll('.rm')];let n=0;
  const go=i=>{r.forEach((e,j)=>{e.classList.toggle('on',j===i);e.classList.toggle('who',n>0&&j===(i*2+5)%9&&j!==i);e.setAttribute('aria-pressed',j===i)});n++;
   $1('.say').textContent=n<2?'미니어처처럼 꾸민 방입니다. 다른 방도 켜 보세요.':'방금, 불 꺼진 방에 누가 있지 않았나요?'};
  r.forEach((e,i)=>{e.onclick=()=>go(i);e.onkeydown=k=>{if(k.key==='Enter'||k.key===' '){k.preventDefault();go(i)}}});go(4)}},

/* 옵세션: 빌 때마다 네 배로 늘어나는 말 */
obsession:{html:()=>`<div class="stage"><div class="love" aria-hidden="true"></div></div><div class="act"><button class="go">소원 빌기</button>${say('한 번만 빌면 됩니다.')}</div>`,
 run(){let n=0;const S=['사랑해','사랑해?','사랑한다니까','왜 대답 안 해','어디야'],
  M=['한 번만 빌면 됩니다.','이루어졌어요. 네가 나를 봅니다.','조금 많지 않나요?','그만 빌어도 괜찮아요.','그만.'];
  const draw=()=>{const c=2**n,t=c*c;$1('.love').style.setProperty('--n',c);
   $1('.love').innerHTML=Array.from({length:t},(_,i)=>`<b${n===4&&i===137?' class="help"':''}>${n===4&&i===137?'도와줘':n===4?'사랑해':S[(i*7+i%3)%Math.min(S.length,n+1)]}</b>`).join('');
   $1('.say').textContent=M[n];$1('.go').textContent=n===4?'소원 취소하기':n?'한 번 더 빌기':'소원 빌기'};
  $1('.go').onclick=()=>{n=(n+1)%5;draw()};n=2;draw()}},

/* 서브스턴스: 7일 균형. 넘기면 한쪽이 다른 쪽을 먹는다 */
substance:{html:()=>`<div class="stage"><svg viewBox="0 0 600 600" role="img" aria-label="둘로 갈라진 달걀노른자"><path d="M40 310C10 160 150 70 290 110C430 50 600 150 560 310C590 460 430 560 300 500C160 560 20 460 40 310Z" fill="#fff"/><path d="M40 310C20 460 160 560 300 500C430 560 590 460 560 310C560 420 430 510 300 460C170 510 50 430 40 310Z" fill="#dfe6cf"/><g id="y1"></g><g id="y2"></g></svg>${slider('day',1,14,7,'교대하지 않고 지난 날짜')}<div class="ends"><b>본래의 나</b><b id="dn"></b><b>더 나은 나</b></div>${say('')}</div>`,
 run(){const yolk=(x,r,w)=>{const p=Array.from({length:40},(_,i)=>{const a=i*Math.PI/20,q=r*(1-w*(.16+.16*Math.sin(i*2.6)));return `${x+q*Math.cos(a)} ${305+q*Math.sin(a)}`}).join('L');
   return `<path d="M${p}Z" fill="${w>.4?'#c98d12':'#ffc400'}" stroke="#f0a300" stroke-width="6" stroke-linejoin="round"/>`+(w>.6?'':`<ellipse cx="${x-r*.34}" cy="${305-r*.42}" rx="${r*.26}" ry="${r*.14}" fill="#fff3b0" transform="rotate(-28 ${x-r*.34} ${305-r*.42})"/>`)};
  const go=()=>{const d=+$1('#day').value,o=Math.max(0,d-7)/7;$1('#y1').innerHTML=yolk(192-o*30,96-o*52,o);$1('#y2').innerHTML=yolk(402-o*50,96+o*92,0);$1('#dn').textContent=d+'일째';
   $1('.say').textContent=d<7?'둘은 하나입니다. 아직 시간이 남았어요.':d===7?'오늘 교대해야 합니다. 예외는 없어요.':d<11?'하루를 더 쓰면 누군가 하루를 잃습니다.':'되돌릴 수 없습니다.'};
  $1('#day').oninput=go;$1('#day').value=10;go()}},

/* 악마와의 토크쇼: 채널을 돌려도 같은 방송 */
talkshow:{html(){let s='';for(let i=0;i<420;i++)s+=`<rect x="${i*61%430}" y="${i*37%320}" width="${8+i%5*5}" height="4" fill="${i%3?'#f6ead0':'#2a1a12'}"/>`;
  const host=`<path d="M0 0H430V320H0Z" fill="#b6472a"/>${[0,1,2,3,4,5,6,7].map(i=>`<path d="M${i*56} 0H${i*56+28}Q${i*56+20} 120 ${i*56+30} 236H${i*56+4}Q${i*56-6} 120 ${i*56} 0Z" fill="#98341d"/>`).join('')}<path d="M0 232H430V320H0Z" fill="#e8b45c"/><circle cx="215" cy="96" r="62" fill="#ffe3a6"/><path d="M20 214H190V292H20Z" fill="#6b3216"/><path d="M12 204H198V218H12Z" fill="#8e4a24"/><path d="M286 190H392V290H286Z" fill="#456a62"/><path d="M276 214H300V290H276ZM378 214H402V290H378Z" fill="#365650"/>${MAN(106,196,.92,'#2b1510')}<path d="M20 214H190V292H20Z" fill="#6b3216"/><path d="M12 204H198V218H12Z" fill="#8e4a24"/><path d="M58 178L70 204M54 172L62 180" stroke="#ddd" stroke-width="6"/>`;
  return `<div class="stage"><svg viewBox="0 0 640 500" role="img" aria-label="1970년대 텔레비전"><path d="M250 70L170 6M330 70L420 0" stroke="#4a2210" stroke-width="8" stroke-linecap="round"/><path d="M90 470L70 500H110L126 470ZM550 470L570 500H530L514 470Z" fill="#2b130a"/><rect x="20" y="66" width="600" height="408" rx="34" fill="#4a2210"/><rect x="20" y="66" width="600" height="190" rx="34" fill="#64321a"/><rect x="38" y="86" width="462" height="366" rx="40" fill="#1a0c07"/><clipPath id="scr"><rect x="52" y="102" width="434" height="334" rx="46"/></clipPath>
  <g clip-path="url(#scr)"><g transform="translate(54 106)"><g>${host}</g><g class="girl">${MAN(339,218,.78,'#1a0c0c')}${EYES(339,160,1.3,'#fff3c4')}</g><g class="noise"><path d="M-4 -6H440V336H-4Z" fill="#8c7a66"/>${s}</g><path class="tear" d="M-4 206H440V228H-4ZM-4 252H440V258H-4Z" fill="#ffe3a6" opacity=".55"/></g></g>
  <g fill="#e8b45c"><circle cx="560" cy="146" r="32"/><circle cx="560" cy="236" r="24"/></g><path id="knob" d="M560 146V120" stroke="#4a2210" stroke-width="8"/><path d="M560 236V218" stroke="#4a2210" stroke-width="6"/><path d="M530 300H590M530 316H590M530 332H590M530 348H590M530 364H590M530 380H590" stroke="#2b130a" stroke-width="5"/></svg></div><div class="act"><button class="go">채널 돌리기</button>${say('생방송 중입니다. 손님 의자는 아직 비어 있어요.')}</div>`},
 run(){let n=0,busy;$1('.go').onclick=()=>{if(busy)return;busy=1;n++;const s=$1('.stage');s.dataset.s='noise';$1('#knob').setAttribute('transform',`rotate(${n*40} 560 146)`);$1('.say').textContent='지직.';
  setTimeout(()=>{busy=0;if(!s.isConnected)return;s.dataset.s=n%3?'girl':'';$1('.say').textContent=n%3?'같은 방송입니다. 의자에 누가 앉았네요.':'다시 생방송 중입니다. 의자가 비었어요.'},650)}}},

/* 씨너스: 해 질 녘부터 동틀 때까지 */
sinners:{html(){let c='';for(let r=0;r<3;r++)for(let i=0;i<34-r*7;i++){const x=(i+.5)*1440/(34-r*7)+(r%2?14:0),y=506+r*56,k=1+r*.55;c+=`<path d="M${x} ${y+26*k}V${y}" stroke="#1a0b12" stroke-width="${3*k}"/><circle cx="${x}" cy="${y}" r="${8*k}" fill="#f4e4d2"/><circle cx="${x+3*k}" cy="${y+3*k}" r="${5*k}" fill="#d1b3a6"/>`}
  let e='';for(let i=0;i<22;i++){const x=30+(i*317)%1380;if(x>560&&x<900)continue;e+=`<g class="eye" data-n="${i}">${EYES(x,452+i*13%40,.9,'#ff5b3a')}</g>`}
  return `<div class="stage"><svg viewBox="0 0 1440 640" preserveAspectRatio="xMidYMax slice" role="img" aria-label="목화밭 한가운데 술집의 하룻밤"><defs><linearGradient id="sky" x2="0" y2="1"><stop id="s1"/><stop offset=".78" id="s2"/></linearGradient></defs><rect width="1440" height="640" fill="url(#sky)"/><circle id="sun" r="74" fill="#ffd98a"/><circle id="moon" r="40" fill="#f3ead6"/><path d="M0 436Q300 408 640 430T1440 418V640H0Z" fill="#3a1422"/>
  <path d="M590 300H868V470H590Z" fill="#241019"/><path d="M566 306L640 232H820L892 306Z" fill="#170910"/><path d="M604 340H660V396H604ZM800 340H856V396H800Z" class="win"/><path d="M694 330H766V470H694Z" class="win"/>${MAN(714,418,.4,'#170910')}${MAN(746,418,.4,'#170910')}<path d="M690 470H770L880 640H580Z" class="win" opacity=".35"/>${e}<path d="M0 500Q400 480 760 500T1440 492V640H0Z" fill="#241019"/>${c}</svg></div>
  <div class="act"><div class="ends"><b>해 질 녘</b><b id="clock"></b><b>동틀 때</b></div>${slider('hour',0,48,12,'밤의 시각')}${say('')}</div>`},
 run(){const C=[[[122,40,74],[247,132,62]],[[34,16,48],[128,38,58]],[[10,12,34],[42,24,56]],[[52,44,92],[206,98,86]],[[118,170,196],[255,214,140]]];
  const go=()=>{const v=+$1('#hour').value,p=v/12,i=Math.min(3,p|0),t=p-i,mix=k=>`rgb(${C[i][k].map((a,j)=>a+(C[i+1][k][j]-a)*t|0)})`,h=(18+v/4)%24;
   $1('#s1').setAttribute('stop-color',mix(0));$1('#s2').setAttribute('stop-color',mix(1));
   $1('#sun').setAttribute('transform',v<24?`translate(330 ${360+v*14})`:`translate(1130 ${330+(48-v)*16})`);$1('#moon').setAttribute('transform',`translate(${260+v*20} ${110+((v-24)/3)**2*4})`);$1('#moon').style.opacity=v>6&&v<42?1:0;
   const k=v>=46?0:Math.max(0,Math.min(22,(v-5)*1));document.querySelectorAll('.eye').forEach(e=>e.style.opacity=+e.dataset.n<k?1:0);
   $1('#clock').textContent=`${String(h|0).padStart(2,'0')}:${String(h%1*60).padStart(2,'0')}`;
   $1('.say').textContent=v<6?'첫 손님들이 옵니다.':v<20?'음악이 멀리까지 들립니다.':v<46?'들여보내 달라고 합니다. 문은 안에서만 열 수 있어요.':'해가 떴습니다.'};
  $1('#hour').oninput=go;go()}},

/* 더 플랫폼: 아래로 갈수록 식탁이 빈다 */
platform:{html:()=>`<div class="stage"><svg viewBox="0 0 600 600" role="img" aria-label="위에서 내려다본 수직 감옥"><g id="shaft"></g><g id="slab"></g></svg></div><div class="act"><output id="fl2" for="floor"></output>${slider('floor',1,200,48,'층')}<div class="ends"><b>위층</b><b>아래층</b></div>${say('')}</div>`,
 run(){const food=[['c',240,238,20,'#a4351f'],['c',300,246,26,'#fff4d8'],['c',352,240,18,'#6c8a36'],['r',226,280,52,'#d98a34'],['c',322,302,30,'#a4351f'],['c',372,296,14,'#fff4d8'],['c',250,348,24,'#6c8a36'],['r',292,340,40,'#8a4b1f'],['c',360,350,22,'#d98a34'],['c',302,246,10,'#e9b949'],['c',322,302,14,'#ffd9c0'],['c',240,376,10,'#a4351f'],['c',336,376,9,'#6c8a36']];
  const go=()=>{const f=+$1('#floor').value,left=Math.max(0,Math.round(13-f/7)),off=f*37%60;let s='';
   for(let i=0;i<9;i++){const a=300*Math.pow(.8,i+off/60*.0),c=`hsl(200 9% ${34-i*3.6}%)`;s+=`<path d="M${300-a} ${300-a}H${300+a}V${300+a}H${300-a}Z" fill="${c}" stroke="#07090a" stroke-width="2"/>`+(i&&i<5?`<path d="M${300-a+4} ${300-a*.2}H${300-a+18*.8**i+8}V${300+a*.2}H${300-a+4}Z" fill="#0b0e10"/><text x="${300+a-6}" y="${300-a+26*.8**i+4}" text-anchor="end" font-size="${30*.8**i}" fill="#8d999d" font-family="Do Hyeon">${f+i-1}</text>`:'')}
   $1('#shaft').innerHTML=s;$1('#slab').innerHTML=`<path d="M206 214H406V406H206Z" fill="#11161a"/><path d="M196 202H396V394H196Z" fill="#cfd3cf"/><path d="M204 210H388V386H204Z" fill="#efeee4"/>`+
    food.slice(0,left).map(([k,x,y,r,c])=>`<g transform="translate(-4 -8)">${k==='c'?`<circle cx="${x}" cy="${y}" r="${r}" fill="#fff"/><circle cx="${x}" cy="${y}" r="${r*.76}" fill="${c}"/>`:`<rect x="${x}" y="${y}" width="${r}" height="${r*.6}" rx="6" fill="${c}"/>`}</g>`).join('')+(left<9?food.slice(left,9).map(([k,x,y,r],i)=>`<circle cx="${x+r*.3-4}" cy="${y-8}" r="${3+i%3*2}" fill="#b9a98c"/>`).join(''):'');
   $1('#fl2').textContent=f+'층';$1('.say').textContent=f<12?'잔칫상 그대로입니다.':f<50?'누가 손댄 음식입니다. 그래도 먹을 만해요.':f<92?'뼈와 부스러기가 남았습니다.':'빈 접시도 없습니다. 이제 서로를 봅니다.'};
  $1('#floor').oninput=go;go()}},

/* 곡성: 누구를 의심해도 확신할 수 없다 */
wailing:{html(){const tal=(x,r)=>`<g transform="translate(${x} 44) rotate(${r})"><path d="M-24 0H24V122H-24Z" fill="#f2c531"/><path d="M24 0V122H8Q20 60 12 0Z" fill="#d5a51d"/><path d="M-14 16H14M0 10V46M-12 32H12M-14 56C2 48 18 56 10 66S-14 70 -12 80S14 80 12 92M0 86V112M-12 108H12" stroke="#a92413" stroke-width="5" fill="none" stroke-linecap="round"/></g>`;
  const p=[['외지인',190],['무당',400],['흰옷 여인',610]];
  return `<div class="stage"><svg viewBox="0 0 800 600" preserveAspectRatio="xMidYMax slice" role="img" aria-label="안개 낀 산 앞에 선 세 사람"><defs><radialGradient id="fog" cy=".56" r=".72"><stop offset=".1" stop-color="#050907" stop-opacity="0"/><stop offset="1" stop-color="#050907" stop-opacity=".88"/></radialGradient></defs><rect width="800" height="600" fill="#a9b5a8"/><path d="M0 250L120 130L230 230L370 90L520 240L650 140L800 260V600H0Z" fill="#8b9b90"/><path d="M0 340L160 220L300 330L470 200L640 330L800 250V600H0Z" fill="#6b7d73"/><path d="M0 420Q200 350 420 410T800 390V600H0Z" fill="#465850"/>
  ${p.map(([n,x],i)=>`<g class="sus" data-i="${i}">${MAN(x,440,1.02,i===2?'#dfe3d6':'#18211d')}${i===1?`<path d="M${x-52} 344Q${x} 324 ${x+52} 344L${x+20} 338L${x+12} 304H${x-12}L${x-20} 338Z" fill="#18211d"/>`:''}<g class="e">${EYES(x,360,1.3,'#ff4a26')}</g></g>`).join('')}
  <path d="M0 520Q200 480 400 512T800 500V600H0Z" fill="#2a3832"/><g stroke="#dfe6dc" stroke-width="1.500" opacity=".55">${Array.from({length:70},(_,i)=>`<path d="M${i*137%800} ${i*71%560}l-5 26"/>`).join('')}</g><path d="M0 30Q400 74 800 30" stroke="#d9c79a" stroke-width="9" fill="none"/><path d="M0 30Q400 74 800 30" stroke="#8c7a4c" stroke-width="3" stroke-dasharray="10 8" fill="none"/><rect width="800" height="600" fill="url(#fog)"/>${tal(90,-4)}${tal(300,3)}${tal(500,-3)}${tal(712,5)}</svg>
  <div class="sel" role="group" aria-label="의심할 사람">${p.map(([n],i)=>`<button data-i="${i}">${n}</button>`).join('')}</div>${say('누구를 의심하나요?')}</div>`},
 run(){const T=['산속에 혼자 사는 낯선 사람. 소문은 많지만 직접 본 사람은 없습니다.','굿을 하러 온 사람. 그런데 누구를 향한 굿인가요?','돌을 던지며 경고하던 사람. 왜 진작 말하지 않았을까요?'];let c=0;
  document.querySelectorAll('.sel button').forEach((b,i)=>b.onclick=()=>{c++;document.querySelectorAll('.sus').forEach((e,j)=>e.classList.toggle('on',c%3===0?j!==i:j===i));document.querySelectorAll('.sel button').forEach((x,j)=>x.setAttribute('aria-pressed',i===j));$1('.say').textContent=T[i]+(c>1?' 아까는 다른 사람이라고 하지 않았나요?':'')})}},

/* 알 포인트: 아홉 명이 들어갔는데 점호는 열까지 센다 */
rpoint:{html:()=>`<div class="stage"><div class="roll">${Array.from({length:10},(_,i)=>`<div class="s"><svg viewBox="0 0 100 100" aria-hidden="true"><path d="M20 100C20 74 34 68 50 68C66 68 80 74 80 100Z" fill="#23290f"/><ellipse cx="50" cy="48" rx="17" ry="21" fill="${i===9?'#0c0e06':'#b98f62'}"/><path d="M26 42C26 14 74 14 74 42L80 46H20Z" fill="#46512a"/><path d="M26 42C26 14 50 16 50 18C40 22 36 32 36 46H20Z" fill="#5d6b35"/></svg><b></b></div>`).join('')}</div></div><div class="act"><button class="go">점호 시작</button>${say('수색대는 아홉 명입니다.')}</div>`,
 run(){const s=[...document.querySelectorAll('.roll .s')];let run;$1('.go').onclick=()=>{if(run)return;run=1;s.forEach(e=>{e.className='s';e.lastChild.textContent=''});
  const quick=matchMedia('(prefers-reduced-motion:reduce)').matches;
  s.forEach((e,i)=>setTimeout(()=>{if(!e.isConnected)return;e.classList.add('on');e.lastChild.textContent=['하나','둘','셋','넷','다섯','여섯','일곱','여덟','아홉','열'][i];$1('.say').textContent=i<9?`${i+1}명 확인.`:'열 명. 들어올 때는 아홉이었습니다.';if(i===9){run=0;$1('.go').textContent='다시 세기'}},quick?0:i*330+(i===9?900:0)))}}}
};
