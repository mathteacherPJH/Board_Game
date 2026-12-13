/* 배경: 천천히 떠다니는 점과 연결선 (MATH-Program 배경과 같은 방식) */
(function(){
  var c=document.getElementById('bg-canvas');if(!c)return;
  var ctx=c.getContext('2d'),pts=[],mouse={x:null,y:null},LINK=110,raf=null;
  var still=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function size(){c.width=innerWidth;c.height=innerHeight;var n=Math.min(90,Math.floor(c.width*c.height/16000));pts=[];
    for(var i=0;i<n;i++)pts.push({x:Math.random()*c.width,y:Math.random()*c.height,vx:(Math.random()-.5)*.35,vy:(Math.random()-.5)*.35,r:Math.random()*2+1,sq:Math.random()<.25})}
  function draw(){ctx.clearRect(0,0,c.width,c.height);
    for(var i=0;i<pts.length;i++){var p=pts[i];
      if(!still){p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>c.width)p.vx*=-1;if(p.y<0||p.y>c.height)p.vy*=-1;
        if(mouse.x!==null){var dx=mouse.x-p.x,dy=mouse.y-p.y,d=Math.sqrt(dx*dx+dy*dy);if(d<150){var f=(150-d)/150;p.x-=dx*f*.03;p.y-=dy*f*.03}}}
      ctx.fillStyle='rgba(27,67,50,.32)';
      if(p.sq)ctx.fillRect(p.x-p.r,p.y-p.r,p.r*2,p.r*2);else{ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fill()}
      for(var j=i+1;j<pts.length;j++){var q=pts[j],ex=p.x-q.x,ey=p.y-q.y,e=ex*ex+ey*ey;
        if(e<LINK*LINK){ctx.strokeStyle='rgba(27,67,50,'+(.14*(1-Math.sqrt(e)/LINK))+')';ctx.lineWidth=.8;ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y);ctx.stroke()}}}
    if(!still)raf=requestAnimationFrame(draw)}
  addEventListener('resize',function(){size();if(still)draw()});
  addEventListener('mousemove',function(e){mouse.x=e.clientX;mouse.y=e.clientY});
  addEventListener('mouseout',function(){mouse.x=mouse.y=null});
  document.addEventListener('visibilitychange',function(){if(still)return;if(document.hidden){cancelAnimationFrame(raf);raf=null}else if(!raf)draw()});
  size();draw();
})();
