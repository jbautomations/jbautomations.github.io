const menu=document.querySelector('#menu'),links=document.querySelector('#links');
function toggleMenu(open){
 links.classList.toggle('open',open);
 menu.setAttribute('aria-expanded',String(open));
 menu.textContent=open?'Close ×':'Menu ☰';
}
menu.onclick=()=>toggleMenu(!links.classList.contains('open'));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&links.classList.contains('open')){toggleMenu(false);menu.focus()}});
document.addEventListener('click',e=>{if(!e.target.closest('nav'))toggleMenu(false)});
function redirect(){
 const target=new Map([['#how','how-it-works.html'],['#services','pricing.html'],['#faq','faq.html']]).get(location.hash);
 if(target&&document.body.classList.contains('home'))location.replace(target);
}
redirect();window.addEventListener('hashchange',redirect);
