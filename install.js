(()=>{
if('serviceWorker' in navigator)navigator.serviceWorker.register('./journal-sw.js').catch(()=>{})
const panels=document.querySelectorAll('.bj-install'),mode=matchMedia('(display-mode: standalone)')
let installed=false
function update(){for(const panel of panels)panel.hidden=installed||mode.matches||!!navigator.standalone}
window.addEventListener('appinstalled',()=>{installed=true;update()})
mode.addEventListener?.('change',update)
for(const panel of panels){
const b=panel.querySelector('button')
b.removeAttribute('aria-expanded')
b.onclick=()=>{const dialog=panel.closest('dialog');if(dialog?.open)dialog.close();window.bjInstall29()}
}
update()
})()
