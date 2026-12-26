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

for(const button of document.querySelectorAll('.copy')){
 button.addEventListener('click',async()=>{
  const message=button.previousElementSibling;
  try{
   await navigator.clipboard.writeText(message.textContent);
   button.nextElementSibling.textContent='Copied';
  }catch{
   const range=document.createRange();
   range.selectNodeContents(message);
   const selection=window.getSelection();
   selection.removeAllRanges();
   selection.addRange(range);
   button.nextElementSibling.textContent='Select Copy on your device';
  }
 });
}
const calculator=document.querySelector('.estimate');
if(calculator){
 const misses=document.querySelector('#misses'),margin=document.querySelector('#margin'),cost=document.querySelector('#cost');
 const loss=document.querySelector('#loss'),sentence=document.querySelector('#breakeven');
 const money=new Intl.NumberFormat('en-AU',{style:'currency',currency:'AUD',minimumFractionDigits:0,maximumFractionDigits:2});
 function calculate(){
  if(!misses.validity.valid||!margin.validity.valid){
   loss.textContent='—';
   sentence.textContent='Enter a whole number of missed appointments and a positive amount per booking.';
   return;
  }
  const count=misses.valueAsNumber,cents=Math.round(margin.valueAsNumber*100),price=Number(cost.value);
  const needed=Math.ceil(price*100/cents);
  loss.textContent=money.format(count*cents/100);
  sentence.textContent='Recovering '+needed+' booking'+(needed===1?'':'s')+' would cover the '+money.format(price)+' monthly fee.'+
    (needed>count?' You have fewer unfilled slots than that, so recovered bookings alone would fall short.':'');
 }
 calculator.addEventListener('input',calculate);
 window.addEventListener('pageshow',calculate);
 calculate();
}
