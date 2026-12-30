document.getElementById('fonts').media='all';
/* cập nhật: tìm bản mới khi mở app và khi quay lại. Vừa mở thì tự tải lại, đang học thì chỉ báo */
if('serviceWorker' in navigator&&location.protocol.startsWith('http')){
 const had=!!navigator.serviceWorker.controller,t0=Date.now();
 navigator.serviceWorker.register('sw.js').then(r=>{const look=()=>navigator.onLine&&r.update().catch(()=>{});document.addEventListener('visibilitychange',()=>{if(!document.hidden)look()});setInterval(look,36e5)});
 navigator.serviceWorker.addEventListener('controllerchange',()=>{if(!had||document.getElementById('newver'))return;
  if(Date.now()-t0<12000&&!document.querySelector('.les'))return location.reload();
  const b=document.createElement('button');b.id='newver';b.className='cta';b.textContent='Có bản mới, chạm để cập nhật';b.style.cssText='position:fixed;z-index:50;left:50%;bottom:86px;transform:translateX(-50%);box-shadow:0 10px 30px -8px #000';b.onclick=()=>location.reload();document.body.append(b)})}
