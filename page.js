
const $=i=>document.getElementById(i),el=(t,x,c)=>{const n=document.createElement(t);if(x)n.textContent=x;if(c)n.className=c;return n}
const cap=s=>s?s[0].toUpperCase()+s.slice(1):s
// Foods in the list, such as Janaushadhi Protein Bar. Only the name is known.
const isFood=n=>/\b(protein (powder|bar)|women protein|whey|malt based|ragi|energy drink|immunity bar|janani|poshan|(cereal|milk) based|food products?|foods|sweetener|stevia|glucose powder|nutrition(al)? (powder|drink|bar))\b/i.test(n)&&!/injection|infusion|syrup|capsule/i.test(n)
const nice=s=>s===s.toUpperCase()?cap(s.toLowerCase()):s
// On the public page, site.js answers in the browser instead of the program on this computer.
const get=async p=>{const a=await fetch(p);if(!a.ok)throw 0;return a.json()}
const ask=window.site?{search:async q=>JSON.parse(site.search(q)),medicine:async n=>JSON.parse(await site.medicine(n)),symptom:async q=>JSON.parse(await site.symptom(q))}
  :{search:q=>get('/search?q='+encodeURIComponent(q)),medicine:n=>get('/medicine?name='+encodeURIComponent(n))}
let turn=0,wait,opened=0
function show(q,r,u){
    const rows=[],head=(t,x)=>{const li=el('li',t,'head');if(x)li.append(el('span',x));rows.push(li)}
    const row=(name,extra)=>{const li=el('li'),b=el('button',name);b.type='button';if(extra)b.append(extra);b.onclick=()=>open(name,b)
      const c=el('button','','pick');c.type='button';c.dataset.name=name;c.onclick=()=>pick(name);li.append(b,c);rows.push(li)}
    const sp=r.spelling
    if(sp&&sp.fixed)head('Showing results for “'+sp.fixed+'”','You typed “'+sp.typed.join('”, “')+'”.')
    if(sp&&sp.ask.length){head('Did you mean…','Press the one you mean. It is not changed for you, because similar words can mean different things.');for(const x of sp.ask){const li=el('li'),b=el('button',x,'more sym ask');b.type='button';b.onclick=()=>{$('q').value=x;search();$('q').focus()};li.append(b);rows.push(li)}}
    if(u&&!u.hits.length)head('Nothing found for this symptom','In openFDA’s labels, for the medicines in your list. Try another word for it.')
    else if(u){head('For this symptom',(u.meant?'Showing “'+u.meant+'”. ':'')+((u.left||[]).includes('allergy to a medicine')?'The allergy was not checked: one of these may be what the patient is allergic to. ':'')+(x=>x.length?'Not looked at: '+x.join(', ')+'. ':'')((u.left||[]).filter(x=>x!=='allergy to a medicine'))+(u.all?'':'No one medicine is for all of it, so these are for some of it. ')+'To look up, not to choose a treatment.')
      for(const h of u.hits){const w=el('span','','why');h.use.split(/[\u0001\u0002]/).forEach((t,i)=>w.append(i%2?el('mark',t):t))
        w.append(el('i',(h.guide?'From the app’s draft guide':window.site?'United States label, '+nice(h.made):'Approved in India'+(h.date?', '+h.date:''))+(h.same>1?'. '+(h.same-1)+' more in your list':'')));if(h.limited)w.append(el('span','Restricted in India. Open it to see how.','guess'));row(h.name,w)}
      if(u.more)head('','Only the most common ones were looked up.')}
    if(u&&r.hits.length)head('Names that match')
    for(const h of r.hits)row(h.name,h.guess?el('span','Similar spelling. Check this is the one you mean.','guess'):null)
    if(window.site&&!u&&q.length>2&&!(sp&&sp.ask.length)){const li=el('li'),b=el('button','Look for “'+q+'” as a symptom','more sym');b.type='button';b.onclick=()=>symptom(q,r);li.append(b);rows.splice(sp?rows.findIndex(x=>!x.matches('.head,:has(.ask)'))+1?rows.findIndex(x=>!x.matches('.head,:has(.ask)')):rows.length:0,0,li)}
    $('count').textContent=u&&u.hits.length?u.total+' for this symptom'+(u.total>u.hits.length?', first '+u.hits.length+' shown':''):r.total?r.total+' found'+(r.total>r.hits.length?', first '+r.hits.length+' shown':''):'Nothing found. Try another spelling, or only the medicine or the symptom.'
    $('hits').scrollTop=0;$('hits').replaceChildren(...rows);tray()
}
async function symptom(q,r){const me=++turn;clearTimeout(wait);$('count').textContent='Looking in openFDA. This can take some seconds…'
  try{const u=await ask.symptom(q);if(me===turn)show(q,r,u)}catch{if(me===turn)$('count').textContent='openFDA did not answer. Check the internet connection, and try again in a minute.'}}
async function search(){const q=$('q').value.trim(),me=++turn
  closeSide()
  if(q.length<3){$('hits').replaceChildren();$('count').textContent='';return}
  try{const r=await ask.search(q);if(me!==turn)return
    show(q,r,r.uses);if(r.problem){$('count').textContent+='. Looking it up as a symptom…';wait=setTimeout(()=>symptom(q,r),1000)}
  }catch{if(me===turn)$('count').textContent='The search did not answer. Check that it is still running.'}}
function block(b){if(b.h)return el('h4',b.h);if(b.p)return el('p',b.p);if(b.li){const u=el('ul');u.append(el('li',b.li));return u}
  const w=el('div','','wide'),t=el('table');w.tabIndex=0;b.table.forEach((r,i)=>{const tr=el('tr');r.forEach(c=>tr.append(el(i?'td':'th',c)));t.append(tr)});w.append(t);return w}
const size=b=>(b.h||b.p||b.li||'').length+(b.table?250:0)
function part(s){const d=el('section','','box'+(s.title==='Most serious warnings'?' serious':''));d.append(el('h3',s.title));fill(d,s);return d}
function fill(d,s){
  let n=0,used=0;while(n<s.blocks.length&&(n<1||used+size(s.blocks[n])<420))used+=size(s.blocks[n++])
  while(n>1&&s.blocks[n-1].h)n--
  // The most serious warnings are never cut short.
  if(s.title==='Most serious warnings')n=s.blocks.length
  s.blocks.slice(0,n).forEach(b=>d.append(block(b)))
  if(n<s.blocks.length){const rest=el('div');rest.hidden=true;s.blocks.slice(n).forEach(b=>rest.append(block(b)))
    const m=el('button','Show more','more');m.type='button';m.setAttribute('aria-expanded','false')
    m.onclick=()=>{rest.hidden=!rest.hidden;m.textContent=rest.hidden?'Show more':'Show less';m.setAttribute('aria-expanded',String(!rest.hidden))};d.append(rest,m)}}
// What may not fit the medicine that was clicked: first about the whole label, then about its doses.
const labelNotes=l=>[l.children&&'This label is for a children’s product. Its doses are not for adults.',l.otherRoute&&'This label is for another form of the medicine ('+l.route+'), so its doses do not fit the one you clicked.'].filter(Boolean)
const doseNotes=l=>[l.otherSalt&&'This label does not say '+l.otherSalt+', as in the name you clicked. Another salt can need a different dose.',
  l.otherRelease&&(l.otherRelease==='slow'?'You clicked a slow-release medicine, but this label does not say it is one. Its doses may not fit.':'This label is for a slow-release product, but the name you clicked does not say slow release. Its doses may not fit.'),
  l.otherStrength&&'This label does not mention '+l.otherStrength+', the strength you clicked. Take care with its doses.'].filter(Boolean)
const apartNote='openFDA has no label for this combination, so each ingredient is shown alone. The doses are not for the combination.'
const note=x=>el('p',x,'box note')
async function open(name,b){const me=++opened,box=$('info');document.querySelectorAll('#hits [aria-current]').forEach(x=>x.removeAttribute('aria-current'));b.setAttribute('aria-current','true')
  box.replaceChildren(el('h2',name),el('p','Getting the information from openFDA…','small'))
  if(innerWidth<=760)box.scrollIntoView()
  try{const r=await ask.medicine(name);if(me!==opened)return
    const out=[el('h2',name)]
    for(const g of r.guides){const d=el('div','','box');d.append(el('h3',(r.guides.length>1?g.name+' in':'In')+' plain words'));for(const [l,x] of [['Benefit',g.benefit],['Trade-off',g.tradeOff]]){const p=el('p');p.append(el('b',l+': '),x);d.append(p)}
      d.append(el('p','From the clinic app’s own guide. A draft until the doctor has checked it.','small'));out.push(d)}
    for(const a of r.alerts){const n=el('p',a.text,'box '+(a.serious?'serious':'note'));out.push(n)}
    const india=(title,list)=>{if(!list.length)return;const d=el('div','','box');d.append(el('h3',title));for(const a of list){const p=el('p');p.append(el('b',cap(a.use)),el('br'),a.name+(a.date?', '+a.date:'')+'. ');const l=el('a','Source');l.href=a.url;l.target='_blank';l.rel='noreferrer';p.append(l);d.append(p)}
      d.append(el('p','From the lists of CDSCO, India’s drug regulator. This is the use it was approved for on that date; a later change or ban may not show here, and the lists contain some mistakes.','small'));out.push(d)}
    india('Approved in India for',r.india);india('Approved in India for, each ingredient alone',r.indiaParts)
    if(r.missing.length&&isFood(r.name))out.push(note('By its name, this looks like a food or nutrition product, not a medicine. openFDA’s medicine labels do not cover it. Check the pack for what is in it, how much to take and who should not take it.'))
    else if(r.missing.length)out.push(note('openFDA has no label for '+r.missing.join(', ')+'. It covers medicines sold in the United States, and some Indian medicines are not sold there.'+(r.wikipedia.length||r.india.length||r.indiaParts.length?'':' The other sources had nothing either. Look it up in another reference.')))
    if(r.apart&&r.labels.length)out.push(note(apartNote))
    r.labels.forEach((l,i)=>{out.push(el('h2',nice(l.generic)))
      out.push(el('p','United States label'+(l.brand&&l.brand.toLowerCase()!==l.generic.toLowerCase()?' of '+l.brand:'')+(l.maker?', '+l.maker:'')+(l.route?'. Given: '+l.route:'')+(l.date?'. Dated '+l.date:'')+'.','small'))
      out.push(...labelNotes(l).map(note));const doses=doseNotes(l)
      const find=t=>l.sections.find(s=>s.title===t),simple=['What it is used for','How it works','Most serious warnings','Side effects','Who should not take it']
      simple.forEach(t=>{const s=find(t);if(s)out.push(part(s))})
      const rest=el('div');rest.hidden=true;rest.append(...doses.map(note),...l.sections.filter(s=>!simple.includes(s.title)).map(s=>part(s)))
      if(rest.childNodes.length){const m=el('button','Show dose, warnings and more','all');m.type='button';m.setAttribute('aria-expanded','false')
        m.onclick=()=>{rest.hidden=!rest.hidden;m.textContent=rest.hidden?'Show dose, warnings and more':'Hide dose, warnings and more';m.setAttribute('aria-expanded',String(!rest.hidden))};out.push(m,rest)}
      const p=el('p'),a=el('a','Read the full label on DailyMed');a.href=l.url;a.target='_blank';a.rel='noreferrer';p.append(a);out.push(p)})
    for(const w of r.wikipedia){const h=el('h2',w.title),a=el('a','Read the whole article');a.href=w.url;a.target='_blank';a.rel='noreferrer'
      const p=el('p','From Wikipedia, which anyone can edit. Not checked by a regulator, so do not prescribe from it. Text under CC BY-SA 4.0. ','box note');p.append(a);out.push(h,p,...w.sections.map(s=>part(s)))}
    if(r.labels.length)out.push(el('p','Source: openFDA, read on '+r.read+'. The words are the label’s own, with repeats and cross-references taken out. It is for the United States, so strengths, brands and advice can differ in India. openFDA says not to rely on it alone for medical decisions.','small'))
    box.replaceChildren(...out)
  }catch{if(me===opened)box.replaceChildren(el('h2',name),note('The information could not be fetched. Check the internet connection, then click the medicine again.'))}}
// Up to three medicines side by side.
const most=3;let picked=[],sideTurn=0
function pick(name){if(picked.includes(name))picked=picked.filter(n=>n!==name);else if(picked.length<most)picked.push(name);else return tray('You can compare '+most+' at most. Remove one first.');tray()}
function tray(say){const t=$('tray');t.hidden=!picked.length
  document.querySelectorAll('#hits .pick').forEach(c=>{const on=picked.includes(c.dataset.name);c.textContent=on?'Added':'Compare';c.setAttribute('aria-pressed',String(on));c.setAttribute('aria-label',(on?'Remove from compare: ':'Compare: ')+c.dataset.name)})
  const open=$('two').hidden,go=el('button',open?'Back to search':'Compare side by side','all');go.type='button';go.disabled=!open&&picked.length<2;go.onclick=open?closeSide:compare
  const chips=picked.map(n=>{const c=el('button',n+' ✕','chip');c.type='button';c.setAttribute('aria-label','Remove '+n);c.onclick=()=>{pick(n);if($('two').hidden)picked.length>1?compare():closeSide()};return c})
  const hint=el('span',say||(picked.length<2?'Add one more to compare.':picked.length<most&&!open?'You can add one more.':''),'small');hint.setAttribute('role','status');hint.style.margin='0'
  t.replaceChildren(...chips,go,hint)}
function closeSide(){sideTurn++;if(!$('two').hidden)return;$('side').replaceChildren();$('two').hidden=false;tray()}
// Each piece of a cell says where it came from, because the columns can have different sources.
function fromSources(r,title){const out=[]
  for(const l of r.labels){const x=l.sections.find(y=>y.title===title);if(!x)continue;const d=el('div');d.append(el('p','United States label, '+nice(l.generic),'from'));if(title==='Dose and how to take it')d.append(...[...labelNotes(l),...doseNotes(l)].map(note));fill(d,x);if(title==='Most serious warnings')d.className='box serious';out.push(d)}
  for(const w of r.wikipedia){const x=w.sections.find(y=>y.title===title);if(!x)continue;const d=el('div');d.append(el('p','Wikipedia, '+w.title+'. Not checked.','from'));fill(d,x);out.push(d)}
  return out}
const sideRows=[
  ['Benefit',r=>r.guides.map(g=>el('p',(r.guides.length>1?g.name+': ':'')+g.benefit))],
  ['Trade-off',r=>r.guides.map(g=>el('p',(r.guides.length>1?g.name+': ':'')+g.tradeOff))],
  ['Check first',r=>[...r.alerts.map(a=>el('p',a.text,'box '+(a.serious?'serious':'note'))),...(r.missing.length?[note('openFDA has no label for '+r.missing.join(', ')+'.')]:[]),...(r.apart&&r.labels.length?[note(apartNote)]:[]),...r.labels.flatMap(labelNotes).map(note)]],
  ['Approved in India for',r=>[...r.india,...r.indiaParts].map(a=>{const p=el('p',cap(a.use)+' '),l=el('a','CDSCO'+(a.date?', '+a.date:''));l.href=a.url;l.target='_blank';l.rel='noreferrer';p.append(el('br'),el('span',a.name+'. ','from'),l);return p})],
  ...['In short','What it is used for','How it works','Dose and how to take it','Most serious warnings','Side effects','Who should not take it','Warnings','Pregnancy'].map(t=>[t,r=>fromSources(r,t)])]
async function compare(){const me=++sideTurn,names=[...picked];$('two').hidden=true;tray();$('side').replaceChildren(el('p','Getting the information…','small'))
  const all=await Promise.all(names.map(n=>ask.medicine(n).catch(()=>null)));if(me!==sideTurn)return
  const t=el('table','','sides'),head=el('tr'),top=el('thead'),body=el('tbody'),w=el('div','','wide');t.style.minWidth=names.length*260+'px';w.tabIndex=0
  names.forEach(n=>{const h=el('th',n);h.scope='col';head.append(h)});top.append(head)
  for(const [title,make] of sideRows){const cells=all.map(r=>r?make(r):[]);if(!cells.some(c=>c.length))continue
    const h=el('tr'),th=el('th'),row=el('tr');th.colSpan=names.length;th.append(el('span',title));h.append(th)
    cells.forEach((c,i)=>{const d=el('td');d.append(...(c.length?c:[el('p',!all[i]?'Could not be fetched.':['Benefit','Trade-off'].includes(title)?'No plain-words guide written yet.':title==='Check first'?'Nothing to flag from these sources.':'Not in these sources.','from')]));row.append(d)});body.append(h,row)}
  t.append(top,body);w.append(t);const out=[el('h2','Side by side')]
  if(all.includes(null)){const p=note('Some information could not be fetched. Check the internet connection. '),b=el('button','Try again','more');b.type='button';b.onclick=compare;p.append(b);out.push(p)}
  out.push(w,el('p','“Not in these sources” does not mean there is no risk. '+(window.site?'':'Benefit and trade-off are from the clinic app’s own guide, a draft until the doctor has checked it. ')+'United States labels are from openFDA, and strengths and advice can differ in India. '+(window.site?'':'CDSCO’s lists show the use approved on that date, and contain some mistakes. ')+'Wikipedia can be edited by anyone, so do not prescribe from it; its text is under CC BY-SA 4.0. Click a medicine on its own to see its links.','small'))
  $('side').replaceChildren(...out)}
$('q').addEventListener('keydown',e=>{if(e.key==='Enter')document.querySelector('#hits .sym:not(.ask)')?.click()})
$('q').addEventListener('input',()=>{clearTimeout(wait);wait=setTimeout(search,150)})
// The list on the public page: added from the doctor's own download, and kept only in this browser.
const keep='medicine-list'
function ready(names){site.use(JSON.stringify(names));$('total').textContent=names.length.toLocaleString('en-IN');$('list').hidden=false;$('add').hidden=true;$('find').hidden=false;$('q').focus()}
const sheetOf=x=>(/^https:\/\/docs\.google\.com\/spreadsheets\/(?:u\/\d+\/)?d\/([\w-]{20,})/.exec(x.trim())||[])[1]
$('link').addEventListener('input',()=>{const ok=sheetOf($('link').value);$('get').disabled=!ok;$('added').textContent=$('link').value&&!ok?'That is not the link of a Google Sheet.':''})
$('get').onclick=()=>{const l=el('a');l.href='https://docs.google.com/spreadsheets/d/'+sheetOf($('link').value)+'/export?format=csv';l.target='_blank';l.rel='noreferrer';l.click()
  $('added').textContent='If Google says you need access, ask the person who sent you the link.'}
$('file').onchange=async()=>{const f=$('file').files[0];if(!f)return;$('added').textContent='Reading the list…'
  let names=[];try{if(f.size<2e7)names=JSON.parse(site.read(await f.text()))}catch{}
  $('file').value=''
  if(!names.length){$('added').textContent=/\.xlsx?$/i.test(f.name)?'That is an Excel file. Use “Download the list” above, which gives a .csv file.':'That file has no column called Medicine.';return}
  add(names)}
function add(names){let kept=true;try{localStorage.setItem(keep,JSON.stringify(names))}catch{kept=false}
  $('added').textContent='';ready(names);if(!kept)$('updated').textContent='This browser could not keep the list, so it has to be added again next time.'}

function change(){$('add').hidden=false;if(window.prepare)prepare();$('add').scrollIntoView()}
$('update').textContent='Update list';$('update').onclick=change
$('remove').onclick=()=>{localStorage.removeItem(keep);localStorage.removeItem('medicine-sheet');location.reload()}
{let names=[];try{names=JSON.parse(localStorage.getItem(keep))||[]}catch{}
if(names.length)ready(names);else{$('find').hidden=true;$('add').hidden=false;if(window.prepare)prepare()}}
