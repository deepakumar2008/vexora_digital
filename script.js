const C={};let th=0;
function theme(n){th=n;const r=document.documentElement;r.dataset.t=n;const s=getComputedStyle(r),v=k=>s.getPropertyValue(k).trim();C.blue=v('--blue');C.gold=v('--gold');const b=parseInt(v('--bg').slice(1),16);C.fade=`rgba(${b>>16},${b>>8&255},${b&255},.45)`}
try{theme((+localStorage.getItem('vt')||0)%3)}catch(e){theme(0)}
document.getElementById('theme').onclick=()=>{theme((th+1)%3);try{localStorage.setItem('vt',th)}catch(e){}};
const $=s=>[...document.querySelectorAll(s)],S=$('.s'),N=S.length;
const cl=v=>Math.max(0,Math.min(1,v)),ease=v=>1-Math.pow(1-cl(v),3),rnd=i=>{const x=Math.sin(i*91.7)*43758.5;return x-Math.floor(x)};
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const svc=['Video Editing','AI Services','Web Development','Data Analytics','Graphic Design','Python Automation'];
const box=document.getElementById('svcs');
svc.forEach(t=>{const d=document.createElement('div');d.className='svc';d.textContent=t;box.append(d)});
const P=$('.p').map(sec=>{const w=sec.querySelector('.who'),C=+sec.dataset.c,R=+sec.dataset.rw,src=w.dataset.img,im=new Image();
w.style.setProperty('--img',`url(${src})`);w.style.setProperty('--r','0.75');im.onload=()=>w.style.setProperty('--r',im.width/im.height);im.src=src;
const bits=[];for(let r=0;r<R;r++)for(let c=0;c<C;c++){const e=document.createElement('i');e.style.clipPath=`inset(${r*100/R}% ${100-(c+1)*100/C}% ${100-(r+1)*100/R}% ${c*100/C}%)`;w.append(e);bits.push(e)}
return{w,bits,big:sec.querySelector('.big'),name:sec.querySelector('.name'),kind:R===1?0:C===1?1:2}});
const cv=document.getElementById('c'),g=cv.getContext('2d');let W,H;
const fv=document.getElementById('fx'),f=fv.getContext('2d');function size(){W=cv.width=fv.width=innerWidth;H=cv.height=fv.height=innerHeight}size();addEventListener('resize',size);
const stars=Array.from({length:380},(_,i)=>({x:rnd(i)-.5,y:rnd(i+500)-.5,z:rnd(i+900)}));
let p=0,mx=0,my=0,playing=false,last=0;
addEventListener('pointermove',e=>{mx=e.clientX/W-.5;my=e.clientY/H-.5});
const btn=document.getElementById('play'),max=()=>document.documentElement.scrollHeight-innerHeight;
function stop(){playing=false;btn.textContent='▶ Play'}
btn.onclick=()=>{if(playing)return stop();if(scrollY>max()-5)scrollTo(0,0);playing=true;pos=scrollY;btn.textContent='❚❚ Pause'};
['wheel','touchstart'].forEach(n=>addEventListener(n,e=>{if(e.target!==btn)stop()},{passive:true}));
let pos=0;
const puff=document.createElement('canvas');puff.width=puff.height=256;{const c=puff.getContext('2d');for(let n=0;n<40;n++){const px=128+(rnd(n)-.5)*130,py=128+(rnd(n+60)-.5)*130,r=25+rnd(n+120)*35,gr=c.createRadialGradient(px,py,0,px,py,r);gr.addColorStop(0,'rgba(190,205,225,.16)');gr.addColorStop(1,'rgba(190,205,225,0)');c.fillStyle=gr;c.fillRect(px-r,py-r,r*2,r*2)}}
function frame(t){
const dt=Math.min(.05,(t-last)/1000||0);last=t;
if(playing){pos+=max()/125*dt*(p>.5&&p<4.5?.55:1);scrollTo(0,pos);if(pos>=max())stop()}
const goal=cl(scrollY/max())*(N-1),old=p;const sp=dt*(p>.5&&p<4.5?.32:.55);p+=calm?goal-p:Math.max(-sp,Math.min(sp,(goal-p)*Math.min(1,dt*2.5)));
const speed=calm?0:Math.min(1,Math.abs(p-old)*14);
g.fillStyle=C.fade;g.fillRect(0,0,W,H);
g.lineCap='round';
for(const s of stars){const z0=s.z;s.z-=calm?0:dt*(.06+speed*1.6);if(s.z<=.02){s.z=1}
const x=W/2+s.x*W/s.z*.6,y=H/2+s.y*H/s.z*.6,k=1+speed*.25;
g.strokeStyle=`rgba(190,208,235,${1-s.z})`;g.lineWidth=(1-s.z)*2.5;g.beginPath();g.moveTo(x,y);g.lineTo(W/2+(x-W/2)*k+.1,H/2+(y-H/2)*k);g.stroke()}
S.forEach((el,i)=>{const d=p-i,on=Math.abs(d)<.65;el.style.visibility=on?'visible':'hidden';if(!on)return;
const out=cl((d-.25)/.4),inn=ease((d+.65)/.5);
el.style.opacity=cl((.65-Math.abs(d))/.3);
const q=1-inn,m=i%4,tf=m===0?`rotateZ(${q*-200}deg)`:m===1?`rotateX(${q*95-out*60}deg)`:m===2?`translateX(${(q-out)*60}vw) rotateY(${q*90-out*90}deg)`:`rotateZ(${out*45}deg) rotateY(${q*-180}deg)`;
el.style.transform=calm?'none':`translateZ(${out*700-q*900}px) ${tf} rotateY(${mx*10}deg) rotateX(${-my*7}deg)`;
el.style.filter=calm||Math.abs(d)<.22?'none':`blur(${(Math.abs(d)-.22)*14}px)`;
const ring=el.querySelector('.ring');if(ring)ring.style.transform=`rotateX(70deg) rotateZ(${t/55}deg) scale(${1+d})`});
P.forEach((o,k)=>{const d=p-(k+1);if(Math.abs(d)>=.65)return;
const r=cl((d+.55)/.65),a=calm?1:r*r*(3-2*r),q=1-a;
const e=o.bits[0],glow='drop-shadow(-8px 0 18px color-mix(in srgb,var(--blue) 67%,transparent)) drop-shadow(8px 0 18px color-mix(in srgb,var(--gold) 53%,transparent))',z=1+cl(d)*.1;
if(k===0){o.w.style.transform=`translateY(${q*22}%) scale(${z+q*.12})`;o.w.style.filter=q<.002?glow:`blur(${q*22}px) brightness(${a}) ${glow}`}
if(k===1){e.style.clipPath=q<.002?'none':`circle(${a*110}% at 50% 28%)`;o.w.style.transform=`scale(${z+q*.45})`}
if(k===2){o.w.style.transform=`translateX(${q*35}vw) rotateY(${-q*100}deg) scale(${z})`;o.w.style.filter=q<.002?glow:`brightness(${1+q*2.5}) ${glow}`}
o.big.style.transform=`translateX(${-d*45}vw) translateZ(-200px) scale(1.2)`;
o.name.style.transform=`translate3d(${d*-20}vw,0,120px) scale(${1+q})`;o.name.style.opacity=a});
$('.svc').forEach((e,j)=>{const a=j*60+(p-5)*180+t/220,R=Math.min(W*.55,420);
e.style.transform=`translateY(${(j-2.5)*Math.min(H*.12,100)}px) rotateY(${a}deg) translateZ(${R*.6}px)`;e.style.opacity=.3+.7*cl(Math.cos(a*Math.PI/180))});
if(Math.abs(p-4)<.65){const a=calm?1:ease((p-3.45)/.6),q=1-a,sw=calm?0:Math.sin(t/2800);
$('.orb i').forEach((e,j)=>e.style.transform=`rotateY(${t/(45+j*20)+j*60}deg) rotateX(${t/(70+j*16)+j*55}deg)`);
document.querySelector('.floor').style.transform=`rotateX(78deg) rotateZ(${t/200}deg)`;
$('.m').forEach((e,j)=>{const s=j-1;e.style.transform=`translate3d(${s*(78+q*120)}%,${s?0:q*60}%,${(s?-80:70)-q*(s?200:-300)}px) rotateY(${-s*(22+q*70)+sw*7}deg)`})}
const edge=Math.abs((p%1)-.5),x=calm?0:cl(1-edge/.3),type=Math.floor(p)%4,u=p%1;
f.clearRect(0,0,W,H);
document.getElementById('stage').style.translate=x>.5?`${(Math.random()-.5)*x*14}px ${(Math.random()-.5)*x*14}px`:'0 0';
if(x>0){f.globalAlpha=x;f.shadowBlur=20;f.shadowColor=C.blue;
if(type===0){f.shadowBlur=0;for(let n=0;n<34;n++){const r=rnd(n+3),sz=(.25+r*.45)*Math.max(W,H),sx=rnd(n*7)*W+(u-.5)*(n%2?1:-1)*W*.5,sy=H*(1.15-rnd(n*13)*.5)-u*H*(.35+r*.5);f.globalAlpha=x*.5;f.save();f.translate(sx,sy);f.rotate(n+u*(n%2?2:-2));f.drawImage(puff,-sz/2,-sz/2,sz,sz*.8);f.restore()}f.globalAlpha=x;f.shadowBlur=20}
if(type===1)for(let n=0;n<6;n++){f.strokeStyle=n%2?C.gold:C.blue;f.lineWidth=10-n;f.beginPath();f.arc(W/2,H/2,Math.max(1,(u*1.6-n*.09)*Math.max(W,H)),0,7);f.stroke()}
if(type===2){const sx=(u-.2)*W*1.7,gr=f.createLinearGradient(sx-160,0,sx+160,0);gr.addColorStop(0,'transparent');gr.addColorStop(.5,'#eef2f8');gr.addColorStop(1,'transparent');f.fillStyle=gr;f.fillRect(sx-160,0,320,H);f.fillStyle='#c9d4e5';f.fillRect(0,H/2-2,W,4)}
if(type===3)for(let n=0;n<22;n++){f.fillStyle=['#c9d4e5',C.gold,C.gold][n%3];f.fillRect(Math.random()*W-60,Math.random()*H,60+Math.random()*W*.6,2+Math.random()*16)}
f.globalAlpha=1}
document.getElementById('flash').style.opacity=calm?0:cl(1-edge/.12)*.75;
requestAnimationFrame(frame)}
requestAnimationFrame(frame);
