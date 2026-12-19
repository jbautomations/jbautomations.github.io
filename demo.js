
const el=id=>document.getElementById(id);
const examples=[
['Google Calendar','Mia’s driving lesson · Tomorrow at 3 pm · [ Arranged location ]','SMS reminder','Hi Mia, your driving lesson is tomorrow at 3 pm. Meet your instructor at [ Arranged location ]. Reply YES to confirm. Call us if you have any questions.','Reading calendar booking…',el('symbol').getAttribute('d')],
['Lesson completed','Mia · Today at 4 pm','Google review request','Thanks for driving with us today, Mia. How was your lesson? Share your experience here: [Google review link]','Preparing review link…','M4 12L10 18L20 6'],
['Missed call','New enquiry · Today at 11 am','Automatic SMS reply','Thanks for calling. We’re out teaching a lesson. Reply with your question or choose a time here: [booking link]','Detecting missed call…','M3 5L10 12L21 2M3 11V5H9M2 20Q12 10 22 20L19 23L15 20V18M5 23L9 20V18'],
['New Google review','Mia · “Parallel parking finally makes sense. Thanks for being so patient.”','Public response','Thanks, Mia. We’re glad the parking practice helped. Enjoy putting those new skills to use on the road.','Reading review…','M12 2L15 9L22 10L17 15L18 22L12 18L6 22L7 15L2 10L9 9Z']
];
let timer;
function renderDemo(run){
 clearTimeout(timer);
 const [trigger,detail,action,message,progress,icon]=examples[el('scenario').selectedIndex];
 el('timeRow').style.display=el('scenario').selectedIndex===0?'flex':'none';
 const time=el('time').value;
 el('trigger').textContent=trigger;
 el('detail').textContent=detail.replace('3 pm',time);
 el('symbol').setAttribute('d',icon);
 el('action').textContent=run?progress:action;
 el('message').textContent=run?'':message.replace('3 pm',time);
 el('play').textContent=run?'Running…':'Run demo';
 el('run').disabled=run;
 if(!run)return;
 timer=setTimeout(()=>{
 el('action').textContent=action+' · Preview';
 el('message').textContent=message.replace('3 pm',time);
 el('play').textContent='Replay demo';
 el('run').disabled=false;
 },1200);
}
el('time').onchange=()=>{renderDemo(false);el('message').textContent='Run the demo to see the updated reminder.'};
el('scenario').onchange=()=>renderDemo(false);
el('run').onclick=()=>renderDemo(true);
function draw(){
 const c=el('waves'),w=c.clientWidth,h=c.clientHeight,d=Math.min(2,window.devicePixelRatio);
 c.width=w*d;c.height=h*d;
 const ctx=c.getContext('2d');ctx.scale(w*d/1440,h*d/640);
 const fade=ctx.createLinearGradient(0,0,1440,0);
 fade.addColorStop(0,'#1ae87a00');fade.addColorStop(.43,'#1ae87a22');fade.addColorStop(1,'#1ae87acc');
 ctx.strokeStyle=fade;ctx.lineWidth=.85;
 for(let i=0;i<54;i++){
 ctx.beginPath();ctx.moveTo(0,655-i*1.6);
 ctx.bezierCurveTo(540,680+i*2,600,180+i*8,960,400+i*4);
 ctx.bezierCurveTo(1250,620+i*2,1320,130+i*6,1500,96+i*4);ctx.stroke();
 }
}
draw();window.addEventListener('resize',draw);

const chosen=Number(new URLSearchParams(location.search).get('example'));
if(Number.isInteger(chosen)&&chosen>=0&&chosen<examples.length){el('scenario').selectedIndex=chosen;renderDemo(false);}

