
/* ---------- loop ---------- */
go(titleScene());let last=0;
function frame(ts){const dt=Math.min(.05,(ts-last)/1000||0);last=ts;btns=[];try{scene.draw(dt)}catch(e){console.error(e)}requestAnimationFrame(frame)}
requestAnimationFrame(frame);
window.__t={go,save,placeById,rechnenScene,placeScene,skiScene,chorScene,trampScene,mapScene,get scene(){return scene}};
