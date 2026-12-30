{
const $=s=>document.querySelector(s),by=id=>FILMS.find(f=>f.id===id),calm=matchMedia('(prefers-reduced-motion:reduce)');
let kind=-1,lv=5,ott='';
const vars=f=>`--bg:${f.c[0]};--a:${f.c[1]};--b:${f.c[2]}`;
/* 어두운 바탕이면 흰 글자, 밝은 바탕이면 검은 글자 */
const ink=h=>{const v=[1,3,5].map(i=>parseInt(h.length<5?h[(i+1)/2].repeat(2):h.slice(i,i+2),16)/255).map(c=>c<=.04045?c/12.92:((c+.055)/1.055)**2.4);return .2126*v[0]+.7152*v[1]+.0722*v[2]>.18?'#10150f':'#fff'};
const match=f=>(kind<0||f.k===kind)&&f.l<=lv&&(!ott||(f.o||'').includes(ott));
const filtered=()=>kind>=0||lv<5||ott;

function wall(){
  $('#fk').innerHTML=['전부',...KINDS].map((k,i)=>`<button data-v="${i-1}" aria-pressed="${kind===i-1}">${k}</button>`).join('');
  $('#fl').innerHTML=[1,2,3,4,5].map(n=>`<button class="lv" style="--z:${n*4}px" data-v="${n}" aria-pressed="${n<=lv}" aria-label="${n}단계까지"><i>${n}</i></button>`).join('');
  $('#fo').innerHTML=['',...Object.keys(OTT)].map(o=>`<button data-v="${o}" aria-pressed="${ott===o}">${o?OTT[o]:'상관없음'}</button>`).join('');
  let n=0;for(const f of FILMS){const e=$('#t-'+f.id),on=filtered()?match(f):!!STAGES[f.id];n+=match(f);e.classList.toggle('on',on);e.classList.toggle('no',!match(f))}
  $('#count').textContent=filtered()?(n?`${n}편이 튀어나왔습니다. 높을수록 무섭습니다.`:'맞는 영화가 없어요. 조건을 하나 풀어 보세요.'):'32편 가운데 여덟 편이 먼저 튀어나와 있습니다. 높을수록 무섭습니다.'}
const set=(id,fn)=>$(id).onclick=e=>{const b=e.target.closest('button');if(b){const v=b.dataset.v;fn(v);wall();$(`${id} [data-v="${v}"]`).focus({preventScroll:true})}};
set('#fk',v=>kind=+v);set('#fl',v=>lv=+v);set('#fo',v=>ott=v);

$('#logo').innerHTML=[...NAME].map((c,i)=>`<span class="t${i===3?' on':''}" style="--h:26px"><i class="face"><b>${c}</b></i></span>`).join('')+`<small>공포영화를 소개하고,<br>어느 OTT에 있는지 알려 드립니다.</small>`;
const tile=f=>`<a class="t${f.big?' big':''}" id="t-${f.id}" href="#${f.id}" style="${vars(f)};--fg:${ink(f.c[0])};--l:${f.big?8:f.l};--h:calc(var(--u)*${f.l+(f.big?2:0)})"><i class="face"><svg viewBox="0 0 100 100" aria-hidden="true">${f.g}</svg><b>${f.t}</b></i></a>`;
const sq=[...FILMS];sq.splice(1,0,sq.splice(sq.findIndex(f=>f.big),1)[0]);
$('#grid').innerHTML=sq.map(tile).join('')+`<button class="t two" id="any"><i class="face"><b>아무거나 하나 튀어나와</b></i></button><span class="t"><i class="face"></i></span><span class="t"><i class="face"></i></span><span class="t x"><i class="face"></i></span>`;

/* 네모가 화면으로 튀어나오며 상세가 열린다 */
function jump(f,from){
  if(calm.matches||!from||!from.animate){location.hash=f.id;return}
  const r=from.getBoundingClientRect(),d=document.createElement('div');d.className='jump';d.style.cssText=vars(f)+`;left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.width}px`;d.innerHTML=`<svg viewBox="0 0 100 100">${f.g}</svg>`;document.body.append(d);
  const s=Math.max(innerWidth,innerHeight)*2/r.width,x=innerWidth/2-r.left-r.width/2,y=innerHeight/2-r.top-r.width/2;
  d.animate([{transform:'none'},{transform:'translate(-6px,-6px) scale(1.08)',offset:.35},{transform:`translate(${x}px,${y}px) scale(${s})`}],{duration:460,easing:'cubic-bezier(.6,0,.9,.4)',fill:'forwards'}).onfinish=()=>{location.hash=f.id;d.animate([{opacity:1},{opacity:0}],{duration:220,fill:'forwards'}).onfinish=()=>d.remove()}}
$('#grid').onclick=e=>{if(e.metaKey||e.ctrlKey||e.shiftKey)return;const a=e.target.closest('a,#any');if(!a)return;e.preventDefault();
  if(a.id==='any'){const p=FILMS.filter(match),f=p[Math.random()*p.length|0];if(f)jump(f,$('#t-'+f.id+' .face'))}else jump(by(a.hash.slice(1)),a.querySelector('.face'))};

const where=f=>{const u=f.u?`https://www.justwatch.com/kr/영화/${f.u}`:`https://www.justwatch.com/kr/검색?q=${encodeURIComponent(f.t)}`;
  return `<section class="where"><h2>${f.o?'여기서 볼 수 있어요':f.r?'구독으로는 없고, 대여할 수 있어요':'지금 OTT에 없어요'}</h2>`+
  (f.o||f.r?`<ul>${[...(f.o||'')].map(o=>`<li>${OTT[o]}<small>구독</small></li>`).join('')}${f.r?`<li class="rent">웨이브<small>대여 ${f.r.toLocaleString('ko-KR')}원</small></li>`:''}</ul>`:`<p>JustWatch 한국 페이지에서 볼 수 있는 곳을 찾지 못했습니다.</p>`)+
  `<p class="chk">${f.d||'2026.12.30'} 확인. <a href="${u}" target="_blank" rel="noopener">JustWatch에서 지금 상태 보기</a></p></section>`};
function film(f){
  const st=STAGES[f.id],i=FILMS.indexOf(f),nx=st?FILMS.filter(x=>STAGES[x.id]):FILMS,next=nx[(nx.indexOf(f)+1)%nx.length];
  const el=$('#film');el.className=st?'d '+f.id:'d plain';el.style.cssText=vars(f)+`;--fg:${ink(f.c[0])}`;
  el.innerHTML=`<nav aria-label="이동"><a href="#">${NAME}</a><a href="#${next.id}">다음, ${next.t}</a></nav>
  <div class="body">${st?st.html():`<div class="stage"><svg viewBox="0 0 100 100" aria-hidden="true">${f.g}</svg></div>`}
  <div class="info"><h1 tabindex="-1">${f.t}</h1><p class="lead">${f.s}</p><dl><dt>감독</dt><dd>${f.by}</dd><dt>연도</dt><dd>${f.y}</dd><dt>길이</dt><dd>${f.m}분</dd><dt>종류</dt><dd>${KINDS[f.k]}</dd><dt>무서움</dt><dd class="sc" role="img" aria-label="5단계 중 ${f.l}">${[1,2,3,4,5].map(n=>`<i class="${n<=f.l?'f':''}"></i>`).join('')}</dd></dl>${where(f)}</div></div>`;
  if(st)st.run()}
let pos=0;
function route(e){
  const f=by(location.hash.slice(1)),was=!$('#wall').hidden;if(f&&was&&e)pos=scrollY;
  $('#wall').hidden=!!f;$('#film').hidden=!f;document.title=f?`${f.t} | ${NAME}`:NAME;
  if(f)film(f);else{$('#film').innerHTML='';wall()}
  if(e){scrollTo(0,f?0:pos);(f?$('#film h1'):$('#logo')).focus({preventScroll:true})}}
addEventListener('hashchange',route);wall();route();
}
