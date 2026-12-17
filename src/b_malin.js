
/* ---------- the star: Malin (blonde, gymnastics, skiing, choir) ---------- */
const INK='#2b1d17',SKIN='#f8d5b8',HAIR='#f2cf5b',HAIR_HI='#fff0a8',HAIR_DK='#c99a2e',EYE='#3d7fc4';
const OUTFIT={
 casual:{top:'#3fb5a8',legs:'#33507a',shoe:'#f4f4f4'},
 turnen:{top:'#d63384',legs:SKIN,shoe:SKIN,sparkle:true},
 ski:{top:'#e8413c',legs:'#2b3a67',shoe:'#2b2b31',helmet:true},
 chor:{top:'#fafafa',legs:'#3a3a5a',shoe:'#2b2b31',skirt:'#14304a',bow:true}};
// head centred at 0,0, radius ~30
function head(outfit,blink){const o=OUTFIT[outfit]||OUTFIT.casual;
 if(!o.helmet){ // long blonde ponytail behind, with a pink scrunchie
  g.save();g.translate(22,-22);g.rotate(.55);ell(12,28,12,32,HAIR,INK,3);stroke([[8,10],[12,46]],HAIR_HI,2);g.restore();circ(25,-20,7,'#ff6fae',INK,2)}
 circ(0,-4,32,o.helmet?'#2f7fb5':HAIR,INK,3);
 circ(-28,4,7,SKIN,INK,2.5);circ(28,4,7,SKIN,INK,2.5);
 ell(0,4,27,30,SKIN,INK,2.5);
 if(o.helmet){ // ski helmet with goggles pushed up
  g.beginPath();g.moveTo(-31,2);g.quadraticCurveTo(-34,-38,0,-38);g.quadraticCurveTo(34,-38,31,2);g.quadraticCurveTo(20,-16,0,-18);g.quadraticCurveTo(-20,-16,-31,2);g.fillStyle='#2f7fb5';g.fill();g.strokeStyle=INK;g.lineWidth=2.5;g.stroke();
  rr(-26,-24,52,14,7,'#ffb347',INK,2);rr(-22,-22,20,10,5,'#8fd0f2');rr(2,-22,20,10,5,'#8fd0f2');
  stroke([[-28,4],[-30,16]],HAIR,6);stroke([[28,4],[30,16]],HAIR,6)}
 else{ // blonde fringe
  g.beginPath();g.moveTo(-28,8);g.quadraticCurveTo(-34,-34,0,-35);g.quadraticCurveTo(34,-34,28,8);g.quadraticCurveTo(24,-12,12,-18);g.quadraticCurveTo(6,-10,-2,-19);g.quadraticCurveTo(-10,-10,-16,-18);g.quadraticCurveTo(-24,-10,-28,8);g.fillStyle=HAIR;g.fill();g.strokeStyle=INK;g.lineWidth=2.5;g.stroke();
  stroke([[-16,-28],[-24,-10]],HAIR_HI,2.5);stroke([[6,-30],[18,-18]],HAIR_HI,2.5);stroke([[-4,-32],[-6,-24]],HAIR_DK,1.5)}
 for(const s of[-1,1]){if(blink){stroke([[s*5,4],[s*17,4]],INK,2.5)}else{ell(s*11,3,6,5.5,'#fff',INK,1.5);circ(s*11,3.5,3.8,EYE);circ(s*11,3.5,1.8,INK);circ(s*11+1.3,2,1.2,'#fff')}line(s*5,-6,s*17,-7,HAIR_DK,2.5);stroke([[s*16,0],[s*19,-2]],INK,1.5)}
 g.beginPath();g.moveTo(1,7);g.quadraticCurveTo(5,14,-1,14);g.strokeStyle='#c98a6a';g.lineWidth=2;g.stroke();
 g.beginPath();g.moveTo(-11,19);g.quadraticCurveTo(0,22,11,19);g.quadraticCurveTo(0,33,-11,19);g.closePath();g.fillStyle='#fff';g.fill();g.strokeStyle='#b8505a';g.lineWidth=2.5;g.stroke();
 circ(-18,14,4.5,'rgba(240,110,120,.35)');circ(18,14,4.5,'rgba(240,110,120,.35)');
 for(const[fx,fy]of[[-15,10],[-12,13],[13,11]])circ(fx,fy,.9,'#d9a07a');
}
// full figure: feet at x,y; s=1 is about 130px tall. pose: 'walk' | 'up' (arms raised) | 'book' (holds a songbook)
function malin(x,y,s,step,outfit,pose){const o=OUTFIT[outfit]||OUTFIT.casual;g.save();g.translate(x,y);g.scale(s,s);
 const sw=pose==='walk'||!pose?Math.sin(step||0)*6:0;
 line(-8,-30,-10-sw,-3,INK,15);line(8,-30,10+sw,-3,INK,15);line(-8,-30,-10-sw,-3,o.legs,10);line(8,-30,10+sw,-3,o.legs,10);
 if(o.legs===SKIN){circ(-10-sw,-4,6,SKIN,INK,2);circ(10+sw,-4,6,SKIN,INK,2)}else{rr(-18-sw,-6,16,9,4,o.shoe,INK,2);rr(2+sw,-6,16,9,4,o.shoe,INK,2)}
 const arm=(dx,ex,ey)=>{line(dx*17,-58,ex,ey,INK,13);line(dx*17,-58,ex,ey,o.legs===SKIN?SKIN:o.top,8);if(o.legs===SKIN)line(dx*17,-58,dx*20,-52,o.top,8);circ(ex,ey+(ey<-60?-2:3),5,SKIN,INK,2)};
 if(pose==='up'){arm(-1,-30,-104);arm(1,30,-104)}
 else if(pose==='book'){arm(-1,-10,-44);arm(1,10,-44)}
 else{arm(-1,-26,-36+sw/2);arm(1,26,-36-sw/2)}
 if(o.skirt)poly([[-20,-40],[20,-40],[26,-20],[-26,-20]],o.skirt,INK,2.5);
 rr(-18,-66,36,o.skirt?28:40,10,o.top,INK,2.5);
 if(o.sparkle){for(const[a,b]of[[-8,-54],[7,-46],[-4,-38],[9,-60]])star(a,b,3.5,'#ffe066','#fff');}
 else if(o.bow){poly([[0,-60],[-9,-66],[-9,-54]],'#e8413c',INK,1.5);poly([[0,-60],[9,-66],[9,-54]],'#e8413c',INK,1.5);circ(0,-60,3,'#e8413c',INK,1.5)}
 else if(o.helmet){line(0,-64,0,-32,'#fff',2);rr(-17,-52,34,5,1,'#ffd23f')}
 else{circ(0,-48,6,'#ffd23f',INK,1.5);stroke([[-10,-66],[0,-58],[10,-66]],'#2b8f84',3)}
 if(pose==='book'){rr(-20,-62,40,26,3,'#c0392b',INK,2.5);line(0,-62,0,-36,INK,1.5);for(const sx of[-1,1])circ(sx*10,-49,4,SKIN,INK,2)}
 g.translate(0,-92);head(outfit);g.restore()}
function face(x,y,s,outfit){g.save();g.translate(x,y);g.scale(s,s);head(outfit||'casual');g.restore()}
// other children (choir, gym class) with simple faces
const FRIENDS=[{hair:'#5a3622',top:'#8e5cc4'},{hair:'#2b2b31',top:'#2f9e44'},{hair:'#a0522d',top:'#f28c28'},{hair:'#6b4429',top:'#2f7fb5'}];
function friend(i,x,y,s,mouth){const f=FRIENDS[i%FRIENDS.length];g.save();g.translate(x,y);g.scale(s,s);
 rr(-18,-60,36,60,12,f.top,INK,2.5);circ(0,-82,26,f.hair,INK,2.5);ell(0,-78,21,23,SKIN,INK,2);
 g.beginPath();g.moveTo(-22,-74);g.quadraticCurveTo(-24,-104,0,-104);g.quadraticCurveTo(24,-104,22,-74);g.quadraticCurveTo(10,-92,-22,-74);g.fillStyle=f.hair;g.fill();
 circ(-8,-78,3,INK);circ(8,-78,3,INK);if(mouth)ell(0,-64,5,6*mouth+1,'#7a2f2f',INK,1.5);else stroke([[-6,-66],[0,-62],[6,-66]],INK,2);g.restore()}

/* ---------- scenery ---------- */
function tree(x,y,s,snow){rr(x-3*s,y-10*s,6*s,12*s,1,'#6b4429');circ(x,y-22*s,14*s,'#2f8a4a','#1d5e31',1.5);circ(x-8*s,y-14*s,9*s,'#3a9c55');circ(x+8*s,y-15*s,9*s,'#2f8a4a');if(snow){ell(x,y-33*s,9*s,4*s,'#fff');ell(x-9*s,y-21*s,5*s,2.5*s,'#fff')}}
function pine(x,y,s,snow){rr(x-3*s,y-8*s,6*s,10*s,1,'#6b4429');for(let i=0;i<3;i++){const t=y-8*s-i*10*s;poly([[x-(17-i*3)*s,t],[x+(17-i*3)*s,t],[x,t-18*s]],'#1f6b4a','#134a33',1.5);if(snow)poly([[x-(6-i)*s,t-12*s],[x+(6-i)*s,t-12*s],[x,t-18*s]],'#fff')}}
function house(x,y,s,col,roof){g.save();g.translate(x,y);g.scale(s,s);rr(-14,-18,28,18,2,col||'#efe2c6',INK,1.5);poly([[-18,-16],[0,-32],[18,-16]],roof||'#b5523a',INK,1.5);rr(-4,-10,8,10,1,'#6b4429');rr(-11,-14,6,5,1,'#bfe3f5');rr(5,-14,6,5,1,'#bfe3f5');g.restore()}
