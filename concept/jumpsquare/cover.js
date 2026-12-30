/* 창간호 표지. 형광 연두 색지에 검정 잉크 한 가지로만 찍는다. 제호 "점"의 받침 ㅁ 이 표지에 뚫린 구멍이다.
   불을 끄면 k 로 묶은 글자만 야광으로 남는다. 나머지를 건너뛰어 읽으면 뜻이 바뀐다. */
const $=s=>document.querySelector(s),still=matchMedia('(prefers-reduced-motion:reduce)');
const skip=s=>s.replace(/\[(.+?)\]/g,'<tspan class="k">$1</tspan>');           // [남는 글자]
const T=(x,y,z,s,c='',a='')=>`<text x="${x}" y="${y}" font-size="${z}" class="${c}" ${a}>${skip(s)}</text>`;
/* 세로쓰기: 한 글자씩 놓는다 */
const V=(x,y,z,s,c='')=>{let k=0,o='';for(const h of s){if(h==='['){k=1;continue}if(h===']'){k=0;continue}if(h===' '){y+=z*.36;continue}o+=`<text x="${x}" y="${y+=z}" font-size="${z}" text-anchor="middle" class="${c} ${k?'k':''}">${h}</text>`}return o};
/* 제호 글자. 전부 직접 그렸다 */
const JEO='M36 108L372 92V166L262 172L392 420H292L214 262L130 420H36L166 174L36 180ZM478 98L560 84V420H478V292H398V218H478Z';
const MI='M36 436H560V960H36ZM86 486V910H510V486Z';
const REST=[
 'M0 6L174 0V36H146V96H174V132H0V96H30V38H0ZM66 37V96H110V36ZM0 160H174V204H0Z',
 'M66 0H112L106 42L174 140H122L87 84L50 140H0L62 48ZM0 160H174V204H0Z',
 'M0 4L88 0V112H58V72H0V44H58V32H0ZM0 126H100V156H66V204H34V156H0ZM106 6L134 0V204H106V98H92V68H106ZM146 6L174 0V204H146Z',
 'M58 22C92 22 114 56 114 102S92 182 58 182S0 148 0 102S24 22 58 22ZM58 62C46 62 38 78 38 102S46 142 58 142S76 126 76 102S70 62 58 62ZM136 8L174 0V204H136V122H122V84H136Z'];
const burst=Array.from({length:44},(_,i)=>{const r=i%2?98:116,a=i*Math.PI/22;return `${(r*Math.cos(a)).toFixed(1)} ${(r*Math.sin(a)).toFixed(1)}`}).join('L');
const finger=(x,y,l,w,d)=>`<g transform="translate(${x} ${y}) scale(${d} 1)"><path d="M${l} ${-w/2}H${w*.5}C${-w*.32} ${-w/2} ${-w*.32} ${w/2} ${w*.5} ${w/2}H${l}Z" fill="#c8f531" stroke="#0f110a" stroke-width="4"/><path d="M${w*.62} ${-w*.3}C${w*.02} ${-w*.34} ${w*.02} ${w*.34} ${w*.62} ${w*.3}Z" fill="#0f110a" stroke="#0f110a" stroke-width="2"/><path d="M${l*.62} ${-w*.34}Q${l*.58} 0 ${l*.62} ${w*.34}" stroke="#0f110a" stroke-width="2.500" fill="none"/></g>`;
$('#cv').innerHTML=`<defs>
<pattern id="dot" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx="4.500" cy="4.500" r="2.700" fill="#0f110a"/></pattern>
<pattern id="lt" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx="3.500" cy="3.500" r="1.700" fill="#0f110a"/></pattern><pattern id="dk" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx="3.500" cy="3.500" r="2.500" fill="#0f110a"/></pattern>
<linearGradient id="fade" x1="0" y1="1" x2=".5" y2="0"><stop stop-color="#fff"/><stop offset=".6" stop-color="#fff" stop-opacity="0"/></linearGradient><mask id="mf"><rect width="900" height="1240" fill="url(#fade)"/></mask>
<linearGradient id="fs" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#fff"/><stop offset=".34" stop-color="#fff" stop-opacity="0"/><stop offset=".74" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff"/></linearGradient><mask id="ms"><rect x="150" y="560" width="300" height="420" fill="url(#fs)"/></mask>
<linearGradient id="hf" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#fff"/><stop offset=".62" stop-color="#fff" stop-opacity="0"/></linearGradient><mask id="hs"><path d="M80 480H516V916H80Z" fill="url(#hf)"/></mask><clipPath id="in"><path d="M86 486H510V910H86Z"/></clipPath>
<filter id="gr" x="0" y="0" width="1" height="1"><feTurbulence type="fractalNoise" baseFrequency=".55" numOctaves="3" seed="4"/><feColorMatrix values="0 0 0 0 .784 0 0 0 0 .961 0 0 0 0 .192 9 0 0 0 -5.900"/></filter></defs>
<g class="ink"><rect width="900" height="1240" fill="#c8f531"/><rect width="900" height="1240" fill="url(#dot)" mask="url(#mf)" opacity=".5"/>
<path d="M0 0H900V62H0Z" fill="#0f110a"/>${T(36,42,24,'공포영화만 다루는 잡지','p g')}${T(450,42,24,'창간호','p g','text-anchor="middle"')}${T(864,42,24,'값 켜 둔 불 하나','p g','text-anchor="end"')}</g>
<g class="ink"><path d="${JEO}" fill="#0f110a"/>${REST.map((d,i)=>`<path transform="translate(690 ${84+i*224})" d="${d}" fill="#0f110a" fill-rule="evenodd"/>`).join('')}</g>
<g id="deep"><path d="M80 480H516V916H80Z" fill="#c8f531"/><path d="M80 480H516V916H80Z" fill="url(#dk)" mask="url(#hs)"/><g class="page"><path d="M80 480H516V916H80Z" fill="#c8f531"/>${T(298,640,86,'들어와도','b s','text-anchor="middle"')}${T(298,740,86,'된다','b s','text-anchor="middle"')}</g></g>
<g class="ink"><path d="${MI}" fill="#0f110a" fill-rule="evenodd"/><path d="M86 486H510V910" fill="none" stroke="#0f110a" stroke-width="5"/>${T(298,473,34,'[오늘 밤 네 방에]서 볼 수 [있다]','p b w','text-anchor="middle"')}${T(298,948,36,'[불을 끄]고 읽[지 마시오]','p b w','text-anchor="middle"')}</g>
<g class="ink">${V(630,76,64,'아직 [이쪽으로] 못 건너[온다]','b')}
<path d="M0 1188H900V1240H0Z" fill="#0f110a"/>${T(450,1224,28,'독자 시험, 당신은 불을 몇 개 켜야 합니까','p g','text-anchor="middle"')}
${T(30,1054,102,'[혼자가 아니]면','b')}${T(30,1170,133,'볼 수 없[다]','b')}
<g transform="translate(764 1072) rotate(-9)"><path d="M${burst}Z" fill="#0f110a"/>${T(0,-34,30,'별책부록','p g','text-anchor="middle"')}${T(0,18,50,'공포지도','p b','text-anchor="middle"')}${T(0,56,25,'영화 서른두 편','p g','text-anchor="middle"')}</g></g>
<g clip-path="url(#in)" id="clip"><g id="face"><path d="M298 540C410 540 450 640 456 740C462 830 480 900 510 1000H86C116 900 134 830 140 740C146 640 186 540 298 540Z" fill="#0f110a"/><path d="M272 556C250 630 230 690 232 762C234 840 256 900 262 1000H350C358 910 382 850 380 766C378 690 352 620 326 556Z" fill="#c8f531"/><path d="M272 556C250 630 230 690 232 762C234 840 256 900 262 1000H350C358 910 382 850 380 766C378 690 352 620 326 556Z" fill="url(#lt)"/><path d="M326 556C352 620 378 690 380 766C382 850 358 910 350 1000H262C330 940 352 860 350 800C350 700 330 640 300 556Z" fill="url(#dk)" opacity=".85"/>
<path d="M236 746C250 706 280 688 308 690C340 692 364 714 376 742C358 778 336 794 306 794C276 794 252 776 236 746Z" fill="#c8f531" stroke="#0f110a" stroke-width="5"/><path d="M242 746Q256 744 268 748M250 760Q262 756 274 758M248 732Q260 734 270 738M370 742Q356 740 344 744M362 760Q350 754 340 756M360 726Q350 730 342 734M290 790Q292 778 298 770M326 788Q322 778 316 770" stroke="#0f110a" stroke-width="2" fill="none"/>
<g id="pup"><circle cx="306" cy="743" r="20" fill="#0f110a"/><circle cx="306" cy="743" r="5" fill="#c8f531"/></g>
<path d="M232 750C246 700 278 680 308 682C342 684 368 708 380 742C360 712 338 700 308 700C278 700 254 716 232 750Z" fill="#0f110a"/><path d="M242 700C262 670 290 660 314 662C338 664 356 676 368 694M250 794C272 818 336 820 362 790M262 818C284 834 326 836 348 814" stroke="#0f110a" stroke-width="3.500" fill="none"/>
<path d="M290 540C262 640 240 700 226 1000H190C180 800 220 640 290 540ZM312 540C362 630 390 700 384 780C380 860 362 920 358 1000H420C430 800 390 620 312 540ZM298 540C280 620 268 690 270 800C260 700 270 610 298 540ZM304 540C322 610 346 690 340 860C352 700 336 610 304 540Z" fill="#0f110a"/></g></g>
<g id="hands">${[0,1,2,3].map(i=>finger(48+[10,0,3,16][i],690+i*42,74-[10,0,3,16][i],36,1)+finger(548-[12,2,0,14][i],700+i*42,74-[12,2,0,14][i],36,-1)).join('')}</g>
<rect class="ink" width="900" height="1240" filter="url(#gr)" opacity=".62" style="pointer-events:none"/>`;

let jumped=false,dark=false;
const mag=$('#mag'),room=$('#room');
function jump(done){if(jumped||dark)return done&&done();jumped=true;
  if(still.matches){room.classList.add('gone');return done&&done()}
  room.classList.add('jump');setTimeout(()=>{room.classList.remove('jump');room.classList.add('gone');done&&done()},620)}
function light(){dark=!dark;room.classList.toggle('dark',dark);$('#cord').setAttribute('aria-pressed',dark);$('#cord span').textContent=dark?'불 켜기':'불 끄기';
  $('#say').textContent=dark?'불이 꺼지고 글자 몇 개만 남았습니다. 이쪽으로 온다. 오늘 밤 네 방에 있다. 불을 끄지 마시오. 혼자가 아니다.':'불이 켜졌습니다.'}
function enter(){jump(()=>{room.classList.add('enter');setTimeout(()=>{room.hidden=true;$('#inside').hidden=false;$('#inside h2').focus()},still.matches?0:640)})}
$('#cord').onclick=light;$('#hole').onclick=()=>dark?light():enter();
$('#back').onclick=()=>{$('#inside').hidden=true;room.hidden=false;room.classList.remove('enter');$('#hole').focus()};
const born=performance.now();
addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;const r=$('#hole').getBoundingClientRect(),x=e.clientX-r.x-r.width/2,y=e.clientY-r.y-r.height/2,d=Math.hypot(x,y);
  $('#pup').setAttribute('transform',`translate(${(x/d*9||0).toFixed(1)} ${(y/d*7||0).toFixed(1)})`);
  if(d<r.width*.34&&performance.now()-born>1500)jump()});
