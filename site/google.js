// "Sign in with Google" on the public page. The doctor lets the page read one file, the sheet that was shared with them, and no
// other file of theirs (the drive.file scope). Google itself refuses anyone the sheet is not shared with. The page keeps the list
// and which sheet it was, but never the sign-in. build_site.py puts in the two values from site/google.json; both are public.
const google_id='CLIENT_ID',google_key='API_KEY',scope='https://www.googleapis.com/auth/drive.file'
const sheetKept='medicine-sheet'
// An invitation can name the sheet, as …/medicine/#sheet=<id>, so that the doctor does not have to look for it.
{const m=/^#sheet=([\w-]{20,})$/.exec(location.hash);if(m){try{localStorage.setItem(sheetKept,m[1])}catch{};history.replaceState(null,'',location.pathname)}}
const sheet=()=>{try{return localStorage.getItem(sheetKept)||''}catch{return ''}}
const say=t=>$('added').textContent=t
const load=src=>new Promise((ok,no)=>{const s=el('script');s.src=src;s.onload=ok;s.onerror=()=>no('offline');document.head.append(s)})
let loading,asker,held,waiting
// Loaded before the press, because browsers only let a press open Google's window when it opens at once.
function prepare(){return loading||=Promise.all([load('https://accounts.google.com/gsi/client'),load('https://apis.google.com/js/api.js')]).then(()=>new Promise((ok,no)=>gapi.load('picker',{callback:ok,onerror:()=>no('offline'),timeout:20000,ontimeout:()=>no('offline')}))).then(()=>{
  asker=google.accounts.oauth2.initTokenClient({client_id:google_id,scope,callback:r=>r.access_token&&google.accounts.oauth2.hasGrantedAllScopes(r,scope)?waiting.ok(r):waiting.no('refused'),error_callback:e=>waiting.no(e.type==='popup_failed_to_open'?'popup':'closed')})
  $('google').disabled=false}).catch(()=>{loading=null;$('google').disabled=false})}
function signIn(){if(held&&held.until>Date.now())return Promise.resolve(held.token)
  return new Promise((ok,no)=>{waiting={ok,no};asker.requestAccessToken()}).then(r=>{held={token:r.access_token,until:Date.now()+(r.expires_in-120)*1000};return held.token})}
async function readSheet(id,token){
  const a=await fetch('https://sheets.googleapis.com/v4/spreadsheets/'+id+'/values/A:Z',{headers:{Authorization:'Bearer '+token},referrerPolicy:'no-referrer'}).catch(()=>{throw 'offline'})
  if([400,401,403,404].includes(a.status))return null
  if(!a.ok)throw 'offline'
  return ((await a.json()).values||[]).map(r=>r.map(c=>'"'+String(c).replace(/"/g,'""')+'"').join(',')).join('\n')}
// Google's own window, where the doctor picks the sheet. Picking it is what lets the page read it.
function pick(token,id){return new Promise((ok,no)=>{
  const view=new google.picker.DocsView(google.picker.ViewId.SPREADSHEETS).setMode(google.picker.DocsViewMode.LIST);if(id)view.setFileIds(id)
  new google.picker.PickerBuilder().addView(view).setOAuthToken(token).setDeveloperKey(google_key).setAppId(google_id.split('-')[0]).setOrigin(location.origin).setTitle('Choose the Medicines sheet')
    .setCallback(d=>{if(d.action===google.picker.Action.PICKED)ok(d.docs[0].id);else if(d.action===google.picker.Action.CANCEL)no('closed')}).build().setVisible(true)})}
const why={refused:'The page was not allowed to read the sheet. Press the button again and allow it.',closed:'Nothing was chosen. Press the button to try again.',popup:'The browser blocked Google’s window. Allow pop-ups for this page and press the button again.',
  offline:'Google could not be reached. Check the internet connection and try again.',denied:'Google did not let the page read that sheet. Check that you chose the right Google account, and that the sheet is shared with it.',empty:'That sheet has no column called Medicine on its first tab. Choose the Medicines sheet.'}
$('google').disabled=true
$('google').onclick=async()=>{const b=$('google');if(!asker){say('Connecting to Google…');b.disabled=true;await prepare();say(asker?'Ready. Press the button again.':why.offline);return}
  b.disabled=true;say('Waiting for Google…')
  try{const token=await signIn();let id=sheet(),csv=id?await readSheet(id,token):null
    if(csv===null){id=await pick(token,id);say('Reading the list…');csv=await readSheet(id,token)}
    if(csv===null){held=null;throw 'denied'}
    const names=JSON.parse(site.read(csv));if(!names.length){localStorage.removeItem(sheetKept);throw 'empty'}
    try{localStorage.setItem(sheetKept,id)}catch{}
    add(names)
  }catch(e){say(why[e]||why.offline)}b.disabled=false}
