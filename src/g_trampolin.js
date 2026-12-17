
/* ---------- reward 3: trampoline in the Turnhalle ---------- */
function trampScene(){const DUR=45,TY=600,GR=1500,S=.7;let t=0,left=DUR,phase='intro',intro=3,h=0,v=0,lvl=1,state='contact',ct=.25,power=false,flip=null,score=0,combo=0,rec=false,pops=[],flash=0;
 const apex=()=>120+(lvl-1)*60;
 let starH=ri(160,300);
 function pop(s,c){pops.push({s,c,t:1.2,y:TY-h-120})}
 function tap(){if(phase==='intro'){phase='play';return}if(phase!=='play')return;
  if(state==='contact'||(v<0&&h<80)){if(!power){power=true;flash=.3;beep(700,.06,'triangle')}}
  else if(h>90&&!flip){flip={rot:0};beep(500,.08,'triangle');beep(800,.08,'triangle',.08)}}
 return{_s:()=>({h,v,state,lvl,score,flip:!!flip,phase,left}),down(){tap()},key(k){if(k===' '||k==='Enter'||k==='ArrowUp')tap()},
 draw(dt){t+=dt;flash=Math.max(0,flash-dt);
  if(phase==='play'){left-=dt;if(left<=0){left=0;phase='over';rec=record('turnen',score);fanfare()}}
  if(phase!=='over'){
   if(state==='contact'){ct-=dt;if(ct<=0){
     if(phase==='play'){if(power){lvl=Math.min(6,lvl+1);pop(lvl===6?'Maximal hoch!':'Perfekt!','#2f9e44')}else lvl=Math.max(1,lvl-1)}
     power=false;state='air';v=Math.sqrt(2*GR*apex());h=1}}
   else{v-=GR*dt;h+=v*dt;
    if(flip){flip.rot+=dt*Math.PI*2/.62;if(flip.rot>=Math.PI*2&&!flip.done){flip.done=true;combo++;const p=lvl+Math.min(combo-1,4);score+=p;pop('Salto! +'+p,'#d63384');ding()}}
    // collect the floating star
    const mid=h+45;if(Math.abs(mid-starH)<30&&phase==='play'){score++;beep(1200,.08,'triangle');pop('+1 ⭐','#e8a13c');let n;do n=ri(110,120+5*60+40);while(Math.abs(n-starH)<60);starH=n}
    if(h<=0){h=0;state='contact';ct=.22;
     if(flip&&!flip.done){combo=0;lvl=1;pop('Autsch!','#e8413c');sad()}
     flip=null}}}
  // gym hall
  placeBg(placeById('turnen'),t);
  // height scale on the wall
  for(let i=1;i<=6;i++){const y=TY-(120+(i-1)*60)-45;line(20,y,44,y,i<=lvl?'#d63384':'#c8b090',4);text(i+'',56,y,14,i<=lvl?'#d63384':'#a08a6a','left')}
  // floating star
  if(phase!=='over'){g.save();g.translate(240,TY-starH);g.rotate(Math.sin(t*3)*.3);star(0,0,16,'#ffd23f');g.restore()}
  // trampoline
  const dip=state==='contact'?Math.sin(Math.max(0,ct)/.22*Math.PI)*(10+lvl*3):0;
  for(const lx of[150,330])line(lx,TY+4,lx+(lx<240?-14:14),TY+70,'#555',6);
  ell(240,TY,110,16,'#3a3f4a',INK,3);g.beginPath();g.moveTo(140,TY);g.quadraticCurveTo(240,TY+dip*2,340,TY);g.strokeStyle='#222';g.lineWidth=10;g.stroke();
  rr(124,TY-6,232,12,6,null,'#2f7fb5',6);
  if(flash>0)ell(240,TY,120*(1+flash),20*(1+flash),null,'rgba(47,158,68,'+flash*2+')',4);
  // Malin
  const fy=TY-h+dip;g.save();g.translate(240,fy-45*S);if(flip)g.rotate(-Math.min(flip.rot,Math.PI*2));g.translate(0,45*S);
  malin(0,0,S,0,'turnen',state==='air'?(flip?'up':v>0?'up':'walk'):'walk');g.restore();
  for(const p of pops){p.t-=dt;p.y-=40*dt;g.globalAlpha=Math.max(0,Math.min(1,p.t));text(p.s,360,p.y,22,p.c,'center','#fff');g.globalAlpha=1}pops=pops.filter(p=>p.t>0);
  if(phase==='intro')bubble('Tippe, wenn Malin auf dem Trampolin landet – dann springt sie höher! Tippe oben in der Luft für einen Salto. Los: tippe!',40,250,400,17,null);
  if(phase==='play'){text(state==='contact'||(v<0&&h<80)?'JETZT tippen!':h>90&&!flip?'Salto? Tippe!':'',240,680,20,state==='contact'||(v<0&&h<80)?'#2f9e44':'#d63384','center','#fff')}
  topbar('Trampolin','⭐ '+score+'   ⏱ '+Math.ceil(left));
  if(phase==='over')panel('Super geturnt!',[score+' Punkte',rec?'★ Neuer Rekord! ★':'Rekord '+save.best.turnen+' Punkte'],rewardButtons('turnen'),'turnen')}}}
