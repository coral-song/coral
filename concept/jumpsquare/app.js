{
const $=s=>document.querySelector(s),by=id=>FILMS.find(f=>f.id===id);
const gi=f=>GRADES.findIndex(g=>g.f.includes(f.id)),gr=f=>GRADES[gi(f)];
const vars=f=>`--c:${f.c[0]};--bg:color-mix(in srgb,${f.c[0]} 11%,#080a0b);--hue:color-mix(in srgb,${f.c[0]} 62%,#fff4d8)`;
/* 불 켜진 창문. 무서울수록 하나씩 꺼진다 */
const win=g=>`<span class="m" aria-hidden="true">${[0,1,2,3,4].map(i=>`<i class="${i>=g?'f':''}"></i>`).join('')}</span>`,tag=f=>`<span class="gr">${win(gi(f))}${gr(f).n}</span>`;
const ott=f=>f.o?[...f.o].map(o=>OTT[o]).join(', '):f.r?'웨이브 대여':'OTT에 없음';

/* 네모난 방 하나: 뒷벽 불빛 앞에 물건이 서 있다 */
const room=g=>`<svg viewBox="0 0 100 100" aria-hidden="true"><path class="w4" d="M0 0H100L78 19H22Z"/><path class="w1" d="M0 0L22 19V73L0 100Z"/><path class="w2" d="M100 0L78 19V73L100 100Z"/><path class="w3" d="M0 100L22 73H78L100 100Z"/><path class="w0" d="M22 19H78V73H22Z"/><path d="M33 73H67L82 100H18Z" fill="#000" opacity=".42"/><g class="ob" transform="translate(27 27.500) scale(.46)">${g}</g></svg>`;
const roomOf=f=>`<div class="room" style="--c:${f.c[0]}">${room(f.g)}</div>`;

/* 표지 삽화: 네모난 복도 끝 불빛과 그 앞에 선 사람 */
{let s='';const R=[1,.74,.55,.41,.31],q=k=>[[720-1000*k,520-760*k],[720+1000*k,520-760*k],[720+1000*k,520+760*k],[720-1000*k,520+760*k]];
 const mix=(a,b,t)=>`rgb(${a.map((x,i)=>x+(b[i]-x)*t|0)})`;
 R.slice(0,-1).forEach((k,i)=>{const a=q(k),b=q(R[i+1]),t=((i+1)/4)**2.1;[[0,1,.34],[1,2,.62],[2,3,1],[3,0,.62]].forEach(([m,n,l])=>{s+=`<path d="M${a[m]}L${a[n]}L${b[n]}L${b[m]}Z" fill="${mix([12,17,20],[196,58,30],t*l*.8)}"/>`});s+=`<path d="M${b.join('L')}Z" fill="none" stroke="#050607" stroke-width="${9-i*1.6}"/>`});
 const e=q(R[4]);$('#hall').innerHTML=`<defs><radialGradient id="lamp" cy=".55"><stop stop-color="#ffb07a"/><stop offset=".55" stop-color="#ff5a36"/><stop offset="1" stop-color="#b52f16"/></radialGradient><radialGradient id="gl"><stop stop-color="#ff5a36" stop-opacity=".5"/><stop offset="1" stop-color="#ff5a36" stop-opacity="0"/></radialGradient><linearGradient id="top2" x2="0" y2="1"><stop stop-color="#050607" stop-opacity=".78"/><stop offset=".42" stop-color="#050607" stop-opacity="0"/><stop offset=".6" stop-color="#050607" stop-opacity="0"/><stop offset="1" stop-color="#050607" stop-opacity=".8"/></linearGradient></defs>${s}<path d="M${e.join('L')}Z" fill="url(#lamp)"/><ellipse cx="720" cy="520" rx="760" ry="560" fill="url(#gl)"/><path d="M640 756H800L1010 1300H430Z" fill="#050607" opacity=".72"/><rect width="1440" height="900" fill="url(#top2)"/>`;
 const coat='M150 128C168 132 186 140 200 156C214 176 220 226 226 290C232 352 236 404 240 446C243 462 241 482 235 492L233 470L229 496L225 470L220 490C217 470 218 450 216 432C210 380 204 330 197 286C200 380 214 520 228 700H72C86 520 100 380 103 286C96 330 90 380 84 432C82 450 83 470 80 490L75 470L71 496L67 470L65 492C59 482 57 462 60 446C64 404 68 352 74 290C80 226 86 176 100 156C114 140 132 132 150 128Z';
 const hair='M150 22C182 22 194 48 192 82C192 118 200 150 196 186C184 172 178 160 172 150H128C122 160 114 174 104 188C100 150 108 118 108 82C106 48 118 22 150 22Z';
 $('#figure').innerHTML=`<path d="${coat}" fill="#ff7a4c" transform="translate(3 -2)"/><path d="${coat}" fill="#050506"/><path d="M150 140V700M118 330Q112 520 104 700M182 330Q188 520 196 700" stroke="#190a07" stroke-width="3" fill="none"/><g transform="rotate(9 150 130)"><path d="${hair}" fill="#ff7a4c" transform="translate(3 -2)"/><path d="${hair}" fill="#050506"/><circle cx="138" cy="86" r="2.6" fill="#f6efd0"/><circle cx="163" cy="86" r="2.6" fill="#f6efd0"/></g>`}
const LEAD=['wailing','hereditary','substance','platform','sinners','talkshow','rpoint','obsession'];
$('#lines').innerHTML=['wailing','platform','hereditary'].map(i=>`<a href="#${i}"><b>${STORY[i].h}</b><span>${by(i).t}</span></a>`).join('')+'<a href="#" data-to="far"><b>아직 건너오지 못한 영화</b><span>해외 컬트 네 편</span></a>';
$('#mag').innerHTML=LEAD.map(i=>`<a href="#${i}"><div class="im"><img src="img/${i}.jpg" alt="" loading="lazy"></div><div><h3>${STORY[i].h}</h3><p>${STORY[i].d}</p><p class="by">${by(i).t} ${tag(by(i))}</p></div></a>`).join('');
$('#themes').innerHTML=THEMES.map(t=>`<div class="th"><div><h3>${t.t}</h3><p>${t.d}</p></div><ul>${t.f.map(by).map(f=>`<li><a href="#${f.id}">${roomOf(f)}<div><b>${f.t}</b><p>${f.s}</p></div><span class="o">${ott(f)}</span></a></li>`).join('')}</ul></div>`).join('');

/* 도착하지 않은 편지: 우표가 삽화, 소인이 확인 날짜 */
$('#mail').innerHTML=FAR.map((f,i)=>`<article class="env"><div class="to"><p class="from">보낸 곳 ${f.n}<br>받는 곳 대한민국</p><h3>${f.t}<small lang="${f.n==='일본'?'ja':'en'}">${f.e}</small></h3></div>
<div class="post"><div class="stamp"><div><svg viewBox="0 0 100 100" aria-hidden="true">${f.g}</svg><p>${f.n}<b>${f.y}</b></p></div></div><svg class="mark" viewBox="0 0 120 120" aria-hidden="true"><path id="arc${i}" d="M60 60m-43 0a43 43 0 0 1 86 0" fill="none"/><circle cx="60" cy="60" r="56"/><circle cx="60" cy="60" r="35"/><text class="a"><textPath href="#arc${i}" startOffset="50%" text-anchor="middle">대한민국</textPath></text><text x="60" y="67" text-anchor="middle">미도착</text><path d="M34 96Q60 112 86 96"/></svg></div>
<div class="let"><p class="s">${f.s}</p><p>${f.w}</p><p class="st">${f.by} 감독, ${f.m}분. ${f.f||''} <a href="${f.u}" target="_blank" rel="noopener">OTT에 없음</a> (${f.d} 확인)</p></div></article>`).join('');
$('#soon').innerHTML=NEXT.map(f=>`<li${f.k?' class="kr"':''}><p class="day"><b>${f.d}</b>${f.p}</p><div><h3>${f.t}${f.e?`<small lang="en">${f.e}</small>`:''}</h3><p>${f.s}</p></div><p class="un"><span class="m" aria-hidden="true">${'<i></i>'.repeat(5)}</span>불 켜짐 미정</p></li>`).join('');

/* 공포지수 다섯 장면. 창문 안의 관객 */
const HEAD=(x,y,r=17)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#0a0808"/>`,BODY2=(x,y,w,h)=>`<path d="M${x-w} ${y+h}V${y+w*.8}Q${x-w} ${y} ${x} ${y}T${x+w} ${y+w*.8}V${y+h}Z" fill="#0a0808"/>`;
const EY=(x,y,c='#fff3d4',r=2.6)=>`<circle cx="${x-6}" cy="${y}" r="${r}" fill="${c}"/><circle cx="${x+6}" cy="${y}" r="${r}" fill="${c}"/>`;
const SOFA=c=>`<path d="M28 178V118Q28 104 42 104H158Q172 104 172 118V178Z" fill="${c[0]}"/><path d="M14 178V136Q14 126 26 126T40 136V178ZM160 178V136Q160 126 172 126T186 136V178Z" fill="${c[1]}"/>`;
const SCENE=[
`<rect width="200" height="200" fill="#ffc08c"/><rect y="172" width="200" height="28" fill="#c9683d"/><path d="M100 0V20" stroke="#8a3a1c" stroke-width="3"/><path d="M76 40Q100 8 124 40Z" fill="#fff6e0"/><path d="M76 40H124L190 172H10Z" fill="#fff1d6" opacity=".45"/><path d="M12 62H36L44 90H4ZM164 62H188L196 90H156Z" fill="#fff6e0"/><path d="M24 90V172M176 90V172" stroke="#8a3a1c" stroke-width="4"/>${SOFA(['#d9623a','#b9492a'])}${BODY2(100,112,28,58)}${HEAD(100,96,20)}${EY(100,96,'#fff',5)}<circle cx="98" cy="96" r="0"/><g fill="#8a4a24"><circle cx="85" cy="122" r="7"/><circle cx="115" cy="122" r="7"/><circle cx="100" cy="132" r="16"/><ellipse cx="100" cy="158" rx="19" ry="17"/></g><circle cx="95" cy="130" r="2" fill="#0a0808"/><circle cx="105" cy="130" r="2" fill="#0a0808"/><path d="M70 142Q82 160 100 152Q118 160 130 142" stroke="#0a0808" stroke-width="10" fill="none" stroke-linecap="round"/>`,
`<rect width="200" height="200" fill="#a84a2a"/><rect y="172" width="200" height="28" fill="#6b2a18"/><path d="M152 46H180L190 78H142Z" fill="#ffe9c4"/><path d="M166 78V172" stroke="#4a1b0f" stroke-width="4"/><circle cx="166" cy="70" r="70" fill="#ffd09a" opacity=".22"/><path d="M8 172V128H192V172Z" fill="#7c321d"/><path d="M26 172C20 120 44 74 88 70C130 66 150 110 154 172Z" fill="#f0d3ae"/><path d="M88 70C130 66 150 110 154 172H116C124 130 112 92 88 70Z" fill="#cfa67d"/><path d="M64 122C64 100 112 100 112 122C112 138 64 138 64 122Z" fill="#0a0808"/>${EY(88,120,'#fff',4.4)}<path d="M70 140V122M80 142V126M96 142V126M106 140V122" stroke="#f0d3ae" stroke-width="5.500" stroke-linecap="round"/>`,
`<rect width="200" height="200" fill="#4a1e15"/><path d="M0 200L64 60H136L200 200Z" fill="#ff7a4c" opacity=".2"/><rect y="172" width="200" height="28" fill="#2a100b"/>${SOFA(['#6d2b1c','#551f14'])}${BODY2(76,120,25,56)}${HEAD(78,102)}${BODY2(122,116,27,60)}${HEAD(118,97,18)}${EY(78,102)}${EY(118,97)}<path d="M90 142Q104 154 118 142" stroke="#0a0808" stroke-width="9" fill="none"/><path d="M62 100Q64 84 80 84M102 94Q104 78 120 78" stroke="#ff7a4c" stroke-width="2.500" fill="none"/>`,
`<rect width="200" height="200" fill="#1b1011"/><rect x="24" y="24" width="50" height="58" fill="#0e1319"/><path d="M49 24V82M24 53H74" stroke="#2c1c1b" stroke-width="4"/><circle cx="112" cy="140" r="78" fill="#ff5a36" opacity=".16"/><path d="M0 164H200V200H0Z" fill="#0d0708"/>${BODY2(128,112,28,54)}${HEAD(126,92,18)}<path d="M108 90a18 18 0 0 1 14-16" stroke="#ff7a4c" stroke-width="3" fill="none"/><path d="M110 92a18 18 0 0 0 6 14" stroke="#ff7a4c" stroke-width="3" fill="none"/><rect x="124" y="84" width="9" height="16" rx="4" fill="#5a3a34"/><path d="M112 76Q126 66 142 78" stroke="#5a3a34" stroke-width="4" fill="none"/><path d="M58 164L48 126H92L100 164Z" fill="#2c1c1b"/><path d="M96 160L88 130L92 126L101 164Z" fill="#ff8a5c"/>`,
`<rect width="200" height="200" fill="#050506"/><path d="M34 26H166V92H34Z" fill="#ff5a36"/><path d="M34 26H166V92H34Z" fill="none" stroke="#7a2413" stroke-width="3"/><path d="M34 92H166L200 200H0Z" fill="#ff5a36" opacity=".1"/>${[118,140,166].map((y,r)=>Array.from({length:9-r*2},(_,i)=>{const w=[17,22,30][r],x=100+(i-(8-r*2)/2)*(w+4);return `<path d="M${x-w/2} ${y+w*1.2}V${y+5}Q${x-w/2} ${y} ${x-w/2+5} ${y}H${x+w/2-5}Q${x+w/2} ${y} ${x+w/2} ${y+5}V${y+w*1.2}Z" fill="${['#2a100c','#1d0b09','#130808'][r]}"/>`}).join('')+(r===1?HEAD(100,136,9)+'<path d="M91 134a9 9 0 0 1 18 0" stroke="#ff7a4c" stroke-width="2" fill="none"/>':'')).join('')}`];
let cur=1,who=-1;
$('#who').insertAdjacentHTML('beforeend',WHO.map(w=>`<button>${w.n}</button>`).join(''));
$('#who').onclick=e=>{const b=e.target.closest('button');if(b){const i=[...$('#who').querySelectorAll('button')].indexOf(b);who=who===i?-1:i;pick()}};
$('#wins').innerHTML=GRADES.map((g,i)=>`<button data-g="${i}"><svg viewBox="0 0 200 200" aria-hidden="true">${SCENE[i]}</svg><b>${g.n}</b></button>`).join('');
document.querySelectorAll('#wins button').forEach((b,i)=>b.setAttribute('aria-label',GRADES[i].n+', '+GRADES[i].s));
function pick(){const g=GRADES[cur];$('#scale').style.setProperty('--lit',[1,.62,.34,.14,0][cur]);document.querySelectorAll('#wins button').forEach((b,i)=>b.setAttribute('aria-pressed',i===cur));
  document.querySelectorAll('#who button').forEach((b,i)=>b.setAttribute('aria-pressed',i===who));
  const w=WHO[who],l=g.f.filter(i=>!w||w.f.includes(i));
  $('#pick').innerHTML=`<div><h3>${g.n}${w?', '+w.n:''}</h3><p>${g.s} 볼 수 있는 분이 ${w?w.n+' 볼 때 권하는 '+l.length+'편입니다.':'볼 만한 '+l.length+'편입니다. 누구랑 볼지 고르면 더 좁혀 드려요.'}${cur===2&&who===0?' 옆에 앉힐 사람이 없다면 인형이라도 앉혀 두세요.':''}</p></div><ul>${l.map(by).map(f=>`<li><a href="#${f.id}">${roomOf(f)}<b>${f.t}</b><span>${ott(f)}</span></a></li>`).join('')}</ul>`}
$('#wins').onclick=e=>{const b=e.target.closest('button');if(b){cur=+b.dataset.g;pick()}};

/* 공포 지도: 네모 칸 다섯 줄 열 칸. 가리키면 그 칸이 튀어나온다 */
$('#grid').innerHTML=GRADES.map((g,i)=>`<div class="row" style="--r:${i+1};--dim:${[1,.72,.46,.24,.06][i]}"><h3>${win(i)}<span>${g.n}</span></h3>${[...g.f].sort((a,b)=>MAP[a]-MAP[b]).map(by).map(f=>`<a href="#${f.id}" style="--x:${MAP[f.id]+1}" title="${f.t}">${roomOf(f)}<b>${f.t}</b></a>`).join('')}</div>`).join('');
const here=f=>{document.querySelectorAll('#grid a').forEach(a=>a.classList.toggle('on',a.hash==='#'+f.id));$('#here').innerHTML=`<a href="#${f.id}"><b>${f.t}</b><span>${gr(f).n}, ${ott(f)}</span><i>영화 보기</i></a>`};
$('#grid').onclick=e=>{const a=e.target.closest('a');if(a&&matchMedia('(max-width:640px)').matches){e.preventDefault();here(by(a.hash.slice(1)))}};
here(by('wailing'));

/* 색인 */
const opt=(id,l)=>$(id).innerHTML=l.map(([v,t])=>`<option value="${v}">${t}</option>`).join('');
opt('#fg',[['','전부'],...GRADES.map((g,i)=>[i,g.n])]);opt('#fk',[['','전부'],...KINDS.map((k,i)=>[i,k])]);opt('#fo',[['','전부'],...Object.entries(OTT)]);
function list(){const g=$('#fg').value,k=$('#fk').value,o=$('#fo').value;let n=0;
  const h=GRADES.map((x,i)=>{if(g!==''&&+g!==i)return '';const l=x.f.map(by).filter(f=>(k===''||f.k===+k)&&(!o||(f.o||'').includes(o)));n+=l.length;return l.length?`<li><h3>${win(i)}${x.n}<span>${x.s}</span></h3><ul>${l.map(f=>`<li><a href="#${f.id}"><b>${f.t}<small>${f.y}${STORY[f.id]?', 특집':''}</small></b><span class="k">${KINDS[f.k]}</span><span class="g">${f.by}</span><span class="o">${ott(f)}</span></a></li>`).join('')}</ul></li>`:''}).join('');
  $('#list').innerHTML=h;$('#count').textContent=n?n+'편':'맞는 영화가 없어요. 조건을 바꿔 보세요.'}
for(const i of['#fg','#fk','#fo'])$(i).onchange=list;
const pk=$('#peek');
$('#list').onpointermove=e=>{const a=e.target.closest('a');if(!a)return;const id=a.hash.slice(1);if(pk.dataset.id!==id){pk.dataset.id=id;pk.innerHTML=roomOf(by(id))}pk.style.transform=`translate(${Math.min(innerWidth-230,e.clientX+26)}px,${Math.min(innerHeight-220,Math.max(70,e.clientY-105))}px)`;pk.style.opacity=1};
$('#list').onpointerleave=()=>pk.style.opacity=0;

const where=f=>{const u=f.u?`https://www.justwatch.com/kr/영화/${f.u}`:`https://www.justwatch.com/kr/검색?q=${encodeURIComponent(f.t)}`;
  return `<section class="where"><h2>${f.o?'여기서 볼 수 있어요':f.r?'구독으로는 없고, 대여할 수 있어요':'지금 OTT에 없어요'}</h2>`+
  (f.o||f.r?`<ul>${[...(f.o||'')].map(o=>`<li>${OTT[o]}<small>구독</small></li>`).join('')}${f.r?`<li class="rent">웨이브<small>대여 ${f.r.toLocaleString('ko-KR')}원</small></li>`:''}</ul>`:`<p>JustWatch 한국 페이지에서 볼 수 있는 곳을 찾지 못했습니다.</p>`)+
  `<p class="chk">${f.d||'2026.12.30'} 확인. <a href="${u}" target="_blank" rel="noopener">JustWatch에서 지금 상태 보기</a></p></section>`};
function film(f){
  const st=STAGES[f.id],a=STORY[f.id],l=a?LEAD.map(by):FILMS,n=l[(l.indexOf(f)+1)%l.length];
  const el=$('#film');el.className=a?'d '+f.id:'d plain';el.style.cssText=vars(f);
  const box=`<aside class="box"><p class="cap">공포지수</p>${win(gi(f))}<p class="num">${gr(f).n}</p><p>${gr(f).s} 보세요.</p>${where(f)}</aside>`;
  const info=`<div class="info"><h1 tabindex="-1">${f.t}</h1><p class="lead">${f.s}</p><dl><dt>감독</dt><dd>${f.by}</dd><dt>연도</dt><dd>${f.y}</dd><dt>길이</dt><dd>${f.m}분</dd><dt>종류</dt><dd>${KINDS[f.k]}</dd></dl>${a?'':box}</div>`;
  el.innerHTML=(a?`<div class="head"><h2>${a.h}</h2><p>${a.d}</p></div>`:'')+`<div class="body">${st?st.html():`<div class="stage">${roomOf(f)}</div>`}${info}</div>`+
  (a?`<div class="story"><div class="txt">${a.p.map((p,i)=>(i===2?`<blockquote>${a.q}</blockquote>`:'')+`<p>${p}</p>`).join('')}</div>${box}</div>`:'')+
  (a?`<ol class="when">${['보기 전','보는 중','본 뒤'].map((t,i)=>`<li><b>${t}</b><p>${WHEN[f.id][i]}</p></li>`).join('')}</ol>`:'')+
  `<a class="next" href="#${n.id}">다음 ${a?'기사':'영화'}<b>${a?STORY[n.id].h:n.t}</b></a>`;
  if(st)st.run()}
/* 표지로 돌아올 때마다 그 사람이 한 걸음 다가온다 */
let pos=0,back=0;
const to=id=>$('#'+id).scrollIntoView();
function route(e){
  const f=by(location.hash.slice(1)),was=!$('#wall').hidden;if(f&&was&&e)pos=scrollY;
  pk.style.opacity=0;$('#wall').hidden=!!f;$('#film').hidden=!f;document.title=f?`${f.t} | ${NAME}`:NAME;
  if(f)film(f);else{$('#film').innerHTML='';if(e&&!was)$('#cover').style.setProperty('--near',1+Math.min(4,++back)*.13)}
  if(e&&(f||!was)){scrollTo(0,f?0:pos);(f?$('#film h1'):$('#logo')).focus({preventScroll:true})}}
$('#top').onclick=$('#lines').onclick=e=>{const a=e.target.closest('a');if(!a||a.hash)return;e.preventDefault();const id=a.dataset.to;pos=0;if(location.hash.length>1){if(id)addEventListener('hashchange',()=>setTimeout(to,0,id),{once:true});location.hash=''}else id?to(id):scrollTo(0,0)};
{const n=document.createElement('canvas');n.width=n.height=160;const c=n.getContext('2d'),d=c.createImageData(160,160);for(let i=0;i<d.data.length;i+=4){d.data[i]=d.data[i+1]=d.data[i+2]=Math.random()*255;d.data[i+3]=255}c.putImageData(d,0,0);$('#grain').style.backgroundImage=`url(${n.toDataURL()})`}
addEventListener('hashchange',route);pick();list();route();
}
