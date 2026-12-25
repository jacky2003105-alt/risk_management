/* 風險管理講義：公式、目錄、名詞與式子預覽、Concept Check、互動圖、解答開關 */
document.addEventListener('DOMContentLoaded',()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
window.mathErrors=[];
const tex=e=>renderMathInElement(e,{delimiters:[{left:'\\[',right:'\\]',display:true},{left:'$',right:'$',display:false}],throwOnError:false,errorCallback:(m,x)=>window.mathErrors.push(m),strict:'ignore'});
tex(document.body);
/* 推導：寬度不夠時，理由改放在算式下方 */
const D=$$('.deriv');
function fit(){D.forEach(d=>d.classList.remove('stack'));const w=D.map(d=>{let l=0,r=0;for(const c of d.children){const m=c.className==='dl'||c.className==='dr'?c.scrollWidth:0;if(c.className==='dl')l=Math.max(l,m);else if(c.className==='dr')r=Math.max(r,m)}return l+r+200>d.clientWidth});D.forEach((d,i)=>d.classList.toggle('stack',w[i]));
/* 稍微超寬的算式先縮小（最多到 72%），再寬才左右捲動 */
const Z=$$('main .eqb,.deriv');Z.forEach(e=>e.style.fontSize='');const r=Z.map(e=>e.scrollWidth>e.clientWidth+1?e.clientWidth/e.scrollWidth:1);Z.forEach((e,i)=>{if(r[i]<1)e.style.fontSize=Math.max(.72,r[i]*.98)*100+'%'})}
fit();let rt;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(fit,150)});
/* 目錄：平常收起，內容全版面；打開後每一節可以再展開小節 */
const sel=$('#jump'),panel=$('#side'),mb=$('#menu'),tis=$$('.ti'),side=$$('.tl a'),subs=$$('.ts a'),wide=matchMedia('(min-width:1180px)');
const exp=(t,o)=>{$('.ts',t).hidden=!o;$('button',t).setAttribute('aria-expanded',String(o))};
/* 開關目錄會改變欄寬：記住畫面最上方的段落，重排後放回原位 */
const hold=f=>{const e=$$('main .unit>*').find(x=>x.getBoundingClientRect().top>=60),y=e?e.getBoundingClientRect().top:0,R=document.documentElement;R.style.overflowAnchor='none';const w=main.clientWidth;f();if(main.clientWidth!==w)fit();if(e&&scrollY>200)scrollBy({top:e.getBoundingClientRect().top-y,behavior:'instant'});setTimeout(()=>R.style.overflowAnchor='',120)},main=$('main');
const toc=(o,foc)=>{hold(()=>{panel.hidden=!o;document.body.classList.toggle('toc',o)});mb.setAttribute('aria-expanded',String(o));try{localStorage.setItem('notes:toc',o?'1':'0')}catch(e){}if(o){spy();const c=$('.tl a[aria-current]');if(c)panel.scrollTop=c.closest('.ti').offsetTop-90;if(foc)$('#mclose').focus({preventScroll:true})}else if(foc)mb.focus({preventScroll:true})};
mb.onclick=()=>toc(panel.hidden,true);$('#mclose').onclick=()=>toc(false,true);
panel.onclick=e=>{const b=e.target.closest('.tl button');if(b){const t=b.closest('.ti');exp(t,$('.ts',t).hidden);return}if(e.target.closest('a')&&!wide.matches)toc(false)};
document.addEventListener('click',e=>{if(!panel.hidden&&!wide.matches&&!e.target.closest('#side,#menu'))toc(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden&&!$('.termpop'))toc(false,true)});
const units=$$('.unit'),heads=$$('main h3[id]');let tick=0,cu='',ch='';
const mark=(id,h)=>{if(id!==cu||(!panel.hidden&&!$('.ts:not([hidden])'))){cu=id;if([...sel.options].some(o=>o.value===id))sel.value=id;tis.forEach(t=>{const on=t.dataset.s===id||(t.dataset.s==='references'&&/^ref/.test(id)),a=$('.tl a',t);on?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current');if(on)exp(t,true);else if($('.ts',t).dataset.k!=='1')exp(t,false)})}
 if(h!==ch){ch=h;subs.forEach(a=>a.hash==='#'+h?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'))}};
sel.onchange=()=>{if(sel.value==='top'){scrollTo({top:0});return}history.replaceState(null,'','#'+sel.value);$('#'+sel.value)?.scrollIntoView()};
const jumpBy=d=>{if(d<0&&sel.value!=='top'){const e=$('#'+sel.value);if(e&&e.getBoundingClientRect().top<-200){e.scrollIntoView();return}}const n=sel.selectedIndex+d;if(n<0||n>=sel.options.length)return;sel.selectedIndex=n;sel.onchange()};$('#prev').onclick=()=>jumpBy(-1);$('#next').onclick=()=>jumpBy(1);
const ends=()=>{$('#prev').disabled=sel.selectedIndex===0;$('#next').disabled=sel.selectedIndex===sel.options.length-1};
const spy=()=>{tick=0;let c='top',h='';for(const u of units){if(u.getBoundingClientRect().top<140)c=u.id;else break}for(const x of heads){if(x.getBoundingClientRect().top<160)h=x.id;else break}mark(c,h.startsWith(c+'-')?h:c);if(c==='top')sel.value='top';ends()};
addEventListener('scroll',()=>{if(!tick)tick=requestAnimationFrame(spy)},{passive:true});
const go=()=>{if(location.hash)try{document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView()}catch(e){}spy()};
setTimeout(go,60);let moved=false;for(const v of['wheel','touchstart','keydown','mousedown'])addEventListener(v,()=>moved=true,{once:true,passive:true});
if(document.fonts)document.fonts.ready.then(()=>{fit();if(!moved)setTimeout(go,30)});
try{if(wide.matches&&localStorage.getItem('notes:toc')==='1')toc(true)}catch(e){}
/* 參考解答開關 */
const sol=$$('.exans'),b=$('#answers');b.onclick=()=>{const h=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',String(h));b.textContent=h?'顯示參考解答':'隱藏參考解答';sol.forEach(e=>e.classList.toggle('answer-hidden',h))};
/* 名詞與式子：滑過、點按、鍵盤都能打開 */
const defs={};$$('#glossary .gdef').forEach(d=>defs[d.dataset.term]=d);
let pop=null,own=null,pin=false,t1,t2;const can=matchMedia('(hover:hover)').matches;
function close(){clearTimeout(t1);clearTimeout(t2);if(pop){pop.remove();pop=null}if(own)own.removeAttribute('aria-expanded');own=null;pin=false}
function open(el,p){clearTimeout(t2);if(own===el){pin=pin||p;return}close();let h='',wide=false;
 if(el.dataset.term){const s=defs[el.dataset.term];if(!s)return;h=s.innerHTML}
 else if(el.dataset.eq){const s=document.getElementById('eq-'+el.dataset.eq);if(!s)return;h=$('.eqb',s).outerHTML+`<p class="gsrc">式 ${$('.eqn',s).textContent}，在${s.closest('.unit').id==='references'?'':'第 '+ +s.closest('.unit').id.slice(1)+' 節'}</p>`;wide=true}
 else{const s=document.getElementById(el.dataset.sec);if(!s)return;h=`<p class="gterm">${$('.un',s).textContent}　${$('h2',s).lastChild.textContent}</p><div class="jhq">${jumpPreview(el)||'<p>'+($('.lead',s)?.innerHTML||'')+'</p>'}</div>`}
 pop=document.createElement('div');pop.className='termpop'+(wide?' wide':'');pop.setAttribute('role','dialog');pop.innerHTML=h+(wide?'':'<button type="button" class="termclose" aria-label="關閉">×</button>');document.body.appendChild(pop);own=el;pin=p;el.setAttribute('aria-expanded','true');
 const r=el.getBoundingClientRect(),W=Math.min(wide?640:440,innerWidth-24);pop.style.width=wide?'max-content':W+'px';pop.style.maxWidth=W+'px';const w=pop.offsetWidth;
 pop.style.left=Math.max(scrollX+12,Math.min(r.left+scrollX+r.width/2-w/2,scrollX+innerWidth-w-12))+'px';const up=innerHeight-r.bottom<pop.offsetHeight+20&&r.top>pop.offsetHeight+20;pop.style.top=(up?r.top+scrollY-pop.offsetHeight-8:r.bottom+scrollY+8)+'px';
 pop.onmouseenter=()=>clearTimeout(t2);pop.onmouseleave=()=>{if(!pin)t2=setTimeout(close,220)}}
const HOT='button.term,a.eqref,a.xref[data-sec]';
if(can){document.addEventListener('mouseover',e=>{const h=e.target.closest(HOT);if(h&&!h.closest('.termpop')){clearTimeout(t2);clearTimeout(t1);t1=setTimeout(()=>{if(!pin)open(h,false)},140)}});
document.addEventListener('mouseout',e=>{const h=e.target.closest(HOT);if(h){clearTimeout(t1);if(!pin)t2=setTimeout(close,260)}})}
/* 互連：跳過去之後可以回來 */
document.addEventListener('click',e=>{const t=e.target.closest('button.term');
 if(t){e.preventDefault();if(own===t&&pin)close();else open(t,true);return}
 if(e.target.closest('.termclose')){const o=own;close();o&&o.focus();return}
 const a=e.target.closest('main a[href^="#"],.termpop a[href^="#"],#side a');
 if(a){const o=own&&a.closest('.termpop')?own:null;jumpTo(a,o,e);close();return}
 if(pop&&!e.target.closest('.termpop'))close()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});
/* Concept Check：作答紀錄只存在這個瀏覽器 */
const KEY='risk:cc';let A={};try{A=JSON.parse(localStorage.getItem(KEY)||'{}')}catch(e){}
const keep=()=>{try{localStorage.setItem(KEY,JSON.stringify(A))}catch(e){}};
const Q=$$('.ccq');
const done=()=>side.forEach(a=>{const s=a.hash.slice(1),q=Q.filter(x=>x.dataset.q.startsWith(s+'-'));a.classList.toggle('done',q.length>0&&q.every(x=>{const bs=$$('.cco button',x);return A[x.dataset.q]!=null&&bs[A[x.dataset.q]]?.dataset.ok==='1'}))});
Q.forEach(q=>{const bs=$$('.cco button',q),ws=$$('.ccw',q),r=document.createElement('button');r.type='button';r.className='ccr';r.textContent='再作答一次';r.hidden=true;q.append(r);
 const show=k=>{bs.forEach((x,i)=>{x.disabled=true;x.classList.toggle('ok',x.dataset.ok==='1');x.classList.toggle('no',i===k&&x.dataset.ok!=='1');ws[i].hidden=false});r.hidden=false};
 bs.forEach((x,i)=>{if(x.dataset.ok==='1')x.classList.add('pok');x.onclick=()=>{A[q.dataset.q]=i;keep();show(i);done()}});
 r.onclick=()=>{delete A[q.dataset.q];keep();done();bs.forEach((x,i)=>{x.disabled=false;x.classList.remove('ok','no');ws[i].hidden=true});r.hidden=true;bs[0].focus()};
 if(A[q.dataset.q]!=null&&bs[A[q.dataset.q]])show(A[q.dataset.q])});done();
/* 互動圖 */
const NS=v=>v.toFixed(2),C1='var(--sea)',C2='var(--rust)',M='var(--mute)';
function chart(x0,x1,y0,y1,xt,yt,xl,yl){const X=x=>64+(x-x0)/(x1-x0)*548,Y=y=>290-(y-y0)/(y1-y0)*250;return{X,Y,
 base:yt.map(v=>`<path d="M64 ${Y(v)}H612" stroke="var(--line)"/><text x="56" y="${Y(v)+5}" text-anchor="end" fill="${M}">${v}</text>`).join('')+xt.map(v=>`<text x="${X(v)}" y="316" text-anchor="middle" fill="${M}">${v}</text>`).join('')+`<text x="64" y="22" fill="${M}">${yl}</text><text x="612" y="342" text-anchor="end" fill="${M}">${xl}</text>`,
 line:(f,a,b,c,w=3)=>{let d='',pen='M';for(let i=0;i<=160;i++){const x=a+(b-a)*i/160,y=f(x),e=(y1-y0)*.002;if(y<y0-e||y>y1+e){pen='M';continue}d+=pen+X(x).toFixed(1)+' '+Y(y).toFixed(1);pen='L'}return `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}"/>`},
 dot:(x,y,c)=>`<circle cx="${X(x)}" cy="${Y(y)}" r="6" fill="${c}"/>`,txt:(x,y,s,c,a='start',dx=0,dy=0)=>`<text x="${X(x)+dx}" y="${Y(y)+dy}" fill="${c}" font-weight="700" text-anchor="${a}">${s}</text>`}}
const Zs=(()=>{let s=20261225;const u=()=>{s=(s*48271)%2147483647;return s/2147483647};return Array.from({length:14},()=>Array.from({length:52},()=>Math.sqrt(-2*Math.log(u()))*Math.cos(6.283185*u())))})();
const P={
acf:{cap:'相鄰兩週報酬的相關係數改變時，14 條模擬路徑一年內散開的程度。每週波動固定為 2%，每條線使用同一組亂數。虛線是平方根法則的正負兩個標準差。',lab:v=>`相鄰兩週的相關係數：${(+v).toFixed(2)}`,min:-.6,max:.6,step:.05,val:.4,draw:r=>{let v=52;for(let k=1;k<52;k++)v+=2*(52-k)*Math.pow(r,k);const m=Math.sqrt(v),c=chart(0,52,-80,80,[0,13,26,39,52],[-80,-40,0,40,80],'週數','累積報酬（%）'),q=Math.sqrt(1-r*r);
 return[c.base+Zs.map(z=>{let x=z[0],s=0,d='M'+c.X(0)+' '+c.Y(0);z.forEach((e,i)=>{x=i?r*x+q*e:e;s+=2*x;d+='L'+c.X(i+1).toFixed(1)+' '+c.Y(Math.max(-80,Math.min(80,s))).toFixed(1)});return `<path d="${d}" fill="none" stroke="${C1}" stroke-width="1.6" stroke-opacity=".55"/>`}).join('')+c.line(x=>4*Math.sqrt(x),0,52,C2,2).replace('/>',' stroke-dasharray="6 5"/>')+c.line(x=>-4*Math.sqrt(x),0,52,C2,2).replace('/>',' stroke-dasharray="6 5"/>'),`實際年波動是每週波動的 ${m.toFixed(2)} 倍，平方根法則給的是 ${Math.sqrt(52).toFixed(2)} 倍。${Math.abs(r)<.01?'沒有序列相關時兩者相等。':r>0?`漲跌傾向連在一起，抵銷較少，平方根法則低估 ${((1-7.2111/m)*100).toFixed(0)}%。`:`漲跌傾向互相抵銷，平方根法則高估 ${((7.2111/m-1)*100).toFixed(0)}%。`}`]}},
premium:{cap:'精確的風險溢酬與近似公式 $\\frac12A(w)\\sigma^2$。$u(w)=\\ln w$，期望財富 100.5 萬，各半機率賺或賠同一金額。',lab:v=>`賺賠金額：${v} 萬元`,min:1.5,max:95,step:.5,val:40,draw:s=>{const W=100.5,ex=x=>W-Math.sqrt(W*W-x*x),ap=x=>x*x/(2*W),c=chart(0,100,0,80,[0,25,50,75,100],[0,20,40,60,80],'賺賠金額（萬元）','風險溢酬（萬元）'),e=ex(s),a=ap(s),f=p=>p<1?(p*1e4).toFixed(2)+' 元':p.toFixed(2)+' 萬元';
 return[c.base+c.line(ap,0,97,C2)+c.line(ex,0,97,C1)+c.txt(74,ex(80),'精確值',C1,'end',0,-10)+c.txt(82,ap(80),'近似值',C2,'start',0,34)+`<path d="M${c.X(s)} ${c.Y(e)}V${c.Y(a)}" stroke="var(--ink)" stroke-width="2"/>`+c.dot(s,e,C1)+c.dot(s,a,C2),`精確值 ${f(e)}，近似值 ${f(a)}，近似值低估 ${((1-a/e)*100).toFixed(e<1?2:1)}%。金額越大，捨去的高階項越不能忽略。`]}},
as:{cap:'改變獲利金額時的門檻函數 $h(c)=E[e^{-cX}]-1$。賠的金額固定為 1 元，機率各半。',lab:v=>`獲利金額：${(+v).toFixed(2)} 元`,min:1.05,max:6,step:.05,val:2,draw:g=>{const h=c=>.5*Math.exp(-c*g)+.5*Math.exp(c)-1;let lo=1e-6,hi=1;while(h(lo)>=0)lo/=2;for(let i=0;i<80;i++){const m=(lo+hi)/2;h(m)>0?hi=m:lo=m}const r=(lo+hi)/2,mu=(g-1)/2,v=((g+1)/2)**2,c=chart(0,.8,-.4,.2,[0,.2,.4,.6,.8],[-.4,-.2,0,.2],'風險趨避係數 c（每元）','h(c)');
 return[c.base+`<path d="M64 ${c.Y(0)}H612" stroke="var(--ink)" stroke-width="1.5"/>`+c.line(h,0,.8,C1)+c.dot(r,0,C2)+c.txt(r,0,'c* = '+r.toFixed(3),C2,'start',8,26),`臨界係數 ${r.toFixed(3)}，風險指數 ${(1/r).toFixed(2)} 元。平均 ${mu.toFixed(3)} 元，變異數 ${v.toFixed(2)}，σ²/2μ = ${(v/(2*mu)).toFixed(2)} 元。獲利減少時，正根向零靠近，指數增加。`]}},
hedge:{cap:'避險後的變異數 $V(\\alpha)$。$\\sigma_s=1.5$，$\\sigma_f=2$。',lab:v=>`相關係數 ρ：${(+v).toFixed(2)}`,min:0,max:1,step:.05,val:.8,draw:r=>{const k=r*3,V=a=>2.25-2*a*k+4*a*a,a=k/4,c=chart(0,1.2,0,5,[0,.3,.6,.9,1.2],[0,1,2,3,4,5],'避險比率 α','變異數 V(α)');
 return[c.base+c.line(V,0,1.2,C1)+`<path d="M${c.X(a)} ${c.Y(0)}V${c.Y(V(a))}" stroke="${C2}" stroke-dasharray="5 5" stroke-width="2"/>`+c.dot(a,V(a),C2)+c.txt(a,V(a),'α* = '+a.toFixed(2),C2,'start',10,-12),`最適避險比率 ${a.toFixed(2)}，避險後標準差 ${Math.sqrt(Math.max(0,V(a))).toFixed(2)}，未避險為 1.50。相關係數越高，剩下的波動越小；等於 1 時可以完全去除。`]}}};
$$('.plot').forEach((f,i)=>{const p=P[f.dataset.plot],id='pl'+i;f.insertAdjacentHTML('afterbegin',`<svg viewBox="0 0 640 346" role="img" aria-label="${f.dataset.plot==='acf'?'不同序列相關下的模擬累積報酬路徑':f.dataset.plot==='premium'?'風險溢酬精確值與近似值曲線':f.dataset.plot==='as'?'門檻函數與臨界係數':'避險後變異數曲線'}"></svg><label for="${id}"></label><input id="${id}" type="range" min="${p.min}" max="${p.max}" step="${p.step}" value="${p.val}"><p class="rd" aria-live="polite"></p>`);const c=$('figcaption span',f);c.textContent=p.cap;tex(c);const n=$('input',f),d=()=>{const[a,t]=p.draw(+n.value);$('svg',f).innerHTML=a;$('.rd',f).textContent=t;$('label',f).textContent=p.lab(n.value)};n.oninput=d;d()});
window.notesReady=true;
});

/* 跳轉標示：跳過去標出說明所在的那一句，回來時標出原本讀到的那一句 */
(()=>{const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const SKIP='.hd,.cc,.exbox,.exans,details,[class^=xl]';
const txt=n=>{if(n.nodeType===3)return n.nodeValue.replace(/\s+/g,'');const c=n.cloneNode(true);if(c.classList&&c.classList.contains('katex'))return'◇';$$('.katex',c).forEach(k=>k.replaceWith('◇'));return c.textContent.replace(/\s+/g,'')};
/* 找目標：data-to 是那一句裡的一段字，式子以 ◇ 代替；沒有指定時用該節的導言 */
function find(sec,to,name){const s=document.getElementById(sec);if(!s)return null;
 const B=$$('p,li,td,th,h4,b',s).filter(e=>!e.closest(SKIP)&&!$('p,li',e));let e=null,w=to&&to.replace(/^~/,'').replace(/\s+/g,'');
 if(w)e=B.find(x=>txt(x).includes(w));
 else if(name)e=B.find(x=>x.tagName!=='B'&&$$('strong,b',x).some(b=>b.textContent.includes(name)))||B.find(x=>txt(x).includes(name)&&!x.classList.contains('lead'));
 if(!e)e=$('.lead',s)||$('h2,h3',s);
 const env=e.closest('.envt')&&e.closest('.env');if(env)return{box:env,word:null};
 const tr=e.closest('tr');if(tr)return{box:tr,word:null};
 return{box:e.closest('p,li')||e,word:w||name||null}}
/* 標示：只把那一句包起來，清除時原樣放回 */
let on=[];
function clear(){on.splice(0).forEach(f=>f())}
function paint(box,word,node){
 const whole=box.matches('tr,.env,.eq,h2,h4,.ccq,summary,figcaption');
 box.classList.add(whole?'jh-box':'jh-p');on.push(()=>box.classList.remove('jh-box','jh-p'));if(whole)return box;
 const own=node&&[...box.childNodes].find(n=>n===node||n.contains(node));
 [...box.childNodes].forEach(n=>{if(n.nodeType!==3)return;let i;while((i=n.nodeValue.indexOf('。'))>=0&&i<n.nodeValue.length-1)n=n.splitText(i+1)});
 const G=[[]];[...box.childNodes].forEach(n=>{G[G.length-1].push(n);if(n.nodeType===3&&/。\s*$/.test(n.nodeValue))G.push([])});
 const g=G.find(a=>a.length&&(own?a.includes(own)||a.some(n=>n.contains(node)):word&&a.map(txt).join('').includes(word)))||(G[0].length?[].concat(...G):null);
 if(!g||!g.length)return box;const m=document.createElement('mark');m.className='jh';g[0].before(m);m.append(...g);
 on.push(()=>{if(m.isConnected){m.replaceWith(...m.childNodes)}box.normalize()});return m}
function show(e){const d=e.closest('details');if(d)d.open=true;
 const go=()=>{const r=e.getBoundingClientRect();scrollTo({top:Math.max(0,r.top+scrollY-Math.max(110,(innerHeight-r.height)*.32)),behavior:'instant'})};
 go();requestAnimationFrame(()=>{go();setTimeout(()=>{const t=e.getBoundingClientRect().top;if(t<70||t>innerHeight*.8)go()},160)})}
const place=e=>{const s=e.closest('.sub');if(s){let h=null;for(const x of $$('h4.hd',s))if(x.compareDocumentPosition(e)&4)h=x;return (s.dataset.n==='附錄'?'附錄':`第 ${s.dataset.n} 節`)+(h?'「'+h.textContent.trim()+'」':'')}const u=e.closest('.unit'),n=u&&$('.un',u);if(!n)return'剛才的位置';let h=null;for(const x of $$('h3',u))if(x.compareDocumentPosition(e)&4)h=x;return `第 ${(n.textContent.match(/\d+/)||[''])[0]} 節${h?'「'+h.textContent.trim()+'」':''}`};
const back=$('#back'),from=[];back.innerHTML='<svg viewBox="0 0 20 20" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7.500 4.500 3.500 8.500l4 4M4 8.500h7.500a4.500 4.500 0 0 1 0 9H9"/></svg><span></span>';
const label=()=>{const f=from[from.length-1];back.hidden=!f;if(f)$('span',back).textContent=f.el?'回到'+place(f.el):'回到剛才的位置'};
/* a：被點的連結；src：從說明小卡點進來時，原本滑過的那個詞 */
window.jumpTo=(a,src,ev)=>{const id=decodeURIComponent(a.hash.slice(1)),t=document.getElementById(id);if(!t)return;
 const o=src||a;if(a.closest('#side,.hero-links')){from.push({y:scrollY});clear();label();return}
 ev.preventDefault();from.push({el:o,y:scrollY});clear();
 let r;if(a.matches('.eqref'))r={box:t,word:null};else if(a.closest('.termpop')&&src&&src.dataset.term){const g=$(`#glossary .gdef[data-term="${src.dataset.term}"]`),x=$('a.xref',g);r=find(id,x.dataset.to,$('.gterm',g).textContent.replace(/（.*/,'').trim())}
 else if(t.matches('.unit,.sub'))r=find(id,a.dataset.to);else r={box:t,word:null};
 history.replaceState(null,'','#'+id);show(paint(r.box,r.word));label();a.blur()};
back.onclick=()=>{const f=from.pop();clear();if(f){if(f.el&&f.el.isConnected){const b=f.el.closest('p,li,tr,.ccq,figcaption,h4')||f.el.parentElement;f.el.classList.add('jh-src');on.push(()=>f.el.classList.remove('jh-src'));paint(b,null,f.el);show(f.el);f.el.focus({preventScroll:true})}else scrollTo({top:f.y,behavior:'instant'})}label()};
/* 滑過章節連結時，小卡直接顯示要看的那一段 */
window.jumpPreview=a=>{const r=find(a.dataset.sec,a.dataset.to);if(!r||r.box.matches('tr,h2'))return'';const c=r.box.cloneNode(true);$$('mark.jh',c).forEach(m=>m.replaceWith(...m.childNodes));[c,...$$('[id]',c)].forEach(x=>x.removeAttribute('id'));c.classList.remove('jh-box','jh-p');return c.outerHTML};
window.jumpFind=find;
document.addEventListener('keydown',e=>{if(e.key==='Escape')clear()});
/* 滑桿：填色跟著數值走 */
const fill=r=>r.style.setProperty('--v',((r.value-r.min)/(r.max-r.min)*100)+'%');
const fa=()=>$$('.plot input[type=range]').forEach(fill);fa();addEventListener('load',()=>{fa();setTimeout(fa,400)});document.addEventListener('input',e=>{if(e.target.matches('.plot input[type=range]'))fill(e.target)});
})();
