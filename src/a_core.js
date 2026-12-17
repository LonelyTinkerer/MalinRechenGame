"use strict";
const cv=document.getElementById('c'),g=cv.getContext('2d'),W=480,H=720;
function fit(){const s=Math.min(innerWidth/W,innerHeight/H),d=Math.min(devicePixelRatio||1,2);cv.style.width=W*s+'px';cv.style.height=H*s+'px';cv.width=Math.round(W*s*d);cv.height=Math.round(H*s*d);g.setTransform(cv.width/W,0,0,cv.height/H,0,0)}
addEventListener('resize',fit);fit();

/* ---------- storage ---------- */
// stars: best stars per place+level, tickets: reward games earned per place, best: reward game records
let save={stars:{},tickets:{},best:{},sound:true};
try{Object.assign(save,JSON.parse(localStorage.getItem('malin')||'{}'))}catch(e){}
const persist=()=>{try{localStorage.setItem('malin',JSON.stringify(save))}catch(e){}};
function record(k,v){const o=save.best[k];if(o===undefined||v>o){save.best[k]=v;persist();return true}return false}
const totalStars=()=>Object.values(save.stars).reduce((a,b)=>a+b,0);

/* ---------- sound ---------- */
let ac;function audio(){ac=ac||new(window.AudioContext||window.webkitAudioContext)();if(ac.state!=='running')ac.resume();return ac}
function beep(f,d=.08,type='square',when=0,vol=.05){if(!save.sound)return;try{audio();const o=ac.createOscillator(),v=ac.createGain(),t=ac.currentTime+when;o.type=type;o.frequency.value=f;v.gain.setValueAtTime(vol,t);v.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(v);v.connect(ac.destination);o.start(t);o.stop(t+d)}catch(e){}}
const fanfare=()=>[523,659,784,1047].forEach((f,i)=>beep(f,.18,'triangle',i*.12));
const sad=()=>{beep(220,.25,'sawtooth');beep(150,.4,'sawtooth',.2)};
const ding=()=>{beep(880,.1,'triangle');beep(1320,.15,'triangle',.08)};

/* ---------- drawing helpers ---------- */
const rnd=(a,b)=>a+Math.random()*(b-a),ri=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
function rr(x,y,w,h,r,fill,stroke,lw){g.beginPath();g.roundRect(x,y,w,h,r);if(fill){g.fillStyle=fill;g.fill()}if(stroke){g.strokeStyle=stroke;g.lineWidth=lw||2;g.stroke()}}
function circ(x,y,r,fill,stroke,lw){g.beginPath();g.arc(x,y,Math.max(0,r),0,7);if(fill){g.fillStyle=fill;g.fill()}if(stroke){g.strokeStyle=stroke;g.lineWidth=lw||2;g.stroke()}}
function ell(x,y,a,b,fill,stroke,lw,rot){g.beginPath();g.ellipse(x,y,Math.max(0,a),Math.max(0,b),rot||0,0,7);if(fill){g.fillStyle=fill;g.fill()}if(stroke){g.strokeStyle=stroke;g.lineWidth=lw||2;g.stroke()}}
function poly(pts,fill,stroke,lw){g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();if(fill){g.fillStyle=fill;g.fill()}if(stroke){g.strokeStyle=stroke;g.lineWidth=lw||2;g.stroke()}}
function line(x1,y1,x2,y2,c,lw){g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.strokeStyle=c;g.lineWidth=lw||2;g.lineCap='round';g.stroke()}
function stroke(a,c,w){g.beginPath();a.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.lineJoin='round';g.stroke()}
function text(s,x,y,size,col,align,outline){g.font=`900 ${size}px "Trebuchet MS",sans-serif`;g.textAlign=align||'center';g.textBaseline='middle';if(outline){g.lineJoin='round';g.lineWidth=size/5;g.strokeStyle=outline;g.strokeText(s,x,y)}g.fillStyle=col||'#fff';g.fillText(s,x,y)}
function wrap(s,w,size){g.font=`900 ${size}px "Trebuchet MS",sans-serif`;const out=[];let l='';for(const word of s.split(' ')){const n=l?l+' '+word:word;if(l&&g.measureText(n).width>w){out.push(l);l=word}else l=n}out.push(l);return out}
function star(x,y,r,fill,strokeC){const p=[];for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,q=i%2?r*.45:r;p.push([x+Math.cos(a)*q,y+Math.sin(a)*q])}poly(p,fill,strokeC||INK,1.5)}
function stars(x,y,n,r){for(let i=0;i<3;i++)star(x+(i-1)*r*2.3,y,r,i<n?'#ffd23f':'rgba(20,48,74,.18)',i<n?INK:'rgba(20,48,74,.3)')}

/* ---------- input ---------- */
let btns=[],keys={},held=null,scene;
function button(label,x,y,w,h,fn,col,size,dis){btns.push({x,y,w,h,fn:dis?()=>{}:fn});g.globalAlpha=dis?.45:1;rr(x,y+4,w,h,12,'rgba(0,0,0,.3)');rr(x,y,w,h,12,col||'#e8413c','#fff',3);text(label,x+w/2,y+h/2+1,size||20);g.globalAlpha=1}
const pos=e=>{const r=cv.getBoundingClientRect();return{x:(e.clientX-r.left)*W/r.width,y:(e.clientY-r.top)*H/r.height}};
function press(k){if(!keys[k]){keys[k]=true;scene.key&&scene.key(k)}}
cv.addEventListener('pointerdown',e=>{e.preventDefault();try{cv.setPointerCapture(e.pointerId)}catch(_){}try{audio()}catch(_){}
 const p=pos(e);for(let i=btns.length-1;i>=0;i--){const b=btns[i];if(p.x>=b.x&&p.x<=b.x+b.w&&p.y>=b.y&&p.y<=b.y+b.h){if(b.key){held=b.key;press(b.key)}else{beep(440,.04);b.fn()}return}}
 scene.down&&scene.down(p)});
cv.addEventListener('pointermove',e=>{if(scene.move&&e.buttons)scene.move(pos(e))});
function up(e){if(held){keys[held]=false;held=null}scene.up&&scene.up()}
cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
addEventListener('keydown',e=>{const m={a:'ArrowLeft',d:'ArrowRight'},k=m[e.key]||e.key;if(k.startsWith('Arrow')||k===' '||k==='Enter'||k==='Backspace')e.preventDefault();if(!e.repeat)press(k);if(k==='Escape')toMap()});
addEventListener('keyup',e=>{const m={a:'ArrowLeft',d:'ArrowRight'};keys[m[e.key]||e.key]=false});
function go(s){scene=s;keys={};held=null;btns=[]}

function topbar(title,right,back){rr(0,0,W,52,0,'#14304a');button('◀',8,8,46,36,back||toMap,'#2f7fb5',18);text(title,W/2,27,20);if(right)text(right,W-10,27,17,'#ffd23f','right')}
function bubble(str,x,y,w,size,tail){const l=wrap(str,w-24,size),h=l.length*(size+4)+18;rr(x,y,w,h,14,'#fff',INK,2.5);if(tail!=null){poly([[tail-10,y+h-2],[tail+10,y+h-2],[tail,y+h+16]],'#fff',INK,2);g.fillStyle='#fff';g.fillRect(tail-9,y+h-4,18,3)}l.forEach((s,i)=>text(s,x+w/2,y+11+size/2+i*(size+4),size,'#14304a'));return h}
// end-of-game card: title, lines of text, buttons [[label,fn],...]
function panel(title,lines,buttons,outfit){g.fillStyle='rgba(20,48,74,.45)';g.fillRect(0,0,W,H);btns.push({x:0,y:0,w:W,h:H,fn(){}});
 rr(30,190,420,340,22,'rgba(255,255,255,.97)','#14304a',4);text(title,240,230,30,'#e8413c');
 malin(105,440,.95,0,outfit||'casual');lines.forEach((l,i)=>text(l,290,290+i*32,19,'#14304a'));
 buttons.forEach((b,i)=>{const n=buttons.length,bw=(296-(n-1)*8)/n;button(b[0],142+i*(bw+8),455,bw,52,b[1],b[2]||(i?'#2f7fb5':'#e8413c'),n>2?16:18)})}
