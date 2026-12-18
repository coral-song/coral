/* 텍스트·줄바꿈 편집기: 주소 끝에 ?edit 를 붙이면 켜집니다. 방문자에게는 보이지 않습니다. */
(()=>{
const q=new URLSearchParams(location.search);
if(q.has('edit'))sessionStorage.setItem('pf-edit','1');
if(q.has('noedit'))sessionStorage.removeItem('pf-edit');
if(!sessionStorage.getItem('pf-edit'))return;
const SEL='h1,h2,h3,h4,h5,p,li,figcaption,dt,dd,blockquote,strong,em,small,span,label,td,th,a';
const BLOCK='h1,h2,h3,h4,h5,p,li,figcaption,dt,dd,blockquote,td,th';
const KEY='pf-edits:'+location.pathname;
const css=`#pfEd{position:fixed;right:16px;bottom:16px;z-index:99999;display:flex;gap:6px;align-items:center;background:#111;color:#eee;padding:8px;border-radius:8px;box-shadow:0 6px 20px #0006;font:600 14px system-ui,sans-serif}
#pfEd button{font:inherit;border:0;border-radius:4px;padding:8px 12px;background:#F0B53C;color:#111;cursor:pointer;min-height:36px}
#pfEd button[hidden]{display:none}#pfEd .on{background:#C8362B;color:#fff}
#pfEdMsg{font-weight:400;font-size:12px;max-width:240px;color:#ccc}
body.pf-editing [data-pfe]{outline:1.5px dashed #C8362B99;outline-offset:2px;cursor:text}
body.pf-editing [data-pfe]:focus{outline:2px solid #C8362B}
@media print{#pfEd{display:none!important}}`;
const init=()=>{
 const st=document.createElement('style');st.textContent=css;st.dataset.pfEditor='';document.head.appendChild(st);
 const bar=document.createElement('div');bar.id='pfEd';bar.dataset.pfEditor='';
 bar.innerHTML='<button type="button" id="pfT">✎ 편집</button><button type="button" id="pfS" hidden>HTML 내려받기</button><button type="button" id="pfR" hidden>되돌리기</button><button type="button" id="pfX" title="편집기 숨기기">✕</button><span id="pfEdMsg" aria-live="polite"></span>';
 document.body.appendChild(bar);
 const msg=t=>{const m=document.getElementById('pfEdMsg');m.textContent=t;clearTimeout(msg.t);msg.t=setTimeout(()=>m.textContent='',5000)};
 // 텍스트를 직접 담은 요소만 편집 대상으로
 const own=el=>[...el.childNodes].some(n=>n.nodeType===3&&n.textContent.trim());
 const pick=()=>{const all=[...document.body.querySelectorAll(SEL)].filter(el=>!el.closest('[data-pf-editor],script,style,svg,nav,button')&&own(el));
  return all.filter(el=>{const b=el.closest(BLOCK);if(b&&b!==el&&all.includes(b))return false;const p=el.parentElement.closest(SEL);return !(p&&all.includes(p)&&p.matches(BLOCK))})};
 let list=[],orig=[];
 const saved=()=>{try{return JSON.parse(localStorage.getItem(KEY)||'{}')}catch(e){return{}}};
 const save=()=>{const o={};list.forEach((el,i)=>{if(el.innerHTML!==orig[i])o[orig[i]]=el.innerHTML});localStorage.setItem(KEY,JSON.stringify(o))};
 const on=v=>{document.body.classList.toggle('pf-editing',v);const t=document.getElementById('pfT');t.classList.toggle('on',v);t.textContent=v?'✓ 편집 끝':'✎ 편집';['pfS','pfR'].forEach(id=>document.getElementById(id).hidden=!v);
  if(v){list=pick();orig=list.map(el=>el.dataset.pfo??(el.dataset.pfo=el.innerHTML));const s=saved();list.forEach(el=>{const k=el.dataset.pfo;if(s[k]!=null)el.innerHTML=s[k];el.setAttribute('contenteditable','true');el.setAttribute('data-pfe','')});msg('글자를 눌러 고치세요. Enter는 줄바꿈, 링크는 Ctrl+클릭으로 열려요.')}
  else list.forEach(el=>{el.removeAttribute('contenteditable');el.removeAttribute('data-pfe')})};
 document.getElementById('pfT').onclick=()=>on(!document.body.classList.contains('pf-editing'));
 document.getElementById('pfX').onclick=()=>{sessionStorage.removeItem('pf-edit');on(false);bar.remove()};
 document.addEventListener('keydown',e=>{if(!e.target.closest||!e.target.closest('[data-pfe]'))return;if(e.key==='Enter'){e.preventDefault();document.execCommand('insertLineBreak')}},true);
 document.addEventListener('input',e=>{if(e.target.closest&&e.target.closest('[data-pfe]'))save()},true);
 document.addEventListener('paste',e=>{if(!e.target.closest||!e.target.closest('[data-pfe]'))return;e.preventDefault();document.execCommand('insertText',false,e.clipboardData.getData('text'))},true);
 document.addEventListener('click',e=>{if(document.body.classList.contains('pf-editing')&&e.target.closest('[data-pfe]')&&e.target.closest('a')&&!(e.ctrlKey||e.metaKey))e.preventDefault()},true);
 // 원본 HTML을 다시 받아 바뀐 글자만 바꿔 넣어 내려받기 (스크립트가 바꾼 화면 상태는 섞이지 않음)
 document.getElementById('pfS').onclick=async()=>{
  try{const src=await (await fetch(location.pathname,{cache:'no-store'})).text();
   const doc=new DOMParser().parseFromString(src,'text/html');const used=new Set();let n=0,miss=0;
   list.forEach((el,i)=>{if(el.innerHTML===orig[i])return;const cand=[...doc.body.querySelectorAll(el.tagName)].find(x=>!used.has(x)&&x.innerHTML.trim()===orig[i].trim());if(cand){used.add(cand);cand.innerHTML=el.innerHTML.replace(/\s*contenteditable="true"/g,'').replace(/\s*data-pfe=""/g,'').replace(/\s*data-pfo="[^"]*"/g,'');n++}else miss++});
   let out=src;const head=src.match(/^[\s\S]*?<body[^>]*>/i),tail=src.match(/<\/body>[\s\S]*$/i);
   if(head&&tail)out=head[0]+doc.body.innerHTML+tail[0];
   const name=(location.pathname.split('/').pop()||'index.html');
   const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([out],{type:'text/html'}));a.download=name;document.body.appendChild(a);a.click();a.remove();
   msg(`${name} 내려받기 완료 (${n}곳 수정${miss?`, ${miss}곳은 찾지 못함`:''}). 이 파일을 올려 주세요.`)}
  catch(e){msg('원본을 불러오지 못했어요. 사이트 주소에서 다시 시도해 주세요.')}};
 document.getElementById('pfR').onclick=()=>{if(confirm('이 페이지에서 고친 내용을 모두 되돌릴까요?')){list.forEach((el,i)=>el.innerHTML=orig[i]);localStorage.removeItem(KEY);msg('되돌렸어요.')}};
};
document.readyState==='loading'?document.addEventListener('DOMContentLoaded',init):init();
})();
