
/* ---------- reward 2: choir, remember the melody ---------- */
const NOTES=[['Do',523.25,'#e8413c',351],['Re',587.33,'#f28c28',344],['Mi',659.25,'#e8b923',337],['Fa',698.46,'#2f9e44',330],['So',783.99,'#2f7fb5',323]];
// a soft sung "aah": two detuned oscillators through a lowpass, with vibrato
function sing(i,d=.55){if(!save.sound)return;try{audio();const t=ac.currentTime,f=NOTES[i][1],v=ac.createGain(),lp=ac.createBiquadFilter(),lfo=ac.createOscillator(),lg=ac.createGain();
 lp.type='lowpass';lp.frequency.value=1800;v.gain.setValueAtTime(.0001,t);v.gain.exponentialRampToValueAtTime(.09,t+.06);v.gain.setValueAtTime(.09,t+d-.12);v.gain.exponentialRampToValueAtTime(.0001,t+d);
 lfo.frequency.value=5.5;lg.gain.value=f*.012;lfo.connect(lg);
 for(const[type,det]of[['triangle',0],['sawtooth',4]]){const o=ac.createOscillator();o.type=type;o.frequency.value=f;o.detune.value=det;lg.connect(o.frequency);const og=ac.createGain();og.gain.value=type==='sawtooth'?.25:1;o.connect(og);og.connect(lp);o.start(t);o.stop(t+d)}
 lp.connect(v);v.connect(ac.destination);lfo.start(t);lfo.stop(t+d)}catch(e){}}
function chorScene(){const GOAL=12;let seq=[],i=0,phase='intro',wait=1.5,lit=-1,lt=0,t=0,shake=0,rec=false,best=0;
 function add(){seq.push(ri(0,4));i=0;phase='show';wait=.8}
 function play(k){sing(k);lit=k;lt=.4}
 function tap(k){if(phase!=='you')return;play(k);if(k===seq[i]){i++;if(i>=seq.length){best=seq.length;if(best>=GOAL){phase='win';rec=record('chor',best);setTimeout(fanfare,500)}else{phase='good';wait=1.1}}}
  else{phase='over';shake=.6;rec=record('chor',best);setTimeout(sad,350)}}
 return{key(k){if('12345'.includes(k))tap(+k-1)},
 draw(dt){t+=dt;lt-=dt;shake=Math.max(0,shake-dt);
  if(phase==='intro'){wait-=dt;if(wait<=0)add()}
  else if(phase==='show'){wait-=dt;if(wait<=0){if(i<seq.length){play(seq[i]);i++;wait=Math.max(.42,.75-seq.length*.025)}else{phase='you';i=0}}}
  else if(phase==='good'){wait-=dt;if(wait<=0)add()}
  placeBg(placeById('chor'),t);
  // the choir: friends and Malin
  const singing=lt>0?.6+Math.sin(t*20)*.3:0;
  friend(0,90,250,.8,singing);friend(1,170,240,.8,singing);friend(2,330,240,.8,singing);friend(3,410,250,.8,singing);
  malin(250,262,.78,0,'chor','book');if(singing){text('♪',300,120+Math.sin(t*6)*6,28,NOTES[Math.max(0,lit)][2],'center','#fff')}
  // the sheet of music
  g.save();if(shake)g.translate(Math.sin(shake*60)*8,0);
  rr(20,282,440,140,10,'#fffdf5',INK,2.5);
  for(let l=0;l<5;l++)line(40,330+l*14,440,330+l*14,'#555',1.5);
  text('𝄞',52,358,64,'#333');
  const n=seq.length,dx=Math.min(30,330/Math.max(1,n));
  for(let k=0;k<n;k++){const nx=100+k*dx,showIt=phase==='show'?k<i:phase==='you'?k<i:true;
   if(showIt){const ny=NOTES[seq[k]][3];ell(nx,ny,8,6,NOTES[seq[k]][2],INK,2,-.3);line(nx+7,ny,nx+7,ny-30,INK,2)}
   else text('?',nx,344,20,'rgba(20,48,74,.35)')}
  text(phase==='show'?'Hör gut zu …':phase==='you'?'Jetzt singst du! Ton '+(i+1)+' von '+n:phase==='good'?'Wunderschön! Noch ein Ton …':phase==='over'?'Oh, ein falscher Ton!':phase==='win'?'Konzert geschafft!':'Bereit?',240,300,16,'#8e5cc4');
  g.restore();
  // the five singing buttons
  NOTES.forEach(([nm,,c,ny],k)=>{const x=14+k*92,y=446,on=lit===k&&lt>0;btns.push({x,y,w:84,h:170,fn:()=>tap(k)});
   rr(x,y+4,84,170,14,'rgba(0,0,0,.3)');rr(x,y-(on?4:0),84,170,14,on?'#fff':c,'#fff',3);
   for(let l=0;l<5;l++)line(x+10,y+44+l*8-(on?4:0),x+74,y+44+l*8-(on?4:0),on?'#bbb':'rgba(255,255,255,.6)',1.2);
   const yy=y+44+(ny-330)/14*8-(on?4:0);ell(x+42,yy,8,6,on?c:'#fff',INK,2,-.3);
   text(nm,x+42,y+126-(on?4:0),30,on?c:'#fff')});
  text(phase==='you'?'Tippe die Töne nach':'Schau und hör zu',240,650,18,'#14304a','center','#fff');
  topbar('Noten-Memory','♪ '+best+' / '+GOAL);
  if(phase==='over'&&shake<=0)panel('Gut gesungen!',[best+' Töne gemerkt',rec?'★ Neuer Rekord! ★':'Rekord '+save.best.chor+' Töne'],rewardButtons('chor'),'chor');
  if(phase==='win')panel('Bravo!',['Alle '+GOAL+' Töne!','Das ganze Konzert','geschafft!'],rewardButtons('chor'),'chor')}}}
