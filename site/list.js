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
/*google*/
function change(){$('add').hidden=false;if(window.prepare)prepare();$('add').scrollIntoView()}
$('update').textContent='Update list';$('update').onclick=change
$('remove').onclick=()=>{localStorage.removeItem(keep);localStorage.removeItem('medicine-sheet');location.reload()}
{let names=[];try{names=JSON.parse(localStorage.getItem(keep))||[]}catch{}
if(names.length)ready(names);else{$('find').hidden=true;$('add').hidden=false;if(window.prepare)prepare()}}
