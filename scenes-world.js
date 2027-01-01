/* Self-contained scenes. The diagram clock is the atlas seek position. */
(() => {
  'use strict';
  const W = 410, H = 168, turn = 2 * Math.PI;
  const dark = '#142a2e', panel = '#234249', pale = '#edf4e8', muted = '#aac3bc';
  const green = '#b9e89c', gold = '#ffc47d', blue = '#8ad7eb', red = '#f69986', grid = '#4b686b';
  const limit = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const phase = (p, start, end) => limit((p - start) / (end - start));
  const mix = (a, b, t) => a + (b - a) * t;
  const noise = n => { const v = Math.sin(n * 127.1 + 19.2) * 43758.5453; return v - Math.floor(v); };
  const seq = (n, fn) => Array.from({length:n}, (_, i) => fn(i));
  const rgb = values => 'rgb(' + values.map(v => Math.round(limit(v,0,255))).join(',') + ')';
  const grey = v => rgb([v,v,v]);
  function box(c,x,y,w,h,color){c.fillStyle=color;c.fillRect(x,y,w,h);}
  // Compose adjacent texels before scaling so fractional zoom cannot open seams.
  const pixelBuffers=new Map();
  function pixels(c,x,y,w,h,cols,rows,sample){
    const key=cols+'x'+rows;
    if(!pixelBuffers.has(key)){
      const canvas=document.createElement('canvas');canvas.width=cols;canvas.height=rows;
      const ctx=canvas.getContext('2d');
      pixelBuffers.set(key,{canvas,ctx,bitmap:ctx.createImageData(cols,rows)});
    }
    const {canvas,ctx,bitmap}=pixelBuffers.get(key);
    for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){
      const k=(j*cols+i)*4,[r,g,b]=sample(i,j);
      bitmap.data[k]=r;bitmap.data[k+1]=g;bitmap.data[k+2]=b;bitmap.data[k+3]=255;
    }
    ctx.putImageData(bitmap,0,0);c.save();c.imageSmoothingEnabled=false;c.drawImage(canvas,x,y,w,h);c.restore();
  }
  function path(c,pts,color,width=2,dash=[]){line(c,pts,color,width,dash);}
  function polygon(c,pts,color){c.fillStyle=color;c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fill();}
  function circle(c,x,y,r,color){dot(c,x,y,r,color);}
  function ellipse(c,x,y,rx,ry,color,angle=0){c.fillStyle=color;c.beginPath();c.ellipse(x,y,rx,ry,angle,0,turn);c.fill();}
  function txt(c,s,x,y,color=pale,size=13,align='left'){
    const readableSize=c.canvas.clientWidth<390?Math.max(14,size):size;
    c.save();c.fillStyle=color;c.font='600 '+readableSize+'px "Malgun Gothic", sans-serif';c.textAlign=align;c.textBaseline='middle';c.fillText(s,x,y);c.restore();
  }
  function arrow(c,x,y,xx,yy,color,width=2){
    path(c,[[x,y],[xx,yy]],color,width);const a=Math.atan2(yy-y,xx-x);
    polygon(c,[[xx,yy],[xx-7*Math.cos(a-.48),yy-7*Math.sin(a-.48)],[xx-7*Math.cos(a+.48),yy-7*Math.sin(a+.48)]],color);
  }
  function withRegion(c,x,y,w,h,draw){
    c.save();c.translate(x,y);c.beginPath();c.rect(0,0,w,h);c.clip();draw();c.restore();
  }
  function compare(c,left,right,draw){
    [left,right].forEach((name,i)=>{
      const x=5+202*i;box(c,x,30,196,132,panel);txt(c,name,x+98,16,i?green:pale,14,'center');
      withRegion(c,x,30,196,132,()=>draw(i));
    });
  }
  function scene(term,caption,draw){
    demonstrate(term,caption,(c,w,h,p)=>{
      const s=Math.min(w/W,h/H);c.save();c.translate((w-W*s)/2,(h-H*s)/2);c.scale(s,s);
      draw(c,limit(p));c.restore();
    });
  }
  function bar(c,x,y,w,h,v,color){box(c,x,y,w,h,grid);box(c,x,y,w*limit(v),h,color);}
  function along(points,t){
    const lengths=points.slice(1).map(([x,y],i)=>Math.hypot(x-points[i][0],y-points[i][1]));
    let d=limit(t)*lengths.reduce((a,b)=>a+b,0);
    for(let i=0;i<lengths.length;i++){if(d<=lengths[i]){const q=d/(lengths[i]||1);return [mix(points[i][0],points[i+1][0],q),mix(points[i][1],points[i+1][1],q)];}d-=lengths[i];}
    return points[points.length-1];
  }
  function trace(c,points,t,col,width=3){
    const count=Math.max(1,Math.ceil(t*70));path(c,seq(count+1,i=>along(points,t*i/count)),col,width);
  }
  function gem(c,x,y,r,col=blue){polygon(c,[[x,y-r],[x+r,y-2],[x+3,y+r],[x-r,y+2]],col);}
  function leaf(c,x,y,r,col=green){ellipse(c,x,y,r,r*.48,col,-.55);path(c,[[x-r*.65,y+r*.45],[x+r*.68,y-r*.45]],dark,1.2);}
  function flask(c,x,y,col){box(c,x-4,y-14,8,11,muted);polygon(c,[[x-4,y-4],[x+4,y-4],[x+11,y+9],[x-11,y+9]],col);}
  function cursor(c,x,y){polygon(c,[[x,y],[x+3,y+14],[x+6,y+9],[x+12,y+8]],pale);}

  // Response, loading and feedback
  scene('Perceived latency','입력 뒤 두 문이 완전히 열리는 시점은 같습니다. 오른쪽의 노란 손잡이는 일찍 돌아갑니다. 아래 막대는 입력부터 처리가 끝날 때까지의 시간입니다.',(c,p)=>{
    compare(c,'완료 때 첫 반응','손잡이가 먼저 반응',side=>{
      const open=phase(p,.72,.90),handle=phase(p,side?.10:.72,side?.25:.88);
      box(c,62,7,72,89,'#102528');const edge=131-open*56;
      polygon(c,[[65,10],[edge,10+open*8],[edge,92-open*8],[65,92]],'#668579');
      const x=edge-10;circle(c,x,53,3,gold);path(c,[[x,53],[x-12*(1-.48*handle),53+8*handle]],gold,3);
      bar(c,13,103,170,5,phase(p,.1,.90),blue);txt(c,p<.1?'입력 대기':p<.9?'문 열기 요청':'문 열림',98,120,pale,12,'center');
    });
  });
  scene('Graceful degradation','통신이 끊기면 순위 갱신 점선에 붉은 ×가 뜨고 마지막 순위가 남습니다. 아래 연습 코스에서는 로컬 입력과 점수 집계가 계속됩니다.',(c,p)=>{
    const offline=p>=.44;txt(c,'온라인 순위',10,20);txt(c,offline?'연결 끊김 · 마지막 갱신값':'서버 연결 · 순위 갱신 중',400,20,offline?gold:green,13,'right');
    box(c,14,36,62,30,panel);txt(c,'서버',45,51,pale,13,'center');path(c,[[77,51],[156,51]],offline?red:green,2,[5,4]);
    if(offline)txt(c,'×',118,51,red,25,'center');else circle(c,80+70*((p*6)%1),51,4,green);
    const n=Math.floor(Math.min(p,.43)*12);[67+n*4,51+n*2,43+n].forEach((v,i)=>box(c,166,35+14*i,v*1.9,8,[green,blue,muted][i]));
    path(c,[[9,86],[401,86]],grid,1);txt(c,'로컬 연습',10,104);const x=32+345*p;
    for(let i=0;i<5;i++){const xx=65+i*67;if(xx>x)gem(c,xx,134,5,gold);}
    path(c,[[17,148],[394,148]],muted);block(c,x,148,green);
    txt(c,'수집 '+limit(Math.floor((x-65)/67)+1,0,5)+' / 5',398,105,green,13,'right');
  });
  scene('Progressive enhancement','두 화면 모두 같은 장비를 선택하고 착용합니다. 오른쪽은 같은 선택값으로 3D 미리보기도 그립니다. 장비가 바뀌면 목록과 미리보기가 함께 바뀝니다.',(c,p)=>{
    const sel=p<.52?0:1;compare(c,'기본 장비 목록','목록 + 회전 미리보기',side=>{
      ['가죽 방패','철 방패'].forEach((s,i)=>{box(c,8,12+i*32,side?84:180,26,sel===i?'#527455':dark);txt(c,(i===sel?'● ':'○ ')+s,13,25+i*32,sel===i?green:muted,12);});
      if(side){const x=144,b=10+24*Math.abs(Math.cos(p*turn));polygon(c,[[x-b,26],[x,17],[x+b,26],[x+b*.8,65],[x,81],[x-b*.8,65]],sel?'#aec4ca':'#c99969');polygon(c,[[x,17],[x+b,26],[x+b*.8,65],[x,81]],sel?'#69818e':'#916b4b');}
      box(c,9,94,178,25,dark);txt(c,'착용 중 · '+(sel?'철 방패':'가죽 방패'),98,107,pale,13,'center');
    });
  });
  scene('Instant feedback','누르는 순간 버튼이 내려갑니다. 아래 원호는 처리 중인 요청이고, 초록 체크는 나중에 도착한 저장 결과입니다. 눌림과 결과가 나타나는 시점을 비교하세요.',(c,p)=>{
    const down=p>=.18&&p<.34,done=p>=.80;
    box(c,26,33,145,63,'#0b1e22');box(c,26,down?42:33,145,52,down?'#789d78':'#466b66');txt(c,'저장',98,down?69:60,pale,19,'center');
    cursor(c,113,75-22*phase(p,0,.18)+10*phase(p,.25,.4));txt(c,down?'입력 접수':p<.18?'누르기 전':'버튼 복귀',97,123,muted,14,'center');
    if(done){circle(c,288,61,21,green);path(c,[[276,62],[285,70],[301,52]],dark,4);}
    else{c.beginPath();c.arc(288,61,20,-Math.PI/2,-Math.PI/2+turn*phase(p,.18,.80));c.strokeStyle=blue;c.lineWidth=5;c.stroke();}
    txt(c,done?'저장 완료':p<.18?'요청 전':'저장 처리 중',288,123,done?green:blue,14,'center');
  });
  scene('Prefetching','점선은 다음 구역 요청 시점이고 움직이는 노란 선은 현재 시간입니다. 위는 요청 뒤에 파란 데이터 조각을 읽고, 아래는 미리 읽습니다. 요청 뒤 노란 띠는 대기 시간, 초록 띠는 다음 구역에서 이동할 수 있는 시간입니다.',(c,p)=>{
    const x=t=>80+312*t;txt(c,'시간 →',398,14,pale,12,'right');
    [[.55,.89,'요청 후 읽기'],[.18,.52,'미리 읽기']].forEach(([a,b,s],i)=>{
      const y=47+i*64;txt(c,s,5,y,muted,12);path(c,[[80,y],[392,y]],grid,2);
      for(let j=0;j<8;j++){const t=a+(b-a)*j/8;box(c,x(t),y-10,11,12,p>=t?blue:grid);}
      if(b>.55)box(c,x(.55),y+6,x(Math.max(.55,Math.min(b,p)))-x(.55),5,gold);
      const ready=Math.max(.55,b);if(p>=ready)box(c,x(ready),y+6,x(p)-x(ready),5,green);
    });
    path(c,[[x(.55),25],[x(.55),143]],pale,1,[3,3]);txt(c,'구역 요청',x(.55),154,pale,12,'center');
    path(c,[[x(p),24],[x(p),140]],gold,1.5);
  });
  scene('Loading masking (corridors, elevators, fades)','아래 파란 막대의 준비 시간은 양쪽이 같습니다. 왼쪽은 로딩 화면에 머물고, 오른쪽은 그동안 승강기가 올라갑니다. 준비가 끝나면 문이 열립니다.',(c,p)=>{
    compare(c,'로딩 화면','승강기 이동',side=>{
      const load=phase(p,.09,.82),open=phase(p,.82,.98);
      if(side){box(c,45,10,106,87,'#102c33');
        for(let y=-20;y<100;y+=25){const yy=y+(load*75)%25;if(yy>=13&&yy<92)box(c,48,yy,100,3,grid);}
        box(c,69-open*24,23,28,60,'#8b9d8c');box(c,98+open*24,23,28,60,'#748d83');txt(c,Math.min(4,1+Math.floor(load*3))+'층',98,13,gold,12,'center');
      }else{box(c,34,16,128,76,load===1?'#5d806e':dark);txt(c,load===1?'다음 층':'불러오는 중',98,55,pale,15,'center');}
      bar(c,14,105,168,6,load,blue);txt(c,'다음 층 준비 '+Math.round(load*100)+'%',98,122,blue,12,'center');
    });
  });
  // Interface cues and spatial navigation
  scene('Information scent','목표는 철광석을 캘 장소입니다. 왼쪽에서는 모호한 메뉴 두 곳을 열어 내용을 확인합니다. 오른쪽에서는 ‘획득처’라는 단서를 보고 바로 광산 지도를 엽니다.',(c,p)=>{
    compare(c,'목표 · 채굴 장소 찾기','목표 · 채굴 장소 찾기',side=>{
      const items=side?['철광석 조합법','철광석 획득처']:['자세히 보기','더 보기'];
      const index=side?1:p<.53?0:1,opened=p>(side?.33:.22);
      items.forEach((s,i)=>{box(c,8,8+29*i,180,24,index===i&&opened?'#4f7266':dark);txt(c,s,16,20+29*i,pale,13);});
      if(opened){if(index===0){gem(c,24,90,8);txt(c,'철괴 1개 ← 광석 2개',42,91,gold,12);}
        else{path(c,[[22,112],[45,89],[62,95],[86,73]],blue,2,[4,3]);gem(c,86,73,5,gold);txt(c,'북쪽 광산',102,91,green,13);}}
      cursor(c,154,21+29*index);
    });
  });
  scene('Visual hierarchy','같은 전투 결과를 두 번 보여 줍니다. 오른쪽은 승패를 위에 크게, 보상을 그 아래에, 세부 통계를 작게 둡니다. 테두리는 예시로 정한 읽기 순서입니다.',(c,p)=>{
    compare(c,'같은 크기의 결과표','승패 → 보상 → 통계',side=>{
      const fields=side?[['승리',11,27,27],['보상   120 G',13,67,15],['명중 72%   피해 340',13,104,12]]:
        [['명중 72%',13,24,14],['보상 120 G',13,52,14],['승리',13,80,14],['피해 340',13,108,14]];
      fields.forEach(([s,x,y,sz],i)=>txt(c,s,x,y,side?(i===0?green:i===1?gold:muted):pale,sz));
      const i=Math.min(fields.length-1,Math.floor(p*fields.length)),[,x,y,sz]=fields[i];
      c.strokeStyle=blue;c.lineWidth=1.5;c.strokeRect(x-5,y-sz*.68,174,sz*1.36);
    });
  });
  scene("Hick's law",'왼쪽에서 동등한 선택지를 2개에서 8개까지 늘립니다. 오른쪽 가로축은 선택지 수, 세로축은 선택 정보량입니다. 같은 확률일 때 log₂(N)으로 늘며 실제 반응 시간은 별도 측정이 필요합니다.',(c,p)=>{
    const n=2+Math.min(6,Math.floor(p*7));
    txt(c,'같은 확률의 기술 '+n+'개',10,15,pale,14);
    for(let i=0;i<n;i++){const x=11+i%4*39,y=36+Math.floor(i/4)*44;box(c,x,y,33,35,panel);polygon(c,seq(3+i%5,k=>[x+16+10*Math.cos(turn*k/(3+i%5)),y+17+10*Math.sin(turn*k/(3+i%5))]),i%2?blue:green);}
    txt(c,'어느 기술을 쓸까?',10,144,muted,13);
    txt(c,'선택 정보량 (비트)',202,15,pale,13);const x=i=>215+i*21,y=i=>135-i*34;
    path(c,[[x(0),25],[x(0),135],[396,135]],muted,1.5);path(c,seq(61,i=>[x(1+i*7/60),y(Math.log2(1+i*7/60))]),blue);
    for(const i of [2,4,8])txt(c,''+i,x(i),147,muted,11,'center');
    for(const i of [1,2,3])txt(c,''+i,205,y(i),muted,11,'right');
    circle(c,x(n),y(Math.log2(n)),5,gold);txt(c,'선택지 수',306,158,muted,11,'center');
  });
  scene('Recognition over recall','같은 물약에 달잎을 넣습니다. 왼쪽은 이름을 떠올려 입력해야 합니다. 오른쪽은 잎 모양과 이름을 보고 고른 뒤 물약에 넣습니다.',(c,p)=>{
    compare(c,'재료 이름 회상','보이는 재료에서 선택',side=>{
      box(c,10,10,176,37,dark);
      if(!side){txt(c,p<.24?'재료 이름 입력':p<.48?'달':'달잎',20,29,p<.24?muted:pale,14);}
      else{leaf(c,28,28,10);txt(c,'달잎',45,28,green,13);gem(c,101,28,8);txt(c,'결정',118,28,blue,13);}
      const t=phase(p,.54,.83);flask(c,98,98,p>=.83?green:muted);
      if(p>=.48&&p<.83)leaf(c,mix(side?30:83,98,t),mix(44,91,t),7);
      txt(c,p>=.83?'물약 완성':'재료 0 / 1',98,119,p>=.83?green:muted,12,'center');
    });
  });
  scene('Consistency / standards','상점에서 익힌 왼쪽 위 화살표를 제작 창에도 놓았습니다. 포인터는 같은 위치에서 두 화면을 닫고, 각각 원래의 마을 화면으로 돌아갑니다.',(c,p)=>{
    const cycle=p<.5?p*2:(p-.5)*2,shop=p<.5,closed=cycle>=.78;
    box(c,10,10,240,148,panel);box(c,16,16,228,28,dark);txt(c,closed?'마을':shop?'상점':'제작 창',130,30,pale,15,'center');
    if(!closed){arrow(c,51,30,25,30,green,3);
      for(let i=0;i<3;i++){const x=27+i*70;box(c,x,59,59,61,'#365861');if(shop){flask(c,x+29,82,[gold,green,blue][i]);txt(c,(i+1)*10+' G',x+29,109,gold,11,'center');}else{gem(c,x+29,83,11,[gold,green,blue][i]);txt(c,'제작',x+29,109,muted,11,'center');}}
    }else{for(let i=0;i<3;i++){const x=37+i*65;box(c,x,91,44,35,'#778b77');polygon(c,[[x-4,91],[x+22,66],[x+48,91]],gold);}}
    const pos=along([[212,126],[149,98],[42,31]],phase(cycle,.18,.72));cursor(c,...pos);
    txt(c,'화면 전환 기록',266,29,muted,13);txt(c,p<.5?'마을 → 상점':'마을 → 제작',266,63,pale,14);txt(c,closed?'← 마을로 복귀':'← 뒤로 가기',266,97,green,14);
  });
  scene('Mental model','가방에서 광석을 잡아 다른 칸에 놓으면 위치가 바뀝니다. 이어 휴지통 위로 끌면 폐기 예정 표시가 생기고, 놓아야 아이템이 사라집니다.',(c,p)=>{
    txt(c,'가방',15,18);txt(c,'휴지통',338,18);for(let i=0;i<4;i++)box(c,15+64*i,50,55,58,panel);
    const a=phase(p,.1,.39),b=phase(p,.54,.87);const pos=[mix(mix(42,169,a),356,b),78-20*Math.sin(a*Math.PI)-18*Math.sin(b*Math.PI)];
    const hover=p>=.82&&p<.93;box(c,333,61,43,47,hover?red:grid);box(c,328,54,53,5,hover?red:muted);
    if(p<.93){gem(c,...pos,13,gold);cursor(c,pos[0]+8,pos[1]+7);}
    txt(c,p<.1?'광석 1개':p<.39?'다른 칸으로 옮기기':p<.54?'가방 안에서 위치 변경':p<.82?'휴지통으로 끌기':hover?'놓으면 폐기':'폐기 완료',205,140,hover?red:green,14,'center');
  });
  const mapRoute=[[25,98],[79,98],[79,49],[145,49],[145,19]];
  function alleys(c){
    path(c,[[25,98],[166,98]],grid,17);path(c,[[79,119],[79,49],[145,49],[145,19]],grid,17);
    path(c,[[33,49],[81,49]],grid,17);
  }
  scene('Wayfinding','두 지도에서 출발점과 중앙홀의 위치는 같습니다. 왼쪽 발자국은 표지가 없는 갈림길에서 되돌아옵니다. 오른쪽에서는 동관의 파란 길과 중앙홀 방향 화살표를 따라갑니다.',(c,p)=>{
    compare(c,'비슷한 복도와 갈림길','구역 색과 방향 표지',side=>{
      alleys(c);if(side){path(c,mapRoute.slice(0,3),'#4a809a',12);path(c,mapRoute.slice(2),'#9a8059',12);arrow(c,83,90,83,72,blue);arrow(c,90,49,112,49,gold);}
      gem(c,145,16,7,gold);const route=side?mapRoute:[mapRoute[0],mapRoute[1],[146,98],mapRoute[1],...mapRoute.slice(2)];
      trace(c,route,p,pale,2);circle(c,...along(route,p),5,green);
    });
  });
  scene('Minimap / compass','양쪽은 같은 시점입니다. 왼쪽 지도에서 하늘색 점은 플레이어, 노란 마름모는 목표입니다. 오른쪽 나침반 바늘은 골목 모양과 무관하게 목표의 실제 방위를 가리킵니다.',(c,p)=>{
    const route=[[48,101],[133,101],[133,34],[48,34]],pos=along(route,p),goal=[48,34];
    compare(c,'북쪽 고정 미니맵','목표 방위',side=>{
      if(!side){path(c,route,grid,17);box(c,57,47,65,42,'#111f24');txt(c,'건물',89,67,muted,12,'center');trace(c,route,p,blue);gem(c,...goal,7,gold);circle(c,...pos,5,blue);}
      else{const x=98,y=65,r=39;c.strokeStyle=grid;c.lineWidth=2;c.beginPath();c.arc(x,y,r,0,turn);c.stroke();
        for(const [s,xx,yy] of [['북',98,13],['동',151,65],['남',98,117],['서',45,65]])txt(c,s,xx,yy,muted,12,'center');
        const dx=goal[0]-pos[0],dy=goal[1]-pos[1],d=Math.hypot(dx,dy);if(d>.1)arrow(c,x,y,x+r*dx/d,y+r*dy/d,gold,4);else gem(c,x,y,7,gold);circle(c,x,y,3,blue);}
    });
  });
  scene('Waypoints / markers','노란 마름모는 강 건너 최종 목표입니다. 빈 원은 다리 양끝의 경유 지점입니다. 지나간 원에는 체크가 남고, 파란 선은 실제로 건넌 길을 보여 줍니다.',(c,p)=>{
    box(c,8,29,394,123,'#415d50');polygon(c,[[139,29],[203,29],[257,152],[191,152]],'#377891');box(c,162,102,79,15,'#b99d73');
    const route=[[38,62],[98,89],[164,110],[239,110],[281,77],[365,51]],pos=along(route,p);
    path(c,[route[0],route[5]],muted,1,[3,4]);path(c,route,gold,1,[5,4]);trace(c,route,p,blue,3);
    for(const index of [2,3]){const [x,y]=route[index];circle(c,x,y,7,pale);circle(c,x,y,5,panel);if(pos[0]>=x)path(c,[[x-4,y],[x-1,y+3],[x+4,y-3]],green,2);}
    gem(c,365,51,9,gold);circle(c,...pos,6,blue);txt(c,'경유 지점 ○',12,15,pale);txt(c,'최종 목표 ◆',397,15,gold,13,'right');
  });
  scene('Contextual prompts','상자와 사다리의 점선 안에 들어가면 E키의 동작이 바뀝니다. 상자에서는 뚜껑을 열고, 사다리에서는 위로 오릅니다. 둘 사이에서는 안내가 사라집니다.',(c,p)=>{
    const pos=along([[27,123],[105,123],[105,123],[317,123],[317,65]],p);
    const opened=p>.31;box(c,99,111,32,20,'#b38655');path(c,[[99,111],[129,opened?94:111]],gold,5);
    for(const x of [314,330])path(c,[[x,52],[x,134]],muted,3);
    for(let i=0;i<6;i++)path(c,[[314,57+i*14],[330,57+i*14]],muted,2);
    for(const x of [113,322]){c.save();c.strokeStyle=grid;c.setLineDash([3,4]);c.beginPath();c.arc(x,120,38,Math.PI,turn);c.stroke();c.restore();}
    path(c,[[10,134],[400,134]],grid,3);block(c,pos[0],pos[1]+8,blue);
    const s=Math.abs(pos[0]-113)<36?(opened?'열림':'E · 열기'):Math.abs(pos[0]-322)<36?'E · 오르기':'';
    if(s){box(c,pos[0]-43,15,86,24,panel);txt(c,s,pos[0],28,green,13,'center');}
  });
  scene('Readable text at distance (legibility)','표지판이 멀어지며 화면에서 작아집니다. 왼쪽의 얇은 회색 숫자는 줄무늬에 섞이고, 오른쪽은 큰 글자와 어두운 바탕으로 같은 방 번호를 구별하기 쉽습니다.',(c,p)=>{
    compare(c,'가는 획 · 낮은 대비','굵은 획 · 높은 대비',side=>{
      const s=1-.45*p;c.save();c.translate(98,64);c.scale(s,s);
      box(c,-86,-44,172,88,'#748780');for(let j=-80;j<85;j+=7)path(c,[[j,-43],[j,43]],'#89978a',3);
      if(side)box(c,-56,-27,112,54,dark);
      c.font=(side?'800 40px':'400 24px')+' sans-serif';c.fillStyle=side?pale:'#84978c';c.textAlign='center';c.textBaseline='middle';c.fillText('B-08',0,0);c.restore();
      txt(c,'거리 '+(1/(1-.45*p)).toFixed(1)+'배',98,119,muted,12,'center');
    });
  });
  scene('Accessibility (remapping, subtitles, colour-blind modes, motion comfort)','처음에 위험과 목표의 표식을 확인하세요. 이름이 사라지고 두 표식이 자리를 바꾸는 동안 색 차이가 줄어듭니다. 마지막에 오른쪽은 색이 같아져도 삼각형과 원으로 위험과 목표를 구별할 수 있습니다.',(c,p)=>{
    compare(c,'색만 사용','색과 모양을 함께 사용',side=>{
      const t=phase(p,.23,.86),offset=27*Math.sin(Math.PI*t);
      const colors=[[225,120,102],[102,199,134]].map(ch=>rgb(ch.map((v,i)=>mix(v,[170,166,112][i],t))));
      const dangerX=mix(49,147,t),goalX=mix(147,49,t),dangerY=64-offset,goalY=64+offset;
      if(side)polygon(c,[[dangerX,dangerY-21],[dangerX+21,dangerY+17],[dangerX-21,dangerY+17]],colors[0]);
      else circle(c,dangerX,dangerY,20,colors[0]);
      circle(c,goalX,goalY,20,colors[1]);
      if(p<.23){txt(c,'위험',49,108,pale,13,'center');txt(c,'목표',147,108,pale,13,'center');}
    });
  });
  scene('Localization','짧은 ‘장착’이 긴 독일어 명령으로 바뀝니다. 왼쪽의 고정 폭에서는 문구 끝이 잘립니다. 오른쪽은 버튼 폭과 줄 수를 조정해 대상과 동사를 모두 보여 줍니다.',(c,p)=>{
    const de=p>=.38,adapt=phase(p,.38,.76);
    compare(c,'고정 폭 버튼','내용에 맞춘 버튼',side=>{
      const width=side?72+105*adapt:72,height=side?35+16*adapt:35;const x=(196-width)/2;
      txt(c,de?'독일어':'한국어',98,20,muted,12,'center');box(c,x,40,width,height,side?'#57775e':grid);
      withRegion(c,x+4,40,width-8,height,()=>{
        if(!de)txt(c,'장착',width/2-4,17,pale,15,'center');
        else if(side&&adapt>.45){txt(c,'Gegenstand',width/2-4,14,pale,14,'center');txt(c,'ausrüsten',width/2-4,34,pale,14,'center');}
        else txt(c,'Gegenstand ausrüsten',1,17,pale,14);
      });
      txt(c,'장비 메뉴',98,114,muted,12,'center');
    });
  });
  // Light and water in the environment
  scene('Physically based sky / atmospheric scattering','왼쪽의 노란 선은 관찰자까지 곧게 오는 햇빛의 대기 경로입니다. 태양이 낮아지면 경로가 길어집니다. 오른쪽 막대는 이 단순 모형에서 관찰자에게 남은 파장별 직사광입니다.',(c,p)=>{
    const eye=[134,135],angle=mix(1.40,.11,p),radius=105;
    // Intersection of the ray with a circular atmosphere, measured from the surface.
    const earth=[134,135+radius],atmo=radius+44;
    const d=-radius*Math.sin(angle)+Math.sqrt((radius*Math.sin(angle))**2+atmo**2-radius**2);
    const sun=[eye[0]-d*Math.cos(angle),eye[1]-d*Math.sin(angle)];
    withRegion(c,5,8,206,150,()=>{circle(c,earth[0]-5,earth[1]-8,atmo,'#477687');circle(c,earth[0]-5,earth[1]-8,radius,'#516a52');
      path(c,[[sun[0]-5,sun[1]-8],[eye[0]-5,eye[1]-8]],gold,3);circle(c,sun[0]-5,sun[1]-8,10,rgb([255,210-67*p,120-54*p]));
      circle(c,eye[0]-5,eye[1]-8,4,pale);for(let i=1;i<5;i++){const u=i/5,x=mix(sun[0],eye[0],u)-5,y=mix(sun[1],eye[1],u)-8;arrow(c,x,y,x+7,y-12,blue,1);}
    });
    txt(c,'대기층 단면',15,21);txt(c,'관찰자',146,146,pale,12);txt(c,'남은 직사광 세기',235,26);
    [[red,.0038,'적'],[green,.008,'녹'],[blue,.017,'청']].forEach(([color,k,s],i)=>{txt(c,s,231,56+i*28,color,13);bar(c,255,50+i*28,135,11,Math.exp(-k*d),color);});
    txt(c,'태양 고도 '+Math.round(angle*180/Math.PI)+'°',235,145,gold,13);
  });
  scene('God rays / light shafts','위쪽 차광판의 두 틈과 바닥의 빛 자국은 양쪽이 같습니다. 오른쪽에서는 공기 중 입자에 산란된 빛 때문에 틈과 바닥 사이에 기울어진 빛기둥이 보입니다.',(c,p)=>{
    compare(c,'맑은 공기','입자가 있는 공기',side=>{
      box(c,0,0,196,132,'#21343c');const offset=22+26*p;
      for(const [x,b] of [[26,19],[91,29]]){if(side){const g=c.createLinearGradient(0,16,0,109);g.addColorStop(0,'#efd5979c');g.addColorStop(1,'#efd59733');polygon(c,[[x,17],[x+b,17],[x+b+offset,110],[x+offset,110]],g);
          for(let i=0;i<18;i++){const u=(noise(i+31)+.16*p)%1;circle(c,x+offset*u+b*noise(i+52),17+93*u,.8,'#eddab2');}}
        box(c,x+offset,110,b,5,gold);
      }
      for(const [x,b] of [[0,26],[45,46],[120,76]])box(c,x,11,b,8,'#809287');
      box(c,0,115,196,17,'#3b524c');
    });
  });
  function cloudDensity(x,y){
    const blobs=[[.27,.57,.24,.29],[.48,.43,.28,.40],[.68,.56,.23,.30],[.79,.65,.14,.18]];
    return limit(blobs.reduce((s,[cx,cy,rx,ry])=>s+Math.max(0,1-((x-cx)/rx)**2-((y-cy)/ry)**2),0),0,1.4);
  }
  scene('Volumetric clouds','왼쪽은 구름 밀도의 단면입니다. 파란 선을 따라 밝은 내부를 오래 지나는 광선일수록 투과광이 줄어듭니다. 오른쪽 곡선은 그 높이에서 누적한 투과율입니다.',(c,p)=>{
    const v=.15+.75*p,dist=seq(51,i=>cloudDensity(i/50,v));
    txt(c,'구름 단면 · 빛은 오른쪽으로',7,17);txt(c,'경로에 따른 투과율',229,17);
    box(c,7,32,193,108,'#365964');
    pixels(c,7,35,192,100,48,25,(i,j)=>{const d=cloudDensity(i/47,j/24);return [54+d*102,89+d*79,100+d*65];});
    const yy=35+96*v;arrow(c,10,yy,198,yy,blue);const x=i=>234+i*3.2,y=t=>133-t*88;
    path(c,[[234,38],[234,133],[397,133]],muted,1);let trans=1;const curve=dist.map((d,i)=>{trans*=Math.exp(-.10*d);return [x(i),y(trans)];});
    path(c,curve,gold,3);circle(c,...curve.at(-1),4,gold);
    txt(c,'입사',232,150,muted,12);txt(c,'출사 '+Math.round(100*trans)+'%',396,150,gold,12,'right');
  });
  scene('Participating media','같은 간격의 빛 표본을 왼쪽에서 쏩니다. 흡수에서는 일부 경로가 매질 안에서 끝납니다. 산란에서는 경로가 방향을 바꾸며 그중 일부가 관찰자 쪽으로 나갑니다.',(c,p)=>{
    compare(c,'흡수 · 경로 종료','산란 · 진행 방향 변화',side=>{
      box(c,41,6,110,115,'#385956');
      for(let i=0;i<7;i++){
        const y=18+14*i,x=63+noise(i)*65,hit=i%3!==0;
        const scattered=i===1?[109,118]:[x+20,i%2?113:7];
        const route=hit?(side?[[9,y],[x,y],scattered]:[[9,y],[x,y]]):[[9,y],[185,y]];
        path(c,route,side&&hit?'#678c8b':'#696e57',1);
        const traveled=p*187;const total=route.slice(1).reduce((s,q,j)=>s+Math.hypot(q[0]-route[j][0],q[1]-route[j][1]),0);
        const t=limit(traveled/total);trace(c,route,t,hit&&side?blue:gold,2);
        if(t<1||!hit||side)circle(c,...along(route,t),2.5,gold);else{path(c,[[x-3,y-3],[x+3,y+3]],red);path(c,[[x-3,y+3],[x+3,y-3]],red);}
      }
      if(side){ellipse(c,109,120,9,4.5,pale);circle(c,109,120,3,dark);txt(c,'관찰자',124,120,pale,11);}
    });
  });
  scene('Rain / rain streaks / splashes','왼쪽의 비스듬한 선은 낙하 중인 빗방울입니다. 확대 단면에서는 방울이 수면에 닿는 순간 낙하선이 끝나고, 작은 물방울이 포물선을 그리며 물결이 퍼집니다.',(c,p)=>{
    compare(c,'빗줄기','한 방울의 충돌 확대',side=>{
      const water=99;box(c,0,water,196,34,'#376676');path(c,[[0,water],[196,water]],blue);
      const count=side?1:20;
      for(let j=0;j<count;j++){
        const t=side?p:(p+noise(j+9))%1,x=side?98:12+noise(j+56)*166;
        if(t<.58){const u=t/.58,y=mix(-4,water,u*u),dx=7*(1-u);path(c,[[x-dx-3,y-12],[x-dx,y]],blue,side?3:1.6);}
        else{const u=(t-.58)/.42;
          for(let k=-2;k<=2;k++)if(k!==0){const dy=(29+6*Math.abs(k))*4*u*(1-u);circle(c,x+k*u*(side?18:5),water-dy*(side?1:.32),side?2.4:1.2,pale);}
          c.strokeStyle='#9ddede';c.lineWidth=1;c.beginPath();c.ellipse(x,water+2,1+u*(side?43:10),1+u*3,0,0,turn);c.stroke();
        }
      }
    });
  });
  // Inverse radix-2 FFT of conjugate frequency pairs, displayed as a 1D ocean slice.
  function oceanSlice(p){
    const n=64,re=Array(n).fill(0),im=Array(n).fill(0);
    const modes=[[1,17,1],[3,8,2],[8,3.8,3]];
    for(const [k,a,speed] of modes){const phi=-turn*p*speed;
      re[k]=re[n-k]=n*a*Math.cos(phi)/2;im[k]=n*a*Math.sin(phi)/2;im[n-k]=-im[k];}
    for(let i=1,j=0;i<n;i++){let bit=n>>1;for(;j&bit;bit>>=1)j^=bit;j^=bit;if(i<j){[re[i],re[j]]=[re[j],re[i]];[im[i],im[j]]=[im[j],im[i]];}}
    for(let len=2;len<=n;len*=2)for(let a=0;a<n;a+=len)for(let k=0;k<len/2;k++){
      const i=a+k,j=i+len/2,ang=turn*k/len,rr=re[j]*Math.cos(ang)-im[j]*Math.sin(ang),ii=re[j]*Math.sin(ang)+im[j]*Math.cos(ang);
      re[j]=re[i]-rr;im[j]=im[i]-ii;re[i]+=rr;im[i]+=ii;
    }
    return {modes,height:re.map(r=>r/n)};
  }
  scene('FFT ocean','왼쪽의 세 막대는 공간 주파수 성분의 크기이고 원 안의 바늘은 위상입니다. 오른쪽은 세 성분을 역 FFT로 합성한 수면 단면입니다. 가로는 바다 위치, 세로는 수면 높이입니다.',(c,p)=>{
    const {modes,height}=oceanSlice(p);
    txt(c,'주파수 성분',10,17);txt(c,'역변환한 수면 높이',179,17);
    modes.forEach(([k,a,speed],i)=>{const x=29+i*45;box(c,x-5,100-3*a,10,3*a,blue);txt(c,k+'회',x,116,muted,11,'center');circle(c,x,139,11,panel);arrow(c,x,139,x+10*Math.cos(-turn*p*speed),139+10*Math.sin(-turn*p*speed),gold,1.4);});
    path(c,[[11,100],[146,100]],grid,1);path(c,[[170,35],[170,132],[400,132]],muted,1);
    const pts=height.map((v,i)=>[170+230*i/63,80-v*1.55]);polygon(c,[...pts,[400,132],[170,132]],'#376572');path(c,pts,blue,2.5);
    path(c,[[170,80],[400,80]],muted,1,[3,4]);txt(c,'위치 →',396,148,muted,12,'right');
  });
  scene('Foam / whitecaps','파도가 오른쪽으로 진행합니다. 주황 점에서 시작한 흰 거품은 물마루가 지나간 뒤에도 뒤쪽 수면에 남아 옅어집니다. 점점 작아지는 흰 알갱이의 위치를 따라가세요.',(c,p)=>{
    txt(c,'파도 진행 →',12,16,blue);const crest=t=>32+336*t;
    const surface=(x,t)=>104-37*Math.exp(-1*((x-crest(t))/34)**2)+4*Math.sin(x*.05-t*turn);
    const wave=seq(121,i=>[7+i*3.3,surface(7+i*3.3,p)]);
    polygon(c,[...wave,[403,151],[7,151]],'#396b78');path(c,wave,blue,2);
    for(let j=0;j<=64;j++){const birth=j/65,age=p-birth;if(age<0||age>.30)continue;
      for(let k=0;k<4;k++){const x=crest(birth)+age*24+(noise(j*4+k)-.5)*10;const y=surface(x,p)+noise(k+j)*4;
        circle(c,x,y,Math.max(.45,2.7*(1-age/.30)),rgb([230-age*280,243-age*220,231-age*160]));}}
    circle(c,crest(p),surface(crest(p),p)-4,3,gold);txt(c,'거품이 생기는 마루',394,17,gold,12,'right');
  });
  scene('Shoreline wetness','위에서 본 모래사장입니다. 파란 물이 밀려왔다 빠지면 가장 높은 물선까지 짙은 젖은 모래가 남습니다. 같은 위치의 색이 시간이 지나며 마른 모래색에 가까워집니다.',(c,p)=>{
    txt(c,'바다',10,15,blue);txt(c,'마른 모래',398,15,gold,13,'right');
    const front=t=>50+285*Math.sin(Math.PI*limit(t/.76))**1.2;
    const waterline=front(p);
    pixels(c,6,29,398,125,133,42,(i,j)=>{
      const x=6+i*3,y=29+j*3,xx=x-5*Math.sin(y*.09);
      if(xx<waterline)return [72,131,149];if(xx<waterline+3)return [237,244,232];
      const last=.76*(1-Math.asin(limit((xx-50)/285)**(1/1.2))/Math.PI);
      const wet=xx<=335&&p>.38&&p>=last?limit(1-(p-last)*1.8):0,grain=noise(x*7+y)*9;
      return [198-wet*91+grain,177-wet*70+grain,128-wet*44+grain];
    });
  });
  scene('Underwater scattering / absorption','같은 수심에서 같은 줄무늬 표식을 봅니다. 오른쪽만 시야 경로가 길어지며 붉은 성분이 먼저 줄고 물빛 산란광이 더해집니다. 표식과 주변 물의 대비를 비교하세요.',(c,p)=>{
    compare(c,'가까운 표식','멀어지는 표식',side=>{
      const d=side?1+8*p:1,water=[42,99,108];box(c,0,0,196,132,rgb(water));
      [[235,89,58],[235,211,142],[56,131,207],[35,49,48]].forEach((col,i)=>{
        const value=col.map((v,k)=>mix(water[k],v,Math.exp(-[.38,.18,.12][k]*d)));
        box(c,41+i*28,30,28,63,rgb(value));
      });txt(c,'경로 길이 '+d.toFixed(1),98,116,pale,12,'center');
    });
  });
  // Imaging and sample reconstruction
  scene('Tone mapping (ACES / AgX)','가로축은 장면 밝기, 세로축은 화면 밝기입니다. 노란 선은 1에서 잘리고 초록 선은 밝은 입력을 서서히 압축합니다. 오른쪽 칩에 현재 입력을 두 방식으로 표시합니다. 곡선은 원리 설명용입니다.',(c,p)=>{
    const x=v=>25+213*v/5,y=v=>130-85*v;txt(c,'화면 밝기',10,17);
    path(c,[[25,34],[25,130],[247,130]],muted,1);path(c,[[x(0),y(0)],[x(1),y(1)],[x(5),y(1)]],gold,2);
    path(c,seq(81,i=>{const v=i/16;return [x(v),y(v/(1+v))];}),green,3);
    for(const v of [0,1,3,5])txt(c,''+v,x(v),143,muted,11,'center');txt(c,'장면 밝기',247,157,muted,12,'right');
    const v=5*p;path(c,[[x(v),35],[x(v),130]],blue,1,[3,3]);[limit(v),v/(1+v)].forEach((k,i)=>{circle(c,x(v),y(k),3,i?green:gold);box(c,279+i*64,55,53,52,grey(255*k));});
    txt(c,'현재 입력 '+v.toFixed(1),339,25,blue,14,'center');txt(c,'클리핑',305,126,gold,12,'center');txt(c,'압축',370,126,green,12,'center');
  });
  scene('Physical camera (aperture, shutter, ISO)','조리개와 ISO를 고정하고 셔터 시간만 바꿉니다. 같은 속도의 흰 공이 노출 중 지나간 경로를 평균하므로 긴 셔터에서는 이동 방향으로 긴 흔적이 남습니다.',(c,p)=>{
    compare(c,'짧은 셔터 · 1/120초','긴 셔터 · 1/15초',side=>{
      const center=38+124*(.5-.5*Math.cos(p*turn)),duration=side?.13:.01625;
      for(let x=0;x<195;x+=17)box(c,x,20,2,77,grid);box(c,0,89,196,14,'#3f5e56');
      // Add equally weighted exposures against a dark field.
      c.save();c.globalCompositeOperation='lighter';c.globalAlpha=1/20;
      for(let i=0;i<20;i++){const time=p-duration*i/19,xx=38+124*(.5-.5*Math.cos(time*turn));circle(c,xx,59,9,'#e9ebc9');}c.restore();
      path(c,[[center,93],[center,103]],gold,2);txt(c,'노란 눈금 · 셔터 닫힘',98,118,gold,12,'center');
    });
  });
  scene('Lens flare','노란 광원이 화면 중심을 가로질러 움직입니다. 고스트는 광원과 중심을 잇는 축에 놓입니다. 기둥이 광원을 가리는 동안 배경은 남고 고스트가 약해집니다.',(c,p)=>{
    const x=31+344*p,y=44+16*Math.sin(p*Math.PI),cx=205,cy=83;
    box(c,8,29,394,125,'#334c5b');polygon(c,[[8,129],[87,78],[137,116],[213,79],[274,118],[337,88],[402,123],[402,154],[8,154]],'#566a65');
    circle(c,x,y,9,gold);const vis=limit((Math.abs(x-276)-5)/12);c.save();c.globalAlpha=vis*.68;
    for(const [factor,r,col] of [[-.82,13,'#89c2cb'],[-.4,7,'#c7d9a3'],[.33,9,'#e5b482'],[.66,4,'#d6bd99']]){
      const xx=cx+(x-cx)*factor,yy=cy+(y-cy)*factor;polygon(c,seq(6,i=>[xx+r*Math.cos(i*turn/6),yy+r*Math.sin(i*turn/6)]),col);}
    c.restore();box(c,266,29,20,125,'#24383c');
    path(c,[[cx-5,cy],[cx+5,cy]],pale,1);path(c,[[cx,cy-5],[cx,cy+5]],pale,1);
    txt(c,'+ 화면 중심',11,15);txt(c,vis===0?'광원 차폐':'육각형 · 렌즈 내부 고스트',397,15,gold,12,'right');
  });
  scene('Image stability','카메라가 픽셀보다 가는 철망을 옆으로 훑습니다. 왼쪽은 픽셀 중심에 걸친 철사만 표시하고, 오른쪽은 픽셀 면적을 나눠 덮인 비율만큼 표시합니다. 마름모가 프레임 사이에 이어지는지 보세요.',(c,p)=>{
    compare(c,'픽셀 중심 1회 검사','픽셀 면적 16회 검사',side=>{
      const hits=(x,y)=>{const a=(x+y+3*p*5)%9,b=(x-y+90+3*p*5)%9;return a<.72||b<.72;};
      pixels(c,0,5,196,120,49,30,(i,j)=>{let v=0;if(side){for(let k=0;k<16;k++)v+=hits(i+(k%4+.5)/4,j+(Math.floor(k/4)+.5)/4)/16;}
        else v=hits(i+.5,j+.5)?1:0;
        return [44+165*v,73+154*v,76+143*v];});
    });
  });
  scene('Denoising (SVGF / a-trous)','같은 잡음 표본을 씁니다. 왼쪽은 주변 픽셀을 모두 평균하고, 오른쪽은 깊이 경계 너머의 표본을 제외합니다. 재생하면서 평균 범위가 넓어질 때 가운데 대각선을 비교하세요.',(c,p)=>{
    const cols=36,rows=22,rad=Math.floor(4*p);
    const face=(x,y)=>x>13+y*.36?1:0;
    const samples=seq(cols*rows,i=>{const x=i%cols,y=Math.floor(i/cols);return limit((face(x,y)?.76:.26)+(noise(i)-.5)*.65);});
    compare(c,'공간 평균','깊이 경계 보존',side=>{
      pixels(c,0,0,196,132,cols,rows,(x,y)=>{
        let val=0,weights=0;for(let j=-rad;j<=rad;j++)for(let k=-rad;k<=rad;k++){
          const xx=limit(x+k,0,cols-1),yy=limit(y+j,0,rows-1);if(side&&face(x,y)!==face(xx,yy))continue;
          const wt=1/(1+k*k+j*j);val+=samples[yy*cols+xx]*wt;weights+=wt;}
        const b=val/weights;return [40+b*188,56+b*163,68+b*141];
      });
    });
  });
  scene('Specular aliasing','세로 눈금은 픽셀 중심이고 곡선은 표면 위 반사광의 폭입니다. 아래 사각형은 각 중심에서 읽은 밝기입니다. 좁은 광택은 중심 사이로 움직일 때 출력에서 사라집니다.',(c,p)=>{
    compare(c,'넓은 광택','픽셀보다 좁은 광택',side=>{
      const pos=31+134*p,sigma=side?2.1:14,light=x=>Math.exp(-.5*((x-pos)/sigma)**2);
      for(let i=0;i<10;i++){const x=12+i*19;path(c,[[x,22],[x,89]],grid,1,[3,3]);box(c,x-8,95,16,23,grey(42+209*light(x)));circle(c,x,85-53*light(x),2.4,gold);}
      path(c,seq(140,i=>{const x=3+i*190/139;return [x,85-53*light(x)];}),blue,2);
    });
  });
  const mipLevels=[{n:64,data:seq(4096,i=>((Math.floor(i%64/3)+Math.floor(Math.floor(i/64)/4))%2))}];
  while(mipLevels.at(-1).n>1){
    const prev=mipLevels.at(-1),n=prev.n/2;
    mipLevels.push({n,data:seq(n*n,i=>{const start=Math.floor(i/n)*2*prev.n+(i%n)*2;return (prev.data[start]+prev.data[start+1]+prev.data[start+prev.n]+prev.data[start+prev.n+1])/4;})});
  }
  function mipSample(u,v,level){const {n,data}=mipLevels[level];return data[(Math.floor(v*n)%n)*n+Math.floor(u*n)%n];}
  scene('Mip mapping','카메라가 멀어질수록 출력 픽셀 하나가 더 많은 원본 무늬를 덮습니다. 왼쪽은 원본 한 점, 오른쪽은 그 면적에 맞는 두 축소 밉의 혼합값입니다. 오른쪽의 잔무늬가 평균색으로 모입니다.',(c,p)=>{
    const footprint=1+8*p,lod=Math.log2(footprint),level=Math.floor(lod);
    compare(c,'원본 텍스처만','면적에 맞춘 밉 단계',side=>{
      pixels(c,0,0,196,105,32,19,(i,j)=>{const u=(i*footprint+.5+4*p)/64,v=(j*footprint+.5)/64;
        const val=side?mix(mipSample(u,v,level),mipSample(u,v,level+1),lod-level):mipSample(u,v,0);
        return [48+val*164,77+val*135,80+val*95];});
      txt(c,side?'밉 '+lod.toFixed(1):'밉 0',98,119,pale,12,'center');
    });
  });
  scene('Anisotropic filtering','시선이 비스듬해질수록 위의 초록 표본 영역이 가로로 늘어납니다. 노란 테두리는 실제로 여과할 범위입니다. 아래에서 정사각 필터는 이웃한 가로줄까지 섞고, 긴 축을 따르는 필터는 줄 사이의 차이를 남깁니다.',(c,p)=>{
    compare(c,'긴 축에 맞춘 정사각 필터','방향에 맞춘 긴 필터',side=>{
      const dx=5+18*p,dy=side?5:dx;ellipse(c,98,26,dx,5,'#7fa789');c.strokeStyle=gold;c.lineWidth=1.5;c.strokeRect(98-dx,26-dy,2*dx,2*dy);
      pixels(c,0,54,196,77,40,16,(x,y)=>{let value=0;
        for(let k=0;k<12;k++)for(let j=0;j<4;j++){const u=x+(k-5.5)*dx*.033+2.5*p,v=y+(j-1.5)*dy*.085;
          value+=(.5+.5*Math.sin(turn*v/5))*(.85+.15*Math.cos(turn*u/2.2))/48;}
        return [43+155*value,75+148*value,77+111*value];});
    });
  });
  scene('Temporal stability / flicker','상단 그래프의 가로축은 연속 프레임, 세로축은 한 픽셀의 밝기입니다. 일정하게 반복되는 가는 무늬를 이동시키면 한 점만 읽은 주황 신호가 명멸합니다. 아래 띠는 같은 신호를 프레임별로 늘어놓은 것입니다.',(c,p)=>{
    const n=28,signal=(i,filtered)=>{const phase=(i*.41)%1;return filtered?.26+(Math.cos(i*1.5)*.035):phase<.27?1:0;};
    txt(c,'밝기',8,16);txt(c,'한 점 표본',193,16,gold,12);txt(c,'면적 평균',291,16,green,12);
    path(c,[[25,29],[25,97],[397,97]],grid,1);
    for(const f of [false,true]){const pts=[];for(let i=0;i<n;i++){const x=26+i*13.5,y=93-53*signal(i,f);if(i)pts.push([x,pts.at(-1)[1]]);pts.push([x,y]);}
      path(c,pts,f?green:gold,2);for(let i=0;i<n;i++)box(c,25+i*13.5,105+Number(f)*15,12,12,grey(42+205*signal(i,f)));}
    const j=Math.min(n-1,Math.floor(p*n));path(c,[[26+j*13.5,29],[26+j*13.5,137]],blue,2.5);txt(c,'프레임 '+(j+1)+' / '+n,393,152,blue,12,'right');
  });
  // Rank a tile by progressively filling its least crowded toroidal neighborhoods.
  function dispersedRanks(){
    const n=16,count=n*n,ranks=new Uint16Array(count),used=new Uint8Array(count),energy=new Float64Array(count);
    for(let k=0;k<count;k++){
      let best=-1,cost=Infinity;for(let i=0;i<count;i++){const score=energy[i]+noise(i)*.00001;if(!used[i]&&score<cost){best=i;cost=score;}}
      used[best]=1;ranks[best]=k;
      for(let i=0;i<count;i++){const dx=Math.abs(best%n-i%n),dy=Math.abs((best>>4)-(i>>4));
        energy[i]+=Math.exp(-(Math.min(dx,n-dx)**2+Math.min(dy,n-dy)**2)/3.1);}
    }return ranks;
  }
  const thresholds=dispersedRanks();
  scene('Blue noise / dithering','같은 연속 밝기 띠를 네 단계로 양자화합니다. 오른쪽은 이웃한 출력값을 공간적으로 분산해 경계의 중간 밝기를 근사합니다. 밝기 경사가 움직여도 큰 색 띠가 줄어드는지 비교하세요.',(c,p)=>{
    compare(c,'그대로 반올림','분산된 임곗값으로 디더링',side=>{
      pixels(c,0,11,196,108,51,28,(i,j)=>{const v=limit(.06+.83*i/50+.09*Math.sin(turn*p))*3;
        const t=(thresholds[(j%16)*16+i%16]+.5)/256;
        const q=(side?Math.floor(v)+Number(v%1>t):Math.round(v))/3;
        return [36+191*q,61+166*q,72+134*q];});
    });
  });
  // Geometry and material structure
  scene('Virtualized geometry / meshlets','지형을 경계선으로 나눈 각 구역이 기하 묶음입니다. 파란 카메라가 옆으로 이동하면 가까운 묶음은 더 잘게 나뉘고, 먼 묶음은 성긴 삼각형으로 남습니다. 시야 밖은 윤곽만 표시합니다.',(c,p)=>{
    const cam=32+345*p;txt(c,'삼각형 선택 · 지형을 위에서 본 그림',10,16);
    for(let i=0;i<10;i++)for(let j=0;j<2;j++){
      const x=10+i*39,y=34+j*38,dist=Math.hypot(x+19-cam,30+(1-j)*49);
      const n=dist<75?4:dist<120?2:1,visible=Math.abs(x+19-cam)<128;
      box(c,x+1,y+1,37,36,visible?(n===4?'#517667':panel):'#1b3033');
      c.strokeStyle=grid;c.lineWidth=1;c.strokeRect(x,y,39,38);
      if(visible)for(let v=0;v<n;v++)for(let u=0;u<n;u++){
        const xx=x+39*u/n,yy=y+38*v/n,dx=39/n,dy=38/n;
        path(c,[[xx,yy],[xx+dx,yy],[xx+dx,yy+dy],[xx,yy]],n===4?green:muted,.8);}
    }
    polygon(c,[[cam,122],[cam-6,136],[cam+6,136]],blue);txt(c,'카메라',limit(cam,35,375),151,blue,12,'center');
  });
  scene('Mesh shaders','왼쪽 점은 작업 그룹에 들어온 풀 후보입니다. 금색 시야 안의 후보만 골라 오른쪽에 삼각형 두 장짜리 풀잎을 생성합니다. 완성된 삼각형 수는 보이는 후보 개수에 따라 바뀝니다.',(c,p)=>{
    const center=39+116*p,points=seq(22,i=>[12+172*noise(i+10),20+76*noise(i+123)]);
    const visible=points.filter(([x])=>Math.abs(x-center)<32);
    compare(c,'입력 · 풀 후보', '작업 그룹의 출력 메시',side=>{
      if(!side){box(c,center-32,8,64,100,'#5e644d');path(c,[[center-32,8],[center-32,108]],gold,1);path(c,[[center+32,8],[center+32,108]],gold,1);
        points.forEach(([x,y])=>circle(c,x,y,3,Math.abs(x-center)<32?green:muted));txt(c,'후보 '+points.length+'개',98,119,pale,12,'center');}
      else{for(const [xx,y] of visible){const x=17+(xx-center+32)*2.45;const verts=[[x-4,y+5],[x+4,y+5],[x+6,y-7],[x+9,y-19]];
          polygon(c,[verts[0],verts[1],verts[2]],'#739c73');polygon(c,[verts[0],verts[2],verts[3]],green);path(c,[verts[0],verts[2]],dark,1);}
        txt(c,'꼭짓점 '+visible.length*4+' · 삼각형 '+visible.length*2,98,119,green,12,'center');}
    });
  });
  scene('Order-independent transparency','두 반투명 판의 앞뒤 위치는 고정입니다. 전반과 후반에 제출 순서만 뒤집습니다. 왼쪽 교차부는 마지막에 그린 색이 우세하고, 오른쪽은 픽셀 깊이로 정렬해 앞판 색을 유지합니다.',(c,p)=>{
    const reverse=p>=.50;
    compare(c,'제출 순서대로 합성','깊이로 정렬한 합성',side=>{
      const surfaces=[{x:26,y:22,col:'#f19372',s:'앞'},{x:73,y:46,col:'#75b8e5',s:'뒤'}];
      const order=side?[1,0]:reverse?[1,0]:[0,1];
      for(const i of order){const a=surfaces[i];c.save();c.globalAlpha=.68;box(c,a.x,a.y,96,57,a.col);c.restore();}
      txt(c,'앞',34,36,dark,12);txt(c,'뒤',144,91,dark,12);
      txt(c,'제출 '+(reverse?'뒤 → 앞':'앞 → 뒤'),98,119,pale,12,'center');
    });
  });
  scene('Hair and fur strands','양쪽에서 같은 방향으로 빛을 옮깁니다. 왼쪽 털 덩어리는 매끈한 윤곽을 갖습니다. 오른쪽에서는 가닥 끝이 윤곽을 넘고, 가닥 방향에 따라 반사가 밝아지는 위치가 달라집니다.',(c,p)=>{
    compare(c,'하나의 매끈한 덩어리','개별 가닥과 방향성 반사',side=>{
      const lx=26+144*p;circle(c,lx,12,6,gold);
      ellipse(c,96,81,62,34,'#836b56');
      if(!side){ellipse(c,77+39*p,66,21,7,'#b49b78');}
      else for(let j=0;j<148;j++){
        const a=turn*noise(j),r=Math.sqrt(noise(j+190)),x=96+59*r*Math.cos(a),y=80+32*r*Math.sin(a);
        const dx=8+9*Math.cos(a)*r,dy=-8+15*r*Math.sin(a);
        const lightAngle=Math.atan2(12-y,lx-x),tangent=Math.atan2(dy,dx);
        const glow=Math.abs(Math.sin(lightAngle-tangent))**9;
        path(c,[[x,y],[x+dx*.45,y+dy*.25],[x+dx,y+dy]],rgb([114+105*glow,91+96*glow,68+80*glow]),1.4);
      }
    });
  });
  scene('Skinning / blend shapes','왼쪽에서 목 아래 점은 고정하고 위쪽으로 갈수록 회전하는 뼈의 가중치를 키웠습니다. 오른쪽은 머리 자세를 고정하고 같은 입술 꼭짓점에 미소 모양의 오프셋을 섞습니다.',(c,p)=>{
    const a=.52*Math.sin(turn*p),blend=.5-.5*Math.cos(turn*p);
    compare(c,'뼈 회전 · 목의 가중치','표정 오프셋 · 미소',side=>{
      if(!side){const pos=(i,j)=>{const x=(i-2)*13,y=-j*14,t=j/5;
        return [97+mix(x,x*Math.cos(a)-y*Math.sin(a),t),102+mix(y,x*Math.sin(a)+y*Math.cos(a),t)];};
        for(let j=0;j<=5;j++)path(c,seq(5,i=>pos(i,j)),j===0?muted:green,1.3);
        for(let i=0;i<=4;i++)path(c,seq(6,j=>pos(i,j)),muted,1.2);path(c,[pos(2,0),pos(2,5)],gold,3);circle(c,...pos(2,0),4,gold);
      }else{ellipse(c,98,62,46,48,'#ac9473');for(const x of [81,115])circle(c,x,51,3,dark);
        const points=seq(7,i=>{const u=(i-3)/3;return [98+u*(22+3*blend),79-11*u*u*blend];});
        path(c,points,dark,3);points.forEach(q=>circle(c,...q,2.4,green));}
      txt(c,side?'혼합 '+Math.round(100*blend)+'%':'뼈 각도 '+Math.round(a*180/Math.PI)+'°',98,119,pale,12,'center');
    });
  });
  scene('Bevelled edges / edge wear','움직이는 노란 광원이 모따기한 면을 비춥니다. 면 방향에 따라 가는 하이라이트의 세기가 바뀝니다. 오른쪽 페인트가 벗겨진 자국은 광원이 움직여도 모서리의 같은 자리에 남습니다.',(c,p)=>{
    compare(c,'모따기 면의 하이라이트','모따기 + 마모 마스크',side=>{
      const x=28+140*p;circle(c,x,11,6,gold);const outer=[[41,33],[144,33],[157,45],[157,92],[145,103],[40,103],[28,91],[28,46]];
      const inner=outer.map(([xx,yy])=>[98+(xx-98)*.87,67+(yy-67)*.79]);polygon(c,outer,'#57756c');
      outer.forEach((v,i)=>{const j=(i+1)%outer.length,next=outer[j],mx=(v[0]+next[0])/2,my=(v[1]+next[1])/2;
        const dx=next[0]-v[0],dy=next[1]-v[1],lx=x-mx,ly=11-my;const shine=limit((dy*lx-dx*ly)/Math.hypot(dx,dy)/Math.hypot(lx,ly));
        polygon(c,[v,next,inner[j],inner[i]],rgb([55+144*shine,83+130*shine,77+89*shine]));});
      polygon(c,inner,'#4f7268');if(side)for(let k=0;k<38;k++){const i=Math.floor(noise(k+80)*8),u=noise(k+54),v=outer[i],n=outer[(i+1)%8];
        const xx=mix(v[0],n[0],u),yy=mix(v[1],n[1],u);box(c,xx*.975+98*.025,yy*.975+67*.025,2+noise(k)*3,2,'#d4c3a3');}
    });
  });
  scene('Foliage translucency','같은 잎 뒤로 빛이 지나갑니다. 왼쪽의 불투명 잎은 어두운 면을 보입니다. 오른쪽은 얇은 잎몸이 밝아지고, 두꺼운 잎맥이 상대적으로 어둡게 남습니다.',(c,p)=>{
    compare(c,'불투명 잎','얇은 잎의 역광',side=>{
      const sx=30+137*p,sy=49;
      const g=c.createRadialGradient(sx,sy,3,sx,sy,61);g.addColorStop(0,'#ffe5a2');g.addColorStop(1,'#34525a');box(c,0,0,196,132,g);
      const shape=[[32,95],[48,60],[72,38],[117,26],[167,29],[150,61],[122,87],[77,100]];
      c.save();c.beginPath();shape.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.clip();
      if(side){const light=c.createRadialGradient(sx,sy,1,sx,sy,90);light.addColorStop(0,'#ccdf76');light.addColorStop(.5,'#809f54');light.addColorStop(1,'#405f45');box(c,0,0,196,132,light);}else box(c,0,0,196,132,'#304c3e');
      path(c,[[33,95],[163,31]],'#466842',3);
      for(let j=0;j<5;j++){const x=51+j*19,y=86-j*9.4;path(c,[[x,y],[x+7,y-27]],'#466842',1.6);path(c,[[x,y],[x+31,y+2]],'#466842',1.5);}c.restore();
    });
  });
  function makeBranches(){
    const grammar=[],field=[],nodes=[[97,119]],targets=seq(60,i=>[21+152*noise(i+42),16+56*noise(i+198)]);
    function fork(x,y,length,angle,depth){
      const q=[x+length*Math.cos(angle),y+length*Math.sin(angle)];grammar.push({a:[x,y],b:q,depth});
      if(depth<5){fork(...q,length*.77,angle-.45,depth+1);fork(...q,length*.77,angle+.45,depth+1);}
    }
    fork(98,120,32,-Math.PI/2,0);grammar.sort((a,b)=>a.depth-b.depth);
    for(let step=0;step<25;step++){const vectors=new Map();
      for(const [x,y] of targets){let best=-1,min=Infinity;
        nodes.forEach(([xx,yy],i)=>{const d=Math.hypot(x-xx,y-yy);if(d<min){min=d;best=i;}});
        if(min<7||min>100)continue;const a=nodes[best],v=vectors.get(best)||[0,0];v[0]+=(x-a[0])/min;v[1]+=(y-a[1])/min;vectors.set(best,v);
      }
      for(const [i,v] of vectors){const a=nodes[i],d=Math.hypot(...v);if(d<.001)continue;const b=[a[0]+5.8*v[0]/d,a[1]+5.8*v[1]/d];
        nodes.push(b);field.push({a,b,depth:step});}
    }
    return {grammar,field,targets};
  }
  const branches=makeBranches();
  scene('Tree growth models (space colonization, L-systems)','왼쪽은 각 끝을 두 갈래로 바꾸는 같은 분기 규칙을 반복합니다. 오른쪽은 노란 유도점의 방향을 평균해 가지를 늘립니다. 도달한 유도점은 사라지고 남은 점 쪽으로 수관이 자랍니다.',(c,p)=>{
    compare(c,'반복 분기 규칙','공간 점유 성장',side=>{
      const segments=side?branches.field:branches.grammar,max=1+segments.at(-1).depth,stage=p*max;
      const grown=segments.filter(s=>s.depth<stage);
      if(side)for(const q of branches.targets){if(!grown.some(s=>Math.hypot(s.b[0]-q[0],s.b[1]-q[1])<7&&s.depth+1<=stage))circle(c,...q,1.6,gold);}
      for(const {a,b,depth} of grown){const t=limit(stage-depth);path(c,[a,[mix(a[0],b[0],t),mix(a[1],b[1],t)]],depth<max*.45?'#d1ae7d':green,Math.max(1,4*(1-depth/max)));}
      path(c,[[13,121],[183,121]],grid,1);
    });
  });
  scene('Terrain blending (objects into ground)','같은 바위를 흙에 놓았습니다. 오른쪽에서 혼합 범위를 넓히면 접촉면에 가까운 돌부터 흙색과 흙의 알갱이를 띱니다. 바위 위쪽의 재질은 계속 드러납니다.',(c,p)=>{
    compare(c,'분리된 돌과 흙','접촉부 재질 혼합',side=>{
      const rock=[[29,96],[44,51],[83,27],[132,39],[162,64],[173,96]];
      const soil=[152,119,76],stone=[135,150,144];
      box(c,0,92,196,40,rgb(soil));for(let i=0;i<120;i++)box(c,noise(i)*196,92+noise(i+139)*40,2,1,'#b99b6e');
      c.save();c.beginPath();rock.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.clip();
      box(c,25,24,152,74,rgb(stone));
      for(let y=26;y<=97;y+=3)for(let x=27;x<175;x+=3){
        const base=noise(x*7+y),edge=92+4*Math.sin(x*.12),blend=side?limit(1-(edge-y)/(1+31*p)):0;
        const grain=(base-.5)*(7+22*blend);box(c,x,y,3.2,3.2,rgb(stone.map((s,i)=>mix(s,soil[i],blend)+grain)));
      }c.restore();
    });
  });
  scene('Erosion / hydrology','파란 흐름이 가파른 상류에서 흙을 깎고 완만한 하류에 퇴적시킵니다. 점선은 원래 지면입니다. 붉은 띠는 깎인 흙, 노란 띠는 새로 쌓인 흙의 단면입니다.',(c,p)=>{
    const y0=x=>48+69*(1-Math.exp(-(x-12)/112));
    const terrain=(x,t)=>y0(x)+15*t*Math.exp(-.5*((x-114)/34)**2)-10*t*Math.exp(-.5*((x-300)/51)**2);
    const pts=seq(101,i=>[8+3.94*i,terrain(8+3.94*i,p)]);polygon(c,[...pts,[402,151],[8,151]],'#8f7655');
    for(let i=1;i<pts.length;i++){const a=pts[i-1],b=pts[i];polygon(c,[a,b,[b[0],y0(b[0])],[a[0],y0(a[0])]],a[1]>y0(a[0])?red:gold);}
    path(c,seq(101,i=>[8+3.94*i,y0(8+3.94*i)]),pale,1.5,[4,3]);path(c,pts.map(([x,y])=>[x,y-2]),blue,2);
    for(let i=0;i<16;i++){const t=(p+noise(i))%1,x=20+367*t;circle(c,x,terrain(x,p)-5,1.5,t<.73?gold:blue);}
    txt(c,'상류 · 침식',12,18,red);txt(c,'하류 · 퇴적',397,18,gold,13,'right');
  });
  // Evaluation, production and live operations
  scene('Kill switches / feature flags','위쪽은 원격 설정, 가운데는 입구가 마지막으로 읽은 값입니다. 원격 차단 뒤에도 다음 갱신 전에는 새 입장이 가능합니다. 아래 점은 각 도착 시점의 허용·차단 결과로 남습니다.',(c,p)=>{
    const off=.42,poll=.63,x=t=>113+278*t;
    txt(c,'원격 설정',9,35);txt(c,'입구 적용값',9,79);txt(c,'새 입장 요청',9,127);
    for(const [i,t] of [off,poll].entries()){
      const y=35+i*44;path(c,[[113,y-6],[x(t),y-6],[x(t),y+7],[391,y+7]],grid,2);
      const part=Math.min(p,t);path(c,[[113,y-6],[x(part),y-6]],green,4);
      if(p>=t)path(c,[[x(t),y-6],[x(t),y+7],[x(p),y+7]],red,4);
    }
    txt(c,'차단 설정',x(off),13,red,12,'center');txt(c,'입구 갱신',x(poll),59,gold,12,'center');
    for(const t of [.14,.32,.53,.72,.88]){const active=p>=t,cx=x(t);circle(c,cx,127,10,active?(t<poll?green:red):grid);txt(c,active?(t<poll?'✓':'×'):'·',cx,127,dark,15,'center');}
    path(c,[[x(p),20],[x(p),141]],blue,1,[3,4]);txt(c,'시간 →',394,154,muted,12,'right');
  });
  scene('Blind review','두 평가자에게 같은 통로 그림을 서로 반대 순서로 제시합니다. 화면에는 익명 기호만 보이고 두 사람 모두 먼저 출구 가독성을 채점합니다. 마지막에 원본 버전과 점수를 연결합니다. 점수는 가상 예시입니다.',(c,p)=>{
    const round=p<.43?0:1,reveal=p>=.85,scored=(round===0?p>.22:p>.66);
    compare(c,'평가자 1','평가자 2',side=>{
      const variant=side^round;box(c,9,8,178,81,'#193038');polygon(c,[[9,89],[70,43],[126,43],[187,89]],'#455455');
      path(c,[[9,8],[70,43],[70,58]],grid,2);path(c,[[187,8],[126,43],[126,58]],grid,2);
      box(c,84,24,27,33,variant?'#d6cf93':'#415357');if(variant)arrow(c,123,28,112,30,gold);
      txt(c,reveal?(variant?'신버전':'이전 버전'):('익명 '+(round===0?'○':'△')),98,77,pale,12,'center');
      txt(c,'출구 가독성',11,107,muted,12);
      for(let i=0;i<5;i++)circle(c,111+i*15,107,5,scored&&i<(variant?4:2)?gold:grid);
      txt(c,reveal?'채점 후 버전 공개':'제시 순서 '+(round+1)+' / 2',98,124,reveal?green:muted,11,'center');
    });
  });
  function shadedSphere(c,cx,cy,r,light,rough,base,illumination=1){
    const lx=light,ly=-.48,lz=Math.sqrt(Math.max(.01,1-lx*lx-ly*ly)),step=2;
    for(let y=-r;y<=r;y+=step)for(let x=-r;x<=r;x+=step){
      const nx=x/r,ny=y/r,zz=1-nx*nx-ny*ny;if(zz<=0)continue;const nz=Math.sqrt(zz);
      const diffuse=Math.max(0,nx*lx+ny*ly+nz*lz),half=Math.hypot(lx,ly,lz+1);
      const spec=Math.max(0,(nx*lx+ny*ly+nz*(lz+1))/half)**rough;
      box(c,cx+x,cy+y,step+.1,step+.1,rgb(base.map(v=>(v*(.22+.70*diffuse)+152*spec)*illumination)));
    }
  }
  scene('Reference matching (photo targets)','왼쪽은 도감용으로 그린 기준 장면입니다. 오른쪽에서 먼저 구의 화면 위치와 그림자 방향을 맞춘 다음 밝은 반점의 폭을 좁힙니다. 기준선에 맞은 뒤에도 남는 재질 차이를 보세요.',(c,p)=>{
    compare(c,'기준 장면','구도 → 조명 → 반사 폭',side=>{
      const pos=side?phase(p,0,.40):1,lit=side?phase(p,.28,.67):1,material=side?phase(p,.64,.98):1;
      const x=mix(65,99,pos),y=mix(68,62,pos),lx=mix(.66,-.63,lit);
      box(c,0,0,196,86,'#53666b');box(c,0,86,196,46,'#69766b');ellipse(c,x-lx*36,90,34,7,'#394f4f');
      shadedSphere(c,x,y,29,lx,mix(8,51,material),[149,141,115]);
      path(c,[[99,5],[99,17]],blue,1.5);path(c,[[99,102],[99,118]],blue,1.5);path(c,[[8,62],[23,62]],blue,1.5);
    });
  });
  scene('Look development','같은 재질 견본을 밝은 정면 조명과 어두운 측광 아래 둡니다. 재생하면 갈색 견본의 거칠기만 낮아져 반사점이 좁아집니다. 회색 기준구와 비교해 두 조명 모두에서 원하는 모양인지 살펴보세요.',(c,p)=>{
    compare(c,'정면 조명','어두운 측광',side=>{
      box(c,0,0,196,132,side?'#1d3039':'#688080');box(c,0,85,196,47,side?'#2f4244':'#788477');
      const light=side?-.86:.17;for(const x of [54,143])ellipse(c,x-light*13,91,25,5,side?'#18292c':'#485b58');
      const intensity=side?.78:1;
      shadedSphere(c,54,63,26,light,18,[138,145,141],intensity);
      shadedSphere(c,143,63,26,light,mix(7,90,p),[174,113,74],intensity);
      txt(c,'기준구',54,115,pale,12,'center');txt(c,'재질 견본',143,115,gold,12,'center');
    });
  });
  const sectors=[[100,20],[12,10],[48,5],[30,6]];
  scene('Telemetry / heatmaps','같은 가상 플레이 기록을 두 지도에 누적합니다. 왼쪽의 진한 칸은 실패 횟수가 많고, 오른쪽의 진한 칸은 시도 대비 실패율이 높습니다. 각 칸의 수치와 색을 함께 읽으세요.',(c,p)=>{
    compare(c,'실패 건수','실패 / 시도',side=>{
      sectors.forEach(([total,failed],i)=>{const n=Math.floor(total*p),fail=Math.floor(n*failed/total),ratio=side?(n?fail/n:0):fail/20;
        const x=9+i%2*90,y=7+Math.floor(i/2)*58;box(c,x,y,85,52,rgb([mix(191,104,ratio),mix(202,44,ratio),mix(169,40,ratio)]));
        const col=ratio>.45?pale:dark;txt(c,['입구','다리','광장','출구'][i],x+42,y+14,col,12,'center');
        txt(c,side?(fail+' / '+n):fail+'회',x+42,y+37,col,15,'center');});
    });
  });
  scene('Playtesting','왼쪽은 처음 온 참가자의 가상 이동 기록입니다. 참가자는 닫힌 문에 들렀다가 출구로 갑니다. 오른쪽에서는 관찰한 행동을 시간순으로 적고 플레이가 끝난 뒤 참가자의 말을 따로 기록합니다.',(c,p)=>{
    const route=[[23,126],[92,126],[92,81],[46,81],[92,81],[150,81],[150,41]];
    txt(c,'참가자 동선',9,16);txt(c,'관찰 기록',213,16);
    path(c,route,grid,16);box(c,36,68,8,25,'#b39372');box(c,137,26,26,11,'#729e77');txt(c,'출구',175,34,green,12,'center');
    const doorFraction=(69+45+46)/(69+45+46+46+58+40);
    const t=p<.4?doorFraction*phase(p,.06,.40):doorFraction+(1-doorFraction)*phase(p,.54,.90);
    trace(c,route,t,blue,3);circle(c,...along(route,t),5,gold);
    const logs=[[.065,'이동 시작'],[.40,'닫힌 문 앞에서 멈춤'],[.66,'갈림길로 돌아옴'],[.90,'출구에 도착']];
    logs.forEach(([when,s],i)=>{if(p>=when){circle(c,216,36+21*i,3,blue);txt(c,s,230,36+21*i,pale,12);}});
    if(p>=.92){box(c,205,115,199,40,panel);txt(c,'종료 후 답변',214,126,gold,11);txt(c,'“왼쪽 문이 출구 같았어요.”',214,144,pale,11);}
  });
  scene('Crash reporting','왼쪽에는 발생한 충돌과 호출 경로가 쌓입니다. 오른쪽은 빌드와 호출 스택이 모두 같은 항목끼리 묶습니다. 건수가 많은 묶음에서는 조사할 공통 경로를 읽을 수 있습니다.',(c,p)=>{
    const events=[0,1,0,2,0,1,0,2,0],names=['17 · 문 → 열기','17 · 가방 → 읽기','18 · 문 → 열기'];
    const n=Math.min(events.length,1+Math.floor(p*events.length)),counts=[0,0,0];events.slice(0,n).forEach(i=>counts[i]++);
    txt(c,'최근 충돌 · 빌드와 스택',8,16);txt(c,'같은 조합의 보고 수',220,16);
    events.slice(Math.max(0,n-4),n).forEach((id,j)=>{const y=35+j*29;box(c,9,y,182,23,panel);txt(c,'#'+(Math.max(0,n-4)+j+1),14,y+12,muted,11);txt(c,names[id],43,y+12,pale,12);});
    names.forEach((s,i)=>{const y=43+i*39;txt(c,s,218,y-6,pale,12);bar(c,218,y+5,135,8,counts[i]/5,[gold,blue,green][i]);txt(c,''+counts[i],376,y+8,muted,13,'right');});
  });
  function bisectHistory(){
    const out=[];let lo=0,hi=15;while(hi-lo>1){const mid=Math.floor((lo+hi)/2);out.push({lo,hi,mid});if(mid>=10)hi=mid;else lo=mid;}
    out.push({lo,hi,mid:null});return out;
  }
  const search=bisectHistory();
  scene('Bisecting regressions','16개 버전 중 첫 실패를 찾습니다. 원은 정상, ×는 실패가 확인된 버전입니다. 각 행은 한 차례 검사이고, 파란 선은 남은 후보 구간입니다. 마지막 두 이웃이 정상·실패 경계입니다.',(c,p)=>{
    const stage=Math.min(search.length-1,Math.floor(p*search.length)),x=i=>64+i*21.2;
    txt(c,'검사',8,14,muted,12);txt(c,'이전 버전',60,14,pale,12);txt(c,'최신 버전',399,14,pale,12,'right');
    for(let j=0;j<=stage;j++){const {lo,hi,mid}=search[j],y=37+j*25;txt(c,j===4?'경계':(j+1)+'회',10,y,pale,12);
      path(c,[[x(0),y],[x(15),y]],grid,1);path(c,[[x(lo),y],[x(hi),y]],blue,3);
      for(let i=0;i<16;i++)circle(c,x(i),y,1.8,muted);
      circle(c,x(lo),y,5,green);txt(c,'×',x(hi),y,red,17,'center');
      if(mid!==null){if(mid>=10)txt(c,'×',x(mid),y,red,17,'center');else circle(c,x(mid),y,5,green);}
    }
    txt(c,stage===4?'v10 정상 · v11 첫 실패':'초기 조건 · v1 정상 / v16 실패',396,155,stage===4?gold:muted,12,'right');
  });
})();
