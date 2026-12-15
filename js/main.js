(function(){
  var b=document.body,intro=document.getElementById('intro'),done=false,H=document.documentElement;
  if('scrollRestoration' in history)history.scrollRestoration='manual';
  if(location.hash)history.replaceState(null,'',location.pathname+location.search);
  window.scrollTo(0,0);H.classList.add('lock');
  window.addEventListener('pageshow',function(){if(!done)window.scrollTo(0,0)});
  intro.addEventListener('touchmove',function(e){e.preventDefault()},{passive:false});
  function reveal(){var els=document.querySelectorAll('.rv');
    if(!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in')});return}
    var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{threshold:.15});
    els.forEach(function(e){io.observe(e)})}
  function finish(){if(done)return;done=true;b.classList.add('open');b.style.overflow='';H.classList.remove('lock');intro.classList.add('done');reveal()}
  var rm=matchMedia('(prefers-reduced-motion: reduce)').matches,opened=false;
  b.style.overflow='hidden';
  intro.addEventListener('click',function(){if(opened)return;opened=true;play();
    if(rm){finish();return}
    intro.classList.add('go');b.classList.add('go');setTimeout(petals,1800);           // seal lifts, then top flap, sides, bottom open
    setTimeout(finish,4200)});
  function petals(){
    var cv=document.createElement('canvas');cv.id='petals';document.body.appendChild(cv);
    var cx=cv.getContext('2d'),dpr=Math.min(2,window.devicePixelRatio||1),W,Hh;
    function size(){W=Math.min(innerWidth,480);Hh=innerHeight;cv.width=W*dpr;cv.height=Hh*dpr;cv.style.width=W+'px';cv.style.height=Hh+'px'}
    size();addEventListener('resize',size);
    var cols=[['#f6cbd4','#e58aa1'],['#ebA3b5','#c85d7c'],['#f8d6dc','#e9a0b3'],['#dc7893','#a93b5d']];
    var sp=cols.map(function(c){var o=document.createElement('canvas');o.width=o.height=48;var x=o.getContext('2d'),g=x.createRadialGradient(18,16,2,24,24,26);
      g.addColorStop(0,c[0]);g.addColorStop(1,c[1]);x.translate(24,24);x.beginPath();x.moveTo(0,-22);x.bezierCurveTo(19,-18,21,10,0,22);x.bezierCurveTo(-21,10,-19,-18,0,-22);x.fillStyle=g;x.fill();
      x.strokeStyle='rgba(255,255,255,.4)';x.lineWidth=1;x.beginPath();x.moveTo(0,-15);x.quadraticCurveTo(3,0,0,15);x.stroke();return o});
    var P=[],N=W<500?20:28,i;
    for(i=0;i<N;i++)P.push({a:.3+Math.random()*.3,x:Math.random()*W,y:-Math.random()*Hh,s:Math.floor(Math.random()*4),z:12+Math.random()*13,vy:40+Math.random()*50,am:18+Math.random()*30,sf:.6+Math.random()*.8,ph:Math.random()*6.3,r:Math.random()*6.3,vr:(Math.random()-.5)*2.4,fp:Math.random()*6.3,ff:1.5+Math.random()*2});
    var last=performance.now(),t=0;
    (function loop(now){var dt=Math.min(.05,(now-last)/1000);last=now;t+=dt;
      cx.setTransform(1,0,0,1,0,0);cx.clearRect(0,0,cv.width,cv.height);
      P.forEach(function(p){p.y+=p.vy*dt;p.r+=p.vr*dt;if(p.y>Hh+30){p.y=-30;p.x=Math.random()*W}
        var x=p.x+Math.sin(t*p.sf+p.ph)*p.am,sx=Math.max(.25,Math.abs(Math.cos(t*p.ff+p.fp))),k=p.z/48,c=Math.cos(p.r),n=Math.sin(p.r);
        cx.setTransform(dpr*c*sx*k,dpr*n*sx*k,-dpr*n*k,dpr*c*k,dpr*x,dpr*p.y);cx.globalAlpha=p.a;cx.drawImage(sp[p.s],-24,-24)});
      requestAnimationFrame(loop)})(last)}
  // Save-the-date scratch hearts
  var done=0,cards=document.querySelectorAll('.sc');
  cards.forEach(function(w){var cv=w.querySelector('canvas'),dpr=Math.min(2,window.devicePixelRatio||1),c=cv.getContext('2d');
    cv.width=96*dpr;cv.height=88*dpr;c.scale(dpr,dpr);
    var H=new Path2D('M48 84C20 62 4 46 4 28 4 14 14 4 27 4c8 0 16 4 21 12C53 8 61 4 69 4c13 0 23 10 23 24 0 18-16 34-44 56Z'),g=c.createLinearGradient(0,0,96,88);
    g.addColorStop(0,'#c9a24f');g.addColorStop(.35,'#f4e2a6');g.addColorStop(.6,'#d4b062');g.addColorStop(1,'#a8822f');
    c.fillStyle=g;c.fill(H);c.save();c.clip(H);
    for(var i=0;i<320;i++){c.fillStyle=Math.random()<.5?'rgba(255,255,255,.4)':'rgba(120,85,20,.28)';c.fillRect(Math.random()*96,Math.random()*88,1.3,1.3)}
    c.restore();c.strokeStyle='#8a6a2a';c.lineWidth=1.2;c.stroke(H);
    c.fillStyle='#7a5a1f';c.font="italic 500 13px 'Cormorant Garamond',serif";c.textAlign='center';c.fillText('scratch',48,48);
    function cnt(){var d=c.getImageData(0,0,cv.width,cv.height).data,k=0;for(var j=3;j<d.length;j+=16)if(d[j]>128)k++;return k}
    var total=cnt(),drawing=false,lx,ly;
    function pos(e){var r=cv.getBoundingClientRect();return[(e.clientX-r.left)*96/r.width,(e.clientY-r.top)*88/r.height]}
    function dot(e){var p=pos(e);c.globalCompositeOperation='destination-out';c.lineWidth=24;c.lineCap='round';c.beginPath();c.moveTo(lx,ly);c.lineTo(p[0],p[1]);c.stroke();lx=p[0];ly=p[1]}
    cv.addEventListener('pointerdown',function(e){drawing=true;cv.setPointerCapture(e.pointerId);var p=pos(e);lx=p[0];ly=p[1];dot(e);e.preventDefault()});
    cv.addEventListener('pointermove',function(e){if(drawing){dot(e);e.preventDefault()}});
    function up(){if(!drawing)return;drawing=false;if(!w.classList.contains('done')&&cnt()<total*.5){w.classList.add('done');if(++done===cards.length){document.getElementById('sdhint').style.opacity=0;document.getElementById('sdmsg').classList.add('in')}}}
    cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up)});
  var au=new Audio('audio/invite_bg.mp3');au.loop=true;au.preload='auto';au.volume=.75;
  var m=document.getElementById('music'),on=false,was=false;
  function ui(){m.textContent=on?'❚❚':'♪';m.style.opacity=on?1:.6}
  function play(){var pr=au.play();if(pr&&pr.then)pr.then(function(){on=true;ui()}).catch(function(){})}
  m.onclick=function(){if(on){au.pause();on=false;ui()}else play()};
  document.addEventListener('visibilitychange',function(){if(document.hidden){was=on;if(on){au.pause();on=false;ui()}}else if(was){was=false;play()}});
})();
