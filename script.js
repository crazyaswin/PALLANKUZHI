const T={en:{tag:"Fourteen kuzhis, seventy seeds and one very sharp-eyed Paatti.",mood:"Paatti’s mood",seeds:"Play with",play:"Play",how:"How to play",close:"Got it",menu:"Menu",again:"Play again",you:"You",paatti:"Paatti",
yourTurn:"Your turn: tap a pit on your row",think:"Paatti is thinking…",sowing:"Sowing…",win:"You win!",lose:"Paatti wins",draw:"A draw",speed:"Speed",
sayStart:"Come, sit. Let us see what you know.",sayCapH:"Aiyo, my seeds!",sayCapP:"Ha! Mine now.",sayPasu:"Pasu! Four seeds, gone.",sayWin:"Beginner’s luck, kanna.",sayLose:"Not bad. One more round?",
moods:["Chellam","Konjam serious","Paatti mode"],seedN:["Manjadi","Puli kottai","Sozhi"],
friend:"Play with a friend",create:"Create a game",connect:"Connect with a code",shareCode:"Send this code to your friend. They open this page, choose Connect and type it in.",copy:"Copy code",copied:"Copied",waitJoin:"Waiting for your friend…",enterCode:"Enter your friend’s code",join:"Join",back:"Back",noGame:"No game found with that code. Check it and try again.",unavail:"Online play isn’t available here. Your friend must open this page from a link shared with them (a public link won’t work).",waitF:"Your friend’s turn…",friendLeft:"Your friend left the game.",loseF:"Your friend wins",
rules:"Tap a pit on your row (the bottom one). Its seeds are sown one by one, counter-clockwise. If the last seed lands in a pit that already had seeds, pick them all up and keep sowing. If it lands in an empty pit, you capture the seeds in the pit right after it, and the turn ends. Any pit that reaches exactly four seeds is a Pasu: its owner takes those four. When a player has no seeds on their row, the game ends and everyone keeps the seeds on their own side. The most seeds wins."},
ta:{tag:"பதினான்கு குழிகள், எழுபது விதைகள், ஒரு கூர்மையான பாட்டி.",mood:"பாட்டியின் மனநிலை",seeds:"விதைகள்",play:"விளையாடு",how:"எப்படி விளையாடுவது",close:"சரி",menu:"முகப்பு",again:"மீண்டும் விளையாடு",you:"நீங்கள்",paatti:"பாட்டி",
yourTurn:"உங்கள் முறை: உங்கள் வரிசையில் ஒரு குழியைத் தொடுங்கள்",think:"பாட்டி யோசிக்கிறார்…",sowing:"விதைக்கிறது…",win:"நீங்கள் வென்றீர்கள்!",lose:"பாட்டி வென்றார்",draw:"சமன்",speed:"வேகம்",
sayStart:"வா, உட்கார். உனக்கு என்ன தெரியும் பார்க்கலாம்.",sayCapH:"ஐயோ, என் விதைகள்!",sayCapP:"ஹா! இது என்னுடையது.",sayPasu:"பசு! நான்கு விதைகள் போச்சு.",sayWin:"அதிர்ஷ்டம் கண்ணா.",sayLose:"நல்லா ஆடினே. இன்னொரு ரவுண்டு?",
moods:["செல்லம்","கொஞ்சம் சீரியஸ்","பாட்டி மோடு"],seedN:["மஞ்சாடி","புளியங்கொட்டை","சோழி"],
friend:"நண்பருடன் விளையாடு",create:"விளையாட்டை உருவாக்கு",connect:"குறியீட்டால் இணை",shareCode:"இந்தக் குறியீட்டை நண்பருக்கு அனுப்புங்கள். அவர் இந்தப் பக்கத்தைத் திறந்து 'இணை' என்பதைத் தேர்ந்தெடுத்து உள்ளிடுவார்.",copy:"குறியீட்டை நகலெடு",copied:"நகலெடுத்தது",waitJoin:"நண்பருக்காகக் காத்திருக்கிறோம்…",enterCode:"நண்பரின் குறியீட்டை உள்ளிடுங்கள்",join:"இணை",back:"பின்",noGame:"அந்தக் குறியீட்டில் விளையாட்டு இல்லை. சரிபார்த்து மீண்டும் முயலவும்.",unavail:"இணைய விளையாட்டு இங்கே கிடைக்கவில்லை. உங்களுக்குப் பகிரப்பட்ட இணைப்பிலிருந்து நண்பர் இந்தப் பக்கத்தைத் திறக்க வேண்டும் (பொது இணைப்பு வேலை செய்யாது).",waitF:"நண்பரின் முறை…",friendLeft:"நண்பர் விளையாட்டை விட்டு வெளியேறினார்.",loseF:"நண்பர் வென்றார்",
rules:"உங்கள் வரிசையில் (கீழே) உள்ள ஒரு குழியைத் தொடுங்கள். அதிலுள்ள விதைகள் இடஞ்சுழியாக ஒவ்வொன்றாக விதைக்கப்படும். கடைசி விதை ஏற்கனவே விதைகள் உள்ள குழியில் விழுந்தால், அவற்றை எடுத்துத் தொடர்ந்து விதைக்கவும். வெற்றுக் குழியில் விழுந்தால், அடுத்த குழியின் விதைகளைக் கைப்பற்றலாம்; முறை முடியும். சரியாக நான்கு விதைகள் சேரும் குழி பசு: அதன் உரிமையாளர் அந்த நான்கையும் எடுப்பார். ஒருவரின் வரிசை காலியானால் ஆட்டம் முடியும்; ஒவ்வொருவரும் தம் பக்க விதைகளை எடுப்பர். அதிக விதைகள் பெற்றவர் வெற்றி."}};
const $=id=>document.getElementById(id);
let lang='en',mute=false,mood=1,seedK=0,spd=1,mode='menu',S,disp=Array(14).fill(5),sd=[0,0],hand=null,busy=false,over=false,token=0,hover=-1,stKey='',sayKey='',rec={w:0,l:0,d:0};
let online=false,view=0,net=null,log='',oLog='',rnd=0,oRnd=0,opp=null;const hist=new Set(),ripples=[];let prev=[],pvI=-2,rot=0;const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
try{rec=JSON.parse(localStorage.getItem('pg-rec'))||rec}catch(e){}
const t=k=>T[lang][k];
function applyLang(){document.documentElement.lang=lang;document.querySelectorAll('[data-t]').forEach(e=>e.textContent=t(e.dataset.t));
 $('bLang').textContent=lang==='en'?'தமிழ்':'English';
 [...$('gMood').querySelectorAll('button')].forEach((b,i)=>b.textContent=t('moods')[i]);
 [...$('gSeed').querySelectorAll('button')].forEach((b,i)=>b.textContent=t('seedN')[i]);
 $('bSpd').textContent=t('speed')+' '+'»'.repeat(spd+1);
 $('rec').textContent=(rec.w+rec.l+rec.d)?`${t('you')} ${rec.w} · ${t('paatti')} ${rec.l} · =${rec.d}`:'';
 setSt(stKey);setSay(sayKey)}
function setSt(k){stKey=k;$('say').classList.toggle('think',k==='think');$('st').textContent=k?t(k):''}
function setSay(k){sayKey=k;$('say').textContent=k?'👵 '+t(k):'\u00a0'}
function pills(el,n,get,set){for(let i=0;i<n;i++){const b=document.createElement('button');b.onclick=()=>{set(i);[...el.querySelectorAll('button')].forEach((x,j)=>x.classList.toggle('on',j===get()))};el.appendChild(b)}el.querySelectorAll('button')[get()].classList.add('on')}
pills($('gMood'),3,()=>mood,i=>mood=i);pills($('gSeed'),3,()=>seedK,i=>seedK=i);

// audio
let AC;function tone(f,d=.09,g=.12,type='triangle',at=0){if(mute)return;try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();const o=AC.createOscillator(),v=AC.createGain(),n=AC.currentTime+at;o.type=type;o.frequency.setValueAtTime(f,n);v.gain.setValueAtTime(g,n);v.gain.exponentialRampToValueAtTime(.0001,n+d);o.connect(v);v.connect(AC.destination);o.start(n);o.stop(n+d)}catch(e){}}
const snd={drop:()=>tone(520+Math.random()*260,.07,.1,'triangle'),pick:()=>tone(240,.12,.12,'sine'),cap:()=>{tone(660,.12,.12);tone(880,.18,.12,'triangle',.09)},pasu:()=>[523,659,784,1047].forEach((f,i)=>tone(f,.2,.12,'triangle',i*.08)),end:w=>(w?[523,659,784,1047]:[392,330,262]).forEach((f,i)=>tone(f,.28,.12,'sine',i*.14))};

// rules engine
function sim(s,p){const pits=s.pits.slice(),st=s.store.slice(),ev=[],me=s.turn;let i=p,g=0;const seen=new Set();
 while(g++<2000){const key=pits.join()+'|'+i;if(seen.has(key))break;seen.add(key);const n=pits[i];pits[i]=0;ev.push({t:'pick',i,n});let c=i,last=false;
  for(let k=0;k<n;k++){const f=c;c=(c+1)%14;pits[c]++;ev.push({t:'drop',i:c,from:f});
   if(pits[c]===4){const o=c<7?0:1;st[o]+=4;pits[c]=0;ev.push({t:'cap',i:c,who:o,n:4,pasu:1});if(k===n-1)last=true}}
  if(last)break;
  if(pits[c]>1){i=c;continue}
  const nx=(c+1)%14;if(pits[nx]>0){ev.push({t:'cap',i:nx,who:me,n:pits[nx]});st[me]+=pits[nx];pits[nx]=0}
  break}
 return{s:{pits,store:st,turn:1-me,moves:s.moves+1},ev}}
const sum=(a,x,y)=>{let r=0;for(let i=x;i<y;i++)r+=a[i];return r};
const moves=s=>{const a=s.turn?7:0,r=[];for(let i=a;i<a+7;i++)if(s.pits[i]>0)r.push(i);return r};
const ended=s=>!moves(s).length;
const val=s=>s.store[1]-s.store[0]+.08*(sum(s.pits,7,14)-sum(s.pits,0,7));
function mm(s,d){const m=moves(s);if(!d||!m.length)return val(s);let b=s.turn?-1e9:1e9;for(const p of m){const v=mm(sim(s,p).s,d-1);b=s.turn?Math.max(b,v):Math.min(b,v)}return b}
function aiPick(s){const m=moves(s);if(mood===0&&Math.random()<.4)return m[Math.random()*m.length|0];let bv=-1e9,bp=m[0];
 for(const p of m){const v=mm(sim(s,p).s,[0,1,3][mood])+Math.random()*.02;if(v>bv){bv=v;bp=p}}return bp}

// layout + geometry
const cv=$('cv'),ctx=cv.getContext('2d');let W,H,u,ox,oy,mx=0,my=0,smx=0,smy=0;
function size(){const D=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;cv.width=W*D;cv.height=H*D;ctx.setTransform(D,0,0,D,0,0)}
function layout(){rot=mode==='play'&&W<H*.8&&W<700?Math.PI/2:0;if(rot){u=Math.min((W-24)/3.5,(H*.62)/9,100);ox=W/2-4.5*u;oy=H/2+30-1.75*u}else{u=Math.min((W-28)/9,(H*(mode==='menu'?.3:.5))/3.5,100);ox=(W-9*u)/2;oy=mode==='menu'?H-3.5*u-Math.max(24,H*.04):(H-3.5*u)/2+34}}
const inv=(px,py)=>{if(!rot)return[px,py];const cx=ox+4.5*u,cy=oy+1.75*u;return[cx+(py-cy),cy-(px-cx)]};
const tx=(s,x,y)=>{ctx.save();ctx.translate(x,y);ctx.rotate(-rot);ctx.fillText(s,0,0);ctx.restore()};
addEventListener('resize',size);size();
const pitB=i=>{if(view)i=(i+7)%14;return i<7?[1.5+i,2.5]:[14.5-i,1]};
const stoB=w=>(view?1-w:w)?[.55,1.75]:[8.45,1.75];
const P=b=>[ox+b[0]*u,oy+b[1]*u];
const rr=(x,y,w,h,r)=>{ctx.beginPath();ctx.roundRect?ctx.roundRect(x,y,w,h,r):ctx.rect(x,y,w,h)};
const grain=Array.from({length:46},()=>[Math.random(),Math.random()*.9,.15+Math.random()*.5,Math.random()*.08]);

// flying seeds
const fl=[];
function fly(a,b,cb,delay=0){fl.push({a,b,t0:performance.now()+delay,dur:RM?1:230+Math.random()*60,cb,k:Math.random()*6})}
const sl=ms=>new Promise(r=>setTimeout(r,ms));
const drain=async tk=>{while(fl.length&&tk===token)await sl(16)};
const STEP=()=>[330,200,70][spd];

function seed(x,y,s,k){ctx.save();ctx.translate(x,y);ctx.rotate(k*2.4);
 if(seedK===0){ctx.fillStyle='#c8312b';ctx.beginPath();ctx.arc(0,0,s*.62,0,6.3);ctx.fill();ctx.fillStyle='#2a0907';ctx.beginPath();ctx.arc(s*.12,0,s*.2,0,6.3);ctx.fill();ctx.fillStyle='rgba(255,255,255,.5)';ctx.beginPath();ctx.arc(-s*.2,-s*.22,s*.13,0,6.3);ctx.fill()}
 else if(seedK===1){ctx.fillStyle='#4b2412';ctx.beginPath();ctx.ellipse(0,0,s*.78,s*.52,0,0,6.3);ctx.fill();ctx.strokeStyle='#9a6a45';ctx.lineWidth=s*.12;ctx.beginPath();ctx.moveTo(-s*.4,-s*.15);ctx.lineTo(s*.3,-s*.18);ctx.stroke()}
 else{ctx.fillStyle='#f4e8cb';ctx.beginPath();ctx.ellipse(0,0,s*.82,s*.5,0,0,6.3);ctx.fill();ctx.strokeStyle='#a2825a';ctx.lineWidth=s*.12;ctx.beginPath();ctx.moveTo(-s*.55,0);ctx.lineTo(s*.55,0);ctx.stroke()}
 ctx.restore()}

function draw(now){
 smx+=(mx-smx)*.07;smy+=(my-smy)*.07;
 document.documentElement.style.setProperty('--px',RM?0:smx.toFixed(3));document.documentElement.style.setProperty('--py',RM?0:smy.toFixed(3));
 layout();ctx.clearRect(0,0,W,H);ctx.save();if(rot){const cx=ox+4.5*u,cy=oy+1.75*u;ctx.translate(cx,cy);ctx.rotate(rot);ctx.translate(-cx,-cy)}
 const bw=9*u,bh=3.5*u,sx=RM?0:smx*u*.05,sy=RM?0:smy*u*.05;
 ctx.fillStyle='rgba(0,0,0,.35)';rr(ox+4,oy+u*.2,bw,bh,u*.5);ctx.fill();
 let g=ctx.createLinearGradient(0,oy,0,oy+bh);g.addColorStop(0,'#94491f');g.addColorStop(1,'#64300f');ctx.fillStyle=g;rr(ox,oy,bw,bh,u*.5);ctx.fill();
 ctx.save();rr(ox,oy,bw,bh,u*.5);ctx.clip();for(const q of grain){ctx.strokeStyle=`rgba(40,15,3,${q[3]+.04})`;ctx.lineWidth=1+q[2]*2;ctx.beginPath();ctx.moveTo(ox,oy+q[1]*bh+q[2]*8);ctx.bezierCurveTo(ox+bw*.3,oy+q[1]*bh-q[2]*10,ox+bw*.7,oy+q[1]*bh+q[2]*10,ox+bw,oy+q[1]*bh);ctx.stroke()}ctx.restore();
 ctx.strokeStyle='rgba(255,220,160,.35)';ctx.lineWidth=2;rr(ox+4,oy+4,bw-8,bh-8,u*.46);ctx.stroke();
 ctx.fillStyle='#e0b24a';for(const [a,b] of [[.28,.28],[8.72,.28],[.28,3.22],[8.72,3.22]]){ctx.beginPath();ctx.arc(ox+a*u,oy+b*u,u*.07,0,6.3);ctx.fill()}
 const hole=(x,y,r,tall)=>{const gg=ctx.createRadialGradient(x,y-r*.3,r*.1,x,y,r*1.15);gg.addColorStop(0,'#1a0a04');gg.addColorStop(.8,'#3a1b0a');gg.addColorStop(1,'#5b2c12');ctx.fillStyle=gg;ctx.beginPath();ctx.arc(x,y,r,0,6.3);ctx.fill();ctx.strokeStyle='rgba(255,220,160,.28)';ctx.lineWidth=2;ctx.stroke()};
 const canPlay=mode==='play'&&S&&S.turn===view&&!busy&&!over;
 if(!canPlay){prev=[];pvI=-2}else if(hover!==pvI){pvI=hover;prev=hover>=0&&S.pits[hover]>0?sim(S,hover).ev:[]}
 for(let w=0;w<2;w++){const [x,y]=P(stoB(w));ctx.fillStyle='#2b1206';rr(x-.45*u,y-1.4*u,.9*u,2.8*u,.45*u);ctx.fill();ctx.strokeStyle='rgba(255,220,160,.3)';ctx.lineWidth=2;ctx.stroke();
  const n=Math.min(sd[w],48);for(let k=0;k<n;k++)seed(x+((k%3)-1)*.26*u+Math.sin(k*5)*.04*u,y+1.15*u-Math.floor(k/3)*.165*u,.13*u,k+w*7);
  ctx.fillStyle=w?'#f2b632':'#fff6e3';ctx.font=`800 ${.42*u}px ${getComputedStyle(document.body).getPropertyValue('--disp')||'sans-serif'}`;ctx.textAlign='center';tx(sd[w],x,y-1.5*u+.02*u)}
 for(let i=0;i<14;i++){const [x,y]=P(pitB(i)),r=.46*u;hole(x,y,r);
  const n=disp[i],sh=Math.min(n,70);for(let k=0;k<sh;k++){const a=k*2.4+i,L=Math.floor(k/24),rad=r*.68*Math.sqrt(((k%24)+.5)/Math.min(Math.max(sh,9),24));seed(x+Math.cos(a)*rad+sx*(1+L),y+Math.sin(a)*rad+sy*(1+L)-L*.05*u,.125*u*(sh>24?.9:1),k+i)}
  if(n>0){ctx.fillStyle='rgba(255,246,227,.85)';ctx.font=`600 ${.3*u}px system-ui`;ctx.textAlign='center';tx(n,x,pitB(i)[1]>1.75?y+.78*u:y-.62*u)}
  if(canPlay&&Math.floor(i/7)===view&&S.pits[i]>0){ctx.strokeStyle=`rgba(242,182,50,${.55+.45*Math.sin(now/260+i)})`;ctx.lineWidth=3;ctx.beginPath();ctx.arc(x,y,r+4,0,6.3);ctx.stroke();if(hover===i){ctx.fillStyle='rgba(242,182,50,.22)';ctx.beginPath();ctx.arc(x,y,r,0,6.3);ctx.fill()}}}
 if(prev.length){ctx.strokeStyle='rgba(242,182,50,.95)';ctx.lineWidth=2.5;ctx.setLineDash([5,5]);for(const e of prev.slice(1,1+prev[0].n)){if(e.t!=='drop')break;const [x,y]=P(pitB(e.i));ctx.beginPath();ctx.arc(x,y,.5*u,0,6.3);ctx.stroke()}ctx.setLineDash([])}
 if(hand&&hand.n>0){const [x,y]=P(pitB(hand.i));const yy=pitB(hand.i)[1]>1.75?y-.95*u:y+.95*u;ctx.fillStyle='#f2b632';ctx.beginPath();ctx.arc(x,yy,.26*u,0,6.3);ctx.fill();ctx.fillStyle='#2b1606';ctx.font=`800 ${.32*u}px system-ui`;ctx.textAlign='center';tx(hand.n,x,yy+.11*u)}
 for(let i=ripples.length-1;i>=0;i--){const q=ripples[i],k=(now-q.t)/380;if(k>=1){ripples.splice(i,1);continue}const [x,y]=P(pitB(q.i));ctx.strokeStyle=`rgba(255,220,160,${.5*(1-k)})`;ctx.lineWidth=2;ctx.beginPath();ctx.arc(x,y,.3*u+k*.22*u,0,6.3);ctx.stroke()}
 for(let i=fl.length-1;i>=0;i--){const f=fl[i],k=(now-f.t0)/f.dur;if(k<0)continue;if(k>=1){f.cb&&f.cb();fl.splice(i,1);continue}
  const [x0,y0]=P(f.a),[x1,y1]=P(f.b),e=k*k*(3-2*k),x=x0+(x1-x0)*e,y=y0+(y1-y0)*e,h=Math.sin(Math.PI*k)*.55*u;
  ctx.fillStyle='rgba(0,0,0,.3)';ctx.beginPath();ctx.ellipse(x,y+3,.1*u,.05*u,0,0,6.3);ctx.fill();seed(x,y-h,.14*u,f.k)}
 ctx.restore();requestAnimationFrame(draw)}
requestAnimationFrame(draw);

// game flow
async function play(ev,tk){for(const e of ev){if(tk!==token)return false;
  if(e.t==='pick'){await drain(tk);disp[e.i]=0;hand={i:e.i,n:e.n};snd.pick();await sl(STEP()*.8)}
  else if(e.t==='drop'){if(hand)hand.n--;fly(pitB(e.from),pitB(e.i),()=>{disp[e.i]++;snd.drop();ripples.push({i:e.i,t:performance.now()})});await sl(STEP())}
  else{await drain(tk);disp[e.i]=0;if(e.pasu){if(!online)setSay('sayPasu');snd.pasu()}else{if(!online)setSay(e.who===0?'sayCapH':'sayCapP');snd.cap()}
   for(let k=0;k<e.n;k++)fly(pitB(e.i),stoB(e.who),()=>sd[e.who]++,k*(spd===2?15:45));await sl(e.n*(spd===2?15:45)+(spd===2?120:380))}}
 return true}
async function doMove(p,rm){if(online&&!rm){log+=ch(p);net.r.presence({log})}busy=true;const tk=token;setSt('sowing');const r=sim(S,p);let ok=true;try{ok=await play(r.ev,tk);await drain(tk)}catch(err){console.error(err)}if(!ok)return;
 S=r.s;disp=S.pits.slice();sd=S.store.slice();hand=null;busy=false;next();syncNet()}
function next(){const key=S.pits.join()+'|'+S.turn+'|'+S.store.join();if(ended(S)||hist.has(key))return finish();hist.add(key);if(S.turn===view)setSt('yourTurn');else if(online)setSt('waitF');else{setSt('think');const tk=token;setTimeout(()=>{if(tk===token)doMove(aiPick(S))},750)}}
function finish(){over=true;const sc=S.store.slice();for(let i=0;i<14;i++)sc[i<7?0:1]+=S.pits[i];sd=sc;disp=Array(14).fill(0);
 const me=sc[view],ot=sc[1-view],res=me>ot?'w':me<ot?'l':'d';rec[res]++;try{localStorage.setItem('pg-rec',JSON.stringify(rec))}catch(e){}
 snd.end(res==='w');setSt('');setSay(online?'':res==='w'?'sayWin':'sayLose');$('rs0').textContent=me;$('rs1').textContent=ot;$('rl1').dataset.t=online?'friend':'paatti';$('rl1').textContent=t(online?'friend':'paatti');$('rt').textContent=t(res==='w'?'win':res==='l'?(online?'loseF':'lose'):'draw');
 const tk=token;setTimeout(()=>{if(tk===token)$('res').classList.remove('hide')},900)}
async function start(on){token++;const tk=token;online=!!on;if(!online)view=0;else if(net)net.r.presence({log:'',rnd});over=false;busy=true;mode='play';fl.length=0;hand=null;hist.clear();S={pits:Array(14).fill(5),store:[0,0],turn:0,moves:0};disp=Array(14).fill(0);sd=[0,0];
 ['hero','res','fr'].forEach(i=>$(i).classList.add('hide'));['hud','bar'].forEach(i=>$(i).classList.remove('hide'));setSt('');setSay(online?'':'sayStart');
 let n=0;for(let i=0;i<14;i++)for(let k=0;k<5;k++){const ii=i;fly([4.5,1.75],pitB(ii),()=>{disp[ii]++;if(!(n++%3))snd.drop()},(i*5+k)*22)}
 await sl(14*5*22+420);if(tk!==token)return;busy=false;next();syncNet()}
function menu(){token++;leaveNet();mode='menu';over=false;busy=false;fl.length=0;hand=null;disp=Array(14).fill(5);sd=[0,0];['hud','bar','res','how','fr'].forEach(i=>$(i).classList.add('hide'));$('hero').classList.remove('hide');applyLang()}

// online play: moves travel as a shared log in room presence; both sides replay the same deterministic rules
const ch=i=>String.fromCharCode(97+i),ix=c=>c.charCodeAt(0)-97;
const gen=()=>Array.from({length:5},()=>'abcdefghjkmnpqrstuvwxyz23456789'[Math.random()*31|0]).join('');
function leaveNet(){if(net){clearTimeout(net.tm);try{net.off();net.r.leave()}catch(e){}}net=null;online=false;view=0;opp=null;log='';oLog='';oRnd=0;rnd=0}
async function openRoom(code,role){leaveNet();if(!(window.claude&&claude.use))return null;let room;try{room=await claude.use('room')}catch(e){}if(!room)return null;
 let r;try{r=await room.join('pg-'+code)}catch(e){return null}
 net={r,code,role};net.off=r.onPeers(onPeers,()=>{});r.presence({app:'pg',role,log:'',rnd:0});return net}
function onPeers(){if(!net)return;const o=net.r.peers().find(q=>!q.isMe&&q.presence&&q.presence.app==='pg'&&q.presence.role!==net.role);
 if(!o){if(opp&&mode==='play'&&!over)setSt('friendLeft');opp=null;return}
 const pr=o.presence;oLog=typeof pr.log==='string'?pr.log:'';oRnd=typeof pr.rnd==='number'?pr.rnd:0;
 if(!opp){opp=o.peer;clearTimeout(net.tm);if(mode!=='play'){view=net.role==='host'?0:1;log='';oLog='';rnd=0;start(true);return}}
 if(oRnd>rnd){rnd=oRnd;log='';oLog='';start(true);return}
 syncNet()}
function syncNet(){if(!online||!net||busy||over||mode!=='play'||!S||oRnd!==rnd)return;
 if(oLog.length>log.length&&oLog.startsWith(log)){const c=oLog[log.length],p=ix(c);if(S.turn!==view&&moves(S).includes(p)){log+=c;net.r.presence({log});doMove(p,true)}}}
function rematch(){if(online&&net){rnd++;log='';oLog='';start(true)}else start()}

// input
cv.addEventListener('pointermove',e=>{mx=e.clientX/W-.5;my=e.clientY/H-.5;hover=-1;if(mode==='play')for(let k=0;k<7;k++){const i=k+view*7,[x,y]=P(pitB(i));if(Math.hypot(...inv(e.clientX,e.clientY).map((v,j)=>v-(j?y:x)))<.55*u)hover=i}cv.style.cursor=hover>=0&&S.pits[hover]>0&&!busy&&S.turn===view?'pointer':'default'});
cv.addEventListener('pointerdown',e=>{if(mode!=='play'||busy||over||S.turn!==view)return;for(let k=0;k<7;k++){const i=k+view*7,[x,y]=P(pitB(i));if(Math.hypot(...inv(e.clientX,e.clientY).map((v,j)=>v-(j?y:x)))<.6*u&&S.pits[i]>0){doMove(i);return}}});
addEventListener('keydown',e=>{if(e.key==='Escape')$('how').classList.add('hide');const n=+e.key;if(n>=1&&n<=7&&mode==='play'&&!busy&&!over&&S.turn===view&&S.pits[n-1+view*7]>0)doMove(n-1+view*7)});
$('bPlay').onclick=()=>start();$('bAgain').onclick=rematch;$('bRe').onclick=rematch;$('bMenu').onclick=menu;$('bMenu2').onclick=menu;
$('bHow').onclick=$('bHow2').onclick=()=>$('how').classList.remove('hide');$('bClose').onclick=()=>$('how').classList.add('hide');
$('bLang').onclick=()=>{lang=lang==='en'?'ta':'en';applyLang()};
$('bSnd').onclick=()=>{mute=!mute;$('bSnd').textContent=mute?'🔇':'🔊'};
$('bSpd').onclick=()=>{spd=(spd+1)%3;applyLang()};
const frShow=id=>{['frA','frC','frJ'].forEach(x=>$(x).classList.toggle('hide',x!==id));$('frMsg').textContent=''};
$('bFr').onclick=()=>{leaveNet();frShow('frA');$('fr').classList.remove('hide')};
$('bFrBack').onclick=()=>{if(!$('frA').classList.contains('hide')){$('fr').classList.add('hide')}else{leaveNet();frShow('frA')}};
$('bCreate').onclick=async()=>{frShow('frC');const c=gen(),n=await openRoom(c,'host');if(!n){$('frMsg').textContent=t('unavail');return}$('codeV').textContent=c.toUpperCase();$('frMsg').textContent=t('waitJoin')};
$('bConn').onclick=()=>{frShow('frJ');$('code').value='';$('code').focus()};
$('bCopy').onclick=async()=>{try{await navigator.clipboard.writeText($('codeV').textContent);$('bCopy').textContent=t('copied');setTimeout(()=>$('bCopy').textContent=t('copy'),1500)}catch(e){}};
$('bJoin').onclick=async()=>{const c=$('code').value.trim().toLowerCase();if(!/^[a-z0-9]{5}$/.test(c)){$('frMsg').textContent=t('noGame');return}
 $('frMsg').textContent='…';const n=await openRoom(c,'guest');if(!n){$('frMsg').textContent=t('unavail');return}
 n.tm=setTimeout(()=>{if(!opp){$('frMsg').textContent=t('noGame');leaveNet()}},7000)};
applyLang();
