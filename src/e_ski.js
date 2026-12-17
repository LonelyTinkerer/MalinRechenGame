
/* ---------- reward 1: ski slalom on the Skihang ---------- */
function skiScene(){const DUR=40,MY=230;let t=0,left=DUR,x=240,vx=0,steer=null,objs=[],dist=0,nextRow=200,score=0,gates=0,crash=0,phase='intro',intro=2.2,trail=[],pops=[],rec=false,speed=220;
 function spawn(){const r=Math.random();
  if(r<.55){const gx=ri(110,370),c=gates++%2?'#e8413c':'#2f7fb5';objs.push({k:'gate',x:gx,y:H+40,c,done:false})}
  else{objs.push({k:'tree',x:ri(30,450),y:H+40});if(Math.random()<.5)objs.push({k:'tree',x:ri(30,450),y:H+90})}
  if(Math.random()<.6)objs.push({k:'star',x:ri(50,430),y:H+120,done:false})}
 function pop(s,x,y,c){pops.push({s,x,y,c,t:1})}
 return{down(p){steer=p.x},move(p){steer=p.x},up(){steer=null},
 draw(dt){t+=dt;
  if(phase==='intro'){intro-=dt;if(intro<=0)phase='play'}
  else if(phase==='play'){left-=dt;if(left<=0){left=0;phase='over';rec=record('ski',score);fanfare()}}
  const playing=phase==='play';
  speed=crash>0?90:220+(DUR-left)*4;
  if(playing){
   let want=0;if(keys.ArrowLeft)want=-1;if(keys.ArrowRight)want=1;if(steer!==null)want=Math.max(-1,Math.min(1,(steer-x)/40));
   vx+=(want*330-vx)*Math.min(1,dt*8);if(crash>0){crash-=dt;vx*=.9}
   x=Math.max(24,Math.min(W-24,x+vx*dt));
   const dy=speed*dt;dist+=dy;if(dist>nextRow){nextRow=dist+ri(130,190);spawn()}
   for(const o of objs){o.y-=dy;
    if(o.k==='gate'&&!o.done&&o.y<MY){o.done=true;if(Math.abs(x-o.x)<52){score+=2;ding();pop('+2 Tor!',o.x,MY-40,'#2f9e44')}else{pop('Tor verpasst',o.x,MY-40,'#e8413c');beep(200,.12)}}
    if(o.k==='star'&&!o.done&&Math.abs(o.y-MY+20)<24&&Math.abs(o.x-x)<26){o.done=true;score++;beep(1200,.08,'triangle');pop('+1',o.x,o.y-20,'#e8a13c')}
    if(o.k==='tree'&&!o.hit&&crash<=0&&Math.abs(o.y-MY+6)<20&&Math.abs(o.x-x)<24){o.hit=true;crash=1;sad();pop('Hoppla!',x,MY-70,'#e8413c')}}
   objs=objs.filter(o=>o.y>-60);trail.push([x,MY]);for(const p of trail)p[1]-=dy;trail=trail.filter(p=>p[1]>-10)}
  // slope
  g.fillStyle='#f5f9fc';g.fillRect(0,0,W,H);
  g.fillStyle='rgba(160,200,225,.35)';for(let i=0;i<14;i++){const yy=((i*83-dist*.999)%800+800)%800-40;ell((i*157)%W,yy,40,6,null);g.fill()}
  if(trail.length>1){stroke(trail.map(p=>[p[0]-7,p[1]]),'rgba(150,180,200,.6)',3);stroke(trail.map(p=>[p[0]+7,p[1]]),'rgba(150,180,200,.6)',3)}
  for(const o of objs){
   if(o.k==='gate'){for(const s of[-1,1]){line(o.x+s*55,o.y,o.x+s*55,o.y-44,'#555',3);poly([[o.x+s*55,o.y-44],[o.x+s*55-s*24,o.y-36],[o.x+s*55,o.y-28]],o.c,INK,1.5)}if(o.done)stroke([[o.x-55,o.y-2],[o.x+55,o.y-2]],'rgba(0,0,0,.08)',2)}
   else if(o.k==='tree')pine(o.x,o.y,1.3,true);
   else if(!o.done){g.save();g.translate(o.x,o.y);g.rotate(t*2);star(0,0,13,'#ffd23f');g.restore()}}
  // Malin on skis
  const lean=Math.max(-.4,Math.min(.4,vx/800));
  g.save();g.translate(x,MY);g.rotate(crash>0?Math.sin(t*25)*.3:-lean*.5);
  for(const s of[-1,1]){g.save();g.translate(s*9,-2);g.rotate(lean);rr(-4,-34,8,52,4,'#ffd23f',INK,1.5);g.restore()}
  line(-24,-34,-30,2,'#555',2);line(24,-34,30,2,'#555',2);
  malin(0,0,.45,0,'ski','walk');g.restore();
  for(const p of pops){p.t-=dt;p.y-=40*dt;g.globalAlpha=Math.max(0,p.t);text(p.s,p.x,p.y,20,p.c,'center','#fff');g.globalAlpha=1}pops=pops.filter(p=>p.t>0);
  if(phase==='intro')bubble('Fahre durch die Tore und sammle Sterne! Halte den Finger links oder rechts von Malin.',60,330,360,18,null);
  topbar('Ski-Slalom','⭐ '+score+'   ⏱ '+Math.ceil(left));
  if(phase==='over')panel('Im Ziel!',[score+' Punkte',rec?'★ Neuer Rekord! ★':'Rekord '+save.best.ski+' Punkte'],rewardButtons('ski'),'ski')}}}
