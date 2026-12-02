(() => {
 const root=document.documentElement;
 const toggles=[document.querySelector('#theme-toggle'),document.querySelector('#theme-toggle-alt')].filter(Boolean);
 toggles.forEach(btn=>btn.addEventListener('click',()=>{const next=root.dataset.theme==='dark'?'light':'dark';root.dataset.theme=next;try{localStorage.setItem('kafi-theme',next)}catch{};}));
 const menu=document.querySelector('.menu-toggle'),nav=document.querySelector('.main-nav');
 menu?.addEventListener('click',()=>{const open=nav.classList.toggle('is-open');menu.setAttribute('aria-expanded',String(open));menu.textContent=open?'×':'☰'});
 nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('is-open');menu?.setAttribute('aria-expanded','false');if(menu)menu.textContent='☰'}));
})();
