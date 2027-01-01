/* Each clip is a small, seekable model in a fixed illustration coordinate system. */
(() => {
  const green='#b6e9ac', gold='#ffc283', blue='#8fd5eb', pale='#e7f0e6', gray='#85a4a3', dark='#304b4e';
  const unit=(x,a,b)=>clamp((x-a)/(b-a)), mix=(a,b,t)=>a+(b-a)*t;
  function example(id,titleText,caption,draw){
    const [g,i]=id.split('-').map(Number);
    demonstrate(catalog[g-1].items[i-1].en,caption,(ctx,w,h,p)=>{
      const scale=Math.min((w-12)/400,(h-8)/180);
      ctx.save();ctx.translate((w-400*scale)/2,(h-180*scale)/2);ctx.scale(scale,scale);
      label(ctx,titleText,6,18,pale,15);
      ctx.beginPath();ctx.rect(0,24,400,156);ctx.clip();
      draw(ctx,p);ctx.restore();
    });
  }
  function txt(c,s,x,y,col=gray,size=12){label(c,s,x,y,col,size)}
  function rect(c,x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h)}
  function path(c,points,col=gray,thick=2){line(c,points,col,thick)}
  function ring(c,x,y,r,col,thick=2){c.strokeStyle=col;c.lineWidth=thick;c.beginPath();c.arc(x,y,r,0,2*Math.PI);c.stroke()}
  function poly(c,points,color){c.fillStyle=color;c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fill()}
  function diamond(c,x,y,r,color=gold){poly(c,[[x,y-r],[x+r,y],[x,y+r],[x-r,y]],color)}
  function lineAt(c,x,top,bottom,col=gray){line(c,[[x,top],[x,bottom]],col,1,[3,4])}
  function track(c,pts,t,col=green,showRoute=true){
    const d=unit(t,0,1)*(pts.length-1),j=Math.min(pts.length-2,Math.floor(d));
    if(showRoute)path(c,pts,dark,4);const x=mix(pts[j][0],pts[j+1][0],d-j),y=mix(pts[j][1],pts[j+1][1],d-j);
    path(c,[...pts.slice(0,j+1),[x,y]],col,3);dot(c,x,y,5,col);return [x,y];
  }
  function bar(c,x,y,w,t,col=green){rect(c,x,y,w,7,dark);rect(c,x,y,w*clamp(t),7,col)}
  function flash(c,x,y,t,color=gold){
    if(t<=0||t>=1)return;
    for(let k=0;k<8;k++){const a=k*Math.PI/4;path(c,[[x+(8+18*t)*Math.cos(a),y+(8+18*t)*Math.sin(a)],[x+(14+18*t)*Math.cos(a),y+(14+18*t)*Math.sin(a)]],color,2)}
  }
  const curve=(fn,n=40)=>Array.from({length:n+1},(_,i)=>fn(i/n));
  function floor(c,y=130){platform(c,10,y,380,11)}
  function timeBar(c,y,t,phases){
    const left=100,width=282;
    for(const [start,end,col] of phases)rect(c,left+width*start,y,width*(end-start)-1,12,col);
    const x=left+width*t;path(c,[[x,y-4],[x,y+15]],pale,2)
  }
  example('1-3','연속 공격 입력을 잠시 저장하기','주황 선에서 두 번째 공격을 누릅니다. 버퍼가 있는 줄에서는 남은 후딜이 끝날 때 대기 칸이 비고 연계 공격이 시작됩니다.',(c,p)=>{
    txt(c,'첫 공격',99,57);txt(c,'후딜',200,57);txt(c,'다음 공격 가능',266,57);
    for(let i=0;i<2;i++){const y=68+i*53;txt(c,i?'버퍼 사용':'즉시 처리',8,y+11);
      timeBar(c,y,p,[[0,.35,'#75a99b'],[.35,.59,'#7b7565'],[.59,1,i?green:dark]]);
      txt(c,p<.43?'공격 중':p<.59?(i?'대기 칸  ●':'입력 소실'):(i?'두 번째 공격':'대기'),110,y+32,i?green:gray)}
    lineAt(c,221,59,139,gold);txt(c,'입력',211,165,gold);
  });
  example('1-7','카메라 안에 처음 들어오는 장애물','두 카메라가 같은 주자를 따라갑니다. 아래 화면은 주자를 왼쪽에 두어 다가오는 기둥이 먼저 보입니다.',(c,p)=>{
    for(let i=0;i<2;i++){const y=38+i*70,start=70,ww=315,runner=i?90:157;txt(c,i?'선행':'중앙',8,y+30);
      c.save();c.beginPath();c.rect(start,y,ww,54);c.clip();rect(c,start,y,ww,54,dark);
      for(let k=0;k<10;k++){const x=start+runner+k*60-270*p;rect(c,x,y+44,3,7,gray)}
      rect(c,start+runner+295-270*p,y+14,12,30,gold);block(c,start+runner,y+44,green);c.restore()}
  });
  example('1-11','공중에서 오른쪽 입력 후 착지점','두 점프는 같은 속도로 출발합니다. 점선에서 오른쪽을 누른 뒤 공중 가속을 받는 초록 경로의 착지점이 멀어집니다.',(c,p)=>{
    floor(c,145);const pos=(t,i)=>[35+199*t+(i?110*unit(t,.37,1)**2:0),145-86*4*t*(1-t)];
    for(const i of [0,1]){const col=i?green:gold;line(c,curve(t=>pos(t,i)),col,2,i?[]:[4,4]);const [x,y]=pos(p,i);dot(c,x,y-4,i?5:4,col)}
    lineAt(c,pos(.37,0)[0],38,145);txt(c,'→ 입력',85,42);txt(c,'관성 착지',204,170,gold);txt(c,'공중 제어',313,170,green)
  });
  example('1-16','손과 난간 끝 사이의 판정 거리','두 손 모두 난간 끝에 조금 못 미칩니다. 오른쪽에서는 손이 초록 판정 범위에 들어오면 캐릭터가 매달림 위치에 붙습니다.',(c,p)=>{
    for(let i=0;i<2;i++){const x=114+190*i,y=86;
      platform(c,x,y,72,68);if(i)ring(c,x,y,22,green);
      const a=unit(p,0,.53),grab=i&&p>=.53;
      const hx=grab?x:x-48+35*a,hy=grab?y:y+55-47*a+(i?0:50*unit(p,.54,1)**2);
      block(c,hx-7,hy+22,i?green:gold);path(c,[[hx-6,hy+11],[hx,hy]],pale,3);dot(c,hx,hy,3,pale);
      txt(c,i?'반경 안에서 붙잡기':'끝점에 닿아야 잡기',15+i*190,167)}
  });
  example('1-17','같은 보폭으로 두 턱을 만났을 때','초록 눈금이 자동으로 오를 수 있는 높이입니다. 낮은 턱은 점프 없이 넘고, 한도를 넘는 턱 앞에서는 발이 멈춥니다.',(c,p)=>{
    for(let i=0;i<2;i++){const x=15+195*i,step=i?46:18;platform(c,x,132,83,14);platform(c,x+83,132-step,88,step+14);
      line(c,[[x+65,107],[x+112,107]],green,1,[3,3]);const t=145*p;
      const dx=i?Math.min(t,75):t,dy=i?0:18*unit(t,73,80);block(c,x+dx,132-dy,green);
      txt(c,i?'높은 턱 · 정지':'낮은 턱 · 통과',x,166)}
  });
  example('1-18','경사 한도 35°에서의 이동','동일한 수평 입력을 유지합니다. 25° 경사에서는 속도가 면을 따르고, 50° 경사는 이 예시의 보행 한도를 넘어 진입이 멎습니다.',(c,p)=>{
    for(let i=0;i<2;i++){const x=12+194*i,d=83,rise=d*Math.tan((i?50:25)*Math.PI/180);
      path(c,[[x,144],[x+58,144],[x+58+d,144-rise],[x+178,144-rise]],gray,5);
      const dx=Math.min(58+d,p*152,i?56:999);block(c,x+dx,143-Math.max(0,dx-58)*rise/d,i?gold:green);txt(c,i?'50° · 보행 한도 초과':'25° · 경사면 보행',x,169)}
  });
  example('1-19','회피가 공격 후딜을 끊는 순간','같은 순간 회피를 누릅니다. 아래 줄은 허용 구간에서 남은 후딜을 회피로 교체해 캐릭터가 일찍 물러납니다.',(c,p)=>{
    for(let i=0;i<2;i++){const y=45+i*62,cut=i?.53:.79;txt(c,i?'캔슬 허용':'종료 후 회피',7,y);
      timeBar(c,y+5,p,[[0,.33,gray],[.33,cut,gold],[cut,1,green]]);block(c,270-72*unit(p,cut,cut+.18),y+43,green)}
    txt(c,'회색 공격   주황 후딜   초록 회피',8,169)
  });
  example('1-20','점프의 준비 동작과 뒤따르는 망토','이륙 직전과 착지 직후의 무릎 높이를 보세요. 착지 뒤 몸이 펴져도 망토 끝은 잠시 더 움직입니다.',(c,p)=>{
    floor(c,141);const crouch=14*Math.sin(Math.PI*unit(p,0,.23))+13*Math.sin(Math.PI*unit(p,.7,.88));
    const flight=t=>72*Math.sin(Math.PI*unit(t,.23,.7)),x=65+208*unit(p,.23,.7),feet=140-flight(p),hip=feet-25+crouch*.65,head=feet-48+crouch;
    path(c,[[x,head+6],[x,hip],[x+9+crouch*.5,hip+10],[x+2,feet]],green,5);dot(c,x,head,8,green);
    poly(c,[[x-2,head+8],[x-7,hip+3],[x-25,clamp(hip+8+(flight(p)-flight(p-.07))*.65,32,139)]],blue);
    txt(c,p<.23?'준비 · 무릎 굽힘':p<.7?'도약':p<.88?'착지 · 충격 흡수':'정지 · 망토가 뒤따름',9,167)
  });
  example('1-23','구르기 클립의 루트 이동','같은 회전 클립의 이동 경로에 눈금을 표시했습니다. 이동량을 캐릭터에 적용한 아래쪽만 충돌체의 중심도 다음 눈금으로 넘어갑니다.',(c,p)=>{
    for(let i=0;i<2;i++){const y=66+68*i;txt(c,i?'루트 적용':'제자리',5,y+4);
      path(c,[[86,y+15],[378,y+15]],dark,3);for(let k=0;k<5;k++)lineAt(c,100+62*k,y+9,y+20);
      const x=100+(i?248*smooth(p):0);ring(c,x,y,12,green);path(c,[[x,y],[x+10*Math.sin(p*tau),y-10*Math.cos(p*tau)]],gold,3);
      rect(c,x-13,y+15,26,3,blue)}
  });
  example('1-24','급회전 입력에 맞는 다음 클립','요청 경로가 직진에서 위쪽 회전으로 바뀝니다. 현재 발 디딤이 같은 두 후보 중 앞으로 밟을 점들이 요청 경로와 가까운 클립을 고릅니다.',(c,p)=>{
    const turn=p>=.38,base=[[34,119],[77,119],[123,119]],straight=[[123,119],[180,119],[226,119]],bend=[[123,119],[167,101],[183,61]];
    path(c,base,gray,3);for(const [pts,on] of [[straight,!turn],[bend,turn]]){path(c,pts,on?green:dark,on?4:2);pts.slice(1).forEach(([x,y])=>ring(c,x,y,4,on?green:gray))}
    track(c,p<.38?base:bend,p<.38?p/.38:(p-.38)/.62,blue);
    txt(c,'후보 1   직진',242,107,turn?gray:green);txt(c,'후보 2   좌회전',242,65,turn?green:gray);txt(c,turn?'요청 궤적 ↰  · 회전 클립 선택':'요청 궤적 →  · 직진 클립 선택',12,165)
  });
  example('1-25','서로 높이가 다른 발 접지점','계단이 높아져도 오른발 끝은 계단에 붙습니다. 엉덩이와 발 사이 거리에서 같은 길이의 두 다리뼈가 만날 무릎 위치를 구합니다.',(c,p)=>{
    const h=8+27*(1-Math.cos(tau*p))/2,hip=[197,83];platform(c,49,147,157,13);platform(c,206,147-h,145,14+h);dot(c,197,50,9,green);path(c,[[197,58],hip],green,6);
    for(const foot of [[163,147],[229,147-h]]){const dx=foot[0]-hip[0],dy=foot[1]-hip[1],d=Math.hypot(dx,dy),off=Math.sqrt(Math.max(0,41**2-(d/2)**2));
      const knee=[(foot[0]+hip[0])/2+dy/d*off,(foot[1]+hip[1])/2-dx/d*off];path(c,[hip,knee,foot],pale,4);dot(c,...knee,4,gold);ring(c,...foot,5,green)}
    txt(c,'주황  무릎 관절',9,172,gold);txt(c,'초록  접지 목표',262,172,green)
  });
  example('1-26','보행 규칙으로 지면에 발 놓기','몸이 전진하는 동안 지지하는 발은 바닥 좌표에 남습니다. 다음 보폭으로 옮기는 다리만 들고, 새 지점의 지형 높이에 맞춰 내려놓습니다.',(c,p)=>{
    const ground=x=>131+9*Math.sin(x/39)+7*Math.sin(x/17),x=82+228*p,y=ground(x)-36;path(c,curve(t=>[400*t,ground(400*t)],100),gray,3);
    for(let j=0;j<4;j++){const shift=(j-1.5)*20,cycle=p*5+(j%2)*.5,u=cycle%1;
      const old=x+shift-45.6*u,walk=unit(u,.55,1),fx=old+45.6*smooth(walk),fy=ground(fx)-14*Math.sin(Math.PI*walk);
      path(c,[[x+shift*.35,y],[fx-5,y-5],[fx,fy]],j%2?blue:green,3);dot(c,fx,fy,3,j%2?blue:green)}
    dot(c,x,y,13,pale);txt(c,'지지 → 들어 올리기 → 다음 접지',10,170)
  });
  example('1-27','충격 뒤 목표 자세로 돌아오는 관절','회전 관절 하나로 단순화한 비교입니다. 같은 충격 뒤 왼쪽은 바닥 쪽으로 쓰러지고 오른쪽은 목표 각도로 당기는 토크로 흔들림이 줄어듭니다.',(c,p)=>{
    for(let i=0;i<2;i++){const x=101+194*i,t=unit(p,.17,1),angle=i?1.3*Math.exp(-3.8*t)*Math.sin(t*11):1.48*smooth(unit(t,0,.45)),y=139;
      platform(c,x-75,y,150,10);lineAt(c,x,y-76,y);const at=(len,offset=0)=>[x+len*Math.sin(angle)+offset*Math.cos(angle),y-len*Math.cos(angle)+offset*Math.sin(angle)];
      path(c,[[x,y],at(55)],i?green:gold,6);dot(c,...at(67),8,i?green:gold);path(c,[at(37,-12),at(49),at(33,14)],gray,3);txt(c,i?'목표 자세로 복원':'수동 관절',x-47,168)}
  });
  example('1-28','같은 보석 하나를 주웠을 때','두 장면 모두 점수는 1만 증가합니다. 오른쪽에서는 획득 순간 퍼지는 입자와 떠오르는 점수로 그 순간을 강조합니다.',(c,p)=>{
    for(let i=0;i<2;i++){const x=15+194*i,t=unit(p,.53,1);platform(c,x,128,172,10);block(c,x+12+132*p,127,green);
      if(p<.53)diamond(c,x+83,114,8);if(i&&p>=.53){flash(c,x+82,113,unit(p,.53,.8));txt(c,'+1',x+73,101-35*t,gold,16)}
      txt(c,'점수 '+(p>=.53?'1':'0'),x+5,60,pale);txt(c,i?'입자와 점수 팝업':'기본 획득',x+4,164)}
  });
  example('1-29','한 번의 방어에 맞물리는 피드백','방패에 닿는 세로선이 기준입니다. 섬광·금속음·진동의 시작은 같고, 세 신호가 가라앉는 시간은 다릅니다. 소리와 진동은 파형으로 표시합니다.',(c,p)=>{
    const x=105+273*p;
    ['섬광','금속음','진동'].forEach((s,j)=>{const y=66+j*41,col=[gold,blue,green][j];txt(c,s,10,y+5);path(c,[[100,y],[381,y]],dark,1);
      const f=t=>{const d=t-.38;return d<0?0:Math.exp(-d*[22,9,15][j])*(j?Math.cos(d*(j===1?170:85)):1)};
      path(c,curve(t=>[105+273*t,y-13*f(t)],180),col,1.7);dot(c,x,y-13*f(p),4,col)});
    lineAt(c,209,39,159,pale);txt(c,'방패 접촉',182,174,pale)
  });
  example('1-30','바퀴가 노면을 지날 때의 진동 신호','바퀴가 매끈한 구간에서 자갈 구간으로 넘어가면 아래 신호에 짧은 진동이 반복됩니다. 패드에 보낼 세기를 시각화한 예입니다.',(c,p)=>{
    const x=25+345*p;path(c,[[15,96],[385,96]],dark,3);
    for(let j=0;j<19;j++)dot(c,194+j*10,96,2+(j%3),gray);
    const signal=t=>t<.49?0:Math.sin((t-.49)*Math.PI*36)*(.3+.7*Math.sin(t*93)**2);
    ring(c,x,83-Math.abs(signal(p))*3,12,pale);path(c,curve(t=>[25+345*t,137-14*signal(t)],190),green);
    dot(c,x,137-14*signal(p),4,gold);txt(c,'평평한 길',20,64);txt(c,'자갈길',252,64);txt(c,'진동 세기',12,170,green)
  });
  example('1-31','활시위를 당길수록 커지는 저항','왼쪽 시위의 당김 거리와 오른쪽 트리거 저항을 함께 보세요. 놓는 순간 화살이 날아가며 저항이 풀립니다. 실제 패드 출력은 도형으로 표시합니다.',(c,p)=>{
    const draw=p<.75?unit(p,.05,.75):0,launch=unit(p,.75,1),x=161-64*draw;
    path(c,[[139,43],[170,72],[178,95],[170,118],[139,147]],gold,4);path(c,[[139,43],[x,95],[139,147]],pale);
    path(c,[[x+launch*165,95],[x+50+launch*165,95]],green,3);diamond(c,x+52+launch*165,95,4,green);
    txt(c,'트리거 저항',250,52);for(let j=0;j<8;j++)rect(c,249+j*13,122-j*6,10,8+j*6,(j+.5)/8<=draw**1.4?gold:dark);
    txt(c,p>=.75?'시위 놓기':'시위 당기기',24,168)
  });
  example('1-32','표적 근처에서 달라지는 조준 경로','점선은 스틱만으로 움직인 위치입니다. 보조 범위 안에서 초록 조준점이 표적 중심 쪽으로 끌립니다. 범위 밖에서는 두 경로가 겹칩니다.',(c,p)=>{
    const x=28+340*p,y=86,cx=201,cy=105,d=Math.hypot(x-cx,y-cy),f=clamp(1-d/58);
    ring(c,cx,cy,58,dark);ring(c,cx,cy,18,gold);ring(c,cx,cy,6,gold);line(c,[[25,y],[373,y]],gray,1,[4,4]);
    function cross(a,b,col){path(c,[[a-7,b],[a+7,b]],col,2);path(c,[[a,b-7],[a,b+7]],col,2)}
    cross(x,y,gray);cross(mix(x,cx,f),mix(y,cy,f),green);txt(c,'원 안에서 표적 쪽으로 보정',12,174,green)
  });
  example('1-35','돌진 전에 드러나는 위험 범위','전조가 남아 있는 동안 초록 캐릭터가 옆으로 피합니다. 바닥에 표시했던 띠와 보스가 실제 지나간 위치를 비교하세요.',(c,p)=>{
    const t=unit(p,.61,.91);
    if(p<.61){
      rect(c,61,80,296,28,'#654a36');
      for(let x=62;x<349;x+=12)rect(c,x,94,6,2,gold);
    }
    block(c,261,103-44*unit(p,.32,.58),green);rect(c,39+286*t,78,30,32,gold);txt(c,p<.32?'돌진 방향 예고':p<.61?'범위를 보고 회피':'예고한 경로로 돌진',14,165,pale)
  });
  example('1-36','망치의 준비·낙하·회복 시간','망치가 같은 높이에서 바닥을 칩니다. 오른쪽은 들어 올리는 시간과 친 뒤 머무는 시간이 길고 실제 낙하는 짧습니다.',(c,p)=>{
    for(let i=0;i<2;i++){const x=71+i*185,a=i?.48:.20,b=i?.57:.36,end=i?.9:.56,ang=p<a?mix(.32,-1.3,smooth(p/a)):p<b?mix(-1.3,.58,unit(p,a,b)**2):mix(.58,.32,unit(p,end,1));
      const tip=[x+60*Math.cos(ang),106+60*Math.sin(ang)];path(c,[[x,106],tip],gray,5);c.save();c.translate(...tip);c.rotate(ang);rect(c,-7,-12,15,24,i?gold:blue);c.restore();
      platform(c,x-27,147,130,8);flash(c,tip[0],143,unit(p,b,b+.13));txt(c,i?'긴 준비와 회복':'짧은 준비와 회복',x-35,169)}
  });
  /* Design and exploration scenes */

function gem(c,x,y,scale=1){diamond(c,x,y,9*scale,blue);path(c,[[x-6*scale,y],[x+6*scale,y]],pale,1)}
  function flag(c,x,y,col=gold){path(c,[[x,y],[x,y-22]],col,2);poly(c,[[x,y-22],[x+15,y-17],[x,y-12]],col)}
  function house(c,x,y,col=gray){rect(c,x-10,y-13,20,14,col);poly(c,[[x-14,y-13],[x,y-26],[x+14,y-13]],col);rect(c,x-2,y-8,4,9,dark)}
  function fish(c,x,y,r,col){c.save();c.translate(x,y);c.fillStyle=col;c.beginPath();c.ellipse(0,0,r,r*.54,0,0,tau);c.fill();poly(c,[[-r+1,0],[-r*1.7,-r*.58],[-r*1.7,r*.58]],col);dot(c,r*.54,-1,1.5,dark);c.restore()}
  example('2-1','광석을 캐서 다음 채굴에 쓰기','첫 광맥의 광석으로 곡괭이를 강화합니다. 두 번째 광맥에서는 같은 시간에 더 많은 내구도가 깎여 다음 채굴로 이어집니다.',(c,p)=>{
    const second=p>=.54,elapsed=second?p-.54:p,hits=Math.floor(elapsed/.105),power=second?2:1,ore=Math.max(0,4-hits*power);
    for(let i=0;i<ore;i++)gem(c,103+i*11,111-i%2*8,1.1);
    const wind=ore?(elapsed%.105)/.105:0,ang=-.95+.85*Math.sin(Math.PI*wind),x=67,y=117;
    const tx=x+43*Math.cos(ang),ty=y+43*Math.sin(ang);path(c,[[x,y],[tx,ty]],gold,4);path(c,[[tx-7,ty-6],[tx+8,ty+6]],second?green:gray,6);
    txt(c,second?'다음 광맥':'첫 광맥',49,149);txt(c,'곡괭이',201,65);txt(c,p<.49?'Lv. 1':'Lv. 2',300,65,p>=.49?green:gray,17);
    txt(c,'한 타의 채굴량  '+(p>=.49?2:1)+'개',201,98);bar(c,201,110,155,p>=.49?1:.5);
    txt(c,p<.42?'광석 채굴':p<.54?'광석 소비 → 곡괭이 강화':ore?'강화한 도구로 다시 채굴':'두 번의 타격으로 채굴 완료',14,173,pale)
  });
  example('2-2','귀환을 거쳐 다음 탐험에 남는 것','첫 탐험이 끝나면 방 진행도는 초기화됩니다. 귀환 때 소비한 보상은 영구 체력 칸으로 남아 다음 탐험의 시작 상태를 바꿉니다.',(c,p)=>{
    const next=p>=.59,u=next?unit(p,.59,1):unit(p,0,.42);
    txt(c,next?'두 번째 탐험':p<.42?'첫 탐험':'귀환 · 체력 해금',15,56,pale);
    for(let k=0;k<5;k++){const x=30+k*75;rect(c,x,76,48,31,k/5<=u?dark:'#263c40');if(k<4)path(c,[[x+48,92],[x+75,92]],gray)}
    block(c,45+300*u,103,green);txt(c,'최대 체력',16,151);for(let k=0;k<4;k++)rect(c,109+42*k,137,34,17,k<3||p>.50?green:dark)
  });
  example('2-3','숙련도와 도전 강도를 함께 올리기','가로는 숙련도, 세로는 도전 강도입니다. 과도하게 높거나 낮은 도전을 조정해 예시 플레이어가 감당할 만한 띠 안으로 옮깁니다. 몰입을 측정한 값은 아닙니다.',(c,p)=>{
    const x=69+232*p,ideal=137-72*p,y=ideal-48*(1-unit(p,0,.38))+38*unit(p,.55,.72)*(1-unit(p,.74,1));
    poly(c,[[55,132],[317,51],[317,79],[55,159]],'#345e52');path(c,[[55,39],[55,158],[327,158]],gray,2);
    txt(c,'도전 ↑',3,47);txt(c,'숙련도 →',324,164);txt(c,'벅참',101,68,gold);txt(c,'여유',245,142,blue);
    dot(c,x,y,6,pale)
  });
  example('2-5','젖은 상태가 날씨와 전투를 잇는 방식','비가 지나는 두 대상에 젖음 표시가 생깁니다. 전기가 들어오면 연결된 물웅덩이의 대상까지 번지고, 바깥의 마른 대상은 그대로입니다.',(c,p)=>{
    const wet=unit(p,.12,.5),shock=p>.64;rect(c,53,127,194*wet,8,blue);
    for(let i=0;i<3;i++){const x=82+104*i;block(c,x,126,shock&&i<2?gold:i<2&&wet>.7?blue:gray);if(i<2&&p<.52)for(let k=0;k<6;k++){const y=47+((p*170+k*19)%65);path(c,[[x-16+k*6,y],[x-19+k*6,y+5]],blue,1)}}
    if(shock)path(c,[[29,75],[81,116],[120,103],[143,122],[185,113]],gold,3);
    txt(c,'같은 웅덩이',83,157,blue);txt(c,'마른 바닥',264,157)
  });
  example('2-6','담의 높이가 바꾸는 행동 가능성','같은 캐릭터가 같은 도약을 시도합니다. 낮은 담은 궤적 아래로 지나고 높은 담에서는 앞면에 닿아 건너가지 못합니다.',(c,p)=>{
    for(let i=0;i<2;i++){const x=12+i*194;platform(c,x,139,173,10);rect(c,x+86,i?58:110,12,i?81:29,gray);
      const dx=i?Math.min(p*156,78):p*156,air=i&&p>.5?1-unit(p,.5,.8):Math.sin(Math.PI*p);
      block(c,x+dx,139-58*air,i?gold:green);txt(c,i?'넘을 수 없는 높이':'넘을 수 있는 높이',x,168)}
  });
  example('2-7','열리는 문에서 조작 지점 찾기','문은 처음부터 열 수 있습니다. 손잡이 가까이에 다가가면 조작 단서가 나타나고, 입력 시 문짝이 돌아갑니다.',(c,p)=>{
    const x=200,open=unit(p,.7,1),w=72*(1-.90*smooth(open));
    rect(c,x-4,47,80,89,dark);rect(c,x,51,w,81,'#936e47');dot(c,x+w*.82,93,3,gold);
    block(c,49+134*unit(p,0,.5),137,green);if(p>.36&&p<.75){rect(c,218,29,43,17,pale);txt(c,'열기',226,43,dark)}txt(c,p<.36?'문에 접근':p<.70?'손잡이 옆에 조작 표시':'입력 후 열림',12,168)
  });
  example('2-8','틈새의 빛에서 숨은 방까지','첫 통로에서 벽 너머의 빛을 봅니다. 곁길로 돌아 안쪽에 닿으면 가려져 있던 방의 윤곽과 보상이 드러납니다.',(c,p)=>{
    rect(c,16,80,215,22,dark);rect(c,172,44,21,51,dark);rect(c,172,44,109,20,dark);
    if(p>.70)rect(c,265,44,20,69,dark);
    if(p>.82){rect(c,240,85,93,58,'#425b50');gem(c,300,121)}
    path(c,[[235,86],[228,86]],gold,3);path(c,[[235,91],[223,95]],gold,2);
    track(c,[[25,92],[145,92],[221,92],[182,92],[182,54],[274,54],[274,102],[298,118]],p,green,false);txt(c,'빛이 새는 벽',166,164,gold)
  });
  example('2-9','같은 낚시 행동에서 다른 결과 뽑기','매번 같은 낚시터에 던집니다. 초록·파랑·주황 구간의 폭이 각 물고기의 예시 확률이고, 이번에 뽑은 지점에 따라 어획물이 달라집니다.',(c,p)=>{
    const k=Math.min(3,Math.floor(p*4)),u=Math.min(1,p*4-k),roll=[.24,.83,.61,.96][k],color=roll<.6?green:roll<.9?blue:gold;
    rect(c,18,100,161,35,dark);const y=86+21*Math.sin(Math.PI*unit(u,0,.65));path(c,[[22,83],[74,49],[103,y]],gray);dot(c,103,y,3,gold);
    if(u>.54)fish(c,110,95-31*unit(u,.54,1),14,color);
    txt(c,'보상 추첨',200,68);[ [0,.6,green],[.6,.9,blue],[.9,1,gold] ].forEach(([a,b,col])=>rect(c,202+166*a,86,166*(b-a),12,col));
    if(u>.48)diamond(c,202+166*roll,79,4,pale);
    c.textAlign='center';txt(c,'60%',252,118,green);txt(c,'30%',326,118,blue);txt(c,'10%',360,118,gold);c.textAlign='left';
    txt(c,(k+1)+'번째 시도',16,163,pale)
  });
  example('2-10','같은 등반에서 서로 다른 보상 보기','두 등반자가 같은 정상을 향합니다. 한쪽은 경치를 보는 경험을, 다른 쪽은 등정 배지를 목표로 삼은 가상 사례입니다. 두 동기는 함께 작용할 수도 있습니다.',(c,p)=>{
    for(let i=0;i<2;i++){const x=12+i*195,pts=[[x,132],[x+38,112],[x+66,118],[x+107,62],[x+132,88]];path(c,pts,gray,3);track(c,pts.slice(0,4),p,i?gold:green);
      if(p>.7){if(i){diamond(c,x+147,61,16,gold);diamond(c,x+147,61,8,dark)}else{dot(c,x+142,54,10,gold);path(c,[[x+120,84],[x+147,69],[x+169,80]],blue)}}
      txt(c,i?'등정 배지 획득':'정상 풍경 감상',x+9,166)}
  });
  example('2-11','같은 장애물에서 줄어드는 타이밍 오차','점프를 누른 순간을 각 줄에 쌓습니다. 과제와 초록 성공 구간은 같고, 연습 후에는 입력이 그 구간 안에 더 자주 모이는 예입니다.',(c,p)=>{
    const hits=[[.22,.77,.53,.35,.69,.57,.38,.49],[.42,.62,.55,.50,.52,.48,.54,.49]];
    hits.forEach((set,j)=>{const y=79+53*j;txt(c,j?'연습 후':'연습 전',9,y+4);path(c,[[87,y],[369,y]],gray,2);rect(c,87+282*.43,y-9,282*.15,18,'#3f6854');
      set.slice(0,1+Math.floor(p*8)).forEach((t,k)=>dot(c,87+282*t,y+(k%3-1)*5,3.5,t>=.43&&t<=.58?green:gold))});
    txt(c,'빠른 입력',84,165);txt(c,'늦은 입력',310,165)
  });
  example('2-12','전투와 휴식의 배치로 난도 조절','같은 길에서 조우하는 적의 수와 간격을 읽어 보세요. 몰아치는 구간 뒤에는 다음 전투 전에 적을 만나지 않는 쉼터가 있습니다.',(c,p)=>{
    const x=25+345*p;floor(c,126);
    [65,126,147,178,196,214,322,342,363].forEach(v=>{poly(c,[[v-6,102],[v,86],[v+6,102]],gold);dot(c,v,96,1.3,dark)});
    rect(c,239,121,58,4,green);txt(c,'쉼터',250,89,green);block(c,x,125-2*Math.abs(Math.sin(p*40)),blue);
    txt(c,'단일 조우',29,160);txt(c,'연속 조우',137,160);txt(c,'다음 전투',309,160)
  });
  example('2-14','위험한 길과 안전한 길의 보상','같은 갈림길에서 위로 가면 적의 순찰 경로를 지나 보석 세 개에 도달합니다. 아래의 우회로에는 적이 없고 보석 한 개가 있습니다.',(c,p)=>{
    const paths=[[[24,81],[81,81],[122,72],[297,72],[366,81]],[[24,81],[81,81],[100,145],[302,145],[366,81]]];
    paths.forEach((pts,i)=>{
      let remaining=p*420;
      for(let j=0;j<pts.length-1;j++){
        const [x,y]=pts[j],[xx,yy]=pts[j+1],length=Math.hypot(xx-x,yy-y);
        if(remaining<=length||j===pts.length-2){track(c,pts,(j+clamp(remaining/length))/(pts.length-1),i?blue:green);break}
        remaining-=length;
      }
      for(let k=0;k<(i?1:3);k++)gem(c,278+k*12,(i?145:72)-12,.6)
    });
    dot(c,189,60+22*(.5+.5*Math.sin(p*tau)),7,gold);txt(c,'순찰',181,44,gold);txt(c,'안전한 우회로',147,169,blue)
  });
  example('2-16','성문을 통과한 방법이 남기는 차이','위에서는 경비와 협상해 정문을 열고, 아래에서는 담을 넘어 성 안으로 들어갑니다. 도착지는 같아도 정문의 상태가 달라집니다.',(c,p)=>{
    for(let i=0;i<2;i++){const y=85+i*65;txt(c,i?'담 넘기':'협상',9,y);path(c,[[89,y+10],[371,y+10]],dark,3);
      const lift=i?0:32*unit(p,.35,.56);rect(c,216,y-26-lift,12,35,gray);
      const a=unit(p,.20,.92),x=100+237*a;block(c,x,y+8-(i?52*Math.sin(Math.PI*unit(x,166,269)):0),green);
      if(!i&&p>.12&&p<.52){txt(c,'…',189,y-25,gold,18)}txt(c,p<.56?'성문':i?'닫힘':'열림',268,y-16,i?gray:green)}
  });
  example('2-17','같은 블록 여섯 개로 지은 두 집','두 곳에 동일한 모양과 수의 블록을 제공합니다. 플레이어가 놓는 위치와 고른 색에 따라 한쪽은 탑이 되고 다른 쪽은 넓은 집이 됩니다.',(c,p)=>{
    const layouts=[[[0,0],[1,0],[0,1],[1,1],[0,2],[1,2]],[[0,0],[1,0],[2,0],[3,0],[0,1],[3,1]]];
    layouts.forEach((a,i)=>{const x=48+174*i;platform(c,x-13,141,137,8);a.slice(0,1+Math.floor(p*6)).forEach(([dx,dy])=>{rect(c,x+dx*26,116-dy*25,24,24,i?gold:blue)});txt(c,i?'넓은 집':'높은 집',x,167)})
  });
  example('2-18','배치한 경사로에서 구슬 실험하기','경사로 두 조각과 받침대를 놓고 구슬을 굴립니다. 경사 끝에서 떠난 구슬의 낙하지점은 배치한 면의 기울기와 높이로 정해집니다.',(c,p)=>{
    const pts=[[48,62],[154,96],[239,95]];if(p>.08)rect(c,143,96,15,43,dark);if(p>.18)path(c,pts.slice(0,2),gold,6);if(p>.27)path(c,pts.slice(1),blue,6);
    floor(c,145);const t=unit(p,.33,1),s=t*t*280,x=48+s,y=x<154?62+(x-48)*34/106:x<239?96-(x-154)/85:Math.min(141,95+(x-239)**2*.008);
    dot(c,x,y-6,6,green);txt(c,p<.33?'코스 조립':'구슬 굴리기',15,170,pale)
  });
  example('2-20','플레이어가 서 있는 동안의 광장','초록 플레이어는 멈춰 있습니다. 상인은 상자를 가판대로 옮기고 새는 지붕에서 날아가며 광장의 활동이 이어집니다.',(c,p)=>{
    floor(c,142);block(c,74,141,green);house(c,138,141,gray);house(c,313,141,gray);
    const x=154+145*unit(p,.1,.8);block(c,x,141,blue);rect(c,x+5,120,12,13,gold);
    for(let j=0;j<3;j++){const bx=138+130*p+j*14,by=106-58*p-j*4;path(c,[[bx-5,by-3*Math.sin(p*38)],[bx,by],[bx+5,by-3*Math.sin(p*38)]],pale)}
    txt(c,'플레이어',43,169,green);txt(c,'상인의 운반 경로',212,169,blue)
  });
  example('2-21','같은 이동 거리에서 만나는 장소 수','두 주자의 이동 속도와 길의 길이는 같습니다. 각 줄에서 표시된 장소를 지날 때 숫자가 늘어나므로 발견 사이의 간격을 비교할 수 있습니다.',(c,p)=>{
    for(let i=0;i<2;i++){const xs=i?[98,153,208,263,318]:[123,290],y=80+62*i,x=69+279*p;
      path(c,[[65,y],[352,y]],gray,2);xs.forEach(v=>house(c,v,y-3,v<=x?green:gray));dot(c,x,y+3,5,gold);
      txt(c,i?'조밀':'성김',10,y);txt(c,String(xs.filter(v=>v<=x).length),369,y+4,pale)}
  });
  example('2-22','갈림길에서도 보이는 등대의 방향','갈림길을 따라 이동하는 초록 점에서 등대로 향하는 시선을 이었습니다. 길이 바뀔 때마다 방향은 달라져도 기준점은 같은 곳입니다.',(c,p)=>{
    const pts=[[29,144],[109,114],[153,135],[225,79],[293,115],[343,82]];path(c,[[109,114],[92,71],[49,60]],dark,4);path(c,[[225,79],[214,46]],dark,4);
    const [x,y]=track(c,pts,p);line(c,[[x,y],[348,58]],gold,1,[4,4]);rect(c,341,51,12,29,pale);poly(c,[[338,51],[347,41],[357,51]],gold);txt(c,'등대',361,57,gold)
  });
  example('2-23','곁길을 생략해도 다음 장에 가는 경로','초록 선은 출발 마을에서 다리와 관문을 거쳐 다음 장으로 이어집니다. 파란 보물방은 들렀다가 같은 갈림길로 되돌아오는 선택 동선입니다.',(c,p)=>{
    const pts=[[32,106],[122,106],[211,106],[292,106],[365,106]];
    path(c,[[122,106],[155,58],[205,58]],blue,2);gem(c,205,55,.8);track(c,pts,p);
    ['마을','갈림길','다리','관문','다음 장'].forEach((s,i)=>{ring(c,...pts[i],6,green);txt(c,s,pts[i][0]-15,139)});txt(c,'보물방',216,61,blue)
  });
  example('2-24','굽은 길을 따라 남겨 둔 동전','동굴 전체 경로는 어둠에 가려집니다. 움직이는 캐릭터의 시야에 들어온 다음 동전만 빛나서 꺾어 갈 방향을 알려 줍니다.',(c,p)=>{
    const pts=[[32,129],[85,129],[122,92],[168,92],[207,58],[256,58],[294,101],[352,101]],d=p*(pts.length-1),j=Math.min(pts.length-2,Math.floor(d)),x=mix(pts[j][0],pts[j+1][0],d-j),y=mix(pts[j][1],pts[j+1][1],d-j);
    dot(c,x,y,64,'#284246');pts.forEach(([a,b],k)=>{if(k>d&&Math.hypot(a-x,b-y)<66)diamond(c,a,b,5,gold)});block(c,x,y+8,green);txt(c,'조명 반경 안의 단서',12,167)
  });
  example('2-25','처음 맡은 임무에서 조작을 한 번씩 배우기','상자를 향해 움직일 때는 이동 안내만, 손이 닿는 거리에서는 열기 안내만 뜹니다. 물건을 깃발로 옮기는 마지막 구간은 안내 없이 진행합니다.',(c,p)=>{
    const x=50+280*p;floor(c,137);flag(c,346,136);if(p<.51)rect(c,184,120,16,16,gold);else if(p<.98)rect(c,x+7,116,10,10,gold);block(c,x,137,green);
    if(p<.25||p>.42&&p<.55){rect(c,x-17,75,64,21,pale);txt(c,p<.25?'→ 이동':'E 열기',x-12,90,dark)}
    txt(c,p<.51?'첫 심부름 · 보급품 찾기':p<.98?'보급품을 깃발로 운반':'첫 심부름 완료',13,166)
  });
  example('2-26','짧은 틈에서 익힌 점프를 다음 틈에 쓰기','첫 구덩이를 짧게 건넌 뒤 같은 점프 조작을 더 긴 구덩이에서 다시 사용합니다. 두 번의 이륙 위치와 착지 위치를 보세요.',(c,p)=>{
    for(const [x,w] of [[10,83],[125,85],[266,120]])platform(c,x,136,w,15);const x=24+347*p;
    const jump=(x,a,b,h)=>h*Math.sin(Math.PI*unit(x,a,b));block(c,x,136-jump(x,83,135,45)-jump(x,197,280,57),green);
    txt(c,'첫 연습',76,170);txt(c,'다음 도전',215,170,gold)
  });
  example('2-27','팔을 움직여도 손목에 붙어 있는 산소계','잠수복을 입은 팔이 돌아갈 때 계기판도 같이 움직입니다. 산소가 줄어드는 동안 손목의 바늘이 가리키는 눈금을 보세요.',(c,p)=>{
    c.save();c.translate(200,113);c.rotate(-.18+.3*Math.sin(p*tau));rect(c,-123,-15,224,30,'#526c69');rect(c,1,-24,34,48,dark);dot(c,17,0,23,pale);dot(c,17,0,19,dark);
    const a=mix(-.3,-2.82,p);path(c,[[17,0],[17+15*Math.cos(a),15*Math.sin(a)]],green,3);for(let j=0;j<5;j++){const b=Math.PI+j*Math.PI/4;dot(c,17+16*Math.cos(b),16*Math.sin(b),1.5,gray)}c.restore();
    txt(c,'잠수복 손목 계기',12,166);txt(c,'산소 '+Math.round(100*(1-p))+'%',275,166,green)
  });
  example('2-28','같은 길에 잠시 남는 다른 플레이어의 흔적','파란 플레이어가 지나간 위치에 발자국을 남깁니다. 뒤늦게 도착한 초록 플레이어는 상대가 떠난 뒤에도 한동안 그 흔적을 볼 수 있습니다.',(c,p)=>{
    path(c,[[20,106],[380,106]],dark,34);const other=unit(p,0,.56)*420-5;
    for(let j=0;j<12;j++){const x=23+j*30;if(x<other){c.save();c.globalAlpha=.75*(1-unit(p,.53,1))+.12;dot(c,x,103+j%2*7,3,blue);c.restore()}}
    if(other<388)block(c,other,105,blue);if(p>.33)block(c,24+250*unit(p,.33,1),108,green);txt(c,'먼저 지나간 사람',14,160,blue);txt(c,'뒤따라온 사람',256,160,green)
  });
  example('2-29','빈 도감 칸이 다음 탐험의 목표가 될 때','여섯 칸 중 마지막 물고기만 비어 있습니다. 물가에서 그 종을 찾는 순간 빈 윤곽이 채워지고 수집 수가 6/6으로 바뀝니다.',(c,p)=>{
    for(let j=0;j<6;j++){const x=19+(j%3)*50,y=60+Math.floor(j/3)*44;rect(c,x,y,43,36,dark);if(j===5&&p<.72)ring(c,x+22,y+18,8,gray);else fish(c,x+24,y+18,9,j===5?gold:blue)}
    rect(c,206,101,166,29,dark);fish(c,302+12*Math.sin(p*tau),p<.72?111:84,13,gold);block(c,200+81*unit(p,0,.72),101,green);txt(c,p<.72?'발견 5 / 6':'발견 6 / 6',27,165,pale)
  });
  example('2-30','상인의 하루 일정이 바꾸는 상점 상태','해가 떠 있을 때에는 상인이 가게에 머물고 문이 열립니다. 저녁이 되면 상인이 집으로 돌아가고 문이 닫힙니다.',(c,p)=>{
    const t=unit(p,.56,.83);dot(c,50+298*p,77-43*Math.sin(p*Math.PI),10,p>.73?gray:gold);house(c,103,130,blue);house(c,316,130,gray);
    rect(c,98,117,10,13,t>.05?gold:dark);block(c,123+176*t,134,green);txt(c,'가게',89,157);txt(c,'집',312,157);txt(c,p<.56?'영업 중':'영업 종료',161,94,pale)
  });
  example('2-31','시간 정지 후 카메라 구도 바꾸기','도약 중에 시간을 멈춘 뒤 촬영 프레임만 캐릭터 쪽으로 이동해 좁힙니다. 멈춘 캐릭터와 배경의 위치를 프레임 모서리와 비교하세요.',(c,p)=>{
    const t=unit(p,0,.36),zoom=unit(p,.38,.88),x=77+104*t,y=132-64*Math.sin(t*Math.PI*.58);
    path(c,[[10,130],[83,89],[125,111],[253,62],[382,130]],dark,4);block(c,x,y,green);
    const cx=mix(201,x,zoom),cy=mix(98,y-8,zoom),w=mix(163,49,zoom),h=w*.36;
    for(const a of [-1,1])for(const b of [-1,1])path(c,[[cx+a*(w-13),cy+b*h],[cx+a*w,cy+b*h],[cx+a*w,cy+b*(h-8)]],p>.88?gold:pale,2);
    txt(c,p<.36?'플레이 중':p<.88?'시간 정지 · 카메라 재구성':'촬영',13,164)
  });
  example('2-32','두 번째 플레이에서 열리는 다른 경로','첫 판에는 다리를 건너고 두 번째 판에는 새로 선택한 갈고리로 위쪽 통로에 오릅니다. 첫 경로를 남겨 두어 같은 맵에서 달라진 선택을 볼 수 있습니다.',(c,p)=>{
    const a=[[32,114],[112,114],[179,137],[245,137],[308,90],[360,90]],b=[[32,114],[112,114],[148,65],[226,51],[279,83],[360,90]];
    path(c,a,dark,4);path(c,b,dark,4);if(p<.5)track(c,a,p*2,blue);else{path(c,a,blue);track(c,b,(p-.5)*2,green)}
    flag(c,360,91);txt(c,p<.5?'첫 판 · 다리 건너기':'다시 플레이 · 갈고리 경로',15,169,pale)
  });
})();
