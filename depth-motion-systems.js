/* 카탈로그 5~8의 추가 재생 도해. 모든 상태는 주어진 진행률에서 계산한다. */
(() => {
  const ink = '#e9f1e8', muted = '#a4b9be', green = '#9de4bb', gold = '#ffd28d';
  const blue = '#88cfff', red = '#ff9c94', grid = '#355760', dark = '#152c34';
  const limit = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const between = (a,b,p) => a + (b-a)*p;
  const wave = p => .5-.5*Math.cos(2*Math.PI*p);
  function box(c,x,y,w,h,color){ c.fillStyle=color; c.fillRect(x,y,w,h); }
  function ring(c,x,y,r,color,fill=false){
    c.beginPath(); c.arc(x,y,r,0,2*Math.PI);
    if(fill){c.fillStyle=color;c.fill();}else{c.strokeStyle=color;c.lineWidth=1.5;c.stroke();}
  }
  function path(c,points,color,width=2,fill=false){
    c.beginPath(); points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));
    if(fill){c.closePath();c.fillStyle=color;c.fill();}
    else {c.lineWidth=width;c.strokeStyle=color;c.stroke();}
  }
  function words(c,str,x,y,color=ink,size=13,align='left'){
    c.fillStyle=color;c.font='600 '+size+'px "Malgun Gothic",sans-serif';c.textAlign=align;
    c.fillText(str,x,y);c.textAlign='left';
  }
  function arrow(c,x1,y1,x2,y2,col,width=2){
    path(c,[[x1,y1],[x2,y2]],col,width);
    const theta=Math.atan2(y2-y1,x2-x1);
    path(c,[[x2,y2],[x2-8*Math.cos(theta-.43),y2-8*Math.sin(theta-.43)],[x2-8*Math.cos(theta+.43),y2-8*Math.sin(theta+.43)]],col,1,true);
  }
  function scene(term,note,draw){
    demonstrate(term,note,(c,w,h,p)=>{
      const scale=Math.min((w-8)/420,(h-8)/182);
      c.save();c.translate((w-420*scale)/2,(h-182*scale)/2);c.scale(scale,scale);
      draw(c,limit(p));c.restore();
    });
  }
  scene('Race conditions','가로축은 시간입니다. A와 B가 같은 값을 먼저 읽으면 주황 선의 두 번째 쓰기는 첫 번째를 덮습니다. 아래 초록 선에서는 B의 읽기가 A의 쓰기 뒤에 와서 점수가 한 번 더 오릅니다.',(c,p)=>{
    const now=44+p*352;
    const runs=[
      {y:48,col:gold,title:'동시 읽기',events:[[0,10],[.57,11],[.84,11]],marks:[[.13,'A 읽기'],[.33,'B 읽기'],[.57,'A 쓰기'],[.84,'B 쓰기']]},
      {y:126,col:green,title:'순서 보장',events:[[0,10],[.34,11],[.82,12]],marks:[[.12,'A 읽기'],[.34,'A 쓰기'],[.54,'B 읽기'],[.82,'B 쓰기']]}
    ];
    for(const {y,col,title,events,marks} of runs){
      words(c,title,4,y-23,col);
      let val=10; const pts=[[44,y+18]];
      for(const [at,next] of events.slice(1)){if(at>p) break;const x=44+352*at;pts.push([x,y+18-(val-10)*12],[x,y+18-(next-10)*12]);val=next;}
      pts.push([now,y+18-(val-10)*12]);path(c,[[44,y+18],[399,y+18]],grid,1);path(c,pts,col,3);
      for(const [at,t] of marks){const x=44+352*at;path(c,[[x,y+19],[x,y+23]],muted,1);words(c,t,x,y+38,p>=at?ink:muted,11,'center');}
      ring(c,now,pts[pts.length-1][1],4,col,true);words(c,'점수 '+val,404,y-23,col,14,'right');
    }
  });
  scene('Idempotency','왼쪽에서 요청 A17이 두 번 들어옵니다. 오른쪽 장부에 이미 같은 번호가 있어 두 번째 요청 때는 아래 동전이 늘지 않습니다. 새 번호 B03이 도착하면 두 번째 동전이 생깁니다.',(c,p)=>{
    words(c,'발행한 영수증',10,23);words(c,'처리 장부',288,23);path(c,[[22,96],[262,96]],grid,2);
    let accepted=0,repeat=false;
    for(const [start,id] of [[0,'A17'],[.34,'A17'],[.68,'B03']]){
      const t=limit((p-start)/.28);
      if(p<start)continue;
      if(t>=1){if(start===.34)repeat=true;else accepted++;}
      if(t<1){const x=20+222*t,y=59+14*Math.sin(Math.PI*t);box(c,x,y,51,25,start===.34?gold:blue);words(c,id,x+25,y+18,dark,14,'center');}
    }
    box(c,283,36,125,62,'#25424a');words(c,accepted?'✓ A17':'기록 없음',294,61,accepted?green:muted);
    if(accepted===2)words(c,'✓ B03',294,85,green);
    if(repeat){words(c,'A17  재지급 생략',144,124,gold,12);}
    words(c,'지급한 동전',12,159);for(let i=0;i<accepted;i++){ring(c,136+i*31,153,12,gold,true);ring(c,136+i*31,153,8,'#946836');}
    words(c,accepted+'개',398,159,green,17,'right');
  });
  scene('Atomicity','위쪽은 저장된 가방, 아래쪽은 보석을 옮기는 동안의 사본입니다. 처음에는 A에서 하나를 뺀 직후 실패해 사본을 버립니다. 두 번째에는 B에 추가한 뒤 두 가방을 함께 저장합니다.',(c,p)=>{
    const second=p>=.52, t=second?(p-.52)/.48:p/.52,committed=second&&t>=.79,discarded=!second&&t>=.68;
    function inventory(y,a,b){
      for(const [x,name,count,col] of [[120,'A',a,gold],[266,'B',b,green]]){
        words(c,name,x,y+5,ink);
        for(let i=0;i<3;i++)ring(c,x+30+i*24,y,8,i<count?col:grid,i<count);
      }
    }
    words(c,'보석 한 개 이동  ·  가방 A → 가방 B',12,21);
    box(c,8,34,400,48,'#27434a');words(c,'저장 상태',15,62,ink);inventory(57,committed?2:3,committed?3:2);
    box(c,8,92,400,48,'#1c333c');words(c,'작업 사본',15,120,muted);
    if(!discarded){inventory(115,t>.28?2:3,second&&t>.56?3:2);}else{words(c,'실패한 변경 폐기',137,122,red);}
    const msg=committed?'커밋  ·  A 2개와 B 3개를 함께 저장':discarded?'롤백  ·  A 3개와 B 2개 유지':second?'두 번째 이동 처리 중':'첫 이동 처리 중';
    words(c,msg,16,169,committed?green:discarded?red:blue);
  });
  scene('Invariants','왼쪽 접시에서 오른쪽으로 구슬을 옮깁니다. 이동 중인 구슬도 총합에 포함됩니다. 후반에 같은 구슬을 두 번 더하는 오류가 생기면 합계가 기준선 6개를 넘습니다.',(c,p)=>{
    const step=Math.min(3,Math.floor(p*4)),t=limit(p*4-step);
    const moved=Math.min(4,step+(t>=.87?1:0)),inFlight=t>.13&&t<.87,duplicate=p>=.88;
    const left=6-moved-(inFlight?1:0),right=moved+(duplicate?1:0);
    for(const x of [40,243])path(c,[[x,99],[x+13,128],[x+112,128],[x+124,99]],muted,3);
    const marbles=(n,x)=>{for(let i=0;i<n;i++){ring(c,x+(i%4)*21+(i>3?9:0),116-Math.floor(i/4)*18,8,gold,true);}};
    marbles(left,63);marbles(right,265);
    if(inFlight){const u=(t-.13)/.74;ring(c,between(102,293,u),104-74*Math.sin(u*Math.PI),8,gold,true);}
    words(c,'보존 조건  ·  총합 6개',9,21);words(c,'왼쪽 '+left,93,153,muted,13,'center');words(c,'오른쪽 '+right,302,153,muted,13,'center');
    words(c,duplicate?'총합 7  ·  중복 발견':'총합 6',407,21,duplicate?red:green,15,'right');
    if(inFlight)words(c,'이동 중 1',202,171,blue,12,'center');
  });
  scene('Vacuously true','초록색은 잠든 적, 주황색은 깨어 있는 적입니다. 방이 비면 깨어 있는 적이 없어서 ‘모두 잠듦’은 참입니다. 적이 한 명 이상 있어야 한다는 조건까지 붙이면 거짓이 됩니다.',(c,p)=>{
    const members=[{x:90,leave:.16,ready:true},{x:151,leave:.33,ready:false},{x:210,leave:.49,ready:true}];
    let count=0,bad=0;
    box(c,7,38,249,94,'#254249');words(c,'방 안의 적',14,24);
    function person(x,y,color){ring(c,x,y-7,7,color,true);box(c,x-9,y+2,18,15,color);}
    for(const m of members){const x=m.x-310*limit((p-m.leave)/.16);if(x>15){count++;if(!m.ready)bad++;person(x,86,m.ready?green:gold);}}
    if(p>=.80){const x=between(6,119,limit((p-.80)/.15));if(x>15){count++;person(x,86,green);}}
    words(c,'깨어 있음 '+bad+'명',270,62,bad?gold:green);words(c,'전체 '+count+'명',270,92,count?ink:muted);
    words(c,'모두 잠듦   '+(bad===0?'참':'거짓'),10,161,bad===0?green:gold);
    words(c,'적이 있고 모두 잠듦   '+(count&&bad===0?'참':'거짓'),181,161,count&&bad===0?green:gold);
  });
  function terrain(u,v,shift){
    const edge=.52+.12*Math.sin(u*12+shift)+.04*Math.sin(u*49+shift);
    if(v<edge) return v<.20?'#263e60':'#466988';
    if(Math.abs(u-.54-.06*Math.sin(shift))<.012&&v<.86)return gold;
    return v<edge+.045?'#a7d0a2':v<.77?'#547d68':'#3a574d';
  }
  scene('Dynamic resolution / upscaling','두 창의 출력 크기는 같습니다. 왼쪽의 내부 격자가 40칸에서 16칸으로 줄어들 때 가는 말뚝과 산 능선이 어떻게 달라지는지, 오른쪽의 고정 해상도와 비교하세요. 확대는 최근접 표본의 단순 예시입니다.',(c,p)=>{
    const cols=[Math.round(40-24*wave(p)),40];
    for(let panel=0;panel<2;panel++){
      const n=cols[panel],rows=Math.round(n*.53),x0=7+panel*208,y0=42,dx=195/n,dy=102/rows;
      words(c,panel?'고정 해상도':'부하에 따라 조절',x0,24,panel?muted:blue);
      for(let j=0;j<rows;j++)for(let i=0;i<n;i++)box(c,x0+i*dx,y0+j*dy,dx+.25,dy+.25,terrain((i+.5)/n,(j+.5)/rows,.45+p*2));
      words(c,'내부 '+n+' × '+rows,x0+97,169,panel?muted:blue,13,'center');
    }
  });
  scene('Variable rate shading (VRS)','왼쪽의 가는 빛줄기와 부드러운 벽은 같은 출력 격자에 있습니다. 오른쪽 격자는 셰이딩 한 번이 맡은 영역입니다. 빛줄기가 지나가는 타일만 촘촘해지고 벽에서는 네 픽셀이 계산을 공유합니다.',(c,p)=>{
    const edge=4+23*wave(p),x0=7,y0=43,cell=5.8;
    words(c,'셰이딩 결과',7,24);words(c,'한 번에 계산한 영역',224,24);
    for(let j=0;j<16;j+=2) for(let i=0;i<32;i+=2){
      const slope=.17*j, fine=Math.abs(i+.5-edge-slope)<3.2,rate=fine?1:2;
      for(let yy=0;yy<2;yy+=rate)for(let xx=0;xx<2;xx+=rate){
        const u=i+xx+rate*.5,v=j+yy+rate*.5,dist=Math.abs(u-edge-.17*v);
        const glow=Math.exp(-dist*2),shade=55+v*1.9+u*.55;
        const col='rgb('+Math.round(shade+142*glow)+','+Math.round(shade+17+117*glow)+','+Math.round(shade+20+30*glow)+')';
        box(c,x0+(i+xx)*cell,y0+(j+yy)*cell,cell*rate+.2,cell*rate+.2,col);
        box(c,224+(i+xx)*cell,y0+(j+yy)*cell,cell*rate-1,cell*rate-1,fine?gold:green);
      }
    }
    words(c,'출력 32 × 16',8,163,muted);words(c,'1×1  윤곽',226,163,gold);words(c,'2×2  벽',323,163,green);
  });
  scene('Global illumination (GI)','가림막 아래 표면에는 전등의 직사광이 닿지 않습니다. 전등이 비추는 왼쪽 벽의 색이 바뀌면 벽을 한 번 거쳐 반사된 바닥빛도 같은 계열로 바뀝니다. 점선은 한 광경로입니다.',(c,p)=>{
    const hue=8+202*wave(p), pigment='hsl('+hue+' 70% 65%)';
    words(c,'직접광이 가려진 바닥',10,23);
    box(c,12,33,392,115,'#1b3035');box(c,31,46,13,95,pigment);box(c,44,133,335,8,'#63706d');
    const spill=c.createLinearGradient(48,0,324,0);spill.addColorStop(0,pigment);spill.addColorStop(1,'#4a5556');
    box(c,44,131,280,8,spill);
    ring(c,125,53,8,gold,true);path(c,[[117,58],[46,81]],gold,2);
    c.save();c.setLineDash([5,4]);path(c,[[47,83],[225,130]],pigment,2);c.restore();
    box(c,146,77,127,9,'#82989c');path(c,[[131,57],[157,77]],'#cfbd95',1);
    words(c,'반사 벽',15,165,pigment);words(c,'차폐판',204,71,muted,12);words(c,'간접광',214,158,pigment,12);
  });
  scene('Screen-space GI (SSGI)','위의 파란 사각형은 카메라가 보는 범위입니다. 벽은 화면에 남아도 왼쪽 간판이 경계를 벗어나면 아래 벽의 붉은 간접광 표본이 줄어듭니다. 이전 프레임이나 다른 GI를 섞지 않은 화면 공간 추정 예시입니다.',(c,p)=>{
    const left=38+118*wave(p),signLeft=76,signRight=110;
    const seen=limit((signRight-left)/(signRight-signLeft));
    words(c,'평면도  ·  움직이는 촬영 범위',8,21);
    box(c,8,32,400,64,'#213a41');box(c,signLeft,46,signRight-signLeft,26,red);
    box(c,207,42,12,43,'#abb8b1');c.strokeStyle=blue;c.lineWidth=2;c.strokeRect(left,37,201,51);
    words(c,'간판',signLeft+2,63,dark,12);words(c,'벽',230,67,ink,12);
    words(c,'벽에 남은 화면 공간 조명',9,119,muted,12);
    const g=c.createLinearGradient(12,0,399,0);g.addColorStop(0,'rgb('+Math.round(61+150*seen)+','+Math.round(77+19*seen)+',82)');g.addColorStop(1,'#3a4e55');
    box(c,9,130,399,30,g);words(c,'포함된 간판 폭 '+Math.round(seen*100)+'%',406,177,seen?red:muted,12,'right');
  });
  scene('Emissive surfaces','양쪽 네온 패널은 똑같은 색으로 빛납니다. 오른쪽에서는 켜진 패널의 색이 옆 벽과 바닥에도 번집니다. 빛나는 면 자체와 주변을 비추는 기여를 따로 보세요.',(c,p)=>{
    const hue=20+245*wave(p), neon='hsl('+hue+' 90% 74%)';
    for(let i=0;i<2;i++){
      const x=8+207*i;words(c,i?'발광 + 간접광':'발광 표면만',x,25,i?green:muted);
      box(c,x,39,194,111,'#182b38');
      path(c,[[x,115],[x+101,88],[x+194,113],[x+194,150],[x,150]],'#33424a',1,true);
      path(c,[[x+101,39],[x+194,39],[x+194,113],[x+101,88]],'#263840',1,true);
      if(i){const g=c.createRadialGradient(x+100,92,4,x+100,92,95);
        g.addColorStop(0,'hsla('+hue+' 85% 65% / .67)');g.addColorStop(1,'hsla('+hue+' 70% 48% / 0)');box(c,x,40,194,109,g);}
      path(c,[[x+33,62],[x+81,56],[x+81,88],[x+33,101]],neon,1,true);
      for(let k=0;k<4;k++)path(c,[[x+39+k*10,68-k],[x+39+k*10,87-k*2]],'#e6eef0',2);
    }
    words(c,'패널의 밝기·색은 양쪽에서 동일',210,174,muted,12,'center');
  });
  scene('Cascaded shadow maps','위에서 내려다본 카메라가 숲 쪽으로 다가갑니다. 같은 텍셀 수를 가까운 초록 구간과 넓은 파란 구간에 나누면, 나무 하나가 가까운 구간에 들어오는 순간 더 촘촘한 그림자 격자를 사용합니다.',(c,p)=>{
    const camera=21+83*wave(p),nearEnd=camera+107,farEnd=camera+290;
    words(c,'같은 8칸을 서로 다른 거리에 배정',8,21);
    for(const [a,b,col,span] of [[camera,nearEnd,green,29],[nearEnd,farEnd,blue,60]]){
      const half=x=>13+(x-camera)*.20;
      const pts=[[a,91-half(a)],[b,91-half(b)],[b,91+half(b)],[a,91+half(a)]];
      c.save();path(c,pts,'#203943',1,true);c.clip();
      for(let j=0;j<=8;j++){const x=between(a,b,j/8);path(c,[[x,20],[x,161]],col,1);}
      for(let yy=91-span*2;yy<166;yy+=(b-a)/8)path(c,[[a,yy],[b,yy]],grid,1);
      c.restore();path(c,[...pts,pts[0]],col,1.5);
    }
    for(const [x,y] of [[144,89],[182,71],[239,106],[274,57],[315,113]]){
      ring(c,x+4,y+3,6,'#16292c',true);ring(c,x,y,4.2,gold,true);
    }
    path(c,[[camera-10,85],[camera+2,91],[camera-10,97]],ink,1,true);
    words(c,'가까운 지도',20,174,green);words(c,'먼 지도',186,174,blue);words(c,'● 나무',402,174,gold,12,'right');
  });
  scene('Shadow bias / acne / peter-panning','비교 여유를 키워 보세요. 왼쪽은 기울어진 면의 깊이를 한 칸씩 저장했을 때 생기는 잘못된 자기 그림자입니다. 오른쪽에서는 바닥에 닿은 경사판 아래의 그림자까지 밀려나 접촉점과 틈이 벌어집니다.',(c,p)=>{
    const bias=wave(p)*.23;
    words(c,'자기 그림자 줄무늬',9,24);words(c,'바닥과 그림자 사이',218,24);
    const start=10,y0=104;
    for(let x=0;x<180;x++){
      const depth=.24+.50*x/180, texel=Math.floor(x/18)*18+9,stored=.24+.50*texel/180;
      const occ=depth>stored+bias*.38;box(c,start+x,y0-x*.18,1.3,18,occ?'#29373c':green);
    }
    for(let k=0;k<10;k++){
      const xx=start+18*k, yy=79-18*k*.18;path(c,[[xx,yy],[xx+17,yy]],blue,1);
    }
    path(c,[[222,124],[408,124]],'#9fbdad',3);
    const foot=242, end=380, gap=42*bias/.23;
    box(c,foot+gap,118,end-foot-gap,6,'#091519');
    path(c,[[foot,117],[end,58],[end,65],[foot,124]],gold,1,true);
    if(gap>5){path(c,[[foot,136],[foot+gap,136]],red,2);words(c,'틈',foot+gap*.5,151,red,11,'center');}
    words(c,'깊이 비교 여유  '+Math.round(bias/.23*100)+'%',210,176,blue,13,'center');
  });
  scene('Ambient occlusion (SSAO / GTAO / RTAO)','세 창은 같은 바닥 점을 평가합니다. 왼쪽은 화면 깊이 주변을 표집하고, 가운데는 보이는 턱이 만드는 지평각을 찾습니다. 오른쪽은 장면 안에 광선을 보내 화면 왼쪽 밖에 선 기둥도 검출합니다. 주황은 막힘, 파랑은 열린 방향입니다.',(c,p)=>{
    const range=24+30*wave(p), heights=[17,31,25],names=['SSAO · 깊이 표본','GTAO · 지평각','RTAO · 장면 광선'];
    for(let i=0;i<3;i++){
      const x=6+138*i,y=122,cx=x+62,wallX=cx+31,wallH=heights[1],offX=x+7;
      words(c,names[i],x,24,ink,12);
      box(c,x,36,131,107,dark);box(c,wallX,y-wallH,12,wallH,muted);box(c,x,y,131,4,muted);
      box(c,offX,y-58,8,58,i===2?'#7e9296':'#364953');
      c.save();c.setLineDash([3,4]);path(c,[[x+19,41],[x+19,y]],'#93a7ab',1);c.restore();
      if(i===0){
        for(let k=0;k<11;k++){
          const a=(k+.5)*Math.PI/11,sx=cx+Math.cos(a)*range,sy=y-Math.sin(a)*range*.72;
          const found=sx>=wallX&&sx<=wallX+12&&sy>=y-wallH;
          ring(c,sx,sy,2.9,found?gold:blue,true);
        }
      } else if(i===1){
        const t=limit((range-31)/10),a=Math.atan2(wallH,31)*t;
        path(c,[[cx,y],[cx+range,y],[cx+range*Math.cos(a),y-range*Math.sin(a)]],'#9c7a48',1,true);
        path(c,[[cx,y],[cx+range*Math.cos(a),y-range*Math.sin(a)]],gold,2);
        ring(c,cx+range*Math.cos(a),y-range*Math.sin(a),3,gold,true);
      } else {
        for(let k=0;k<11;k++){
          const a=(k+.5)*Math.PI/11,dx=Math.cos(a),dy=Math.sin(a);
          const distance=dx>0?31/dx:(offX+8-cx)/dx,h=dx>0?wallH:58;
          const hit=distance<=range&&dy*distance<=h;
          const len=hit?distance:range;
          path(c,[[cx,y],[cx+dx*len,y-dy*len]],hit?gold:blue,1.3);
        }
      }
      ring(c,cx,y-1,3,ink,true);
    }
    words(c,'점선 왼쪽은 화면 밖',9,166,muted,12);words(c,'검사 반경 '+Math.round(range),404,166,green,12,'right');
  });
  scene('Bent normals','반구에서 주황 광선은 벽에 막히고 파란 광선은 하늘까지 열립니다. 흰색은 고정된 표면 법선, 초록색은 열린 광선 방향의 평균입니다. 오른쪽 벽이 높아질수록 초록 화살표가 왼쪽으로 기웁니다.',(c,p)=>{
    const x=185,y=142,len=90,dxWall=36,wallH=8+91*wave(p),n=25;
    words(c,'열린 방향으로 기우는 평균 벡터',8,21);
    box(c,55,y,313,4,muted);box(c,x+dxWall,y-wallH,22,wallH,'#687e85');
    let sx=0,sy=0,open=0;
    for(let i=0;i<n;i++){
      const a=(i+.5)*Math.PI/n,dx=Math.cos(a),dy=Math.sin(a),dist=dx>0?dxWall/dx:Infinity;
      const hit=dist<len&&dist*dy<wallH;
      const d=hit?dist:len;path(c,[[x,y],[x+d*dx,y-d*dy]],hit?'#99764b':'#4b82a3',1.3);
      if(!hit){sx+=dx;sy+=dy;open++;}
    }
    arrow(c,x,y,x,y-65,ink,1.7);
    const m=Math.hypot(sx,sy);arrow(c,x,y,x+77*sx/m,y-77*sy/m,green,3);
    words(c,'열림 '+open+' / '+n,405,47,blue,12,'right');
    words(c,'표면 법선',95,167,ink,12);words(c,'열린 방향의 평균',224,167,green,12);
  });
})();
