/* 텍스처와 그래픽 기초 8개 용어: 용어 자료, 심화·원문, 도형 애니메이션, 관찰 문구.
   catalog.js·motion.js·observation.js 뒤, app.js 앞에서 불러온다. 심화 키는 열여덟째 분류(18-1 ~ 18-8)로 고정한다.
   애니메이션은 모두 직접 그린 도형이고, 재생 위치 p(0~1)만으로 장면을 다시 계산한다.
   그림 속 수치는 원문 문서의 예시 값(프레임 6칸·초당 10장, 수명 1초·10개)만 쓴다. */
(()=>{
  const C={ink:'#f1f5f3',dim:'#a7b6b1',line:'rgba(255,255,255,.22)',block:'#1d2a2d',good:'#b4f05a',bad:'#ff7d8c',warn:'#ffc94a',sky:'#6fd3e6'};
  const FONT='"Malgun Gothic",sans-serif',TAU=Math.PI*2;
  const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),mix=(a,b,t)=>a+(b-a)*t,ease=t=>t*t*(3-2*t);
  const rgba=(hex,a)=>{const n=parseInt(hex.slice(1),16);return `rgba(${n>>16&255},${n>>8&255},${n&255},${a})`};
  function text(c,s,x,y,color=C.ink,{size=12,weight=400,align='left'}={}){c.font=weight+' '+size+'px '+FONT;c.fillStyle=color;c.textAlign=align;c.fillText(s,x,y);c.textAlign='left'}
  const title=(c,s)=>text(c,s,16,24,C.ink,{size:14,weight:700});
  function path(c,pts,{stroke,fill,width=1.5,dash=[],close=false}={}){
    c.save();c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));if(close)c.closePath();
    if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.setLineDash(dash);c.stroke()}c.restore();
  }
  function box(c,x,y,w,h,{stroke,fill,width=1,dash=[],r=0}={}){
    c.save();c.beginPath();c.roundRect(x,y,w,h,r);if(fill){c.fillStyle=fill;c.fill()}
    if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.setLineDash(dash);c.stroke()}c.restore();
  }
  function dot(c,x,y,r,color){c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,TAU);c.fill()}
  // 사각형 네 꼭짓점(왼위·오른위·오른아래·왼아래) 안의 (u,v) 위치
  const inQuad=(q,u,v)=>{const ax=mix(q[0][0],q[1][0],u),ay=mix(q[0][1],q[1][1],u),bx=mix(q[3][0],q[2][0],u),by=mix(q[3][1],q[2][1],u);return [mix(ax,bx,v),mix(ay,by,v)]};
  const hash=n=>{const s=Math.sin(n*127.1+311.7)*43758.5453;return s-Math.floor(s)};

  /* 18-1 UV 매핑: 상자 겉면의 점과 펼친 텍스처 위의 점이 함께 움직인다. 면이 바뀌면 텍스처 쪽 점은 다른 조각으로 건너뛴다. */
  function uvMapping(c,w,h,p){
    title(c,'표면의 한 점이 텍스처의 어디인가');
    const tint=[C.sky,C.good,C.warn],names=['윗면','앞면','옆면'];
    const cx=w*.25,cy=h*.56,s=Math.min(w*.13,h*.24),dx=s*.87,dy=s*.5;
    const faces=[
      [[cx,cy-s-dy],[cx+dx,cy-s],[cx,cy-s+dy],[cx-dx,cy-s]],
      [[cx-dx,cy-s],[cx,cy-s+dy],[cx,cy+dy],[cx-dx,cy]],
      [[cx,cy-s+dy],[cx+dx,cy-s],[cx+dx,cy],[cx,cy+dy]]];
    const T=Math.min(w*.3,h*.62),tx=w*.58,ty=h*.24,k=T/2;
    const cells=[[tx+k*.5,ty,k,k],[tx,ty+k,k,k],[tx+k,ty+k,k,k]];
    faces.forEach((q,i)=>path(c,q,{fill:rgba(tint[i],.22),stroke:rgba(tint[i],.9),close:true}));
    box(c,tx,ty,T,T,{stroke:C.line,dash:[3,3]});
    cells.forEach(([x,y,a,b],i)=>{box(c,x+2,y+2,a-4,b-4,{fill:rgba(tint[i],.22),stroke:rgba(tint[i],.9)});text(c,names[i],x+a/2,y+b-10,tint[i],{size:11,align:'center'})});
    text(c,'모델 표면',cx,h-14,C.dim,{align:'center'});text(c,'펼친 텍스처',tx+T/2,h-14,C.dim,{align:'center'});
    text(c,'U →',tx+2,ty+T+13,C.dim,{size:11});text(c,'V ↓',tx+T+6,ty+12,C.dim,{size:11});
    const f=Math.min(2,Math.floor(p*3)),t=cl(p*3-f),u=mix(.15,.85,t),v=mix(.2,.8,.5-.5*Math.cos(t*TAU));
    const trail=n=>Array.from({length:n+1},(_,i)=>{const a=t*i/n;return [mix(.15,.85,a),mix(.2,.8,.5-.5*Math.cos(a*TAU))]});
    path(c,trail(24).map(([a,b])=>inQuad(faces[f],a,b)),{stroke:C.ink,width:1.2});
    const [cx0,cy0,ca,cb]=cells[f];
    path(c,trail(24).map(([a,b])=>[cx0+2+(ca-4)*a,cy0+2+(cb-4)*b]),{stroke:C.ink,width:1.2});
    const [px,py]=inQuad(faces[f],u,v),qx=cx0+2+(ca-4)*u,qy=cy0+2+(cb-4)*v;
    path(c,[[px,py],[qx,qy]],{stroke:rgba(C.ink,.35),dash:[2,4],width:1});
    dot(c,px,py,5,C.ink);dot(c,qx,qy,5,C.ink);
    text(c,'지금 읽는 곳 · '+names[f]+' 조각',tx+T,ty-6,tint[f],{size:12,weight:700,align:'right'});
  }

  /* 18-2 텍스처 필터링: 같은 6×6 그림을 점점 크게 확대하며 두 방식으로 읽는다. */
  const TEX=[0,0,1,1,0,0, 0,1,1,1,1,0, 1,1,0,0,1,1, 1,1,0,0,1,1, 0,1,1,1,1,0, 0,0,1,1,0,0];
  const texel=(x,y)=>TEX[cl(y,0,5)*6+cl(x,0,5)];
  function textureFiltering(c,w,h,p){
    title(c,'작은 그림을 크게 늘릴 때');
    const zoom=mix(1,6,ease(cl(p*1.15))),S=Math.min(h*.6,w*.3),n=24,cell=S/n,y0=h*.2,gap=(w-S*2)/3;
    const view=6/zoom,start=mix(3,2,cl((zoom-1)/2))-view/2; // 확대할수록 무늬 모서리 쪽으로 다가가 경계가 계속 보인다
    for(const [k,x0,name,color] of [[0,gap,'A · 가까운 픽셀 하나',C.warn],[1,gap*2+S,'B · 주변 네 픽셀 섞기',C.sky]]){
      for(let j=0;j<n;j++)for(let i=0;i<n;i++){
        const u=start+view*(i+.5)/n-.5,v=start+view*(j+.5)/n-.5;let a;
        if(k===0)a=texel(Math.round(u),Math.round(v));
        else{const x=Math.floor(u),y=Math.floor(v),fx=u-x,fy=v-y;a=mix(mix(texel(x,y),texel(x+1,y),fx),mix(texel(x,y+1),texel(x+1,y+1),fx),fy)}
        c.fillStyle=rgba(C.ink,.08+.86*a);c.fillRect(x0+i*cell,y0+j*cell,cell+.6,cell+.6);
      }
      box(c,x0,y0,S,S,{stroke:rgba(color,.9)});text(c,name,x0,y0+S+18,color,{size:12,weight:700});
    }
    text(c,'확대 ×'+zoom.toFixed(1),w-16,24,C.dim,{size:12,align:'right'});
    if(zoom>3){text(c,'경계가 계단처럼',gap,y0+S+34,C.dim,{size:11});text(c,'경계가 번져 흐릿하게',gap*2+S,y0+S+34,C.dim,{size:11})}
  }

  /* 18-3 스프라이트 시트 애니메이션: 6칸짜리 한 장에서 보여 줄 칸만 차례로 바꾼다. 재생 위치에 맞춘 느린 재생이라 그림 안에 실제 초당 장수는 적지 않는다. */
  function figure(c,x,y,s,i,color){
    const ph=(i+.5)/6*TAU,a=Math.sin(ph)*.75,bob=Math.abs(Math.cos(ph))*s*.05,hy=y-s*.62-bob,lift=Math.sin(ph)*s*.13;
    c.save();c.strokeStyle=color;c.lineWidth=Math.max(1.5,s*.07);c.lineCap='round';
    dot(c,x,hy-s*.2,s*.13,color);
    const seg=(x1,y1,x2,y2)=>{c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke()};
    seg(x,hy-s*.07,x,hy+s*.3);
    seg(x,hy+s*.3,x+Math.sin(a)*s*.32,y-Math.max(0,lift));seg(x,hy+s*.3,x-Math.sin(a)*s*.32,y-Math.max(0,-lift));
    seg(x,hy+s*.02,x-Math.sin(a)*s*.26,hy+s*.22);seg(x,hy+s*.02,x+Math.sin(a)*s*.26,hy+s*.22);c.restore();
  }
  function spriteSheet(c,w,h,p){
    title(c,'한 장의 그림에서 칸만 바꿔 보여 주기');
    const frames=6,shown=Math.floor(p*18)%frames,fw=Math.min((w*.56-32)/frames,h*.3),x0=16,y0=h*.3;
    for(let i=0;i<frames;i++){
      box(c,x0+i*fw,y0,fw,fw*1.25,{stroke:C.line,fill:i===shown?rgba(C.warn,.14):'rgba(255,255,255,.03)'});
      figure(c,x0+i*fw+fw/2,y0+fw*1.12,fw*.9,i,i===shown?C.ink:C.dim);
      text(c,String(i),x0+i*fw+fw/2,y0+fw*1.25+15,i===shown?C.warn:C.dim,{size:11,align:'center'});
    }
    box(c,x0+shown*fw,y0,fw,fw*1.25,{stroke:C.warn,width:2});
    text(c,'스프라이트 시트 · 가로 6칸',x0,y0-8,C.dim,{size:12});
    const B=Math.min(h*.62,w*.3),bx=w-B-24,by=h*.2;
    box(c,bx,by,B,B,{fill:C.block,stroke:rgba(C.good,.9),r:4});figure(c,bx+B/2,by+B*.9,B*.72,shown,C.good);
    text(c,'화면에 보이는 그림',bx,by+B+18,C.good,{size:12,weight:700});
    text(c,'칸 '+shown+' / 0~5 · 느린 재생',x0,h-14,C.ink,{size:12});
    path(c,[[x0+shown*fw+fw,y0+fw*.6],[bx-6,by+B/2]],{stroke:rgba(C.warn,.5),dash:[3,4],width:1});
  }

  /* 18-4 텍스처 아틀라스: 같은 네 그림을 A는 낱장으로, B는 한 장에 모아서 그린다. */
  const ICON=[(c,x,y,s)=>dot(c,x,y,s*.34,C.sky),(c,x,y,s)=>box(c,x-s*.3,y-s*.3,s*.6,s*.6,{fill:C.good}),
    (c,x,y,s)=>path(c,[[x,y-s*.36],[x+s*.36,y+s*.3],[x-s*.36,y+s*.3]],{fill:C.warn,close:true}),
    (c,x,y,s)=>path(c,[[x,y-s*.38],[x+s*.38,y],[x,y+s*.38],[x-s*.38,y]],{fill:C.bad,close:true})];
  function textureAtlas(c,w,h,p){
    title(c,'그림 네 개를 낱장으로, 또는 한 장으로');
    const step=Math.min(4,Math.floor(p*5.2)),half=w/2,s=Math.min(h*.2,w*.085);
    for(const [k,x0,name,color] of [[0,16,'A · 낱장 4장',C.warn],[1,half+8,'B · 아틀라스 1장',C.good]]){
      const y0=h*.2;text(c,name,x0,y0,color,{size:12,weight:700});
      const cur=Math.min(3,step-1);
      if(k===0)for(let i=0;i<4;i++){const x=x0+i*(s+6),on=i===cur;box(c,x,y0+10,s,s,{fill:C.block,stroke:on?C.warn:C.line,width:on?2:1,r:3});ICON[i](c,x+s/2,y0+10+s/2,s)}
      else{const A=s*1.25;box(c,x0,y0+10,A,A,{fill:C.block,stroke:C.good,r:3});
        for(let i=0;i<4;i++){const gx=x0+(i%2)*A/2,gy=y0+10+Math.floor(i/2)*A/2;ICON[i](c,gx+A/4,gy+A/4,A/2);if(i===cur)box(c,gx+1,gy+1,A/2-2,A/2-2,{stroke:C.ink,dash:[3,3]})}}
      const ry=h*.74;text(c,'그린 결과',x0,ry-s*.55-6,C.dim,{size:11});
      for(let i=0;i<4;i++){const x=x0+i*(s+6)+s/2;box(c,x-s/2,ry-s/2,s,s,{stroke:C.line,dash:[2,4],r:3});if(i<step)ICON[i](c,x,ry,s)}
      const count=k===0?step:Math.min(1,step);
      text(c,'텍스처 바꿔 끼우기 '+count+'번',x0,h-12,color,{size:12,weight:700});
    }
    path(c,[[half-4,h*.14],[half-4,h-6]],{stroke:C.line,dash:[3,5],width:1});
  }

  /* 18-5 Z-파이팅: 거의 붙은 두 면이 카메라에서 멀어질수록 같은 깊이 칸에 들어가 번갈아 보인다. */
  function zFighting(c,w,h,p){
    title(c,'붙은 두 면이 멀어질 때');
    const x0=44,x1=w*.64,y=h*.52,n=9,H=Math.min(44,h*.17),slot=i=>x0+(x1-x0)*Math.pow(i/n,2.1);
    path(c,[[x0-22,y-9],[x0-6,y],[x0-22,y+9]],{fill:C.ink,close:true});text(c,'카메라',x0-28,y+H+18,C.dim,{size:11});
    for(let i=0;i<=n;i++)path(c,[[slot(i),y-H],[slot(i),y+H]],{stroke:C.line,width:1});
    text(c,'깊이 칸 · 멀수록 넓다',x1,y+H+18,C.dim,{size:11,align:'right'});
    const d=mix(.08,.9,ease(cl(p*1.1))),gap=(x1-x0)*.035,xa=x0+(x1-x0)*d,xb=xa+gap;
    const idx=x=>{let i=0;while(i<n&&slot(i+1)<=x)i++;return i},same=idx(xa)===idx(xb);
    box(c,slot(idx(xa)),y-H,slot(idx(xa)+1)-slot(idx(xa)),H*2,{fill:rgba(same?C.bad:C.good,.2)});
    if(!same)box(c,slot(idx(xb)),y-H,slot(idx(xb)+1)-slot(idx(xb)),H*2,{fill:rgba(C.good,.2)});
    path(c,[[xa,y-H-8],[xa,y+H+8]],{stroke:C.sky,width:3});path(c,[[xb,y-H-8],[xb,y+H+8]],{stroke:C.warn,width:3});
    text(c,'앞면',xa-4,y-H-14,C.sky,{size:11,align:'right'});text(c,'뒷면',xb+4,y-H-14,C.warn,{size:11});
    const V=Math.min(h*.46,w*.24),vx=w-V-16,vy=h*.22;
    text(c,'카메라에 보이는 모습',vx+V,vy-8,C.dim,{size:11,align:'right'});
    if(same){const rows=10,flip=Math.floor(p*90);for(let i=0;i<rows;i++){c.fillStyle=(hash(i*7+flip)>.5)?C.sky:C.warn;c.fillRect(vx,vy+i*V/rows,V,V/rows+.5)}}
    else box(c,vx,vy,V,V,{fill:C.sky});
    box(c,vx,vy,V,V,{stroke:same?C.bad:C.good,width:2});
    text(c,same?'같은 칸 → 번갈아 깜빡임':'다른 칸 → 앞면만 보임',w-16,h-12,same?C.bad:C.good,{size:12,weight:700,align:'right'});
  }

  /* 18-6 빌보드: 위에서 본 그림. 카메라가 돌 때 A는 그대로 서 있고 B는 카메라를 따라 돈다. */
  function billboarding(c,w,h,p){
    title(c,'위에서 본 평면 한 장과 도는 카메라');
    const ang=mix(-.15,1.45,.5-.5*Math.cos(p*TAU)),R=Math.min(h*.3,w*.16),len=R*.55;
    for(const [k,cx,name,color] of [[0,w*.27,'A · 고정된 평면',C.warn],[1,w*.73,'B · 빌보드',C.good]]){
      const cy=h*.44,camx=cx+Math.sin(ang)*R,camy=cy+Math.cos(ang)*R;
      c.save();c.strokeStyle=C.line;c.setLineDash([2,5]);c.beginPath();c.arc(cx,cy,R,0,TAU);c.stroke();c.restore();
      const face=k?ang:0,tx=Math.cos(face),ty=-Math.sin(face);
      path(c,[[cx-tx*len,cy-ty*len],[cx+tx*len,cy+ty*len]],{stroke:color,width:4});
      path(c,[[cx,cy],[cx+Math.sin(face)*len*.6,cy+Math.cos(face)*len*.6]],{stroke:rgba(color,.7),width:1.2});
      path(c,[[camx,camy],[cx,cy]],{stroke:rgba(C.ink,.3),dash:[3,4],width:1});
      const bx=-Math.sin(ang),by=-Math.cos(ang),sx=by,sy=-bx;
      path(c,[[camx+bx*12,camy+by*12],[camx-bx*4+sx*8,camy-by*4+sy*8],[camx-bx*4-sx*8,camy-by*4-sy*8]],{fill:C.ink,close:true});
      text(c,name,cx,Math.max(h*.2-6,44),color,{size:12,weight:700,align:'center'});
      const seen=k?1:Math.abs(Math.cos(ang)),bw=R*1.5,bh=Math.min(22,h*.09),by0=h-bh-26;
      box(c,cx-bw/2,by0,bw,bh,{stroke:C.line,dash:[2,4]});box(c,cx-bw*seen/2,by0,Math.max(2,bw*seen),bh,{fill:color});
      text(c,'보이는 너비 '+Math.round(seen*100)+'%',cx,h-8,C.dim,{size:11,align:'center'});
    }
  }

  /* 18-7 파티클 시스템: 수명 1초인 입자 10개를 0.1초마다 하나씩 내보낸다. 수명이 끝난 입자 자리에 새 입자가 나온다.
     그림 속 초는 재생 위치로 만든 예시 시계(한 바퀴에 3초)이고 실제 시간보다 느리게 흐른다. */
  function particleSystem(c,w,h,p){
    title(c,'작은 입자를 계속 내보내고 거두기');
    const T=p*3,life=1,n=10,ex=w*.27,ey=h*.84,reach=h*.62;
    box(c,ex-14,ey,28,8,{fill:C.ink,r:2});text(c,'방출 위치',ex,ey+24,C.dim,{size:11,align:'center'});
    let alive=0;
    for(let i=0;i<n;i++){
      const born=i*life/n;if(T<born)continue;
      const age=(T-born)%life,gen=Math.floor((T-born)/life),r=hash(i*13+gen*29),a=(r-.5)*1.9,t=age/life;alive++;
      const x=ex+Math.sin(a)*reach*.7*t,y=ey-reach*(t*1.6-t*t*.7);
      dot(c,x,y,mix(6,2,t),rgba(i===0?C.warn:C.sky,1-t*.85));
      if(i===0){c.save();c.strokeStyle=C.warn;c.lineWidth=1;c.beginPath();c.arc(x,y,10,0,TAU);c.stroke();c.restore()}
    }
    const bx=w*.56,bw=w-bx-20,by=h*.4,age0=T%life;
    text(c,'노란 입자 하나의 수명',bx,by-12,C.warn,{size:12,weight:700});
    box(c,bx,by,bw,10,{stroke:C.line,r:5});box(c,bx,by,bw*age0/life,10,{fill:C.warn,r:5});
    text(c,'태어남',bx,by+26,C.dim,{size:11});text(c,'1초 뒤 사라짐',bx+bw,by+26,C.dim,{size:11,align:'right'});
    text(c,'예시 시계 '+T.toFixed(1)+'초 · 느린 재생',bx,h*.7-20,C.dim,{size:11});
    text(c,'0.1초마다 1개 방출',bx,h*.7,C.ink,{size:12});
    text(c,'살아 있는 입자 '+alive+' / 10개',bx,h*.7+20,C.sky,{size:12,weight:700});
  }

  /* 18-8 쿼터니언: 350°에서 10°로 방향을 바꿀 때 A는 각도 숫자를 그대로 줄여 가고, B는 쿼터니언으로 보간한다. */
  const qEuler=(yaw,pitch)=>{const cy=Math.cos(yaw/2),sy=Math.sin(yaw/2),cp=Math.cos(pitch/2),sp=Math.sin(pitch/2);return [cy*cp,-cy*sp,sy*cp,sy*sp]}; // [w,x,y,z], 위쪽 축으로 돈 뒤 고개를 든다
  const qRotate=([qw,x,y,z],[vx,vy,vz])=>{
    const tx=2*(y*vz-z*vy),ty=2*(z*vx-x*vz),tz=2*(x*vy-y*vx);
    return [vx+qw*tx+(y*tz-z*ty),vy+qw*ty+(z*tx-x*tz),vz+qw*tz+(x*ty-y*tx)];
  };
  function qSlerp(a,b,t){
    let d=a[0]*b[0]+a[1]*b[1]+a[2]*b[2]+a[3]*b[3];if(d<0){b=b.map(v=>-v);d=-d}
    const th=Math.acos(cl(d,-1,1)),s=Math.sin(th);if(s<1e-5)return a;
    const ka=Math.sin((1-t)*th)/s,kb=Math.sin(t*th)/s;return a.map((v,i)=>v*ka+b[i]*kb);
  }
  const DEG=Math.PI/180,Y0=350*DEG,Y1=10*DEG,QA=qEuler(Y0,0),QB=qEuler(Y1,0);
  function quaternions(c,w,h,p){
    title(c,'350°에서 10°로 방향 바꾸기');
    const t=ease(cl(p*1.25)),R=Math.min(h*.3,w*.17),vy=.35,vp=.5;
    const project=([x,y,z])=>{const x1=x*Math.cos(vy)+z*Math.sin(vy),z1=-x*Math.sin(vy)+z*Math.cos(vy);return [x1,y*Math.cos(vp)-z1*Math.sin(vp)]};
    for(const [k,cx,name,color] of [[0,w*.27,'A · 각도 숫자를 그대로 보간',C.warn],[1,w*.73,'B · 쿼터니언 보간',C.good]]){
      const cy=h*.54,at=u=>qRotate(k?qSlerp(QA,QB,u):qEuler(mix(Y0,Y1,u),0),[0,0,1]);
      const screen=v=>{const [x,y]=project(v);return [cx+x*R,cy-y*R]};
      c.save();c.strokeStyle=C.line;c.beginPath();c.arc(cx,cy,R,0,TAU);c.stroke();c.setLineDash([2,5]);c.beginPath();c.ellipse(cx,cy,R,R*Math.sin(vp),0,0,TAU);c.stroke();c.restore();
      const N=96,pts=Array.from({length:N+1},(_,i)=>screen(at(i/N)));
      path(c,pts,{stroke:rgba(color,.35),width:1.5,dash:[3,4]});
      path(c,pts.slice(0,Math.max(2,Math.round(t*N)+1)),{stroke:color,width:2.5});
      const s0=screen(at(0)),s1=screen(at(1)),now=screen(at(t));
      dot(c,s0[0],s0[1],4,C.ink);dot(c,s1[0],s1[1],4,C.ink);
      text(c,'350°',s0[0]-6,s0[1]+18,C.dim,{size:11,align:'right'});text(c,'10°',s1[0]+6,s1[1]+18,C.dim,{size:11});
      path(c,[[cx,cy],[now[0],now[1]]],{stroke:C.ink,width:2});dot(c,now[0],now[1],5.5,color);
      let len=0;for(let i=1;i<=N;i++){const a=at((i-1)/N),b=at(i/N);len+=Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2])}
      text(c,name,cx,Math.max(h*.2-6,44),color,{size:12,weight:700,align:'center'});
      text(c,'돈 각도 '+Math.round(len*t*180/Math.PI/10)*10+'° / '+Math.round(len*180/Math.PI/10)*10+'°',cx,h-10,C.dim,{size:11,align:'center'});
    }
  }

  const depth=(key,topics,sources)=>{(window.atlasDepth??={})[key]={topics,sources}};
  const src=(title,url)=>({title,url});
  const GODOT='https://docs.godotengine.org/en/stable/',BLENDER='https://docs.blender.org/manual/en/latest/';
  const items=[
   {en:'UV mapping',ko:'UV 매핑',aliases:['유브이 매핑','UV맵','UV 맵','UV 언랩','언랩'],
    tagline:'입체 겉면을 펼쳐 그림 좌표 붙이기',
    definition:'3D 모델 표면의 각 지점이 2D 텍스처의 어느 위치를 읽을지 정하는 좌표 대응이다.',
    steps:['모델의 모서리 일부를 이음매로 정해 자른다','잘린 겉면을 평면 위에 조각으로 펼친다','각 꼭짓점에 텍스처 위의 가로·세로 좌표(U, V)가 정해진다'],
    diagram:['입체 표면','이음매로 펼치기','꼭짓점마다 (U, V)'],
    question:'상자 옆면에 그린 무늬가 왜 다른 면까지 이어지지 않을까?',
    cases:[['이음매 안쪽','표면에서 이웃한 두 점은 텍스처에서도 이웃한 자리를 읽는다.'],['이음매를 건넘','표면에서는 바로 옆이어도 텍스처에서는 떨어진 다른 조각을 읽는다.']],
    spec:'모델마다 UV를 펼쳐 표면의 각 면이 텍스처의 어느 영역을 쓰는지 정한다. 이음매는 눈에 덜 띄는 모서리에 둔다.',
    mistake:'펼친 조각이 실제 면보다 늘어나거나 찌그러지면 무늬도 같이 늘어난다. 격자 무늬 시험 그림을 입혀 칸이 고른지 먼저 확인한다.'},
   {en:'Texture filtering',ko:'텍스처 필터링',aliases:['텍스쳐 필터링','필터링','니어리스트','바이리니어','선형 필터'],
    tagline:'늘어난 그림의 빈 픽셀 채우는 방식 고르기',
    definition:'텍스처가 화면에 원래 크기와 다르게 그려질 때 각 화면 픽셀의 색을 텍스처에서 어떻게 읽을지 정하는 방식이다.',
    steps:['텍스처가 원래 크기보다 크게 그려진다','화면 픽셀 하나가 텍스처 픽셀 사이의 위치를 가리킨다','가장 가까운 픽셀 하나를 쓰거나 주변 네 픽셀을 섞는다'],
    diagram:['작은 텍스처','크게 확대','하나만 읽기 / 넷을 섞기'],
    question:'도트 그림을 확대했더니 왜 흐릿하게 번질까?',
    cases:[['가장 가까운 픽셀만 읽기','가까이에서 픽셀 경계가 계단처럼 또렷하게 보인다.'],['주변 네 픽셀 섞기','가까이에서 경계가 부드럽게 이어지고 도트 그림은 흐려진다.']],
    spec:'도트 그림 텍스처는 가장 가까운 픽셀만 읽는 필터로, 그 밖의 텍스처는 주변 픽셀을 섞는 필터로 표시한다.',
    mistake:'도트 그림에 섞는 필터가 걸리면 윤곽이 번진다. 프로젝트 기본 필터와 개별 그림의 필터 설정을 둘 다 확인한다.'},
   {en:'Sprite sheet animation',ko:'스프라이트 시트 애니메이션',aliases:['스프라이트 시트','스프라이트시트','스프라이트 애니메이션','플립북','프레임 애니메이션'],
    tagline:'한 장에 모은 동작 칸을 차례로 넘기기',
    definition:'동작의 각 프레임을 한 장의 이미지에 칸으로 나눠 담고, 보여 줄 칸을 시간에 따라 바꿔 움직임을 만드는 방식이다.',
    steps:['한 장의 이미지에 동작 프레임을 칸으로 나눠 담는다','가로·세로 칸 수를 알려 한 칸의 크기를 정한다','정한 속도로 보여 줄 칸 번호를 바꾼다'],
    diagram:['프레임을 모은 한 장','칸으로 나누기','칸 번호 0 → 5 반복'],
    question:'걷는 그림 여섯 장을 따로 불러오지 않고 한 장으로 움직이게 할 수 있을까?',
    cases:[['칸 번호 고정','시트의 한 칸만 계속 보여 정지 그림이 된다.'],['칸 번호를 차례로 변경','가로 6칸을 0번부터 5번까지 넘기면 걷는 동작이 반복된다.']],
    spec:'걷기 동작은 가로 6칸 스프라이트 시트 한 장으로 만들고 초당 10장 속도로 반복 재생한다.',
    mistake:'칸 수를 실제 시트와 다르게 적으면 옆 칸 그림이 잘려 들어온다. 칸 크기가 이미지 크기를 나눈 값과 맞는지 확인한다.'},
   {en:'Texture atlas',ko:'텍스처 아틀라스',aliases:['텍스쳐 아틀라스','아틀라스','스프라이트 아틀라스','아틀라스 텍스처'],
    tagline:'작은 그림 여러 장을 큰 한 장에 모으기',
    definition:'여러 개의 작은 텍스처를 큰 텍스처 한 장에 배치하고, 그릴 때 필요한 영역만 잘라 쓰는 방식이다.',
    steps:['작은 그림들을 큰 이미지 한 장에 나란히 배치한다','그림마다 한 장 안의 영역(위치와 크기)을 기록한다','그릴 때 같은 한 장에서 해당 영역만 읽는다'],
    diagram:['작은 그림 여러 장','한 장에 배치','영역만 잘라 그리기'],
    question:'아이콘 네 개를 그리는데 이미지 파일도 꼭 네 장이어야 할까?',
    cases:[['낱장 4장','그림이 바뀔 때마다 다른 텍스처를 바꿔 끼워 그린다.'],['아틀라스 1장','네 그림이 같은 텍스처의 다른 영역이라 한 장으로 이어서 그린다.']],
    spec:'같은 화면에 함께 나오는 아이콘은 아틀라스 한 장에 모으고, 각 아이콘은 그 안의 영역으로 지정한다.',
    mistake:'영역이 서로 붙어 있으면 옆 그림의 가장자리 색이 번져 들어온다. 그림 사이에 여백을 두거나 영역 밖을 잘라 내는 설정을 켠다.'},
   {en:'Z-fighting',ko:'Z-파이팅',aliases:['지 파이팅','Z 파이팅','제트 파이팅','깊이 충돌','깊이 싸움'],
    tagline:'겹친 두 면이 번갈아 깜빡이는 현상 잡기',
    definition:'거의 같은 깊이에 놓인 두 면이 깊이 버퍼에서 같은 값으로 기록되어 어느 쪽이 앞인지 정해지지 않고 번갈아 보이는 현상이다.',
    steps:['두 면이 거의 같은 거리에 겹쳐 놓인다','깊이 버퍼가 두 면에 같은 값을 기록한다','카메라가 움직일 때마다 보이는 면이 바뀌어 깜빡인다'],
    diagram:['거의 붙은 두 면','깊이 값이 같아짐','번갈아 깜빡임'],
    question:'바닥에 붙인 표지판이 멀리서 볼 때만 지글거리는 이유는?',
    cases:[['카메라 가까이','두 면이 서로 다른 깊이 값으로 기록되어 앞면만 보인다.'],['카메라에서 멀리','두 면이 같은 깊이 값으로 기록되어 번갈아 보이며 깜빡인다.']],
    spec:'바닥·벽에 겹쳐 놓는 면은 표면에서 조금 띄워 배치한다. 카메라의 가까운 한계 거리는 높이고 먼 한계 거리는 필요한 만큼만 둔다.',
    mistake:'카메라의 가까운 한계 거리를 너무 높이면 가까운 물체의 속이 들여다보인다. 깜빡임이 사라지는 가장 낮은 값을 쓴다.'},
   {en:'Billboarding',ko:'빌보드',aliases:['빌보딩','빌보드 스프라이트','카메라 정면 정렬'],
    tagline:'평면 한 장이 늘 카메라를 보게 하기',
    definition:'평면이 항상 카메라 쪽을 향하도록 방향을 맞춰, 어느 각도에서 봐도 정면이 보이게 하는 기법이다.',
    steps:['평면 한 장에 그림을 입혀 3D 공간에 세운다','카메라가 다른 쪽으로 이동한다','평면이 카메라 쪽으로 돌아 정면을 유지한다'],
    diagram:['평면 한 장','카메라 이동','평면이 따라 회전'],
    question:'얇은 그림 한 장이 옆에서 봐도 납작해 보이지 않게 할 수 있을까?',
    cases:[['고정된 평면','카메라가 옆으로 돌면 평면이 선처럼 얇아져 보이지 않는다.'],['빌보드','카메라가 돌아도 평면이 따라 돌아 같은 너비로 보인다.']],
    spec:'체력 막대와 이름표는 빌보드로 두어 항상 카메라 정면을 향하게 한다. 풀·나무처럼 서 있는 물체는 세로축으로만 돌게 한다.',
    mistake:'모든 축으로 도는 빌보드를 나무에 쓰면 위에서 볼 때 나무가 눕는다. 서 있어야 하는 물체는 세로축만 도는 방식을 쓴다.'},
   {en:'Particle system',ko:'파티클 시스템',aliases:['파티클','입자 시스템','파티클 이펙트','이미터'],
    tagline:'작은 입자를 많이 뿌려 효과 만들기',
    definition:'수명이 짧은 작은 입자를 계속 만들어 내보내고 각 입자의 움직임과 모습을 규칙으로 바꿔 불, 연기, 불꽃 같은 효과를 만드는 방식이다.',
    steps:['방출 위치에서 입자를 일정한 간격으로 만든다','입자마다 속도·크기·투명도가 수명에 따라 바뀐다','수명이 끝난 입자는 사라지고 새 입자가 그 자리를 채운다'],
    diagram:['방출 위치','입자가 움직이며 변함','수명 끝 → 새 입자'],
    question:'연기 한 덩이를 그림 한 장이 아니라 작은 점 여러 개로 만드는 이유는?',
    cases:[['일정 간격 방출','수명 1초인 입자 10개가 0.1초마다 하나씩 나와 끊기지 않는 흐름이 된다.'],['한꺼번에 방출','10개가 같은 순간에 나와 한 번 터지는 모양이 된다.']],
    spec:'모닥불 연기는 수명 1초인 입자 10개를 일정한 간격으로 계속 방출한다. 폭발은 같은 입자를 한 번에 모두 방출하고 반복하지 않는다.',
    mistake:'입자 수와 수명을 함께 늘리면 화면에 겹쳐 그리는 반투명 면이 빠르게 늘어난다. 효과가 읽히는 가장 적은 수부터 맞춘다.'},
   {en:'Quaternions',ko:'쿼터니언',aliases:['사원수','쿼터니온','쿼터니언 회전','슬러프'],
    tagline:'3D 회전을 꼬임 없이 저장하고 잇기',
    definition:'3D 회전을 숫자 네 개로 나타내는 방식으로, 두 방향 사이를 가장 짧은 회전으로 이어 돌릴 수 있다.',
    steps:['지금 방향과 목표 방향을 각각 회전 값으로 기록한다','두 회전 사이의 가장 짧은 회전을 구한다','그 회전을 따라 목표 방향까지 돌린다'],
    diagram:['처음 방향','가장 짧은 회전','목표 방향'],
    question:'카메라를 목표 쪽으로 돌릴 때 왜 가끔 반대쪽으로 멀리 돌아갈까?',
    cases:[['각도 숫자를 그대로 보간','350°에서 10°로 갈 때 숫자를 줄여 가며 반대쪽으로 340°를 돈다.'],['쿼터니언으로 보간','같은 두 방향 사이를 가까운 쪽으로 20°만 돈다.']],
    spec:'카메라와 캐릭터의 방향 전환은 쿼터니언 보간으로 처리해 목표 방향까지 가까운 쪽으로 돌린다.',
    mistake:'길이가 1이 아닌 쿼터니언을 회전에 쓰면 결과가 틀어진다. 계산을 여러 번 거친 값은 정규화한 뒤 쓴다.'}
  ];
  catalog.push({ko:'텍스처와 그래픽 기초',en:'Graphics basics',items});

  depth('18-1',[
    {name:'이음매 (Seam)',body:'입체 표면을 평면에 펼치려면 어딘가를 잘라야 합니다. 자른 모서리가 이음매이고, 이음매 양쪽은 텍스처에서 서로 떨어진 조각이 됩니다. 그래서 이음매를 가로지르는 무늬는 양쪽 조각에 맞춰 따로 그려야 이어져 보입니다.'},
    {name:'늘어남 확인 (Distortion check)',related:'9-22',body:'펼친 조각의 크기 비율이 실제 면과 다르면 같은 무늬가 면마다 다른 크기로 보입니다. 격자 무늬 시험 그림을 입혀 칸이 정사각형으로 고르게 보이는지 확인한 뒤 실제 텍스처를 그립니다.'}
  ],[src('Blender Manual · UVs',BLENDER+'modeling/meshes/uv/index.html'),src('Blender Manual · Unwrapping',BLENDER+'modeling/meshes/uv/unwrapping/introduction.html')]);
  depth('18-2',[
    {name:'가장 가까운 픽셀 (Nearest)',body:'텍스처에서 가장 가까운 픽셀 하나만 읽습니다. 가까이에서는 픽셀이 또렷한 사각형으로 보여 도트 그림에 맞습니다. 밉맵을 쓰지 않으면 멀리서는 자글거려 보입니다.'},
    {name:'선형 (Linear)',body:'가장 가까운 네 픽셀의 색을 섞습니다. 가까이에서 경계가 부드럽게 이어지지만 도트 그림은 흐려집니다. 밉맵을 쓰지 않으면 멀리서 자글거리는 것은 같습니다.'},
    {name:'밉맵과 함께 쓰기 (With mipmaps)',related:'12-24',body:'멀리 작게 그려질 때는 미리 줄여 둔 단계의 텍스처를 읽어 자글거림을 줄입니다. 화면에서 작게 보일 수 있는 텍스처에 씁니다.'}
  ],[src('Godot Docs · CanvasItem (TextureFilter)',GODOT+'classes/class_canvasitem.html')]);
  depth('18-3',[
    {name:'칸 수와 칸 번호 (Hframes · Frame)',body:'시트의 가로·세로 칸 수를 알려 주면 한 칸의 크기가 정해집니다. 가로 6칸 시트라면 칸 번호는 0부터 5까지이고, 이 번호를 시간에 따라 바꾸는 것이 애니메이션입니다.'},
    {name:'재생 속도 (Speed)',body:'초당 몇 칸을 넘길지 정합니다. 같은 6칸이라도 속도가 낮으면 느리게 걷는 것처럼 보이므로, 동작이 자연스러워 보이는 값으로 맞춥니다.'}
  ],[src('Godot Docs · 2D sprite animation',GODOT+'tutorials/2d/2d_sprite_animation.html')]);
  depth('18-4',[
    {name:'영역 잘라 쓰기 (Region)',body:'아틀라스 안에서 그림 하나가 차지하는 사각형이 영역입니다. 같은 아틀라스에서 영역만 다르게 지정해 여러 그림을 꺼내 씁니다.'},
    {name:'묶어서 얻는 것 (Why pack)',related:'6-7',body:'작은 텍스처 여러 장을 큰 한 장에 담으면 그래픽 메모리 비용과 그리기 호출을 줄이는 데 도움이 됩니다.'},
    {name:'가장자리 번짐 (Bleeding)',body:'영역 가장자리에서 옆 그림의 색이 섞여 들어올 수 있습니다. 영역 밖을 잘라 내는 설정을 켜거나 그림 사이에 여백을 둡니다.'}
  ],[src('Godot Docs · AtlasTexture',GODOT+'classes/class_atlastexture.html')]);
  depth('18-5',[
    {name:'깊이 버퍼 정밀도 (Depth buffer precision)',body:'깊이 버퍼는 한정된 단계로 거리를 기록합니다. 서로 다른 두 면이 같은 값에 기록되면 카메라가 움직이거나 돌 때 텍스처가 번갈아 깜빡입니다.'},
    {name:'가까운·먼 한계 거리 (Near · Far)',body:'카메라의 가까운 한계 거리를 높이면 그리는 범위 안의 깊이 기록이 더 촘촘해집니다. 너무 높이면 가까운 물체의 속이 들여다보이므로 주의합니다. 먼 한계 거리는 쓸 수 있는 가장 낮은 값으로 줄입니다.'}
  ],[src('Godot Docs · 3D rendering limitations',GODOT+'tutorials/3d/3d_rendering_limitations.html')]);
  depth('18-6',[
    {name:'전체 빌보드 (Billboard enabled)',body:'평면이 항상 카메라의 화면 쪽을 향합니다. 이름표, 체력 막대처럼 어느 각도에서도 정면이 보여야 하는 것에 씁니다.'},
    {name:'세로축 빌보드 (Y-Billboard)',related:'6-14',body:'세로축으로만 돌아 카메라 쪽을 봅니다. 위에서 내려다봐도 눕지 않아 풀이나 나무처럼 서 있어야 하는 물체에 맞습니다.'},
    {name:'파티클 빌보드 (Particle billboard)',related:'18-7',body:'파티클에 맞춘 방식으로, 입자마다 여러 칸의 그림을 넘겨 보여 주는 설정을 함께 쓸 수 있습니다.'}
  ],[src('Godot Docs · Standard Material 3D (Billboard)',GODOT+'tutorials/3d/standard_material_3d.html')]);
  depth('18-7',[
    {name:'수명 (Lifetime)',body:'입자 하나가 살아 있는 시간입니다. 수명이 끝나면 그 입자를 대신할 새 입자가 만들어집니다.'},
    {name:'한꺼번에 방출 (Explosiveness)',body:'수명이 1초이고 입자가 10개면 0.1초마다 하나씩 나옵니다. 이 값을 올리면 입자가 같은 순간에 몰려 나와 폭발이나 순간적인 분출을 만들 수 있습니다.'},
    {name:'한 번만 방출 (One shot)',related:'6-30',body:'켜면 모든 입자를 한 번 내보내고 다시 내보내지 않습니다. 타격 불꽃처럼 반복되지 않는 효과에 씁니다.'}
  ],[src('Godot Docs · 2D particle systems',GODOT+'tutorials/2d/particle_systems_2d.html'),src('Godot Docs · GPUParticles2D',GODOT+'classes/class_gpuparticles2d.html')]);
  depth('18-8',[
    {name:'각도 세 개의 문제 (Euler angles)',body:'회전을 축별 각도 세 개로 나타내면 돌리는 순서에 따라 결과가 달라집니다. 두 방향 사이를 각도 숫자로 보간하면 가까운 쪽이 아니라 먼 쪽으로 돌 수도 있습니다.'},
    {name:'구면 보간 (Slerp)',body:'두 쿼터니언 사이를 이어 주는 보간입니다. 엔진이 계산 함수를 제공하므로 수학을 직접 다루지 않아도 됩니다.'},
    {name:'정규화 (Normalize)',body:'회전에 쓰는 쿼터니언은 길이가 1이어야 합니다. 쓰기 전에 정규화합니다. 쿼터니언은 회전만 담고 크기는 담지 않습니다.'}
  ],[src('Godot Docs · Using 3D transforms',GODOT+'tutorials/3d/using_transforms.html'),src('Godot Docs · Quaternion',GODOT+'classes/class_quaternion.html')]);

  for(const [en,paint,note] of [
    ['UV mapping',uvMapping,'흰 점이 상자 겉면을 지나가면 오른쪽 텍스처 위의 흰 점도 같은 색 조각 안에서 함께 움직입니다. 점이 다른 면으로 넘어가는 순간 텍스처 쪽 점은 떨어진 다른 조각으로 건너뜁니다.'],
    ['Texture filtering',textureFiltering,'두 칸은 같은 그림을 같은 배율로 확대합니다. 왼쪽 노란 칸은 경계가 계단처럼 또렷해지고, 오른쪽 파란 칸은 경계가 번져 흐릿해집니다.'],
    ['Sprite sheet animation',spriteSheet,'노란 테두리가 시트의 0번부터 5번 칸까지 차례로 옮겨 갑니다. 오른쪽 초록 칸에는 그때 선택된 칸만 보여 걷는 동작으로 이어집니다. 칸이 바뀌는 것이 보이도록 느리게 재생합니다.'],
    ['Texture atlas',textureAtlas,'양쪽 모두 같은 네 그림을 차례로 그립니다. 왼쪽 노란 숫자는 그림마다 텍스처를 바꿔 끼워 4번까지 늘고, 오른쪽 초록 숫자는 한 장을 계속 써서 1번에서 멈춥니다.'],
    ['Z-fighting',zFighting,'파란 면과 노란 면이 카메라에서 멀어집니다. 세로선 사이의 깊이 칸이 넓어지다가 두 면이 같은 칸(빨간 칸)에 들어가면 오른쪽 화면이 두 색으로 번갈아 깜빡입니다.'],
    ['Billboarding',billboarding,'흰 삼각형 카메라가 평면 둘레를 돕니다. 왼쪽 노란 평면은 그대로 서 있어 아래 막대가 좁아지고, 오른쪽 초록 평면은 카메라를 따라 돌아 막대가 100%로 유지됩니다.'],
    ['Particle system',particleSystem,'흰 방출 위치에서 파란 입자가 예시 시계로 0.1초마다 하나씩 올라갑니다. 노란 테두리 입자 하나를 따라가면 오른쪽 막대가 다 찼을 때 사라지고 새 입자로 다시 시작합니다. 시계는 실제보다 느리게 흐릅니다.'],
    ['Quaternions',quaternions,'두 구에서 흰 선이 350° 방향에서 10° 방향으로 돕니다. 왼쪽 노란 길은 각도 숫자를 줄여 가느라 반대쪽으로 340°를 돌고, 오른쪽 초록 길은 가까운 쪽으로 20°만 돕니다.']
  ]){motions.set(en,paint);motionNotes.set(en,note)}
  // 카드에서는 글자가 읽히도록 좁은 논리 폭으로 그리고, 움직임 줄이기 설정에서는 아래 위치의 정지 장면을 보여 준다(compare.js 의 장치를 함께 쓴다).
  if(typeof compareStill!=='undefined')for(const [en,still] of [['UV mapping',.5],['Texture filtering',.7],['Sprite sheet animation',.6],['Texture atlas',.62],['Z-fighting',.7],['Billboarding',.3],['Particle system',.6],['Quaternions',.7]])compareStill.set(en,still);
})();
