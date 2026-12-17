
/* ---------- the arithmetic exercises ---------- */
// each level makes one task: [shown text, answer]
function plusMinus(max,minA){if(Math.random()<.5){const a=ri(minA||1,max-2),b=ri(1,max-a);return[a+' + '+b,a+b]}const a=ri(Math.max(3,(minA||1)*2),max),b=ri(1,a-1);return[a+' − '+b,a-b]}
function times(rows){const a=rows[ri(0,rows.length-1)],b=ri(1,10);return Math.random()<.5?[a+' · '+b,a*b]:[b+' · '+a,a*b]}
const LEVELS=[
 {name:'Plus bis 10',make:()=>{const a=ri(1,8),b=ri(1,10-a);return[a+' + '+b,a+b]}},
 {name:'Plus & Minus bis 20',make:()=>plusMinus(20)},
 {name:'Plus & Minus bis 100',make:()=>plusMinus(100,10)},
 {name:'Plus & Minus bis 1000',make:()=>{if(Math.random()<.4){const t=plusMinus(100,10);return[t[0].replace(/\d+/g,d=>d*10),t[1]*10]}return plusMinus(1000,100)}},
 {name:'2er-, 5er- und 10er-Reihe',make:()=>times([2,5,10])},
 {name:'Einmaleins: alle Reihen',make:()=>times([2,3,4,5,6,7,8,9,10])},
 {name:'Alles gemischt',make:()=>{const r=Math.random();return r<.35?plusMinus(100,10):r<.5?plusMinus(1000,100):times([2,3,4,5,6,7,8,9,10])}}];
const N_TASKS=10;
function makeSet(lv){const out=[],seen=new Set();let guard=0;while(out.length<N_TASKS&&guard++<500){const t=LEVELS[lv].make();if(!seen.has(t[0])){seen.add(t[0]);out.push(t)}}return out}

function rechnenScene(p,lv){const tasks=makeSet(lv);let i=0,inp='',tries=0,mistakes=0,phase='ask',wait=0,shake=0,t=0,solved=0,earned=0,retried=0;
 const praise=['Super!','Toll gemacht!','Richtig!','Bravo, Malin!','Genau!','Spitze!'];let say='Tippe die Antwort ein.';
 function next(){i++;inp='';tries=0;if(i>=tasks.length)finish();else{phase='ask';say=['Und jetzt die nächste!','Weiter so!','Du schaffst das!'][ri(0,2)]}}
 function finish(){phase='done';earned=mistakes===0?3:mistakes<=2?2:1;const k=p.id+lv;if(!(save.stars[k]>=earned))save.stars[k]=earned;save.tickets[p.id]=(save.tickets[p.id]||0)+1;persist();fanfare()}
 function ok(){if(phase!=='ask'||!inp)return;const cur=tasks[i];
  if(+inp===cur[1]){solved++;phase='right';wait=.8;say=praise[ri(0,praise.length-1)];ding()}
  else{tries++;mistakes++;shake=.4;beep(150,.25,'sawtooth');
   if(tries<2){say='Fast! Versuch es nochmal.';inp=''}
   else{phase='show';wait=2.4;say='Die Lösung ist '+cur[1]+'. Die kommt später nochmal!';if(retried<4){tasks.push(cur);retried++}}}}
 function type(d){if(phase!=='ask')return;if(d==='⌫'){inp=inp.slice(0,-1);return}if(inp.length<4)inp=(inp==='0'?'':inp)+d}
 return{_s:()=>({tasks,i,phase}),key(k){if(k>='0'&&k<='9')type(k);else if(k==='Backspace')type('⌫');else if(k==='Enter'||k===' ')ok()},
 draw(dt){t+=dt;shake=Math.max(0,shake-dt);if(wait>0){wait-=dt;if(wait<=0)next()}
  placeBg(p,t);g.fillStyle='rgba(255,255,255,.55)';g.fillRect(0,52,W,H);
  const cur=tasks[Math.min(i,tasks.length-1)];
  // blackboard with the task
  g.save();if(shake)g.translate(Math.sin(shake*60)*8,0);
  rr(20,66,440,212,12,'#2d5a3d','#8a5428',9);
  text('Aufgabe '+Math.min(i+1,tasks.length)+' von '+tasks.length,240,94,16,'#e8f4d8');
  g.font='900 52px "Trebuchet MS",sans-serif';const big=g.measureText(cur[0]+' =').width>400?42:52;
  text(cur[0]+' =',240,150,big,'#fff');
  const shown=phase==='show'?String(cur[1]):inp,col=phase==='right'?'#2f9e44':phase==='show'?'#e8a13c':'#14304a';
  rr(150,190,180,70,12,phase==='right'?'#e3f7e3':'#fff',phase==='right'?'#2f9e44':phase==='show'?'#e8a13c':'#ffd23f',4);
  text(shown||'',240,227,48,col);if(phase==='ask'&&Math.floor(t*2)%2===0){g.font='900 48px "Trebuchet MS",sans-serif';const w=g.measureText(inp).width;line(240+w/2+4,203,240+w/2+4,251,'#14304a',3)}
  g.restore();
  // progress: one dot per task
  const n=tasks.length;for(let k=0;k<n;k++)circ(240-(n-1)*14+k*28,298,9,k<i||(k===i&&phase==='right')?'#ffd23f':'rgba(20,48,74,.2)',INK,1.5);
  malin(60,400,.6,0,p.outfit,phase==='right'?'up':p.id==='chor'?'book':'walk');
  bubble(say,120,322,340,18,null);
  // number pad
  const keysPad=['1','2','3','4','5','6','7','8','9','⌫','0','OK'];
  keysPad.forEach((k,j)=>{const x=20+(j%3)*150,y=412+(j/3|0)*76;
   button(k,x,y,140,66,()=>k==='OK'?ok():type(k),k==='OK'?'#2f9e44':k==='⌫'?'#e8a13c':p.col,k==='OK'?28:36,k==='OK'&&!inp)});
  topbar(LEVELS[lv].name,'',()=>go(placeScene(p)));
  if(phase==='done'){panel('Geschafft!',[solved+' Aufgaben gelöst',mistakes?mistakes+(mistakes>1?' Fehler':' Fehler'):'Ohne Fehler!','','🎁 '+p.game+' verdient!'],
   [['Spielen!',()=>startReward(p),'#2f9e44'],['Nochmal',()=>go(rechnenScene(p,lv))],['Zurück',()=>go(placeScene(p)),'#14304a']],p.outfit);stars(290,355,earned,18)}}}}
