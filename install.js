(() => {
  const standalone = matchMedia('(display-mode: standalone)');
  const ios = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform==='MacIntel' && navigator.maxTouchPoints>1);
  const embedded = /Instagram|FBAN|FBAV|; wv\b/.test(navigator.userAgent);
  let offer,installed=false;
  function refresh(){
    document.querySelectorAll('.bj-install').forEach(el=>{
      el.hidden=installed||standalone.matches||!!navigator.standalone;
    });
  }
  window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();offer=e;});
  window.addEventListener('appinstalled',()=>{installed=true;offer=null;refresh()});
  standalone.addEventListener?.('change',refresh);
  document.addEventListener('DOMContentLoaded',()=>{
    refresh();
    document.querySelectorAll('.bj-install').forEach(el=>{
      const btn=el.querySelector('button'),hint=el.querySelector('div');
      hint.textContent=ios?'פתחי את היומן ב־Safari, לחצי על שיתוף ובחרי ״הוספה למסך הבית״. אם מופיעה האפשרות ״פתיחה כיישום אינטרנט״, הפעילי אותה ולחצי ״הוסף״.':embedded?'פתחי את הקישור בדפדפן Chrome ובחרי בתפריט ״הוספה למסך הבית״.':'ב־Chrome פתחי את תפריט ⋮ ובחרי ״הוספה למסך הבית״ או ״התקנת האפליקציה״. אם האפשרות חסרה, אפשר להמשיך להשתמש ביומן כאן.';
      btn.onclick=async()=>{
        if(offer){
          const p=offer;offer=null;
          try{await p.prompt();if((await p.userChoice).outcome==='accepted'){installed=true;refresh()}return}catch{}
        }
        hint.hidden=!hint.hidden;btn.setAttribute('aria-expanded',String(!hint.hidden));
      };
    });
  });
})();
