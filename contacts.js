/* Language contacts on the names map: points by neighbour language, name threads, surnames of origin.
   Data: data/site_contacts.js, written by tools/contacts/build_contact_map.py. Hooks in index.html: CONTACT-* marks. */
(function(){
const C=window.__CONTACT,M=window.AOE_MAP;if(!C||!M)return;
const {svg,root,P,curve,fit,slip,esc}=M,$=s=>document.querySelector(s);
const TT=(en,hy)=>`<span data-lang="en">${en}</span><span data-lang="hy" lang="hy">${hy}</span>`;
const hy=()=>!!(window.AOE&&AOE.lang()==='hy');
const LANG={iranian:['Iranian','Իրանական'],hungarian:['Hungarian','Հունգարերեն'],romanian:['Romanian','Ռումիներեն'],slavic:['Polish, Ukrainian','Լեհերեն, ուկրաիներեն'],turkic:['Turkic','Թյուրքական'],other:['Other','Այլ']};
const IDS=Object.keys(LANG),OTHER_TITLE=['German, Latin, Italian, Arabic','գերմաներեն, լատիներեն, իտալերեն, արաբերեն'];
const VIEW=[18,25,72,51],CARP=[20.5,44.5,28.8,50.4],IRAN=[36,27,58,42.5];
/* Armenian for the coded values; readings and sources stay in the language of the record */
const HY={
'place-name of Iranian origin in Armenian sources':'իրանական ծագման տեղանուն հայկական աղբյուրներում','personal name of Iranian origin':'իրանական ծագման անձնանուն',
'Magyarised surname':'հունգարականացված ազգանուն','Slavic byname or short form':'սլավոնական մականուն կամ կրճատ ձև','Slavic given name or short form':'սլավոնական անձնանուն կամ կրճատ ձև',
'Slavic suffix, patronymic or feminine':'սլավոնական վերջածանց՝ հայրանվան կամ իգական','byname of Turkic origin':'թյուրքական ծագման մականուն','byname: roșcă ‘red’':'մականուն՝ roșcă «շիկահեր»',
'forest named after Armenians':'հայերի անունով անտառ','hydronym named after Armenians':'հայերի անունով ջրանուն','oronym named after Armenians':'հայերի անունով լեռնանուն','settlement named after Armenians':'հայերի անունով բնակավայր',
'name of German origin':'գերմանական ծագման անուն','name of Romanian origin':'ռումինական ծագման անուն','name of Turkic or Persian-Turkic origin':'թյուրքական կամ պարսկա-թյուրքական ծագման անուն','patronymic in -oğlu':'-oğlu վերջածանցով հայրանուն',
'translation into Hungarian':'թարգմանություն հունգարերեն','translation of Աստվածատուր':'«Աստվածատուր» անվան թարգմանություն',
'register or archive of this town':'այս քաղաքի մատյան կամ արխիվ','own location of the place named':'անվանված վայրի սեփական դիրքը','residence at the official name change':'բնակավայրը պաշտոնական անվանափոխության պահին','inscription or colophon at this place':'արձանագրություն կամ հիշատակարան այս վայրում',
'AOE coding, first pass':'ՀԱԷ կոդավորում, առաջին փուլ','Szongott’s etymology':'Սոնգոտի ստուգաբանությունը','asserted':'հաստատված է աղբյուրում','asserted; dated forms after Suciu 1968':'հաստատված է աղբյուրում. թվագրված ձևերը՝ ըստ Suciu 1968','asserted; reading after Iordan 1963':'հաստատված է աղբյուրում. ընթերցումը՝ ըստ Iordan 1963','strong':'հիմնավոր','probable':'հավանական',
'Armenian -եան added to Slavic -ovics':'հայերեն -եան՝ սլավոնական -ovics-ի վրա','Armenian adjective + Mitko':'հայերեն ածական + Միտկո','Armenian form still in use':'հայերեն ձևը դեռ գործածական է','Armenian genitive fused into the surname':'հայերեն սեռականը ձուլված է ազգանվանը','Armenian lineage suffix added':'ավելացված հայերեն տոհմային վերջածանց','Armenian origin name in -ցի':'-ցի վերջածանցով ծագումնանուն','Hungarian origin name in -i':'հունգարերեն -i վերջածանցով ծագումնանուն','Iranian name in Armenian sources':'իրանական անուն հայկական աղբյուրներում','Polish spelling of the Armenian form':'հայերեն ձևի լեհերեն գրություն','Romanian and Hungarian translations side by side':'ռումիներեն և հունգարերեն թարգմանությունները կողք կողքի','Romanian byname':'ռումիներեն մականուն','Slavic -ovics on an Armenian name':'սլավոնական -ovics՝ հայերեն անվան վրա','Slavic patronymic suffix added; Armenian -ցի kept':'ավելացված սլավոնական հայրանվան վերջածանց. հայերեն -ցի-ն պահպանված է','Slavic suffix → Hungarian -fi':'սլավոնական վերջածանց → հունգարերեն -fi','both segments translated':'երկու բաղադրիչն էլ թարգմանված','byname kept in a Polish census':'մականունը պահպանված է լեհական մարդահամարում','three languages in one name':'երեք լեզու մեկ անվան մեջ','official change to a Hungarian surname':'պաշտոնական փոփոխություն՝ հունգարական ազգանվան','official translation of the surname':'ազգանվան պաշտոնական թարգմանություն','origin → lineage name':'ծագումնանուն → տոհմանուն','paired with a Catholic name (conventional equivalence)':'զուգակցված կաթոլիկ անվան հետ (պայմանական համարժեքություն)','patronymic rebuilt with Hungarian -fi':'հայրանունը վերակազմված է հունգարերեն -fi-ով','place name + -ցի':'տեղանուն + -ցի','place of origin + -ցի':'ծագման վայր + -ցի','place of origin in the Armenian ablative':'ծագման վայրը հայերեն բացառականով','place of origin written into the string':'ծագման վայրը գրված է անվանաշարքում','return to an Armenian family name':'վերադարձ հայկական ազգանվան','surname + -եան + place of origin in -ցի':'ազգանուն + -եան + ծագման վայր՝ -ցի-ով','surname beside surname':'ազգանուն ազգանվան կողքին','surname from the new home':'ազգանուն նոր բնակավայրից','translation (Armenian → Romanian)':'թարգմանություն (հայերեն → ռումիներեն)','translation by way of Greek':'թարգմանություն հունարենի միջոցով','translation into German':'թարգմանություն գերմաներեն','translation into Hungarian (-ցի → -i)':'թարգմանություն հունգարերեն (-ցի → -i)','translation into Hungarian; Armenian suffix kept':'թարգմանություն հունգարերեն. հայերեն վերջածանցը պահպանված է','translation into Latin':'թարգմանություն լատիներեն','translation into Slavic':'թարգմանություն սլավոնական լեզվով','translation into Slavic, taken into Hungarian use':'սլավոնական թարգմանություն՝ անցած հունգարական գործածության','two bynames side by side':'երկու մականուն կողք կողքի',
'Armenian historians':'հայ պատմիչներ','Hungarian authorities':'հունգարական իշխանություններ','bearer':'անվանակիր','bearer; Hungarian authorities':'անվանակիր. հունգարական իշխանություններ','census taker':'մարդահամար անցկացնող','community':'համայնք','parish priest':'ծխական քահանա','register':'մատյան',
'Hübschmann 1897; no place recorded':'Hübschmann 1897. վայրը նշված չէ','Szongott’s statement':'Սոնգոտի վկայությունը','Szongott’s statement; disputed':'Սոնգոտի վկայությունը. վիճելի','Szongott’s statement; one of two readings':'Սոնգոտի վկայությունը. երկու ընթերցումից մեկը','edition of the list':'ցուցակի հրատարակություն','read on the page image of the 1895 register':'կարդացված է 1895 թ. մատյանի էջի պատկերից','read on the page image of the 1895 register; Armenian family probable':'կարդացված է 1895 թ. մատյանի էջի պատկերից. ընտանիքի հայ լինելը հավանական է','read on the page image of the 1895 register; confirmed by Szongott, p. 47':'կարդացված է 1895 թ. մատյանի էջի պատկերից. հաստատում է Սոնգոտը, էջ 47','register, in the FKiDOP translation':'մատյան՝ FKiDOP-ի թարգմանությամբ','via Szongott 1898; register not checked':'ըստ Szongott 1898-ի. մատյանը ստուգված չէ',
'undated':'անթվակիր','before 1897':'մինչև 1897'};
const SZ={Arabic:'արաբերեն',German:'գերմաներեն',Hungarian:'հունգարերեն',Italian:'իտալերեն',Latin:'լատիներեն',Persian:'պարսկերեն',Polish:'լեհերեն',Romanian:'ռումիներեն',Tatar:'թաթարերեն',Turkish:'թուրքերեն'};
IDS.length&&Object.entries(SZ).forEach(([k,v])=>HY[`surname; ${k} in Szongott’s language lists`]=`ազգանուն. Սոնգոտի լեզվական ցուցակներում՝ ${v}`);
const T=s=>!s||s==='—'?'':HY[s]?TT(esc(s),HY[s]):esc(s);
const LINK={stated:['link stated in a source','կապը նշված է աղբյուրում'],inferred:['link inferred from the shared name','կապը ենթադրվում է ընդհանուր անունից'],'same name':['same name, no family link claimed','նույն անունը, ընտանեկան կապ չի պնդվում']};
const DASH={stated:null,inferred:'5 5','same name':'1 5'};
const place=k=>C.places.find(p=>p.k===k),pname=(k)=>{const a=C.at[k]||place(k);return a?TT(esc(a.n),esc(a.hy||a.n)):esc(k)};
const ll=k=>(C.at[k]||place(k)||{}).ll;
const S={langs:new Set(),threads:false,orig:false,thread:null,k:1,sel:null,saved:null};
const box=id=>$('#c-'+id);

/* ---------- drawing ---------- */
const g=root.append('g').attr('id','contact-layer'),gO=g.append('g'),gT=g.append('g'),gM=g.append('g'),gL=g.append('g');
const arc=d3.arc().innerRadius(0);
const size=n=>5+1.5*Math.log(n);
let marks=[];
function draw(){
 gO.selectAll('*').remove();gT.selectAll('*').remove();gM.selectAll('*').remove();gL.selectAll('*').remove();marks=[];
 if(S.orig)C.origins.forEach(o=>{const a=ll(o.a),b=ll(o.b);if(!a||!b)return;
  gO.append('path').attr('class','arc c-orig').attr('d',curve(a,b,.1)).attr('stroke-dasharray',DASH[o.k]).append('title').text(`${o.n}: ${o.a} – ${o.b}`)});
 const seen={};
 if(S.threads)C.threads.forEach(t=>{const by=Object.fromEntries(t.nodes.map(n=>[n.node_id,n])),dim=S.thread&&S.thread!==t.id;
  t.links.forEach(([x,y,k])=>{const a=by[x],b=by[y];if(!a||!b||!a.place_key||!b.place_key||a.place_key===b.place_key)return;
   const key=[a.place_key,b.place_key].sort().join('|'),i=seen[key]=(seen[key]||0)+1,d=curve(ll(a.place_key),ll(b.place_key),.1+.07*i);
   gT.append('path').attr('class','arc c-thread'+(dim?' dim':'')).attr('d',d).attr('stroke-dasharray',DASH[k]).attr('stroke-width',S.thread===t.id?3:1.8);
   gT.append('path').attr('class','c-hit').attr('d',d).on('click',()=>showThread(t.id)).append('title').text(hy()?t.hy:t.en)})});
 const use={};
 C.places.forEach(p=>{const L=IDS.filter(l=>S.langs.has(l)&&p.s[l]);if(L.length)use[p.k]={k:p.k,p,L,n:d3.sum(L,l=>p.s[l].length)}});
 const onThread=new Set();if(S.threads)C.threads.forEach(t=>t.nodes.forEach(n=>{if(n.place_key){if(!S.thread||S.thread===t.id)onThread.add(n.place_key);if(!use[n.place_key])use[n.place_key]={k:n.place_key,L:[],n:0}}}));
 if(S.orig)C.origins.forEach(o=>[o.a,o.b].forEach(k=>{if(ll(k)&&!use[k])use[k]={k,L:[],n:0}}));
 marks=Object.values(use).map(u=>{const [x,y]=P(ll(u.k)),q=C.at[u.k]||u.p;return Object.assign(u,{x,y,r:u.n?size(u.n):4,en:q.n,hy:q.hy||q.n,th:onThread.has(u.k)})}).sort((a,b)=>b.n-a.n);
 const m=gM.selectAll('g').data(marks,d=>d.k).join('g').attr('class','c-mk').attr('tabindex',0).attr('role','button').attr('aria-label',label)
  .on('click',(e,d)=>showPlace(d.k)).on('keydown',(e,d)=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();showPlace(d.k)}});
 m.append('circle').attr('class','ring').attr('r',d=>d.r+1);
 m.each(function(d){const e=d3.select(this),w=2*Math.PI/d.L.length;d.L.length===1?e.append('circle').attr('r',d.r).attr('fill',`var(--c-${d.L[0]})`):d.L.forEach((l,i)=>e.append('path').attr('d',arc({startAngle:i*w,endAngle:(i+1)*w,outerRadius:d.r})).attr('class','slice').attr('fill',`var(--c-${l})`))});
 m.append('circle').attr('class','edge').attr('r',d=>d.r+1);
 m.append('title').text(label);
 gL.selectAll('text').data(marks,d=>d.k).join('text').attr('class','lbl').attr('text-anchor','middle').attr('x',d=>d.x).attr('y',d=>d.y).text(short);
 place_();mark();
}
const label=d=>(hy()?d.hy:d.en)+(d.n?` · ${d.n} ${hy()?'անուն':d.n===1?'name':'names'}`:'');
/* The map shows the first form of the label; the record slip shows both */
const short=d=>(hy()?d.hy:d.en).replace(/ \(.*\)/,'');
function place_(){const k=S.k;
 gM.selectAll('g.c-mk').attr('transform',d=>`translate(${d.x},${d.y}) scale(${1/k})`);
 const t=d3.zoomTransform(svg.node()),taken=marks.map(d=>[t.applyX(d.x)-d.r,t.applyY(d.y)-d.r,t.applyX(d.x)+d.r,t.applyY(d.y)+d.r,d.k]);
 const order=marks.slice().sort((a,b)=>(b.k===S.sel)-(a.k===S.sel)||(S.thread?b.th-a.th:0)||b.n-a.n),show={};
 order.forEach(d=>{const w=short(d).length*3.5+3,x=t.applyX(d.x),y=t.applyY(d.y);
  if(x<0||x>1000||y<0||y>625)return;
  for(const dy of [-d.r-5,d.r+13]){const b=[x-w,y+dy-10,x+w,y+dy+3];
   if(taken.every(q=>q[4]===d.k||b[2]<q[0]||b[0]>q[2]||b[3]<q[1]||b[1]>q[3])){taken.push(b);show[d.k]=dy;return}}});
 gL.selectAll('text').style('font-size',12/k+'px').style('stroke-width',3/k+'px').attr('dy',d=>(show[d.k]||0)/k).style('display',d=>d.k in show?null:'none')}
function mark(){gM.selectAll('g.c-mk').classed('sel',d=>d.k===S.sel).classed('on',d=>!!S.thread&&d.th).classed('dim',d=>!!S.thread&&!d.th)}
let raf=0;
window.AOE_CONTACT={rescale(k){S.k=k;if(!raf)raf=requestAnimationFrame(()=>{raf=0;place_()})}};

/* ---------- record slips ---------- */
const sw=l=>`<span class="sw" style="background:var(--c-${l})"></span>`;
const count=l=>d3.sum(C.places,p=>(p.s[l]||[]).length),nPl=l=>C.places.filter(p=>p.s[l]).length;
const note=h=>`<p class="c-note">${h}</p>`;
const back=()=>`<button class="back" data-all>← ${TT('all language contacts','բոլոր լեզվական շփումները')}</button>`;
function wire(){slip.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>showThread(b.dataset.t));slip.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>showPlace(b.dataset.k));
 const a=slip.querySelector('[data-all]');if(a)a.onclick=()=>overview();slip.scrollTop=0}
const threadRow=t=>`<li><button data-t="${t.id}"><span>${TT(esc(t.en),esc(t.hy))}</span><span class="sub num">${t.nodes.length}</span></button></li>`;
function overview(){S.thread=null;S.sel=null;draw();
 const un=d3.sum(Object.values(C.unmapped));
 slip.innerHTML=`<p class="eyebrow">${TT('Language contacts','Լեզվական շփումներ')}</p><h3>${TT('Where neighbouring languages show in names','Որտեղ են հարևան լեզուները երևում անուններում')}</h3>
 <p style="font-size:14px">${TT(`${C.n.toLocaleString('en')} name records at ${C.places.length} places carry the mark of another language: a borrowed name, a suffix, a byname or a translation. A name is on the map only when a source ties it to a place.`,`${C.places.length} վայրի ${C.n.toLocaleString('en')} անվանագրառում կրում է մեկ այլ լեզվի հետքը՝ փոխառյալ անուն, վերջածանց, մականուն կամ թարգմանություն։ Անունը քարտեզին է միայն այն դեպքում, երբ աղբյուրն այն կապում է որևէ վայրի հետ։`)}</p>
 <table class="c-tab"><thead><tr><th>${TT('Language','Լեզու')}</th><th class="n">${TT('Names','Անուն')}</th><th class="n">${TT('Places','Վայր')}</th><th class="n">${TT('Not mapped','Քարտեզից դուրս')}</th></tr></thead><tbody>${IDS.map(l=>`<tr><td>${sw(l)} ${TT(...LANG[l])}</td><td class="n">${count(l)}</td><td class="n">${nPl(l)}</td><td class="n">${C.unmapped[l]||0}</td></tr>`).join('')}</tbody></table>
 <p class="c-zoom"><button class="btn" data-z="v">${TT('Whole area','Ամբողջ տարածքը')}</button> <button class="btn" data-z="c">${TT('Carpathians','Կարպատներ')}</button> <button class="btn" data-z="i">${TT('Armenia and Iran','Հայաստան և Իրան')}</button></p>
 <p class="eyebrow">${TT('Name threads','Անվան թելեր')} · ${C.threads.length}</p><p style="font-size:13.5px;margin:2px 0">${TT('A thread joins places only where the records share a name or a source states the link.','Թելը վայրեր է միացնում միայն այնտեղ, որտեղ գրառումներն ունեն ընդհանուր անուն կամ աղբյուրը նշում է կապը։')}</p>${key()}
 <ul class="list">${C.threads.map(threadRow).join('')}</ul>
 ${note(TT(`${un} further names have no place in their source and stay in a separate list with the reason. Calendar names common to many peoples are not counted as contact. Colour shows the languages present at a place; the size of the point grows with the number of names.`,`Եվս ${un} անուն աղբյուրում վայր չունի և մնում է առանձին ցուցակում՝ պատճառի նշումով։ Շատ ժողովուրդների ընդհանուր տոմարային անունները շփում չեն համարվել։ Գույնը ցույց է տալիս վայրում առկա լեզուները, կետի չափը մեծանում է անունների թվի հետ։`))}
 ${note(TT(`“Other” covers ${OTHER_TITLE[0]}. Polish and Ukrainian forms cannot be told apart in the coding of the registers. English contact in India is shown by the bilingual stones.`,`«Այլ» խումբն ընդգրկում է՝ ${OTHER_TITLE[1]}։ Մատյանների կոդավորման մեջ լեհերեն և ուկրաիներեն ձևերը հնարավոր չէ տարանջատել։ Անգլերենի հետ շփումը Հնդկաստանում ցույց են տալիս երկլեզու քարերը։`))}
 <p class="c-note">CSV: <a href="data/contact/contact_map_points.csv" download>${TT('points','կետեր')}</a> · <a href="data/contact/contact_map_threads.csv" download>${TT('threads','թելեր')}</a> · <a href="data/contact/contact_map_unmapped.csv" download>${TT('not mapped','քարտեզից դուրս')}</a></p>`;
 const Z={v:VIEW,c:CARP,i:IRAN};slip.querySelectorAll('[data-z]').forEach(b=>b.onclick=()=>fit(Z[b.dataset.z],$('#z-contact')));wire()}
function key(){return `<p class="c-key">${Object.keys(LINK).map(k=>`<span><svg width="34" height="8" aria-hidden="true"><line x1="2" x2="32" y1="4" y2="4" stroke="var(--ink)" stroke-width="2" stroke-linecap="round" ${DASH[k]?`stroke-dasharray="${DASH[k]}"`:''}/></svg> ${TT(...LINK[k])}</span>`).join('')}</p>`}
const span=(a,b)=>a?(b&&b!==a?`${a}–${b}`:a):'';
function row(r){const [n,arm,ev,gl,y0,y1,m,ba,src,id,ce,into]=r;
 return `<li><b>${esc(n)}</b>${arm?` <span class="hy" lang="hy">${esc(arm)}</span>`:''} <span class="sub num">${span(y0,y1)}${m>1?` ×${m}`:''}</span><br><span class="sub">${T(ev)}${gl?`. ${esc(gl)}`:''}</span><br><span class="sub src">${esc(src)}${id?` · ${esc(id)}`:''}${ce?` · ${T(ce)}`:''}</span></li>`}
function showPlace(k){S.sel=k;S.thread=null;draw();const p=place(k),th=C.threads.filter(t=>t.nodes.some(n=>n.place_key===k)),L=p?IDS.filter(l=>p.s[l]):[],n=d3.sum(L,l=>p.s[l].length);
 const or=C.origins.filter(o=>o.a===k||o.b===k);
 slip.innerHTML=`${back()}<p class="eyebrow">${TT('Language contacts · place','Լեզվական շփումներ · վայր')}</p><h3>${pname(k)}</h3>
 ${n>12?`<input type="search" id="c-q" aria-label="Filter names" placeholder="${hy()?'Զտել անունները':'Filter names'}">`:''}<div id="c-rows"></div>
 ${th.length?`<p class="eyebrow">${TT('Threads through this place','Այս վայրով անցնող թելեր')}</p><ul class="list">${th.map(threadRow).join('')}</ul>`:''}
 ${or.length?`<p class="eyebrow">${TT('Surnames of origin','Ծագումնանուններ')}</p><ul class="c-list">${or.map(o=>`<li><b>${esc(o.n)}</b> <span class="sub">${pname(o.a)} – ${pname(o.b)}${o.per?` · ${esc(o.per)}`:''}</span><br><span class="sub">${esc(o.ev)}</span><br><span class="sub src">${esc(o.src)} · ${TT(...LINK[o.k])}</span></li>`).join('')}</ul>`:''}
 ${n?note(TT('Names stand as the source writes them. Meanings and readings are given in English.','Անունները տրված են աղբյուրի գրությամբ։ Իմաստներն ու ընթերցումները անգլերեն են։')):''}`;
 const rows=q=>{q=q.trim().toLowerCase();$('#c-rows').innerHTML=L.map(l=>{const f=p.s[l].filter(r=>!q||(r[0]+' '+r[1]+' '+r[3]).toLowerCase().includes(q));
  return f.length?`<details class="c-det" ${q||n<=12||L.length===1||S.langs.size===1&&S.langs.has(l)?'open':''}><summary>${sw(l)} ${TT(...LANG[l])} <span class="num">${f.length}</span></summary><ul class="c-list">${f.map(row).join('')}</ul></details>`:''}).join('')||`<p class="sub">${p?TT('No name matches.','Համապատասխան անուն չկա։'):TT('This place enters the map through a thread or a surname of origin.','Այս վայրը քարտեզին է անվան թելի կամ ծագումնանվան միջոցով։')}</p>`};
 rows('');const q=$('#c-q');if(q)q.oninput=()=>rows(q.value);wire()}
function showThread(id){const t=C.threads.find(x=>x.id===id);S.thread=id;S.sel=null;if(!S.threads){S.threads=true;box('threads').checked=true}draw();
 const to={};t.links.forEach(([a,b,k])=>(to[b]=to[b]||[]).push([a,k]));const no=Object.fromEntries(t.nodes.map((n,i)=>[n.node_id,i+1]));
 slip.innerHTML=`${back()}<p class="eyebrow">${TT('Name thread','Անվան թել')} · ${t.kind==='family'?TT('family name','ազգանուն'):TT('given name','անձնանուն')}</p><h3>${TT(esc(t.en),esc(t.hy))}</h3>
 <p style="font-size:14px">${TT(esc(t.ten),esc(t.thy))}</p>
 <ol class="c-list c-nodes">${t.nodes.map(n=>`<li><b>${n.place_key?`<button class="c-pl" data-k="${esc(n.place_key)}">${TT(esc(n.place),esc(n.place_hy||n.place))}</button>`:TT('no place recorded','վայրը նշված չէ')}</b> <span class="sub num">${T(n.date)}</span><br><span class="seg"><b>form</b>${esc(n.form)}</span>${n.arm?` <span class="seg"><b>hy</b><span class="hy" lang="hy">${esc(n.arm)}</span></span>`:''}<br><span class="sub">${esc(n.reading)}</span><br><span class="sub">${T(n.op)}${n.agent&&n.agent!=='—'?` · ${TT('agent','գործակալ')}: ${T(n.agent)}`:''}</span>${(to[n.node_id]||[]).map(([a,k])=>`<br><span class="sub">${TT('from '+no[a],no[a]+'-ից')}: ${TT(...LINK[k])}</span>`).join('')}<br><span class="sub src">${n.source?esc(n.source)+' · ':''}${T(n.status)}${n.recs&&n.recs.length?` · ${esc([].concat(n.recs).join(', '))}`:''}</span></li>`).join('')}</ol>${key()}`;
 wire();const pts=t.nodes.filter(n=>n.place_key).map(n=>ll(n.place_key)),la=pts.map(p=>p[0]),lo=pts.map(p=>p[1]);
 const pad=(a,b,m)=>{const d=Math.max(m-(b-a),0)/2+.08*(b-a);return [a-d,b+d]},[x0,x1]=pad(Math.min(...lo),Math.max(...lo),7),[y0,y1]=pad(Math.min(...la),Math.max(...la),4);
 fit([x0,y0,x1,y1],$('#z-contact'))}

/* ---------- controls ---------- */
const BASE=['l-home','l-dias','l-orig','l-env','l-aia','l-list','l-thread'];
const setBase=f=>BASE.forEach(id=>{const c=$('#'+id),v=f(id);if(c.checked!==v){c.checked=v;c.dispatchEvent(new Event('change'))}});
function sync(){S.langs=new Set(IDS.filter(l=>box(l).checked));S.threads=box('threads').checked;S.orig=box('orig').checked;if(!S.threads)S.thread=null;draw()}
[...IDS,'threads','orig'].forEach(id=>box(id).addEventListener('change',sync));
/* The contact view shows its own layers alone and gives the others back when another view is chosen */
$('#z-contact').onclick=e=>{if(!S.saved){S.saved=Object.fromEntries(BASE.map(id=>[id,$('#'+id).checked]));setBase(()=>false)}
 [...IDS,'threads'].forEach(id=>box(id).checked=true);sync();fit(VIEW,e.currentTarget);overview()};
document.querySelectorAll('.mapbar .btn[id^="z-"]').forEach(b=>{if(b.id!=='z-contact')b.addEventListener('click',()=>{if(!S.saved)return;const s=S.saved;S.saved=null;setBase(id=>s[id]||$('#'+id).checked);[...IDS,'threads','orig'].forEach(id=>box(id).checked=false);sync()},true)});
document.addEventListener('aoe-lang',()=>{gL.selectAll('text').text(short);gM.selectAll('g.c-mk').attr('aria-label',label).select('title').text(label);place_()});
S.k=d3.zoomTransform(svg.node()).k;
window.AOE_CONTACT.open=id=>{$('#z-contact').click();if(id)C.threads.some(t=>t.id===id)?showThread(id):showPlace(id)};
if(location.hash==='#contacts')$('#z-contact').click();
addEventListener('hashchange',()=>{if(location.hash==='#contacts')$('#z-contact').click()});
})();
