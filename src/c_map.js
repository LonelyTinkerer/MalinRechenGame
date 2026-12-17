
/* ---------- places in Kirchberg ---------- */
const PLACES=[
 {id:'chor',name:'Kirche',sub:'Chor',x:215,y:205,col:'#8e5cc4',outfit:'chor',game:'Noten-Memory'},
 {id:'ski',name:'Skihang',sub:'Skifahren',x:385,y:120,col:'#2f7fb5',outfit:'ski',game:'Ski-Slalom'},
 {id:'turnen',name:'Turnhalle',sub:'Turnverein',x:345,y:470,col:'#d63384',outfit:'turnen',game:'Trampolin'}];
const placeById=id=>PLACES.find(p=>p.id===id);
const placeStars=id=>LEVELS.reduce((a,_,i)=>a+(save.stars[starKey({id},i)]||0),0);
let mapPos={x:240,y:660};

function snow(t,n,a){g.fillStyle=`rgba(255,255,255,${a||.8})`;for(let i=0;i<(n||40);i++){const x=(i*97.3+Math.sin(t*.8+i)*18)%W,y=(i*53.7+t*(30+i%5*8))%H;g.beginPath();g.arc(x,y,1.5+i%3,0,7);g.fill()}}

/* ---------- title ---------- */
function titleScene(){let t=0;return{draw(dt){t+=dt;
 g.fillStyle='#9fd4f5';g.fillRect(0,0,W,H);
 g.beginPath();g.moveTo(-20,420);g.bezierCurveTo(100,250,260,250,520,380);g.lineTo(520,720);g.lineTo(-20,720);g.closePath();g.fillStyle='#f4f8fb';g.fill();g.strokeStyle='#cfe0ea';g.lineWidth=3;g.stroke();
 for(const[x,y]of[[40,410],[70,380],[420,370],[450,390],[100,360]])pine(x,y,1.1,true);
 church(330,330,.9);
 g.fillStyle='#e6f0f5';g.fillRect(0,560,W,160);
 text('MALIN',240,70,64,'#ffd23f','center','#14304a');text('in Kirchberg',240,125,30,'#fff','center','#14304a');
 text('Rechnen & Spielen',240,165,20,'#14304a','center','#fff');
 const b=Math.abs(Math.sin(t*2.5))*16;
 malin(170,520-b,1.7,0,'casual',b>12?'up':'walk');
 // her three hobbies
 g.save();g.translate(330,470);g.rotate(Math.sin(t*2)*.1);text('♪',0,-80,44,'#8e5cc4','center','#fff');text('♫',40,-40,34,'#8e5cc4','center','#fff');g.restore();
 g.save();g.translate(380,520);g.rotate(-.5);rr(-50,-4,100,8,4,'#e8413c',INK,2);rr(-50,10,100,8,4,'#e8413c',INK,2);g.restore();
 snow(t,50);
 button('Los geht\'s!',90,600,300,74,()=>go(mapScene()),'#e8413c',30);
 text('⭐ '+totalStars(),240,700,16,'#14304a')},
 key(k){if(k==='Enter'||k===' ')go(mapScene())}}}

function church(x,y,s){g.save();g.translate(x,y);g.scale(s,s); // feet centre at x,y
 rr(-50,-46,80,46,2,'#f7f3ea',INK,2);poly([[-56,-44],[-10,-74],[36,-44]],'#9c4a32',INK,2);
 rr(30,-96,26,96,2,'#f7f3ea',INK,2);poly([[26,-94],[43,-150],[60,-94]],'#4f6f7c',INK,2);line(43,-150,43,-164,INK,2);line(37,-158,49,-158,INK,2);
 circ(43,-76,8,'#fff',INK,1.5);line(43,-76,43,-81,INK,1.5);line(43,-76,47,-76,INK,1.5);
 for(const wx of[-40,-20,0]){g.beginPath();g.moveTo(wx,-14);g.lineTo(wx,-28);g.arc(wx+5,-28,5,Math.PI,0);g.lineTo(wx+10,-14);g.closePath();g.fillStyle='#bfe3f5';g.fill();g.strokeStyle=INK;g.lineWidth=1.5;g.stroke()}
 rr(36,-24,14,24,6,'#6b4429',INK,1.5);g.restore()}
function gym(x,y,s){g.save();g.translate(x,y);g.scale(s,s);
 rr(-60,-50,120,50,3,'#e9d9b6',INK,2);rr(-64,-56,128,10,3,'#7a7f8a',INK,2);
 for(let i=0;i<5;i++)rr(-52+i*22,-40,16,22,2,'#bfe3f5',INK,1.5);rr(-10,-16,20,16,2,'#2f7fb5',INK,1.5);
 rr(-90,-34,30,34,2,'#f0c87a',INK,2);poly([[-94,-32],[-75,-46],[-56,-32]],'#b5523a',INK,2);g.restore()}

/* ---------- map of Kirchberg ---------- */
function emme(){g.beginPath();g.moveTo(80,52);g.bezierCurveTo(40,180,120,260,70,380);g.bezierCurveTo(30,480,110,580,60,740);g.lineTo(-10,740);g.lineTo(-10,52);g.closePath()}
function mapScene(){let target=null,t=0;const me=mapPos;
 const to=p=>{target=p;beep(600,.05)};
 return{draw(dt){t+=dt;
  g.fillStyle='#c9e5b0';g.fillRect(0,0,W,H);
  for(let i=0;i<30;i++)ell((i*131)%W,(i*89)%H+40,14,5,'rgba(255,255,255,.5)');
  // ski hill top right, with a lift
  g.beginPath();g.moveTo(230,52);g.bezierCurveTo(300,60,330,40,480,52);g.lineTo(480,300);g.bezierCurveTo(420,280,330,250,250,52);g.closePath();g.fillStyle='#f5f9fc';g.fill();g.strokeStyle='#cfe0ea';g.lineWidth=3;g.stroke();
  line(440,270,330,80,'#555',2);for(let i=0;i<5;i++){const f=((t*.05+i/5)%1),lx=440-110*f,ly=270-190*f;line(lx,ly,lx,ly+10,'#555',1.5);rr(lx-5,ly+10,10,6,2,'#e8413c')}
  for(const[x,y]of[[300,150],[460,120],[270,90],[350,240]])pine(x,y,.8,true);
  for(let i=0;i<3;i++){const f=(t*.15+i*.33)%1,sx=320+80*f+Math.sin(f*20)*20,sy=70+200*f;circ(sx,sy,3.5,['#e8413c','#2f7fb5','#2f9e44'][i])}
  // the Emme on the left
  emme();g.fillStyle='#6cc0e0';g.fill();g.strokeStyle='#3b93b8';g.lineWidth=3;g.stroke();
  for(let i=0;i<10;i++){const y=52+((t*35+i*72)%690),x=60+Math.sin(y/60)*16-(y>380?10:0);stroke([[x-6,y],[x+6,y+4]],'rgba(255,255,255,.7)',2)}
  text('Emme',38,560,15,'#fff','center','#2b6a8a');
  // main road and the Emme bridge to Alchenflüh
  stroke([[0,392],[160,388],[280,400],[480,380]],'#c8c2b6',16);g.setLineDash([8,8]);stroke([[0,392],[160,388],[280,400],[480,380]],'#fff',1.5);g.setLineDash([]);
  rr(20,378,90,28,4,null,'#7a7f8a',4);text('Hauptstrasse',400,372,11,'#5b4632','center','#fff');text('↖ Alchenflüh',40,420,11,'#5b4632','left','#fff');
  stroke([[200,640],[210,520],[260,470],[280,400]],'#d8d2c6',9);stroke([[260,400],[230,300],[215,235]],'#d8d2c6',8);
  // church hill
  ell(215,215,90,30,'#b7dc9a');church(205,212,.75);
  // school and gym
  gym(355,470,.85);
  // Malin's home
  house(190,612,1.4,'#fff7e8','#c0392b');text('Malins Haus',190,632,11,'#5b4632','center','#fff');
  for(const[x,y]of[[140,300],[300,320],[160,470],[420,560],[270,580],[140,560],[300,660],[420,650],[360,330]])house(x,y,1,['#efe2c6','#f4e8d0','#e8d5b5'][x%3]);
  for(const[x,y]of[[130,240],[150,680],[460,430],[230,700],[110,120],[160,150],[460,330],[250,380]])tree(x,y,.9,true);
  // place labels
  PLACES.forEach(p=>{const y=p.y+28,n=placeStars(p.id);rr(p.x-70,y,140,50,12,'#fff',p.col,3);text(p.name,p.x,y+16,17,'#14304a');text(p.sub+'  ⭐ '+n,p.x,y+36,13,p.col);btns.push({x:p.x-75,y:p.y-60,w:150,h:140,fn:()=>to(p)})});
  if(target){const dx=target.x-me.x,dy=target.y+26-me.y,d=Math.hypot(dx,dy),s=300*dt;if(d<=s){me.x=target.x;me.y=target.y+26;const p=target;target=null;go(placeScene(p));return}me.x+=dx/d*s;me.y+=dy/d*s}
  malin(me.x,me.y,.45,target?t*14:0,'casual');
  snow(t,25,.6);
  rr(0,0,W,52,0,'#14304a');text('Kirchberg – wohin?',190,27,21);button('🏠',420,8,52,36,()=>go(titleScene()),'#2f7fb5',18);
  text('Tippe auf einen Ort',240,706,14,'#14304a','center','#fff')}}}

/* ---------- a place: choose an exercise ---------- */
function placeBg(p,t){
 if(p.id==='ski'){g.fillStyle='#9fd4f5';g.fillRect(0,0,W,H);g.beginPath();g.moveTo(-20,260);g.lineTo(200,90);g.lineTo(520,300);g.lineTo(520,720);g.lineTo(-20,720);g.closePath();g.fillStyle='#f5f9fc';g.fill();for(const[x,y]of[[60,300],[420,330],[30,600],[460,640]])pine(x,y,1.2,true);snow(t,30)}
 else if(p.id==='chor'){g.fillStyle='#e9dcc3';g.fillRect(0,0,W,H);for(const wx of[40,400]){g.beginPath();g.moveTo(wx,320);g.lineTo(wx,120);g.arc(wx+20,120,20,Math.PI,0);g.lineTo(wx+40,320);g.closePath();g.fillStyle='#9fc6e8';g.fill();g.strokeStyle='#7a5a3a';g.lineWidth=4;g.stroke();line(wx+20,100,wx+20,320,'#7a5a3a',2)}for(let i=0;i<6;i++)rr(-10+i*90,600,70,130,4,'#a0703f','#6b4429',2)}
 else{g.fillStyle='#f3e3c3';g.fillRect(0,0,W,H);for(let x=0;x<W;x+=30)line(x,560,x,720,'#d9b98a',2);g.fillStyle='#e6cfa3';g.fillRect(0,540,W,180);for(let i=0;i<8;i++)line(i*64,60,i*64,300,'#c8b090',6);for(let y=80;y<300;y+=40)line(0,y,W,y,'#c8b090',3)}}
function placeScene(p){let t=0;return{draw(dt){t+=dt;placeBg(p,t);
 g.fillStyle='rgba(255,255,255,.82)';g.fillRect(0,52,W,560);
 const n=save.tickets[p.id]||0;
 const cat=save.cat||'pm';
 CATS.forEach((c,j)=>{const on=c.id===cat,x=8+j*93;btns.push({x,y:62,w:89,h:50,fn:()=>{save.cat=c.id;persist()}});rr(x,62,89,50,12,on?p.col:'#fff',p.col,3);text(c.tab,x+44.5,88,c.tab.length>4?17:24,on?'#fff':p.col)});
 text(CATS.find(c=>c.id===cat).title,240,140,24,'#14304a');
 const cnt=LEVELS.filter(M=>M.cat===cat).length,step=Math.min(90,384/cnt),bh=step-12;
 LEVELS.forEach((L,i)=>{if(L.cat!==cat)return;const k=LEVELS.filter((M,j)=>M.cat===cat&&j<i).length,y=164+k*step;button(L.name,14,y,320,bh,()=>go(rechnenScene(p,i)),p.col,19);stars(400,y+bh/2,save.stars[starKey(p,i)]||0,14)});
 const ok=n>0;button(ok?'🎁 '+p.game+' spielen ('+n+')':'🎁 '+p.game,14,560,452,60,()=>startReward(p),ok?'#2f9e44':'#8a96a0',22,!ok);
 if(!ok)bubble('Löse eine Übung – dann darfst du '+p.game+' spielen!',150,632,300,14,null);else bubble('Juhu, du hast '+n+'× '+p.game+' verdient!',150,632,300,14,null);
 malin(70,712,.55,0,p.outfit,p.id==='chor'?'book':p.id==='turnen'&&Math.sin(t*3)>.6?'up':'walk');
 topbar(p.name+' – '+p.sub,'⭐ '+placeStars(p.id)+'/'+LEVELS.length*3)}}}

const REWARD={ski:()=>skiScene(),chor:()=>chorScene(),turnen:()=>trampScene()};
function startReward(p){if(!(save.tickets[p.id]>0))return;save.tickets[p.id]--;persist();go(REWARD[p.id]())}
function toMap(){go(mapScene())}
// buttons shown after a reward game
function rewardButtons(id){const p=placeById(id),n=save.tickets[id]||0;
 return n>0?[['Nochmal ('+n+')',()=>startReward(p)],['Üben',()=>go(placeScene(p))],['Karte',toMap,'#14304a']]:[['Weiter üben',()=>go(placeScene(p))],['Karte',toMap]]}
