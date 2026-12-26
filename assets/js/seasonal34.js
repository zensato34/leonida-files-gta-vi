/* LEONIDA FILES · Seasonal atmosphere and low-cost snowfall */
(()=>{'use strict';
 const now=new Date();const month=now.getMonth()+1;const day=now.getDate();
 const root=document.body;const ribbon=document.getElementById('seasonalRibbonText');
 const canvas=document.getElementById('seasonalSnow');const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 let season='summer',label='EDICIÓN DE TEMPORADA · LEONIDA';
 if(month===12||(month===1&&day<=6)){season='christmas';label='EDICIÓN NAVIDEÑA · NAVIDAD EN LEONIDA';}
 else if(month===1){season='new-year';label='EDICIÓN DE AÑO NUEVO · LEONIDA';}
 else if(month===2){season='spring';label='EDICIÓN DE TEMPORADA · AMBIENTE DE FEBRERO';}
 else if(month>=3&&month<=4){season='spring';label='EDICIÓN DE PRIMAVERA · LEONIDA';}
 else if(month>=5&&month<=8){season='summer';label='EDICIÓN DE VERANO · LEONIDA';}
 else if(month>=9&&month<=10){season='autumn';label='EDICIÓN DE OTOÑO · LEONIDA';}
 else {season='autumn';label='EDICIÓN DE TEMPORADA · CUENTA REGRESIVA FESTIVA';}
 root.dataset.season=season;if(ribbon)ribbon.textContent=label;
 if(!canvas||reduced||season!=='christmas')return;
 const ctx=canvas.getContext('2d',{alpha:true});if(!ctx)return;
 let width=0,height=0,flakes=[],raf=0,last=0;
 const count= Math.min(64,Math.max(24,Math.floor(window.innerWidth/19)));
 const resize=()=>{const dpr=Math.min(window.devicePixelRatio||1,1.5);width=window.innerWidth;height=window.innerHeight;canvas.width=Math.floor(width*dpr);canvas.height=Math.floor(height*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);flakes=Array.from({length:count},()=>({x:Math.random()*width,y:Math.random()*height,r:.6+Math.random()*1.8,v:.35+Math.random()*.75,s:.25+Math.random()*.55,o:.25+Math.random()*.55,p:Math.random()*6.28}));};
 const draw=(time)=>{if(document.hidden){raf=0;return;}if(time-last<28){raf=requestAnimationFrame(draw);return;}last=time;ctx.clearRect(0,0,width,height);for(const f of flakes){f.y+=f.v;f.x+=Math.sin(time*.00035+f.p)*f.s;if(f.y>height+4){f.y=-5;f.x=Math.random()*width;}if(f.x<-5)f.x=width+4;if(f.x>width+5)f.x=-4;ctx.beginPath();ctx.arc(f.x,f.y,f.r,0,Math.PI*2);ctx.fillStyle='rgba(245,246,239,'+f.o+')';ctx.fill();}raf=requestAnimationFrame(draw);};
 const start=()=>{if(!raf&&!document.hidden)raf=requestAnimationFrame(draw);};const stop=()=>{if(raf)cancelAnimationFrame(raf);raf=0;};
 resize();start();window.addEventListener('resize',resize,{passive:true});document.addEventListener('visibilitychange',()=>document.hidden?stop():start(),{passive:true});
})();
