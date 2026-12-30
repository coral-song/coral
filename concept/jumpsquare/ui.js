/* 메인 화면 UI 시안 세 가지. 자료는 films.js, stories.js 를 그대로 쓴다 */
{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],by=id=>FILMS.find(f=>f.id===id);
const gi=f=>GRADES.findIndex(g=>g.f.includes(f.id)),gn=f=>GRADES[gi(f)].n;
const win=g=>`<span class="m" aria-hidden="true">${[0,1,2,3,4].map(i=>`<i class="${i>=g?'f':''}"></i>`).join('')}</span>`;
const ott=f=>f.o?[...f.o].map(o=>OTT[o]).join(', '):f.r?'웨이브 대여':'OTT에 없음';
const room=f=>`<svg class="room" viewBox="0 0 100 100" aria-hidden="true"><path class="w4" d="M0 0H100L78 19H22Z"/><path class="w1" d="M0 0L22 19V73L0 100Z"/><path class="w2" d="M100 0L78 19V73L100 100Z"/><path class="w3" d="M0 100L22 73H78L100 100Z"/><path class="w0" d="M22 19H78V73H22Z"/><g transform="translate(27 27.500) scale(.46)">${f.g}</g></svg>`;
const NAV='<nav class="nav" aria-label="차례"><a data-to="t">특집</a><a data-to="m">공포 지도</a><a data-to="f">미도착</a><a data-to="i">색인</a></nav>'.replace(/<a /g,'<a href="#" ');
const LEAD=['wailing','hereditary','substance','platform','sinners','talkshow','rpoint','obsession'];
const COAT='M150 128C168 132 186 140 200 156C214 176 220 226 226 290C232 352 236 404 240 446C243 462 241 482 235 492L233 470L229 496L225 470L220 490C217 470 218 450 216 432C210 380 204 330 197 286C200 380 214 520 228 700H72C86 520 100 380 103 286C96 330 90 380 84 432C82 450 83 470 80 490L75 470L71 496L67 470L65 492C59 482 57 462 60 446C64 404 68 352 74 290C80 226 86 176 100 156C114 140 132 132 150 128Z',HAIR='M150 22C182 22 194 48 192 82C192 118 200 150 196 186C184 172 178 160 172 150H128C122 160 114 174 104 188C100 150 108 118 108 82C106 48 118 22 150 22Z';
const WINDOW='<svg class="lit" viewBox="0 0 700 700" aria-hidden="true"><path d="M0 0H700V700H0Z" fill="#ffd36b"/><g transform="translate(200 40)"><path d="'+COAT+'" fill="#0c0b0a"/><g transform="rotate(9 150 130)"><path d="'+HAIR+'" fill="#0c0b0a"/><circle cx="138" cy="86" r="3" fill="#f3eee1"/><circle cx="163" cy="86" r="3" fill="#f3eee1"/></g></g></svg>';
const index=`<ol class="idx">${[...FILMS].sort((a,b)=>a.t.localeCompare(b.t,'ko')).map(f=>`<li><a href="#" data-f="${f.id}"><b>${f.t}</b><span>${ott(f)}</span></a></li>`).join('')}</ol>`;
const who=`<div class="who" role="group" aria-label="누구랑 보나요?"><p>누구랑 보나요?</p>${WHO.map((w,i)=>`<button data-w="${i}" aria-pressed="false">${w.n}</button>`).join('')}</div>`;
const im=(id,c='')=>`<div class="im ${c}"><img src="img/${id}.jpg" alt=""></div>`;
const cells=(lab)=>GRADES.map((g,i)=>`<div class="row g${i}">${lab?`<h3 style="--x:${lab[i]+1}">${win(i)}${g.n}</h3>`:''}${[...g.f].sort((a,b)=>MAP[a]-MAP[b]).map(by).map(f=>`<a href="#" data-f="${f.id}" style="--x:${MAP[f.id]+1}">${room(f)}<b>${f.t}</b></a>`).join('')}</div>`).join('');

const V={
/* A 격자형: 표지부터 색인까지 한 장의 네모 격자 */
a:()=>`<header class="ha">${NAV}</header>
<h1 class="logo" aria-label="점프스퀘어">${[...'점프스퀘어'].map(c=>`<span${c==='퀘'?' class="q"':''}>${c}</span>`).join('')}</h1>
<section id="s-m"><div class="bar1"><h2>공포 지도</h2><p class="axis"><span>서서히 조임</span><span>갑자기 놀람</span></p>${who}</div><div class="map">${cells([0,1,1,2,0])}</div></section>
<section id="s-t" class="mos"><h2>특집</h2>${LEAD.map(i=>`<a href="#" data-f="${i}">${im(i)}<div><h3>${STORY[i].h}</h3><p>${by(i).t} ${win(gi(by(i)))}</p></div></a>`).join('')}</section>
<section id="s-f" class="far"><h2>미도착</h2>${FAR.map(f=>`<article><svg viewBox="0 0 100 100" aria-hidden="true">${f.g}</svg><div><h3>${f.t}</h3><p>${f.n} ${f.y}. ${f.s}</p></div></article>`).join('')}</section>
<section id="s-i" class="ix"><h2>색인</h2>${index}</section>`,
/* B 암전형: 한 화면에 하나. 내려갈수록 어둡다 */
b:()=>{const L=[...LEAD].sort((x,y)=>gi(by(x))-gi(by(y)));return `<header class="hb"><b>점프스퀘어</b>${NAV}</header>
<section class="sc cov">${WINDOW}<h1>점프스퀘어</h1><p>공포영화만 다루는 디지털 매거진. 아래로 갈수록 불이 꺼집니다.</p></section>
<section class="sc house" id="s-m"><div class="one" id="one"></div><div><p class="axis"><span>서서히 조임</span><span>갑자기 놀람</span></p><div class="map">${cells()}</div>${who}</div></section>
${L.map((i,n)=>`<section class="sc film" ${n?'':'id="s-t"'} style="--d:${[.95,.95,.8,.66,.62,.58,.42,.36][n]}">${im(i)}<a href="#" data-f="${i}"><p>${win(gi(by(i)))} ${gn(by(i))}</p><h2>${by(i).t.replace(': 죄인들','')}</h2><p class="d">${STORY[i].h}</p></a></section>`).join('')}
<section class="sc list" id="s-f"><h2>미도착</h2>${FAR.map(f=>`<article><h3>${f.t}</h3><p>${f.n} ${f.y}. ${f.s}</p></article>`).join('')}</section>
<section class="ix" id="s-i"><h2>색인</h2>${index}</section>`},
/* C 지면형: 단을 나눈 글과 여백. 지도도 글자로 짠 표 */
c:()=>`<header class="hc"><p>창간호 2026년 겨울</p><h1>점프스퀘어</h1><p>공포영화만 다루는 디지털 매거진</p>${NAV}</header>
<section class="cov"><div class="ttl"><h2>${STORY.wailing.h}</h2><p>${STORY.wailing.d}</p><p class="by">곡성 ${win(4)} 새벽 극장 독차지</p></div>${im('wailing')}<div class="cols">${STORY.wailing.p.map((p,i)=>(i===2?`<blockquote>${STORY.wailing.q}</blockquote>`:'')+`<p>${p}</p>`).join('')}</div></section>
<section id="s-m" class="tab"><div class="side"><h2>공포 지도</h2><p>위에서 아래로 불이 꺼지고, 왼쪽에서 오른쪽으로 갈수록 갑자기 놀랍니다.</p>${who}</div><div><p class="axis"><span>서서히 조임</span><span>갑자기 놀람</span></p>${GRADES.map((g,i)=>`<div class="tr"><h3>${win(i)}${g.n}</h3><div>${[...g.f].sort((a,b)=>MAP[a]-MAP[b]).map(by).map(f=>`<a href="#" data-f="${f.id}" style="--x:${MAP[f.id]}">${f.t}</a>`).join('')}</div></div>`).join('')}</div></section>
<section id="s-t" class="sp"><h2>특집</h2>${LEAD.slice(1).map((i,n)=>`<article class="n${n}">${n<3?im(i):''}<h3><a href="#" data-f="${i}">${STORY[i].h}</a></h3><p class="by">${by(i).t} ${win(gi(by(i)))} ${gn(by(i))}</p><p>${n<3?STORY[i].p[0]:STORY[i].d}</p></article>`).join('')}</section>
<section id="s-f" class="ft"><div class="side"><h2>미도착</h2><p>한국에서는 정식 개봉 기록도, 볼 수 있는 OTT도 찾지 못한 영화입니다.</p></div><div class="two">${FAR.map(f=>`<article><h3>${f.t}</h3><p class="by">${f.n} ${f.y}, ${f.by}</p><p>${f.s} ${f.w}</p></article>`).join('')}</div></section>
<section id="s-i" class="ix"><h2>색인</h2>${index}</section>`,
'':()=>`<div class="cmp"><h1>점프스퀘어 UI 시안 세 가지</h1><p class="lead">같은 내용을 세 가지 구성으로 짰습니다. 메뉴 네 개와 세 가지 색은 모두 같습니다. 노랑은 켜진 불에만 씁니다.</p><div class="three">${[
['a','A 격자형','공포 지도가 첫 화면의 주인공. 네모 칸이 표지부터 끝까지 이어집니다.','점프스퀘어라는 이름과 가장 잘 맞고, 어느 영화가 있는지 한눈에 보입니다.','칸이 많아서 긴 글을 읽는 느낌은 약합니다.'],
['b','B 암전형','한 화면에 영화 하나. 내려갈수록 화면이 어두워집니다.','첫인상과 공포 분위기가 가장 강합니다.','특집 8편을 다 보려면 많이 내려야 하고, 한 번에 보이는 정보가 적습니다.'],
['c','C 지면형','단을 나눈 글이 중심. 지도도 글자로 짠 표입니다.','종이 잡지에 가장 가깝고, 글과 타이포그래피가 잘 보입니다.','그림이 작아 첫인상이 조용하고, 글의 질에 기대야 합니다.']
].map(([k,n,d,g,b])=>`<article><h2><a href="#${k}">${n}</a></h2><p>${d}</p><a class="shot" href="#${k}" tabindex="-1" aria-hidden="true"><img src="ui/${k}.jpg" alt=""><img class="ph" src="ui/${k}m.jpg" alt=""></a><dl><dt>좋은 점</dt><dd>${g}</dd><dt>약한 점</dt><dd>${b}</dd></dl><a class="open" href="#${k}">${n} 열기</a></article>`).join('')}</div>
<p class="lead">추천은 A 격자형입니다. 특집 기사를 여는 순간에만 C의 단과 여백을 쓰면 읽는 맛도 살릴 수 있습니다. 기사, 공포지수, 지도의 자리는 모두 초안입니다.</p></div>`};

let w=-1;
function show(id,first){const f=by(id),o=$('#one');
  $$('[data-f]').forEach(a=>a.classList.toggle('on',a.dataset.f===id));
  const h=`<b>${f.t}</b><p>${f.s}</p><p class="i">${win(gi(f))} ${gn(f)}. ${ott(f)}</p>`;
  if(o){o.innerHTML=h;if(first||o.getBoundingClientRect().bottom>0&&o.getBoundingClientRect().top<innerHeight)return}
  $('#bar').innerHTML=h+'<button aria-label="닫기">닫기</button>';$('#bar').hidden=false}
function draw(){const k=V[location.hash.slice(1)]?location.hash.slice(1):'';w=-1;$('#bar').hidden=true;
  $('#v').innerHTML=V[k]();document.body.className='v'+(k||'0');document.documentElement.className=k==='b'?'snap':'';
  $$('#sw a').forEach(a=>a.toggleAttribute('aria-current',a.getAttribute('href')==='#'+k));scrollTo(0,0);
  if(k==='b')show('wailing',1)}
document.onclick=e=>{const t=e.target.closest('[data-to],[data-f],[data-w],#bar button');if(!t)return;e.preventDefault();
  if(t.dataset.to)$('#s-'+t.dataset.to).scrollIntoView();
  else if(t.dataset.f)show(t.dataset.f);
  else if(t.dataset.w){w=w===+t.dataset.w?-1:+t.dataset.w;$$('[data-w]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.w===w));$$('#s-m [data-f]').forEach(a=>a.classList.toggle('off',w>-1&&!WHO[w].f.includes(a.dataset.f)))}
  else $('#bar').hidden=true};
document.onpointerover=e=>{const a=e.target.closest('.vb .map a');if(a&&e.pointerType==='mouse')show(a.dataset.f)};
document.onkeydown=e=>{if(e.key==='Escape')$('#bar').hidden=true};
onhashchange=draw;draw();
}
