(()=>{
 const c=document.createElement('canvas'),x=c.getContext('2d'),cols=['#35d5ff','#8b5cff','#ff6ec7']
 c.style.cssText='position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:3;mix-blend-mode:screen';document.body.appendChild(c)
 const still=matchMedia('(prefers-reduced-motion: reduce)').matches
 let w,h,dots=[],sparks=[],mx=-999,my=-999
 const size=()=>{const d=Math.min(devicePixelRatio,2);w=innerWidth;h=innerHeight;c.width=w*d;c.height=h*d;x.setTransform(d,0,0,d,0,0)
  dots=Array.from({length:w<700?45:110},(_,i)=>({x:Math.random()*w,y:Math.random()*h,vx:(Math.random()-.5)*.6,vy:(Math.random()-.5)*.6,r:1+Math.random()*1.8,c:cols[i%3]}))}
 const dot=(p,a)=>{x.globalAlpha=a;x.fillStyle=p.c;x.beginPath();x.arc(p.x,p.y,p.r,0,7);x.fill()}
 const line=(a,b,al)=>{x.globalAlpha=al;x.strokeStyle=a.c;x.beginPath();x.moveTo(a.x,a.y);x.lineTo(b.x,b.y);x.stroke()}
 const draw=()=>{x.clearRect(0,0,w,h)
  dots.forEach((p,i)=>{
   const dx=p.x-mx,dy=p.y-my,d=Math.hypot(dx,dy)
   if(d<140&&d>0){p.x+=dx/d*2;p.y+=dy/d*2;line(p,{x:mx,y:my},(1-d/140)*.6)}
   p.x=(p.x+p.vx+w)%w;p.y=(p.y+p.vy+h)%h;dot(p,.8)
   for(let j=i+1;j<dots.length;j++){const q=dots[j],l=Math.hypot(p.x-q.x,p.y-q.y);if(l<110)line(p,q,(1-l/110)*.25)}
  })
  sparks=sparks.filter(s=>(s.life-=.02)>0);sparks.forEach(s=>{s.x+=s.vx;s.y+=s.vy;dot(s,s.life)})
  if(!still)requestAnimationFrame(draw)}
 const burst=(px,py,n)=>{for(let i=0;i<n;i++){const a=Math.random()*7,v=1+Math.random()*3;sparks.push({x:px,y:py,vx:Math.cos(a)*v,vy:Math.sin(a)*v,r:1+Math.random()*2,c:cols[i%3],life:1})}}
 addEventListener('pointermove',e=>{mx=e.clientX;my=e.clientY;if(!still&&e.target.closest('.card')&&sparks.length<150)burst(mx,my,2)})
 addEventListener('pointerdown',e=>{if(!still)burst(e.clientX,e.clientY,30)})
 document.addEventListener('pointerleave',()=>{mx=my=-999})
 addEventListener('resize',()=>{size();if(still)draw()});size();draw()
})()
