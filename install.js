(()=>{
const panels=[...document.querySelectorAll('.bj-install')]
const standalone=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone
if('serviceWorker' in navigator) navigator.serviceWorker.register('./journal-sw.js').catch(()=>{})
if(standalone())return
let pending=window.bjPrompt
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();pending=e})
const hide=()=>panels.forEach(p=>p.hidden=true)
window.addEventListener('appinstalled',hide)
for(const panel of panels){
 const b=panel.querySelector('button'),help=panel.querySelector('p')
 panel.hidden=false
 const ua=navigator.userAgent
 const ios=/iPhone|iPad|iPod/.test(ua)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1)
 help.textContent=(/Instagram|FBAN|FBAV/.test(ua)?'פתחו את הקישור בדפדפן החיצוני. ':'')+(ios?'ב־Safari לחצו על שיתוף, בחרו ״הוספה למסך הבית״, הפעילו ״פתיחה כיישום אינטרנט״ אם האפשרות מופיעה ולחצו על ״הוספה״.':/Android/.test(ua)?'ב־Chrome פתחו את תפריט שלוש הנקודות ובחרו ״הוספה למסך הבית״ או ״התקנת אפליקציה״.':'פתחו את הקישור בטלפון והוסיפו אותו למסך הבית דרך תפריט הדפדפן.')
 b.onclick=async()=>{
 if(window.bjPrompt&&pending){window.bjPrompt=null;let e=pending;pending=null;try{await e.prompt();if((await e.userChoice).outcome==='accepted')hide();return}catch{}}
 help.hidden=!help.hidden;b.setAttribute('aria-expanded',String(!help.hidden))
 }
}
})()
