/* Hiệu ứng: pháo hoa (canvas-confetti, giấy phép ISC), hạt bay quanh vật phẩm, thẻ bài ánh kim nghiêng theo tay */
const FXM=(()=>{const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
let shot=null;const cannon=()=>{if(calm||!self.confetti)return null;if(!shot||!shot.c.isConnected){const c=document.createElement('canvas');c.className='boom';c.setAttribute('aria-hidden','true');document.body.append(c);shot={c,f:confetti.create(c,{resize:true,useWorker:false})}}return shot.f};
const at=e=>{const r=e?.getBoundingClientRect?.();return r&&r.width?{x:(r.left+r.width/2)/innerWidth,y:(r.top+r.height/2)/innerHeight}:{x:.5,y:.4}};
const RC=['#c9d6d8','#4aa3ff','#c06bff','#ffc21a','#ff3d6e'];
const pop=(e,n=26,colors=['#ffc933','#3cc3bd','#ff7a4e','#fff'])=>cannon()?.({particleCount:n,spread:62,startVelocity:26,gravity:.9,scalar:.8,ticks:70,origin:at(e),colors});
function rare(r){const f=cannon();if(!f)return;const c=[RC[r],'#fff',RC[Math.min(4,r+1)]];f({particleCount:[20,40,70,110,150][r],spread:[50,70,90,120,160][r],startVelocity:34,origin:{x:.5,y:.36},colors:c,shapes:r>2?['star','circle']:['square','circle'],scalar:r>2?1.2:.9});
 if(r>2){let k=0;const t=setInterval(()=>{if(!shot)return;f({particleCount:r===4?26:14,angle:k%2?120:60,spread:60,startVelocity:46,origin:{x:k%2?1:0,y:.72},colors:c,shapes:['star']});if(++k>(r===4?11:5))clearInterval(t)},170)}}
function fireworks(){const f=cannon();if(!f)return;let k=0;const t=setInterval(()=>{f({particleCount:46,spread:360,startVelocity:22,ticks:60,gravity:.7,origin:{x:.15+Math.random()*.7,y:.12+Math.random()*.3},colors:[RC[k%5],'#fff','#ffc933']});if(++k>6)clearInterval(t)},230)}
/* hạt quanh Pip hoặc thẻ */
const P={fire:{c:['#fff2a8','#ffb12b','#ff5a1f','#c4210d'],vy:-1.5,j:.5,s:7,add:1,up:1},bub:{c:['#d6f6ff','#8fe0ff'],vy:-.7,j:.35,s:5,ring:1,up:1},gold:{c:['#fff6c9','#ffd34d','#ffb020'],vy:-.35,j:.5,s:3.4,add:1,star:1},star:{c:['#fff','#cfd8ff','#ffd6f5'],vy:-.12,j:.18,s:3.6,add:1,star:1},magic:{c:['#ff7ad9','#a06bff','#5ad1ff'],vy:-.6,j:.7,s:4,add:1},fly:{c:['#eaff7a','#c6ff5a'],vy:-.1,j:.45,s:3.2,add:1},aur:{c:['#42ffd0','#ff4fd8','#7a7dff','#fff36b'],vy:-.4,j:.5,s:4.6,add:1},bolt:{c:['#fff36b','#ff8fb0','#fff'],vy:-.3,j:.8,s:3,add:1,zap:1}};
function aura(cv,types,dense=1){types=types.filter(t=>P[t]);if(calm||!cv||!types.length)return;const x=cv.getContext('2d');let W,H,L=[],n=0;const fit=()=>{W=cv.width=cv.clientWidth;H=cv.height=cv.clientHeight};fit();
 (function go(){if(!cv.isConnected)return;if(document.hidden)return setTimeout(go,400);if(cv.clientWidth!==W)fit();x.clearRect(0,0,W,H);n++;
  if(L.length<46*dense&&n%2===0){const t=types[Math.random()*types.length|0],p=P[t],a=Math.random()*6.28,R=Math.min(W,H)*(.2+Math.random()*.24);L.push({p,x:W/2+Math.cos(a)*R*1.15,y:p.up?H*.62+Math.random()*H*.26:H/2+Math.sin(a)*R,vx:(Math.random()-.5)*p.j,l:1,d:.006+Math.random()*.012,s:p.s*(.6+Math.random()*.8),c:p.c[Math.random()*p.c.length|0]})}
  for(const o of L){o.x+=o.vx+Math.sin((n+o.s*40)/22)*.25;o.y+=o.p.vy;o.l-=o.d;const r=Math.max(.1,o.s*(o.p.up?o.l:Math.sin(Math.max(0,o.l)*3.14)));x.globalAlpha=Math.max(0,Math.min(1,o.l*1.4));x.globalCompositeOperation=o.p.add?'lighter':'source-over';x.fillStyle=x.strokeStyle=o.c;x.beginPath();
   if(o.p.star){x.moveTo(o.x,o.y-r*2);x.quadraticCurveTo(o.x,o.y,o.x+r*2,o.y);x.quadraticCurveTo(o.x,o.y,o.x,o.y+r*2);x.quadraticCurveTo(o.x,o.y,o.x-r*2,o.y);x.quadraticCurveTo(o.x,o.y,o.x,o.y-r*2);x.fill()}else{x.arc(o.x,o.y,r,0,6.3);if(o.p.ring){x.lineWidth=1.6;x.stroke()}else x.fill()}}
  L=L.filter(o=>o.l>0);
  if(types.includes('bolt')&&n%90<7){x.globalAlpha=.9;x.globalCompositeOperation='lighter';x.strokeStyle='#fff7a8';x.lineWidth=2.4;x.beginPath();let bx=W*(.3+.4*((n/90|0)*.37%1)),by=0;x.moveTo(bx,by);while(by<H*.45){bx+=(Math.random()-.5)*34;by+=16;x.lineTo(bx,by)}x.stroke()}
  x.globalAlpha=1;requestAnimationFrame(go)})()}
/* nghiêng thẻ theo con trỏ hoặc ngón tay */
addEventListener('pointermove',e=>{const c=e.target.closest?.('.holo');if(!c)return;const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;c.classList.add('live');c.style.setProperty('--mx',x*100+'%');c.style.setProperty('--my',y*100+'%');if(!calm){c.style.setProperty('--ry',(x-.5)*26+'deg');c.style.setProperty('--rx',(.5-y)*22+'deg')}},{passive:true});
addEventListener('pointerout',e=>{const c=e.target.closest?.('.holo');if(c&&!c.contains(e.relatedTarget)){c.classList.remove('live');['--mx','--my','--rx','--ry'].forEach(k=>c.style.removeProperty(k))}},{passive:true});
const stop=()=>shot?.f.reset();
return{stop,pop,rare,fireworks,aura,RC}})();
