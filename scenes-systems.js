/* Network, simulation, testing and performance diagrams. Each frame depends only on p. */
(() => {
  'use strict';
  const ink = '#edf5ec', muted = '#aec5c1', grid = '#42615f', panel = '#203b3e';
  const green = '#b8e6a6', orange = '#ffbe83', blue = '#8bd0e5', red = '#f99c8e';
  const dark = '#163035', violet = '#cec2ee', turn = Math.PI * 2;
  const unit = x => Math.max(0, Math.min(1, x));
  const ramp = (p, start, end) => unit((p - start) / (end - start));
  const mix = (a, b, p) => a + (b - a) * p;
  const step = (p, n) => Math.min(n - 1, Math.floor(p * n));
  const fmt = x => Number(x.toFixed(1));
  function text(c, value, x, y, color = ink, size = 13, align = 'left') {
    c.font = '600 ' + size + 'px "Malgun Gothic", sans-serif';
    c.textAlign = align; c.fillStyle = color; c.fillText(String(value), x, y);
  }
  function box(c, x, y, w, h, col) {
    c.fillStyle = col; c.fillRect(x, y, w, h);
  }
  function border(c, x, y, w, h, col = muted) {
    c.strokeStyle = col; c.lineWidth = 1.4; c.strokeRect(x, y, w, h);
  }
  function stroke(c, points, color, width = 2, dash = []) {
    line(c, points, color, width, dash);
  }
  function seg(c, x, y, endX, endY, color = grid, width = 2, dash = []) {
    stroke(c, [[x, y], [endX, endY]], color, width, dash);
  }
  function disk(c, x, y, r, color) { dot(c, x, y, r, color); }
  function ring(c, x, y, r, color, width = 2) {
    c.beginPath(); c.arc(x, y, r, 0, turn); c.strokeStyle = color;
    c.lineWidth = width; c.stroke();
  }
  function poly(c, points, color) {
    c.fillStyle = color; c.beginPath(); c.moveTo(...points[0]);
    for (const pt of points.slice(1)) c.lineTo(...pt);
    c.closePath(); c.fill();
  }
  function arrow(c, x1, y1, x2, y2, col, width = 2) {
    seg(c, x1, y1, x2, y2, col, width);
    const theta = Math.atan2(y2-y1, x2-x1);
    poly(c, [[x2,y2], ...[-.52,.52].map(a => [x2-8*Math.cos(theta+a), y2-8*Math.sin(theta+a)])], col);
  }
  function tile(c, x, y, w, h, value, col, size = 13) {
    box(c,x,y,w,h,col); text(c,value,x+w/2,y+h/2+size*.35,dark,size,'center');
  }
  function track(c, x, y, w, h, fraction, color) {
    box(c,x,y,w,h,grid); box(c,x,y,w*unit(fraction),h,color);
  }
  function register(name, caption, heading, paint) {
    demonstrate(name, caption, (c,w,h,p) => {
      const scale = Math.min(w/404,h/200);
      c.save(); c.translate((w-404*scale)/2,(h-200*scale)/2); c.scale(scale,scale);
      text(c,heading,12,22,ink,16);
      seg(c,12,32,392,32,grid,1);
      // Hold the completed state briefly before the player's loop wraps to zero.
      const footer = paint(c,unit(p/.94));
      if (footer) text(c,footer,12,190,muted,13);
      c.restore();
    });
  }
  function diamond(c,x,y,size,col) { poly(c,[[x,y-size],[x+size,y],[x,y+size],[x-size,y]],col); }
  function runner(c,x,y,col) {
    box(c,x-6,y-15,12,11,col); box(c,x-3,y-23,7,7,col);
    box(c,x-7,y-4,5,4,col); box(c,x+3,y-4,5,4,col);
  }
  function lane(c, name, y) {
    text(c,name,13,y-10); seg(c,112,y,384,y,grid);
    for (let j=0;j<=6;j++) seg(c,114+44*j,y,114+44*j,y+4,muted,1);
  }
  function curve(c, fn, before, col, width = 2, dash = []) {
    const n = Math.max(1,Math.ceil(before*80));
    stroke(c,Array.from({length:n+1},(_,i)=>fn(before*i/n)),col,width,dash);
  }
  function cursor(c,x,top=45,bottom=164) { seg(c,x,top,x,bottom,ink,1,[3,3]); }
  register('Client-side prediction',
    '같은 오른쪽 입력 세 번을 두 줄에 적용합니다. 아래 시간축에서 파란 점이 입력부터 서버 응답까지의 구간을 지나는 동안, 위쪽 캐릭터는 이미 다음 칸에 있습니다.',
    '입력 시각과 응답 시각이 다른 세 걸음',(c,p)=>{
      const presses=[.10,.37,.64], delay=.22;
      lane(c,'로컬 예측',75); lane(c,'응답 대기',121);
      for(const [y,d,col] of [[75,0,green],[121,delay,blue]]){
        const n=presses.reduce((s,t)=>s+ramp(p,t+d,t+d+.045),0);
        for(let i=0;i<4;i++) disk(c,114+i*84,y,2,muted);
        runner(c,114+84*n,y,col);
      }
      text(c,'입력 → 응답',12,160,muted,12);
      presses.forEach(t=>{
        const x=91+305*t,end=x+305*delay,q=ramp(p,t,t+delay);
        seg(c,x,153,end,160,grid,2);ring(c,x,153,3,p>=t?green:grid);
        if(p>=t){seg(c,x,153,mix(x,end,q),mix(153,160,q),blue,2);disk(c,mix(x,end,q),mix(153,160,q),3.5,blue);}
      });
      return '보낸 입력 '+presses.filter(t=>t<=p).length+'개   ·   도착한 응답 '+presses.filter(t=>t+delay<=p).length+'개';
    });
  register('Server reconciliation',
    '위쪽 발자국은 원래 예측입니다. 서버가 입력 2까지 확정하면 아래쪽 주황 점을 기준으로 삼고, 아직 확정되지 않은 입력 3과 4의 이동량만 다시 더합니다.',
    '입력 2를 확정한 뒤 어느 입력을 다시 쓸까',(c,p)=>{
      const old=[55,123,191,259,327], base=151;
      seg(c,48,79,356,79,grid); text(c,'이전 예측',16,51,muted);
      for(let i=0;i<5;i++){disk(c,old[i],79,5,blue);text(c,i,old[i],68,blue,12,'center');}
      const reveal=ramp(p,.12,.40), applied=ramp(p,.42,.92)*2;
      if(reveal>0){
        const x=mix(old[2],base,reveal),y=mix(79,134,reveal);
        stroke(c,[[old[2],83],[x,y]],orange,2,[4,3]);disk(c,x,y,6,orange);
      }
      if(p>=.40){
        text(c,'확정 2',base-17,159,orange);seg(c,base,134,base+136*unit(applied/2),134,green,4);
        for(let i=1;i<=2;i++)if(applied>=i){disk(c,base+i*68,134,5,green);text(c,'+'+(i+2)+'번',base+i*68,121,green,12,'center');}
        ring(c,base+68*applied,134,8,green);
      }
      return p<.40?'서버 위치가 입력 2의 과거 예측보다 40만큼 뒤에 있습니다.':'재실행한 입력 '+Math.floor(applied)+' / 2개   ·   1·2번은 이미 처리됨';
    });
  register('Rubber-banding (network)',
    '오른쪽 문 앞에서 서버 좌표가 멈춥니다. 왼쪽의 거리에 대한 시간 그래프에서 로컬 좌표가 문 너머까지 올라갔다가 서버 응답과 함께 급히 내려오는 부분을 보세요.',
    '닫힌 문에서 어긋난 두 위치',(c,p)=>{
      const local=t=>t<.62?unit(t/.62):1-.43*ramp(t,.63,.72);
      const server=t=>Math.min(.57,t/.62);
      const plot=(t,v)=>[45+208*t,148-90*v];
      text(c,'거리 ↑',14,54,muted);seg(c,45,148,256,148,grid);seg(c,45,57,45,148,grid);
      curve(c,t=>plot(t,local(t)),p,orange,3);curve(c,t=>plot(t,server(t)),p,blue,2,[4,3]);
      text(c,'시간 →',201,166,muted,11);
      seg(c,274,36,274,163,grid,1);text(c,'문',337,90,blue);
      box(c,345,96,5,40,blue);seg(c,280,135,389,135,grid);
      runner(c,285+102*local(p),135,orange);
      return '주황은 내 화면 위치   ·   파랑은 서버 충돌 위치';
    });
  register('Extrapolation / dead reckoning',
    '파랑 표본 두 개 사이의 기울기가 마지막으로 알려진 속도입니다. 다음 표본 전까지 그 방향으로 연장한 주황 점선과 실제로 멈춘 차의 초록 경로 사이가 추정 오차입니다.',
    '마지막 표본의 속도로 빈 시간을 연장',(c,p)=>{
      const x=t=>43+326*t, actual=t=>141-96*Math.min(t,.48);
      seg(c,42,147,383,147,grid); text(c,'위치 ↑',13,52,muted);text(c,'시간 →',330,166,muted,11);
      curve(c,t=>[x(t),actual(t)],p,green,3);
      for(const t of [0,.22,.82])if(p>=t)disk(c,x(t),actual(t),5,blue);
      if(p>.22){
        const stop=Math.min(p,.82);
        seg(c,x(.22),actual(.22),x(stop),141-96*stop,orange,2,[4,3]);
        if(stop>.48)seg(c,x(stop),actual(stop),x(stop),141-96*stop,red,2);
      }
      if(p>.82)seg(c,x(.82),actual(.82),x(p),actual(.82),orange,2,[4,3]);
      return p<.48?'차는 일정한 속도로 움직입니다.':p<.82?'실제 차는 정지 · 마지막 속도로 추정한 위치는 계속 전진':'새 표본에 담긴 위치와 속도 0으로 갱신';
    });
  register('Lag compensation / rewind',
    '이동하는 원을 누르는 판정입니다. 입력 좌표는 십자선에 고정됩니다. 서버가 요청을 받으면 현재 원과 입력 시각에 기록된 원을 각각 겹쳐 보세요.',
    '원 누르기 판정 · 요청이 도착할 때까지 이동',(c,p)=>{
      const times=[.06,.18,.30,.42,.54,.66,.78], tap=.30, arrival=.78;
      const x=t=>50+323*t;
      text(c,'저장한 위치',12,58,muted);seg(c,45,103,355,103,grid);
      for(const t of times)if(t<=p)ring(c,x(t),103,13,grid);
      const now=Math.min(arrival,p);
      ring(c,x(now),103,14,blue,3);
      if(p>=tap){const a=x(tap);seg(c,a-8,103,a+8,103,orange);seg(c,a,95,a,111,orange);}
      if(p>=arrival){ring(c,x(tap),103,16,green,3);text(c,'당시 적중',x(tap),147,green,13,'center');text(c,'현재 빗나감',x(arrival),147,blue,13,'center');}
      return p<tap?'파란 원의 중심이 오른쪽으로 이동합니다.':p<arrival?'십자선 위치에서 입력 · 서버로 전송 중':'서버가 입력 시각의 기록을 꺼내 십자선과 비교합니다.';
    });
  register('Rollback netcode',
    '위쪽은 상대가 대기한다는 예측으로 계산한 체력입니다. 방어 입력이 뒤늦게 도착하면 2프레임 상태로 복귀합니다. 아래쪽에서 3프레임의 피해가 줄고 이후 체력도 달라집니다.',
    '늦게 도착한 방어 입력과 체력 이력',(c,p)=>{
      const n=Math.min(5,Math.floor(ramp(p,0,.44)*5)),redo=Math.floor(ramp(p,.53,.96)*3);
      for(let j=0;j<6;j++){
        const x=107+46*j;text(c,'F'+j,x+14,56,muted,12,'center');
        if(j<=n)tile(c,x,67,33,25,j<3?10:6,j<3?blue:orange);
        if(p>=.49&&j>=2&&j<=2+redo)tile(c,x,120,33,25,j===2?10:9,green);
      }
      text(c,'대기 예측',12,85);text(c,'방어 반영',12,138);
      if(p>=.49)arrow(c,215,95,215,117,green);
      return p<.49?'3프레임에 대기로 예측 · 피해 4를 적용':'2프레임의 체력 10 복원 · 실제 방어를 적용한 피해는 1';
    });
  register('Authoritative server',
    '양쪽 기기가 하나뿐인 보석을 요청합니다. 화살표는 요청과 응답, 마름모는 보석의 소유 기록입니다. 서버에 먼저 도착한 A의 요청 하나만 확정되고 두 기기의 소유자 표시가 같아집니다.',
    '보석 하나를 두 기기가 동시에 요청',(c,p)=>{
      const endpoints=[67,337], arrivals=[.40,.48], deliveries=[.75,.91];
      text(c,'기기 A',67,64,blue,14,'center');text(c,'서버',202,54,ink,14,'center');text(c,'기기 B',337,64,orange,14,'center');
      for(let i=0;i<2;i++){
        const x=endpoints[i],col=i?orange:blue;seg(c,x,104,202,78,grid,2);
        const a=ramp(p,.06,arrivals[i]);if(a>0&&a<1)disk(c,mix(x,202,a),mix(104,78,a),5,col);
        const b=ramp(p,.51,deliveries[i]);if(b>0&&b<1)diamond(c,mix(202,x,b),mix(78,104,b),6,green);
        border(c,x-43,111,86,33,col);text(c,p>=deliveries[i]?'소유자 A':'미확정',x,133,p>=deliveries[i]?green:muted,13,'center');
      }
      diamond(c,202,79,11,p<.40?ink:green);text(c,p<.40?'주인 없음':'A 소유',202,117,green,13,'center');
      return p<.4?'두 요청이 서버로 이동':p<.51?'서버의 보석 소유 기록을 한 번만 변경':'서버가 확정한 같은 소유자를 두 기기에 전송';
    });
  register('Tick rate',
    '가로축은 같은 200ms입니다. 세로 눈금마다 서버가 상태를 한 번 계산합니다. 흰 선을 움직여 20Hz의 50ms 간격과 40Hz의 25ms 간격을 세어 보세요.',
    '같은 200ms 동안 서버가 상태를 갱신한 횟수',(c,p)=>{
      for(const [y,hz,n,col] of [[84,20,4,orange],[137,40,8,green]]){
        text(c,hz+'Hz',13,y+4,col,15);seg(c,73,y,375,y,grid);
        for(let j=0;j<=n;j++){const x=73+302*j/n;seg(c,x,y-12,x,y+6,j/n<=p?col:grid,3);}
      }
      cursor(c,73+p*302,55,153);text(c,'0',73,169,muted,11);text(c,'200ms',375,169,muted,11,'right');
      return '경과 '+Math.round(p*200)+'ms   ·   시작 뒤 갱신 '+Math.floor(p*4)+'회 / '+Math.floor(p*8)+'회';
    });
  register('Snapshot compression / delta encoding',
    '기준본과 현재 상태의 위치·체력·장비를 비교합니다. 색이 바뀐 체력만 전송 칸을 차지합니다. 수신 측은 같은 기준본에 받은 필드를 덮어써 세 값을 복원합니다.',
    '체력만 바뀐 스냅샷에서 보낼 필드',(c,p)=>{
      const cols=[125,214,303];
      ['위치','체력','장비'].forEach((v,i)=>text(c,v,cols[i]+27,53,muted,12,'center'));
      for(const [row,y,vals] of [['기준본',61,['12','80','활']],['변경분',99,['','65','']],['수신 복원',139,['12',p>=.74?'65':'80','활']]]){
        text(c,row,15,y+17);vals.forEach((v,i)=>{
          if(row==='변경분' && (!v||p<.28)){border(c,cols[i],y,54,23,grid);return;}
          tile(c,cols[i],y,54,23,v,i===1&&row!=='기준본'&&(row==='변경분'||p>=.74)?orange:blue);
        });
      }
      if(p>.28&&p<.74)disk(c,278,mix(110,149,ramp(p,.28,.74)),4,orange);
      return p<.28?'두 기기가 같은 기준본을 보관 중':'전송 내용은 바뀐 필드 번호와 새 값 65';
    });
  register('Interest management / relevancy',
    '지도에서 초록 원은 플레이어가 상태를 구독하는 거리입니다. 원 안에 들어온 개체의 번호만 오른쪽 전송 목록에 나타납니다.',
    '플레이어의 관심 반경으로 갱신 대상 선별',(c,p)=>{
      const nodes=[[39,95],[65,125],[98,84],[127,65],[139,129],[178,99],[203,143],[224,75]];
      const x=43+p*176,y=106+13*Math.sin(p*turn),r=44, active=[];
      box(c,12,43,244,122,panel);
      c.save();c.beginPath();c.rect(12,43,244,122);c.clip();
      disk(c,x,y,r,'#33594f');ring(c,x,y,r,green,2);
      nodes.forEach(([xx,yy],i)=>{const hit=Math.hypot(x-xx,y-yy)<=r;if(hit)active.push(i+1);
        disk(c,xx,yy,8,hit?green:muted);text(c,i+1,xx,yy+4,dark,10,'center');});
      diamond(c,x,y,6,orange);c.restore();
      text(c,'전송할 개체',278,68);active.forEach((id,i)=>tile(c,279+i%3*29,84+Math.floor(i/3)*29,25,24,id,green));
      return '주황 마름모는 플레이어   ·   선택된 개체 '+active.length+' / '+nodes.length+'개';
    });
  register('Jitter buffer',
    '위쪽 점들은 번호가 붙은 데이터가 실제 도착한 시각입니다. 선 하나가 한 데이터의 대기 시간을 나타냅니다. 아래에서는 잠시 늦게 시작한 뒤 일정한 간격으로 꺼냅니다.',
    '들쭉날쭉한 도착을 일정한 간격으로 재생',(c,p)=>{
      const arrivals=[.03,.15,.34,.36,.59,.64], exits=arrivals.map((_,i)=>.28+i*.14);
      const x=t=>72+t*303;
      text(c,'도착',14,81,blue);text(c,'재생',14,139,green);
      seg(c,72,77,376,77,grid);seg(c,72,135,376,135,grid);
      arrivals.forEach((a,i)=>{
        const b=exits[i];seg(c,x(a),77,x(b),135,grid,1,[3,3]);
        if(p>=a){disk(c,x(a),77,5,blue);const q=ramp(p,a,b);
          seg(c,x(a),77,mix(x(a),x(b),q),mix(77,135,q),green,1.5);
          if(q===1)disk(c,x(b),135,5,green);}
      });
      cursor(c,x(p));return '가로축은 시간   ·   버퍼 안 '+arrivals.filter((a,i)=>a<=p&&p<exits[i]).length+'개';
    });
  register('Clock synchronization',
    '같은 순간에 B의 시계는 서버보다 30ms 앞섭니다. 보정 전에는 숫자 100을 그대로 마감으로 읽고, 보정 후에는 같은 마감을 B의 130ms에 표시합니다. 세로 흰 선은 두 기기의 같은 순간입니다.',
    '서로 다른 눈금에 같은 마감 시각 표시',(c,p)=>{
      const X=t=>84+2*t;
      for(const [y,offset,name,col] of [[78,0,'서버',green],[138,30,'기기 B',blue]]){
        text(c,name,12,y+2,col);seg(c,84,y,374,y,grid);
        for(let k=0;k<=140;k+=20){const x=X(k);seg(c,x,y,x,y+5,muted,1);text(c,k+offset,x,y+18,muted,10,'center');}
        const t=!offset||p>=.50?100:70;
        diamond(c,X(t),y,6,col);text(c,'마감 '+(t+offset),X(t),y-11,col,12,'center');
      }
      cursor(c,X(140*p),48,145);
      return p<.50?'보정 전 · B의 100ms는 서버의 70ms':'시차 +30ms 적용 · 서버 100ms와 B 130ms가 같은 순간';
    });
  register('Input-to-photon latency',
    '아래 막대는 버튼 접점부터 픽셀 점등까지의 예시 측정 시간입니다. 위쪽 버튼이 눌리고 엔진 제출이 끝난 뒤에도 오른쪽 화면의 해당 줄이 갱신될 때까지 시간이 걸립니다.',
    '버튼이 닿은 순간부터 화면의 빛이 달라질 때까지',(c,p)=>{
      const t=40*p, key=t>=4, lit=t>=32;
      border(c,29,86,53,14,muted);box(c,37,key?78:67,37,key?8:18,key?orange:muted);
      text(c,'버튼',55,119,muted,12,'center');
      border(c,261,48,83,54,blue);const scan=ramp(t,24,36);
      box(c,265,51,75,46,panel);
      if(t>=24&&t<36)seg(c,265,51+46*scan,340,51+46*scan,blue,2);
      box(c,296,79,13,9,lit?green:grid);text(c,'표시 픽셀',302,119,muted,12,'center');
      const begin=55,k=8.8;
      for(const [start,end,col] of [[4,10,orange],[10,19,blue],[19,32,green]]){
        box(c,begin+(start-4)*k,137,(end-start)*k,11,grid);
        box(c,begin+(start-4)*k,137,(end-start)*k*ramp(t,start,end),11,col);
      }
      text(c,'접점 4',55,165,orange,12,'center');text(c,'제출 19',187,165,blue,12,'center');text(c,'점등 32ms',301,165,green,12,'center');
      return '입력부터 표시까지 '+Math.round(Math.min(28,Math.max(0,t-4)))+'ms   ·   전체 28ms 중 제출 이후 13ms';
    });
  register('Bandwidth budget',
    '한 열은 한 번의 전송 기회이고 점선은 회당 6칸의 한도입니다. 초록 플레이어 상태는 매번 네 칸을 쓰고, 남는 칸에는 파란 장식 상태를 번갈아 실어 보냅니다.',
    '전송 기회마다 여섯 칸을 어떻게 나눌까',(c,p)=>{
      const n=Math.floor(p*6);
      for(let i=0;i<6;i++){
        const x=57+54*i;for(let j=0;j<6;j++){
          const sent=i<n||(i===n&&j<(p*6-n)*6);
          const col=j<4?green:i%2?blue:violet;
          box(c,x,146-j*15,30,12,sent?col:panel);
        }
        text(c,(i+1)+'회',x+15,168,muted,11,'center');
      }
      seg(c,38,68,379,68,orange,1.5,[4,3]);text(c,'6칸',12,65,orange,12);
      return '초록은 플레이어   ·   보라와 파랑은 교대로 보내는 장식 A·B';
    });
  register('Cheat resistance',
    '보상 신청서와 서버 장부를 대조합니다. 완료 전 신청은 통과하지 못하고, 완료 후 첫 신청에만 동전이 생깁니다. 다음 신청부터는 지급 도장이 중복 지급을 막습니다.',
    '임무 보상 신청과 지급 장부',(c,p)=>{
      const i=step(p,4), done=i>=1, paid=i>=2;
      text(c,'서버 장부',20,57,blue);border(c,18,64,165,80,grid);
      for(const [j,name,on] of [[0,'임무 완료',done],[1,'이미 지급',paid]]){
        const y=82+j*34;border(c,29,y-7,14,14,muted);
        if(on)stroke(c,[[31,y],[36,y+4],[42,y-5]],green,2.5);
        text(c,name,53,y+5,on?green:muted);
      }
      text(c,'지갑',295,61,orange);border(c,273,78,80,53,orange);
      if(paid){disk(c,311,101,11,orange);text(c,'1',311,106,dark,13,'center');}
      else text(c,'0',312,108,muted,16,'center');
      if(i===2)arrow(c,194,102,263,102,green);
      return ['첫 신청 거절 · 완료 기록 없음','임무 완료가 서버에 기록됨','다시 신청 · 지급 1회와 지급 기록을 함께 반영','중복 신청 거절 · 지갑에는 동전 한 개'][i];
    });
  register('Systems correctness',
    '한 좌석에 A와 B가 겹쳐 예약합니다. 초록 선은 좌석 소유 기록이고 주황·파랑 막대는 두 요청의 처리 구간입니다. 성공 응답 수와 실제 좌석 수, 소유자 이름이 끝까지 맞는지 보세요.',
    '마지막 자리 한 개의 예약 이력',(c,p)=>{
      const x=t=>83+290*t;
      [['A 요청',.05,.64,orange],['B 요청',.19,.85,blue]].forEach(([name,a,b,col],i)=>{
        const y=76+36*i;text(c,name,15,y+4,col);seg(c,x(a),y,x(b),y,grid,6);
        if(p>=a)seg(c,x(a),y,x(Math.min(b,p)),y,col,6);
        if(p>=b)text(c,i?'품절':'성공',x(b)+6,y+4,col,12);
      });
      text(c,'좌석 1',15,154,green);seg(c,x(0),150,x(1),150,grid);
      if(p>=.48){seg(c,x(.48),150,x(p),150,green,6);text(c,'A 소유',x(.48),138,green,12);}
      cursor(c,x(p),52,162);return '성공 응답 '+Number(p>=.64)+'건   ·   소유자 '+(p>=.48?'A':'없음')+'   ·   총 좌석 1개';
    });
  register('Liveness',
    '작업을 처리할 수 있는 기회가 같은 간격으로 돌아옵니다. 위쪽 요청은 매번 건너뛰어 대기 시간이 늘고, 아래쪽 요청은 세 번째 기회에 자원을 받아 종료합니다.',
    '처리 기회가 돌아올 때 대기가 끝나는가',(c,p)=>{
      const x=t=>89+282*t, opportunities=[.20,.40,.60,.80,1];
      for(const [i,name] of ['계속 대기','공정 배정'].entries()){
        const y=80+62*i;text(c,name,13,y+3);seg(c,x(0),y,x(1),y,grid);
        opportunities.forEach(t=>{seg(c,x(t),y-12,x(t),y+10,grid,1.5);});
        const end=i?Math.min(p,.60):p;seg(c,x(0),y,x(end),y,i?green:orange,6);
        if(i&&p>=.60){diamond(c,x(.60),y,9,green);text(c,'종료',x(.60),y-16,green,12,'center');}
        else ring(c,x(end),y,7,i?green:orange);
      }
      return '가로축은 경과 시간   ·   세로 눈금은 같은 자원을 받을 기회';
    });
  register('Deadlock freedom',
    '선의 화살표를 따라가세요. 자원에서 작업으로 가는 초록 화살표는 보유, 작업에서 자원으로 가는 주황 화살표는 대기입니다. 오른쪽은 모두 가방부터 얻어 순환 대기를 피합니다.',
    '두 자원 획득 순서와 대기 고리',(c,p)=>{
      function diagram(left,ordered){
        const a=left+35,b=left+128,y=77,z=137;
        text(c,ordered?'같은 순서':'반대 순서',left+82,53,ink,13,'center');
        if(!ordered){
          arrow(c,a,z-12,a,y+13,green);arrow(c,b,z-12,b,y+13,green);
          if(p>.28){arrow(c,a+16,y+8,b-14,z-8,orange);arrow(c,b-16,y+8,a+14,z-8,orange);}
        }else if(p<.58){
          arrow(c,a,z-12,a,y+13,green);
          if(p>.28){arrow(c,b-16,y+8,a+14,z-8,orange);arrow(c,b-16,z-8,a+14,y+8,green);}
        }else{
          arrow(c,a+14,z-8,b-16,y+8,green);if(p>.75)arrow(c,b,z-12,b,y+13,green);
        }
        for(const [x,s] of [[a,'A'],[b,'B']]){disk(c,x,y,11,blue);text(c,s,x,y+4,dark,12,'center');}
        tile(c,a-18,z-10,36,20,'가방',muted,11);tile(c,b-18,z-10,36,20,'창고',muted,11);
      }
      diagram(15,false);seg(c,201,43,201,162,grid,1);diagram(211,true);
      return p<.28?'작업 A·B가 각자 획득한 자원을 표시':p<.58?'왼쪽 대기 고리 완성 · 오른쪽은 A가 나머지 자원도 획득':'오른쪽 A가 두 자원을 반납한 뒤 B가 획득';
    });
  register('Livelock',
    '좁은 복도에서 두 사람이 서로 비켜 주려 같은 통로로 옮깁니다. 점선은 지금까지 걸은 자취입니다. 아래쪽은 한 사람이 먼저 지나가도록 기다려 가로 방향으로 진전합니다.',
    '양보 동작은 반복되는데 복도를 통과할까',(c,p)=>{
      for(let row=0;row<2;row++){
        const y=77+70*row, path=(t,j)=>{
          const side=j?1:-1;
          if(!row)return [205+side*(36+5*Math.cos(t*turn*3)),y+10*Math.sin(t*turn*3)];
          return j?[249-185*ramp(t,.56,1),y+10]:[161+186*ramp(t,.10,.65),y-10*ramp(t,.05,.15)];
        };
        text(c,row?'우선권':'동시 양보',13,y+4);
        seg(c,85,y-20,379,y-20,grid);seg(c,85,y+20,379,y+20,grid);
        for(const [j,col] of [[0,green],[1,orange]]){curve(c,t=>path(t,j),p,col,1,[3,3]);disk(c,...path(p,j),7,col);}
      }
      return '위는 양쪽 모두 길을 바꿈   ·   아래는 초록이 먼저 통과';
    });
  register('Starvation',
    '칸 하나가 처리 기회 한 번입니다. 파랑 작업이 계속 들어오면 위쪽의 낮은 우선순위 저장은 계속 밀립니다. 아래쪽은 네 번 기다린 저장의 순위를 올려 다섯 번째 칸을 내줍니다.',
    '다른 작업이 끝나는 동안 저장 요청이 얻은 기회',(c,p)=>{
      const n=Math.floor(p*8);
      for(const [row,name] of ['고정 순위','대기 승급'].entries()){
        const y=64+59*row;text(c,name,13,y+18);
        for(let i=0;i<8;i++){
          const x=90+i*36,save=row&&i===4;
          if(i<n)tile(c,x,y,30,25,save?'저장':'일',save?orange:blue,11);
          else border(c,x,y,30,25,grid);
        }
      }
      return '저장 대기   ·   위 '+n+'회 경과   ·   아래 '+(n>4?'승급 후 실행 완료':n+'회 경과');
    });
  register('Linearizability',
    '막대 양 끝은 호출과 응답, 마름모는 연산이 한 번에 일어났다고 보는 시점입니다. 조회가 지급과 겹칠 때 마름모 순서를 바꾸면 5와 6 모두 가능하지만, 지급 응답 뒤에 시작한 조회는 6입니다.',
    '호출 구간 안에 순간을 하나씩 골라 잔액 설명하기',(c,p)=>{
      const x=t=>77+t*304, after=p>=.68;
      const readAt=after?.86:mix(.35,.66,ramp(p,.08,.62)), addAt=.49;
      for(const [i,name,a,b,when,col] of [[0,'지급 +1',.1,.65,addAt,green],[1,'조회',after?.73:.25,after?.98:.73,readAt,orange]]){
        const y=78+i*62;text(c,name,12,y+5,col);seg(c,x(a),y,x(b),y,col,3);
        for(const t of [a,b])seg(c,x(t),y-8,x(t),y+8,col);
        diamond(c,x(when),y,8,col);
      }
      seg(c,x(addAt),89,x(addAt),156,green,1,[3,4]);
      text(c,'잔액 '+(readAt<addAt?5:6),x(readAt),119,orange,12,'center');
      return after?'지급 응답보다 조회 호출이 늦음 · 조회값 6':'호출 구간 겹침 · '+(readAt<addAt?'조회 후 지급 → 조회값 5':'지급 후 조회 → 조회값 6');
    });
  register('Serializability',
    '재고 한 개를 사는 두 거래의 읽기와 쓰기를 시간순으로 놓았습니다. 아래의 두 직렬 실행 결과와 실제 소유 표시를 비교하세요. 둘 다 1을 먼저 읽어 둘 다 구매하면 어느 직렬 순서와도 맞지 않습니다.',
    '겹친 거래의 결과를 직렬 실행으로 설명할 수 있을까',(c,p)=>{
      const bad=p>=.52, t=bad?ramp(p,.52,.96):ramp(p,0,.48);
      const events=bad?[['A','읽기 1'],['B','읽기 1'],['A','구매'],['B','구매']]:[['A','읽기 1'],['A','구매'],['B','읽기 0'],['B','품절']];
      const n=Math.min(4,Math.floor(t*4.99));
      for(let i=0;i<4;i++){
        const x=18+i*93;box(c,x,58,85,44,i<n?panel:dark);border(c,x,58,85,44,i<n?grid:panel);
        if(i<n){text(c,'거래 '+events[i][0],x+42,75,events[i][0]==='A'?green:orange,11,'center');text(c,events[i][1],x+42,94,ink,13,'center');}
      }
      text(c,'직렬 A → B',22,132,green);text(c,'A만 구매',133,132);
      text(c,'직렬 B → A',22,157,orange);text(c,'B만 구매',133,157);
      text(c,n===4?(bad?'일치 없음':'첫 순서와 일치'):'결과 대조 중',286,145,n===4&&bad?red:muted,13,'center');
      return bad?'두 거래가 먼저 읽는 실행 · 실제 구매 '+events.slice(0,n).filter(v=>v[1]==='구매').length+'건':'A가 쓰고 B가 읽는 실행 · 재고를 소진하면 B는 품절';
    });
  register('Eventual consistency',
    '세 복제본에 저장된 문양을 보세요. A에 새 삼각 문양을 한 번 쓰고 추가 갱신을 멈춥니다. 복제가 B와 C에 서로 다른 시각에 도착하면서 이전 원 무늬가 사라집니다.',
    '한 번 갱신한 문양이 세 복제본에 퍼지는 시간',(c,p)=>{
      const xs=[72,203,332], times=[.13,.46,.83];
      for(let i=0;i<2;i++){const a=times[i],b=times[i+1];seg(c,xs[i]+35,102,xs[i+1]-35,102,grid);
        if(p>a&&p<b)diamond(c,mix(xs[i]+35,xs[i+1]-35,ramp(p,a,b)),102,5,green);}
      xs.forEach((x,i)=>{
        border(c,x-32,71,64,60,grid);text(c,'복제본 '+'ABC'[i],x,58,muted,13,'center');
        if(p>=times[i])poly(c,[[x,84],[x+17,117],[x-17,117]],green);
        else ring(c,x,102,14,blue,4);
        text(c,p>=times[i]?'새 문양':'이전 문양',x,152,p>=times[i]?green:blue,12,'center');
      });
      return p<.13?'갱신 전 · 세 복제본 일치':p<.83?'추가 쓰기 없음 · 아직 전달 중':'전파 완료 · 세 복제본의 값이 수렴';
    });
  register('Determinism',
    '같은 출발점에서 같은 방향 입력 여섯 개를 재생합니다. 두 격자의 방문 경로를 비교하세요. 마지막 구간에는 한쪽의 세 번째 입력만 바꾸어 결과가 갈라지는 지점을 확인합니다.',
    '같은 격자 규칙에 두 번 넣은 방향 입력',(c,p)=>{
      const variant=p>=.56, t=variant?ramp(p,.56,.98):ramp(p,0,.50);
      const count=Math.min(6,Math.floor(t*6.99)), dirs=[[1,0],[0,-1],[1,0],[0,-1],[-1,0],[0,-1]];
      for(let i=0;i<2;i++){
        const ox=57+i*200,oy=71,sz=20;let x=1,y=4;
        for(let k=0;k<=5;k++){seg(c,ox+k*sz,oy,ox+k*sz,oy+5*sz,grid,1);seg(c,ox,oy+k*sz,ox+5*sz,oy+k*sz,grid,1);}
        const pos=()=>[ox+x*sz+10,oy+y*sz+10], points=[pos()];
        for(let k=0;k<count;k++){const [dx,dy]=i&&variant&&k===2?[-1,0]:dirs[k];x+=dx;y+=dy;points.push(pos());}
        const col=i?orange:green;stroke(c,points,col,2);disk(c,...pos(),5,col);
        text(c,(i?'실행 B':'실행 A')+'  ('+x+', '+y+')',ox+50,56,col,13,'center');
      }
      return variant?'입력 3만 변경 · A → / B ←   ·   실행한 입력 '+count+'개':'입력 동일 → ↑ → ↑ ← ↑   ·   실행한 입력 '+count+'개';
    });
  register('Fixed timestep',
    '표시 시각은 13, 32, 56ms로 간격이 다릅니다. 그때까지 누적된 시간을 8ms씩 꺼내 물리를 실행합니다. 초록 칸을 채우고 남은 시간은 다음 표시까지 이월합니다.',
    '서로 다른 표시 간격을 고정 8ms 물리 단계로 나누기',(c,p)=>{
      const times=[0,13,32,56], now=56*p, ix=times.filter(t=>t<=now).length-1,drawAt=times[ix];
      const x=t=>68+5.52*t;
      text(c,'표시',12,77);seg(c,x(0),75,x(56),75,grid);
      for(const t of times){diamond(c,x(t),75,5,now>=t?orange:grid);text(c,t+'ms',x(t),60,muted,11,'center');}
      text(c,'물리',12,131);for(let k=0;k<7;k++){const active=(k+1)*8<=drawAt;
        if(active)tile(c,x(k*8),112,41,26,'8',green);else border(c,x(k*8),112,41,26,grid);}
      cursor(c,x(now),81,148);
      return '최근 표시 '+drawAt+'ms   ·   누적 물리 '+Math.floor(drawAt/8)+'단계   ·   이월 '+drawAt%8+'ms';
    });
  register('Floating-point determinism',
    '각 덧셈 뒤 float32로 반올림합니다. 16,777,216에서 1을 먼저 더하면 그 1이 반올림으로 사라집니다. 같은 세 수를 다른 괄호 순서로 합산한 두 결과가 판정 경계 0.5의 어느 쪽인지 보세요.',
    '같은 세 수, 다른 덧셈 순서의 float32 결과',(c,p)=>{
      const a=2**24,b=1,d=-a,f=Math.fround,i=step(p,3);
      const outputs=[[f(a+b),f(f(a+b)+d)],[f(b+d),f(a+f(b+d))]];
      for(let row=0;row<2;row++){
        const y=57+39*row,col=row?green:orange;
        text(c,row?'B   a + (b + c)':'A   (a + b) + c',14,y+9,col,14);
        const result=outputs[row][Math.max(0,i-1)];
        text(c,i?result.toLocaleString('en-US'):'계산 전',227,y+9,i?ink:muted,15,'center');
        if(i===2)tile(c,309,y-8,65,25,result>.5?'통과':'미달',col,12);
      }
      const x0=97,x1=302,mid=(x0+x1)/2;
      seg(c,x0,148,x1,148,grid,2);
      for(const xx of [x0,x1])seg(c,xx,144,xx,153,muted);
      if(i<2){
        text(c,'16,777,216',x0,168,muted,11,'center');text(c,'16,777,218',x1,168,muted,11,'center');
        const q=ramp(p,.24,.53);ring(c,mid,148,6,blue);
        disk(c,mix(mid,x0,q),148,4,orange);text(c,'A의 첫 합',mid,135,orange,11,'center');
      }else{
        seg(c,mid,137,mid,156,ink,1,[3,2]);text(c,'경계 0.5',mid,133,muted,11,'center');
        diamond(c,x0,148,6,orange);diamond(c,x1,148,6,green);
        text(c,'A = 0',x0,168,orange,11,'center');text(c,'B = 1',x1,168,green,11,'center');
      }
      return ['a = 16,777,216   ·   b = 1   ·   c = −16,777,216','괄호 안의 첫 덧셈을 float32로 반올림','최종 합 0과 1 · 판정 경계 0.5'][i];
    });
  register('Large-world coordinates / origin rebasing',
    '가로 눈금은 세계 좌표 16,777,216 주변의 네 칸입니다. 위쪽은 큰 세계 좌표를 float32로 저장해 두 칸씩 뜁니다. 아래쪽은 원점을 시작 위치로 옮긴 뒤 작은 변위를 저장합니다.',
    '먼 지역에서 같은 변위를 저장한 두 좌표계',(c,p)=>{
      const origin=2**24, d=p*4, global=Math.fround(origin+d)-origin, local=Math.fround(d);
      for(const [i,name,val,col] of [[0,'세계 좌표',global,orange],[1,'지역 좌표',local,green]]){
        const y=i?133:76; text(c,name,12,y+4,col);seg(c,88,y,376,y,grid);
        const gap=i?.25:2;
        for(let v=0;v<=4;v+=gap)seg(c,88+72*v,y-5,88+72*v,y+6,muted,1);
        ring(c,88+72*d,y,9,blue,1.5);diamond(c,88+72*val,y,5,col);
      }
      return '원은 목표 위치   ·   저장된 변위  세계 '+global+' / 지역 '+local.toFixed(2);
    });
  const mapBefore=[0,0,0,0,0,0,0,1,0];
  const mapSamples=Array.from({length:12},(_,i)=>{
    const map=mapBefore.slice(), emptyCells=[0,1,2,3,4,5,6,8];
    const cell=emptyCells[(5*i+3)%8];
    if(i%3!==1)map[7]=0;
    if(i%3!==2)map[cell]=1;
    return map;
  });
  register('Fuzzing',
    '출구가 하나인 지도를 변형해 불러옵니다. 출구가 두 개면 오류를 알리고 돌아오므로 검사에 통과합니다. 출구가 없을 때만 멈추는 결함을 가정했습니다. 붉은 ×가 붙은 지도를 저장해 같은 문제가 다시 생기는지 확인합니다.',
    '지도 타일을 변형해 읽기 중 멈춤 찾기',(c,p)=>{
      const tries=mapSamples.length,i=step(p,tries);
      [mapBefore,mapSamples[i]].forEach((map,j)=>{const x=26+112*j;
        text(c,j?'변형 '+(i+1):'원본',x+32,58,muted,13,'center');
        map.forEach((v,k)=>{const xx=x+(k%3)*21,yy=75+Math.floor(k/3)*21;
          box(c,xx,yy,19,19,v?green:grid);if(v)text(c,'문',xx+9.5,yy+14,dark,10,'center');});
      });
      arrow(c,96,106,127,106,muted);text(c,'검사 기록',272,58,muted);
      for(let n=0;n<tries;n++){const a=mapSamples[n].some(Boolean);
        const x=266+(n%4)*27,y=74+Math.floor(n/4)*24;
        if(n<=i)tile(c,x,y,23,20,a?'✓':'×',a?green:red,13);else border(c,x,y,23,20,grid);}
      const exits=mapSamples[i].reduce((s,v)=>s+v,0);
      return '출구 '+exits+'개   ·   '+['멈춤 ×   ·   재현할 지도 저장','불러오기 성공 ✓','오류 안내 후 정상 복귀 ✓'][exits];
    });
  register('Property-based testing',
    '정렬 전후에 각 값의 개수가 같아야 합니다. 중복을 지우는 잘못된 정렬 결과를 검사하면 주황 값 2의 개수가 줄어듭니다. 원소를 덜어내도 같은 위반이 남는 작은 반례를 보세요.',
    '정렬이 원소의 개수를 보존하는지 검사',(c,p)=>{
      const samples=[[4,1,3],[4,2,1,2,3],[2,1,2],[2,2]],i=step(p,4),input=samples[i];
      const out=[...new Set(input)].sort((a,b)=>a-b);
      for(const [r,name,vals] of [[0,'입력',input],[1,'출력',out]]){
        const y=59+r*62;text(c,name,18,y+21);
        vals.forEach((v,k)=>{const x=87+52*k;tile(c,x,y,43,32,v,v===2?orange:blue,16);});
      }
      return i===0?'각 값의 개수 보존 · 이번 입력 통과':(i===1?'중복 반례 발견':i===2?'실패가 남는 입력으로 축소':'최소 반례')+'   ·   값 2의 개수 2 → 1';
    });
  register('Golden / snapshot tests',
    '기준 하트와 새 하트를 픽셀별로 비교합니다. 왼쪽부터 열을 읽으며 오른쪽 차이 지도에 누락된 픽셀만 주황색으로 표시합니다.',
    '기준 출력과 새 출력의 픽셀 차이',(c,p)=>{
      const rows=['0110110','1111111','1111111','0111110','0011100','0001000'];
      const changed=new Set(['1,3','2,4','3,5']), scanned=Math.min(7,Math.floor(p*8));
      ['기준','새 출력','차이'].forEach((name,j)=>{
        const x=26+132*j;text(c,name,x+37,61,muted,13,'center');
        rows.forEach((row,y)=>[...row].forEach((v,k)=>{
          const miss=changed.has(k+','+y),value=v==='1'&&(j===0||!miss);
          box(c,x+k*11,75+y*11,10,10,j===2?(k<scanned&&miss?orange:panel):(value?green:panel));
        }));
        if(j===2&&scanned<7)cursor(c,x+scanned*11,72,143);
      });
      return '검사한 열 '+scanned+' / 7   ·   다른 픽셀 '+[...changed].filter(v=>Number(v.split(',')[0])<scanned).length+'개';
    });
  register('Regression gates',
    '이전 저장본 세 개를 각각 새 빌드로 불러와 복원된 진행도를 비교합니다. 한 저장본에서 값이 달라지면 병합 경로가 닫힙니다. 후반에는 고친 빌드로 같은 검사를 다시 수행합니다.',
    '이전 저장본의 복원 결과가 병합 문을 제어',(c,p)=>{
      const fixed=p>=.53,t=fixed?ramp(p,.53,.94):ramp(p,0,.45);
      const n=Math.min(3,Math.floor(t*3.9)), vals=[2,7,9],fail=!fixed&&n>=2,ready=n===3&&!fail;
      text(c,'저장본',19,57,muted);text(c,'기대 / 복원',109,57,muted);
      vals.forEach((v,i)=>{const y=79+29*i;text(c,'슬롯 '+(i+1),22,y);
        const got=i===1&&!fixed?0:v;text(c,v+' / '+(i<n?got:'…'),125,y,i<n&&got!==v?red:i<n?green:muted);});
      seg(c,194,109,341,109,grid,3);box(c,252,81,8,ready?7:53,ready?green:fail?red:muted);
      if(ready)arrow(c,215,109,340,109,green,3);
      text(c,ready?'병합 가능':fail?'병합 보류':'검사 중',300,158,ready?green:fail?red:muted,13,'center');
      return (fixed?'수정 빌드':'첫 빌드')+'   ·   확인 '+n+' / 3'+(fail?'   ·   슬롯 2의 진행도 7이 0으로 복원':'');
    });

  register('Frame budget',
    '막대 길이는 한 프레임을 준비하는 시간입니다. 60fps의 기한은 약 16.7ms입니다. 12ms 막대가 끝난 뒤 남는 공간과 22ms 막대가 기한을 넘겨 자라는 주황 구간을 비교하세요.',
    '60fps에서 한 프레임의 기한',(c,p)=>{
      const x=82,k=12.5,deadline=1000/60;
      for(const [i,d] of [12,22].entries()){
        const y=71+i*55,t=Math.min(p*24,d);text(c,'장면 '+'AB'[i],12,y+15);box(c,x,y,k*d,20,panel);
        box(c,x,y,Math.min(t,deadline)*k,20,green);
        if(t>deadline)box(c,x+deadline*k,y,(t-deadline)*k,20,orange);
        text(c,d+'ms',x+k*d+4,y+15,muted,11);
      }
      cursor(c,x+deadline*k,51,153);text(c,'16.7ms 기한',x+deadline*k,48,muted,12,'center');
      return 'A 여유 4.7ms   ·   B 초과 5.3ms   ·   가로축은 작업 시간';
    });
  register('CPU-bound vs GPU-bound',
    '파이프라인이 차 있는 동안 CPU와 GPU가 서로 다른 프레임을 동시에 처리합니다. 같은 GPU 작업을 줄여도 CPU가 더 오래 걸리면 프레임 간격은 그대로입니다. 오른쪽에서는 GPU가 병목이라 간격이 줄어듭니다.',
    'GPU의 작업량을 줄이면 프레임 간격이 얼마나 변할까',(c,p)=>{
      const t=ramp(p,.15,.87);
      for(let i=0;i<2;i++){
        const left=15+i*198,cpu=i?8:20,gpu=(i?20:8)*(1-.45*t);
        text(c,i?'GPU 제한 장면':'CPU 제한 장면',left,54,ink,13);
        for(const [r,name,v,col] of [[0,'CPU',cpu,blue],[1,'GPU',gpu,orange]]){
          const y=73+30*r;text(c,name,left,y+13,col,11);track(c,left+35,y,132,15,v/22,col);
        }
        const end=left+35+132*Math.max(cpu,gpu)/22;cursor(c,end,65,128);
        text(c,'간격 '+fmt(Math.max(cpu,gpu))+'ms',left,155,green,14);
      }
      return '막대는 프레임당 작업 시간   ·   점선은 두 작업 중 긴 시간';
    });
  register('Bandwidth-bound / fill-rate-bound',
    '왼쪽은 그릴 표본 수를 고정하고 표본당 텍스처 읽기량을 늘립니다. 오른쪽은 외부 읽기량을 고정한 단순 모형에서 겹친 면을 늘립니다. 꽉 찬 계기의 처리량이 해당 장면을 제한합니다.',
    '메모리 읽기와 픽셀 처리에 각각 한도를 둔 모형',(c,p)=>{
      const n=1+step(p,4);
      for(let i=0;i<2;i++){
        const x=16+i*196; text(c,i?'겹친 면 '+n+'겹':'표본당 읽기 '+n+'묶음',x,55);
        if(i){for(let j=n-1;j>=0;j--){box(c,x+54+j*8,66+j*3,50,26,'#455d61');border(c,x+54+j*8,66+j*3,50,26,orange);}}
        else for(let j=0;j<n;j++){box(c,x+23+j*30,71,23,18,blue);for(let k=1;k<4;k++)seg(c,x+23+j*30+k*5.75,71,x+23+j*30+k*5.75,89,dark,1);}
        for(const [r,label_,u,col] of [[0,'읽기',i?.32:n/4,blue],[1,'픽셀',i?n/4:.32,orange]]){
          const y=117+r*27;text(c,label_,x,y+10,col,11);track(c,x+37,y,126,10,u,col);seg(c,x+163,y-2,x+163,y+12,ink,1);
        }
      }
      return '파랑은 메모리 읽기   ·   주황은 픽셀 처리   ·   흰 눈금은 한도';
    });
  function chair(c,x,y,col){
    box(c,x-6,y-8,3,11,col);box(c,x-5,y,13,3,col);
    box(c,x-5,y+3,2,6,col);box(c,x+5,y+3,2,6,col);
  }
  register('Draw calls',
    '동일한 의자 열 개를 두 줄에 그립니다. 위쪽은 개별 명령이 도착할 때마다 한 개씩 생깁니다. 아래쪽에서는 위치 열 개가 들어 있는 명령 하나로 같은 의자 열 개를 제출합니다.',
    '의자 열 개에 필요한 그리기 명령 수',(c,p)=>{
      const n=Math.floor(ramp(p,.05,.89)*10), submitted=p>=.29;
      for(const [r,name,count,col] of [[0,'개별',n,orange],[1,'묶음',submitted?10:0,green]]){
        const y=74+63*r;text(c,name,13,y+5,col);
        for(let i=0;i<10;i++)chair(c,73+i*29,y,i<count?col:grid);
        text(c,(r?Number(submitted):n)+'회 제출',376,y+27,col,12,'right');
      }
      return '흐린 윤곽은 아직 제출되지 않은 의자';
    });
  register('State changes',
    '재질 색이 다른 불투명 물체 여섯 개를 그립니다. 주황·파랑 경계의 흰 빗금은 현재 재질을 바꾼 순간입니다. 아래줄은 같은 물체를 재질별로 모아서 경계 수가 줄어듭니다.',
    '그리기 순서를 바꾸면 재질 전환은 몇 번일까',(c,p)=>{
      const n=Math.min(6,Math.floor(p*6.99)),counts=[];
      for(const [row,order] of ['ABABAB','AAABBB'].entries()){
        const y=64+58*row;text(c,row?'정렬 후':'원래 순서',13,y+19);
        let count=0; for(let i=0;i<6;i++){const x=93+i*44;
          if(i>=n){border(c,x,y,34,28,grid);continue;}
          tile(c,x,y,34,28,order[i],order[i]==='A'?orange:blue);
          if(i&&order[i]!==order[i-1]){seg(c,x-7,y+25,x-3,y+3,ink,2);count++;}
        }
        counts.push(count);
      }
      return '첫 바인딩 이후 바뀐 횟수   ·   원래 '+counts[0]+'회 / 정렬 후 '+counts[1]+'회';
    });
  function pine(c,x,y,s,col) {
    box(c,x-2*s,y-7*s,4*s,8*s,col);
    poly(c,[[x-8*s,y-5*s],[x,y-22*s],[x+8*s,y-5*s]],col);
  }
  register('Instancing / batching',
    '왼쪽 삼각 나무는 한 번 저장한 공통 메시입니다. 가운데 표의 각 행은 가로 위치와 크기입니다. 행을 읽을 때마다 같은 가지 모양이 해당 위치와 크기로 오른쪽 숲에 그려집니다.',
    '공통 나무 메시 하나와 인스턴스 변환 표',(c,p)=>{
      const rows=[[2,1],[5,1.4],[7,.8],[10,1.2]],n=Math.min(4,Math.floor(p*4.99));
      text(c,'공통 메시',22,57,muted);pine(c,58,128,2,green);arrow(c,89,106,115,106,muted);
      text(c,'위치 / 배율',129,57,muted,12);
      rows.forEach(([pos,s],i)=>{const y=74+i*20;text(c,pos+' / '+s.toFixed(1),139,y,i<n?green:grid,12);});
      seg(c,220,134,384,134,grid,2);text(c,'같은 메시 × '+n,299,57,muted,13,'center');
      rows.slice(0,n).forEach(([pos,s])=>pine(c,211+15*pos,134,s*1.5,green));
      return '인스턴스마다 메시의 정점 좌표를 복사할 필요 없이 변환만 저장';
    });
  register('GPU-driven rendering',
    '위쪽 후보 버퍼의 번호는 지도 속 물체 번호입니다. GPU가 카메라 사각형 안을 판정한 뒤 통과한 번호만 빈칸 없이 출력 버퍼에 씁니다. 카메라가 이동하면 목록과 개수가 달라집니다.',
    '카메라에 보이는 물체만 GPU 버퍼에 모으기',(c,p)=>{
      const pts=[[30,89],[56,123],[79,78],[106,147],[128,103],[156,80],[180,143],[199,102]],x=20+p*97;
      box(c,13,62,196,99,panel);border(c,x,78,80,66,green);
      const visible=[];pts.forEach(([xx,yy],i)=>{const hit=xx>=x&&xx<=x+80&&yy>=78&&yy<=144;
        if(hit)visible.push(i+1);disk(c,xx,yy,7,hit?green:muted);text(c,i+1,xx,yy+4,dark,10,'center');});
      text(c,'카메라 영역',15,54,green);text(c,'GPU 후보 버퍼',224,56,muted,12);
      pts.forEach((_,i)=>tile(c,225+i*20,64,17,20,i+1,visible.includes(i+1)?green:muted,10));
      arrow(c,297,91,297,111,muted);text(c,'가시 목록',224,130,muted,12);
      visible.forEach((v,i)=>tile(c,225+i*27,139,23,20,v,green,12));
      return '사각형 안 '+visible.length+'개   ·   그림에 쓸 번호와 개수를 GPU가 기록';
    });
  register('Indirect draws',
    '왼쪽은 드로가 읽는 인자 버퍼입니다. 보이는 풀이 늘면 GPU가 인스턴스 수 칸을 갱신합니다. 같은 간접 드로 명령으로 오른쪽에 그 수만큼의 풀을 그립니다.',
    '간접 드로가 인스턴스 수를 읽는 위치',(c,p)=>{
      const n=[2,5,3,7][step(p,4)];
      text(c,'인자 버퍼',20,60,blue);
      [['정점 수',3],['인스턴스 수',n],['시작 정점',0]].forEach(([label_,val],i)=>{
        const y=71+i*27;box(c,17,y,138,24,i===1?'#365749':panel);
        text(c,label_,24,y+16,muted,12);text(c,val,144,y+17,i===1?green:ink,14,'right');
      });
      arrow(c,159,110,220,110,green);text(c,'드로',187,96,green,12,'center');
      seg(c,227,141,384,141,grid);
      for(let i=0;i<n;i++){const xx=239+20*i;poly(c,[[xx-5,140],[xx+4,102-(i%3)*8],[xx+6,140]],green);}
      return '고정된 명령 1개   ·   버퍼에서 읽은 인스턴스 '+n+'개';
    });
  function house(c,x,y,s,col){
    box(c,x-9*s,y-12*s,18*s,12*s,col);poly(c,[[x-11*s,y-12*s],[x,y-22*s],[x+11*s,y-12*s]],col);
    box(c,x-2*s,y-7*s,4*s,7*s,dark);
  }
  register('HLOD',
    '카메라가 마을에서 멀어집니다. 가까이서는 건물과 울타리의 개별 경계 상자가 보입니다. 거리 표시가 문턱을 넘으면 마을 전체를 하나의 단순한 실루엣과 상자로 대체합니다.',
    '여러 건물에서 마을 묶음 하나로 바뀌는 거리',(c,p)=>{
      const far=p>=.59,s=1.55-.77*p,x=206,y=139;
      c.save();c.translate(x,y);c.scale(s,s);
      if(far){
        poly(c,[[-81,0],[-81,-11],[-69,-22],[-56,-14],[-47,-14],[-34,-30],[-16,-15],
          [9,-15],[28,-28],[42,-14],[57,-14],[70,-22],[81,-12],[81,0]],green);
        border(c,-83,-32,166,34,green);
      }else{
        [-67,-32,26,68].forEach((xx,i)=>{const size=i===1||i===2?1.26:.95;
          house(c,xx,0,size,blue);border(c,xx-12*size,-23*size,24*size,24*size,grid);});
        for(let i=0;i<3;i++)box(c,-13+i*8,-11,3,11,orange);
        box(c,-14,-7,22,3,orange);border(c,-15,-13,25,15,grid);
      }
      c.restore();text(c,'카메라 거리',14,53,muted,12);track(c,97,44,265,9,p,blue);seg(c,97+.59*265,40,97+.59*265,57,orange,2);
      return far?'원거리 · 마을 프록시 1개 제출':'근거리 · 건물 4개와 울타리 1개 개별 제출';
    });
  register('Impostors',
    '같은 나무를 옆으로 돌아봅니다. 왼쪽은 각 가지의 앞뒤 좌표가 달라 회전하며 서로 가로지릅니다. 오른쪽은 정면 모습을 담은 고정 평면 한 장이라 거의 옆이 되면 폭이 사라집니다.',
    '깊이가 있는 가지와 고정 평면을 옆에서 보기',(c,p)=>{
      const a=p*Math.PI*.49, branches=[[-28,-44,-18],[25,-51,15],[-19,-65,18],[13,-76,-12],[0,-84,0]];
      for(let i=0;i<2;i++){
        const x=104+192*i, y=151;
        text(c,i?'정면 텍스처 한 장':'입체 가지',x,56,muted,13,'center');
        const project=(xx,z)=> x+xx*Math.cos(a)+(i?0:z*Math.sin(a));
        if(i){const bw=81*Math.cos(a);border(c,x-bw/2,61,bw,91,grid);}
        seg(c,x,y,x,83,i?green:blue,i?Math.max(1,5*Math.cos(a)):5);
        const sorted=branches.slice().sort((u,v)=>(u[2]-v[2])*Math.cos(a)-(u[0]-v[0])*Math.sin(a));
        for(const [xx,dy,z] of sorted){
          const ex=project(xx,z),ey=y+dy;
          seg(c,x,y+dy+19,ex,ey,i?green:blue,i?Math.max(1,3*Math.cos(a)):3);
          c.fillStyle=i?green:blue;c.beginPath();c.ellipse(ex,ey,Math.max(.65,9*(i?Math.cos(a):1)),7,0,0,turn);c.fill();
        }
      }
      return '시선 회전 '+Math.round(a*180/Math.PI)+'°   ·   오른쪽은 카메라를 향해 돌리지 않은 평면 예시';
    });
  register('Hierarchical Z-buffer (HZB)',
    '깊이 0은 카메라에 가깝고 1은 멉니다. 8×8 깊이 지도를 2×2칸씩 묶어 가장 먼 값만 남깁니다. 주황 테두리가 덮는 칸이 모두 후보의 가장 앞쪽 깊이 0.7보다 가까우면 벽이 후보를 가렸다고 확정합니다.',
    '깊이 지도에서 후보를 가린 벽 찾기',(c,p)=>{
      const start=step(p,6), x0=start, y0=2;
      const depth=(x,y)=>x<6&&y>=2&&y<6?.2:1,coarse=(x,y)=>Math.max(depth(x*2,y*2),depth(x*2+1,y*2),depth(x*2,y*2+1),depth(x*2+1,y*2+1));
      const summaries=[];
      for(let y=0;y<4;y++)for(let x=0;x<4;x++){
        if(x*2<=x0+1&&x*2+1>=x0&&y*2<=y0+1&&y*2+1>=y0)summaries.push(coarse(x,y));
      }
      for(const [i,n,ox] of [[0,8,37],[1,4,177]]){
        const k=88/n; text(c,i?'4 × 4 최댓값':'8 × 8 원본',ox+44,58,muted,13,'center');
        for(let yy=0;yy<n;yy++)for(let xx=0;xx<n;xx++){
          const d=i?coarse(xx,yy):depth(xx,yy);
          box(c,ox+k*xx,70+k*yy,k-1,k-1,d===1?panel:blue);
        }
        if(i){
          const lo=Math.floor(x0/2),hi=Math.floor((x0+1)/2);
          border(c,ox+lo*k,70+k, (hi-lo+1)*k,k,orange);
        }else border(c,ox+x0*k,70+y0*k,2*k,2*k,orange);
      }
      arrow(c,136,112,165,112,muted);
      const bound=Math.max(...summaries);text(c,'영역 최댓값',285,86,muted,12);text(c,bound.toFixed(1),314,113,ink,20,'center');text(c,bound<.7?'차폐 확정':'후보 유지',281,144,bound<.7?green:orange,13);
      return '벽 0.2는 파랑   ·   배경 1.0은 어둡게   ·   주황은 검사 영역';
    });
  register('Streaming',
    '주황 마름모가 길을 따라 이동합니다. 아래 칸은 구역별 메모리 상태입니다. 다음 구역에 들어가기 전에 파란 로딩 막대를 채우고, 지나온 구역은 참조가 끝나면 비웁니다.',
    '이동 경로와 구역별 메모리 상주 상태',(c,p)=>{
      const pos=.16+3.76*p, chunk=Math.floor(pos);
      for(let i=0;i<5;i++){
        const x=27+70*i;box(c,x,69,65,42,i===chunk?'#305749':panel);
        text(c,'ABCDE'[i],x+33,90,i===chunk?green:muted,13,'center');
        const amount=unit((pos-(i-.8))/.64), live=i>=chunk-1&&amount===1;
        const evicted=i<chunk-1;
        border(c,x,135,65,19,grid);
        if(!evicted)box(c,x+2,137,61*amount,15,live?green:blue);
      }
      diamond(c,27+70*pos,105,6,orange);
      text(c,'이동 경로',17,55,muted,12);text(c,'메모리',17,129,muted,12);
      return '초록은 읽기 완료   ·   파랑은 읽는 중   ·   빈칸은 미상주';
    });
  register('Asset compression (texture, mesh)',
    '왼쪽 열여섯 픽셀을 두 대표색과 픽셀당 1비트 색 번호로 바꾸는 단순 모형입니다. 오른쪽은 압축 데이터에서 다시 읽은 결과입니다. 색 번호를 덜 쓰면 저장량이 줄고 중간색 정보가 사라집니다.',
    '4 × 4 회색 블록을 두 색으로 압축',(c,p)=>{
      const vals=[42,59,80,117,56,76,118,156,82,124,160,185,120,152,190,212],n=Math.min(16,Math.floor(p*16.99));
      const color=v=>'rgb('+[v,v,v].join(',')+')';
      ['원본 16바이트','대표색 + 색 번호','복원 블록'].forEach((v,i)=>text(c,v,[66,203,336][i],56,muted,12,'center'));
      for(let i=0;i<16;i++){const x=i%4,y=Math.floor(i/4),v=vals[i],bit=+(v>=127);
        box(c,26+19*x,72+19*y,18,18,color(v));
        box(c,298+19*x,72+19*y,18,18,i<n?color(bit?182:68):panel);
        const bx=158+x*22,by=90+y*15;
        if(i<n)text(c,bit,bx+9,by+10,bit?ink:blue,11,'center');
      }
      box(c,162,65,34,18,color(68));text(c,'68',179,78,ink,11,'center');
      tile(c,205,65,34,18,'182',color(182),11);
      return '대표색 2바이트 + 색 번호 16비트 = 4바이트   ·   설명용 형식';
    });
  register('Shader precompilation / pipeline cache',
    '세로 막대 높이는 같은 장면에서 각 프레임이 걸린 시간입니다. 새 효과를 처음 그리는 4번 프레임에 주황 막대만 솟습니다. 초록 쪽은 시작 전 별도의 준비 구간에 같은 컴파일 비용을 지불합니다.',
    '효과 첫 등장 때 생기는 프레임 시간의 봉우리',(c,p)=>{
      const cold=[6,7,6,23,7,6,7],warm=[6,7,6,7,7,6,7],t=ramp(p,.22,.90)*7;
      text(c,'시작 전 준비',17,64,green,12);
      track(c,19,77,65,10,ramp(p,0,.22),green);text(c,'16ms',50,108,green,12,'center');
      seg(c,105,43,105,160,grid,1);seg(c,124,145,379,145,grid);
      cold.forEach((d,i)=>{const q=unit(t-i),x=132+i*36;
        box(c,x,145-d*3.55*q,10,d*3.55*q,orange);box(c,x+12,145-warm[i]*3.55*q,10,warm[i]*3.55*q,green);
        text(c,i+1,x+11,161,muted,11,'center');});
      text(c,'첫 사용',251,52,orange,12,'center');
      return '주황은 첫 사용 준비   ·   초록은 사전 준비   ·   가로축은 프레임';
    });
  register('Shader permutations',
    '스위치 하나마다 꺼짐과 켜짐으로 컴파일 후보가 갈라집니다. 안개, 그림자, 반사를 차례로 추가해 나뭇가지 끝의 조합 수가 2, 4, 8로 늘어나는지 세어 보세요.',
    '독립적인 기능 스위치가 늘 때 생기는 셰이더 버전',(c,p)=>{
      const depth=1+step(p,3),xs=[33,126,231,333],top=61,bottom=159;
      const yy=(level,i)=>top+(i+.5)*(bottom-top)/2**level;
      text(c,'기본',xs[0],52,muted,11,'center');
      for(let d=1;d<=depth;d++){
        text(c,['안개','그림자','반사'][d-1],xs[d],52,ink,13,'center');
        for(let j=0;j<2**d;j++){
          const col=j%2?green:blue;
          seg(c,xs[d-1],yy(d-1,j>>1),xs[d],yy(d,j),col,1.6,j%2?[]:[3,2]);disk(c,xs[d],yy(d,j),3,col);
          if(d===depth)text(c,j.toString(2).padStart(d,'0'),xs[d]+8,yy(d,j)+4,muted,10);
        }
      }
      return '점선 0은 꺼짐   ·   실선 1은 켜짐   ·   최대 '+2**depth+'가지 조합';
    });
  register('Register pressure / occupancy',
    '격자 한 칸을 레지스터 한 단위로 잡은 모형입니다. 실행 묶음 한 개가 차지하는 칸을 늘리면 한정된 32칸에 함께 들어갈 수 있는 묶음이 줄어듭니다. 오른쪽은 최대 8묶음 중 상주한 비율입니다.',
    '레지스터 32칸에 함께 상주할 수 있는 실행 묶음',(c,p)=>{
      const demand=[4,6,8,12][step(p,4)],maxGroups=8,groups=Math.min(maxGroups,Math.floor(32/demand));
      const cols=[green,blue,orange,violet];
      for(let k=0;k<32;k++){const g=Math.floor(k/demand),x=21+k%8*23,y=69+Math.floor(k/8)*22;
        if(g<groups){box(c,x,y,20,18,cols[g%4]);text(c,g+1,x+10,y+13,dark,10,'center');}else border(c,x,y,20,18,grid);}
      text(c,'레지스터 파일',21,56,muted,12);text(c,'상주 한도 8묶음',237,56,muted,12);
      for(let i=0;i<8;i++)box(c,239+(i%4)*30,75+Math.floor(i/4)*29,24,19,i<groups?cols[i%4]:grid);
      text(c,groups+' / '+maxGroups+' 상주',239,155,green,15);
      return '묶음당 '+demand+'칸 사용   ·   남은 '+(32-demand*groups)+'칸   ·   다른 자원 제한은 생략';
    });
  register('Async compute',
    '회색 윤곽은 두 큐에 예약된 실행 구간입니다. 그래픽의 그림자와 컴퓨트의 안개 계산은 독립이라 함께 진행합니다. 합성은 두 결과가 모두 준비되는 주황 세로선 뒤에 시작합니다.',
    '독립된 두 큐의 실행과 합성 전 대기',(c,p)=>{
      const t=p*10, x=v=>79+29*v;
      for(const [r,name] of ['그래픽','컴퓨트'].entries()){const y=73+53*r;text(c,name,12,y+15);seg(c,x(0),y+10,x(10),y+10,grid);}
      for(const [r,a,b,name,col] of [[0,0,4,'그림자',blue],[1,1,6,'안개',green],[0,6,9,'합성',orange]]){
        const y=70+r*53;box(c,x(a),y,(b-a)*29,25,panel);border(c,x(a),y,(b-a)*29,25,grid);
        box(c,x(a),y,(b-a)*29*ramp(t,a,b),25,col);
        text(c,name,x((a+b)/2),y+17,t>=(a+b)/2?dark:ink,12,'center');
      }
      seg(c,x(6),58,x(6),152,orange,1,[3,3]);cursor(c,x(t),49,159);
      return '그림자 0~4ms   ·   안개 1~6ms   ·   합성 6~9ms';
    });
  register('Time slicing / amortization',
    '막대 높이는 프레임마다 갱신한 NPC 수입니다. 위쪽은 100명을 한 번에 처리하고, 아래쪽은 20명씩 다섯 번에 나눕니다. 마지막 NPC의 결과가 준비되는 시점도 비교하세요.',
    'NPC 100명의 경로 갱신을 다섯 프레임에 걸쳐 나누기',(c,p)=>{
      const t=p*5;
      for(const [r,name,col] of [[0,'일괄',orange],[1,'분할',green]]){
        const y=97+r*65;text(c,name,14,y-10,col);seg(c,73,y,377,y,grid);
        for(let k=0;k<5;k++){const x=84+k*58,n=r?20:k===0?100:0,done=n*unit(t-k);
          const h=done*.39;box(c,x,y-h,32,h,col);
          if(done>0)text(c,Math.round(done),x+16,y-h-4,col,11,'center');
        }
      }
      return '가로축은 프레임 1~5   ·   완료한 NPC '+Math.floor(100*unit(t))+'명 / '+Math.floor(20*t)+'명';
    });
  register('Job system / multithreading',
    '세 작업자가 서로 다른 NPC의 자세를 계산합니다. 같은 색의 막대가 작업자별로 나뉘어 자랍니다. 오른쪽 합류선은 여섯 자세가 모두 끝난 시각이고, 그다음에만 주황색 그리기가 시작됩니다.',
    '여러 스레드의 자세 계산과 마지막 합류',(c,p)=>{
      const jobs=[[[0,2,'A'],[2,5,'D']],[[0,3,'B'],[3,7,'E']],[[0,1.5,'C'],[1.5,4.5,'F']]],x=t=>77+t*32,t=p*9.4;
      jobs.forEach((row,i)=>{
        const y=62+35*i;text(c,'작업자 '+(i+1),13,y+14,muted,12);
        row.forEach(([a,b,name])=>{const width=x(b)-x(a)-2;box(c,x(a),y,width,19,panel);
          box(c,x(a),y,width*ramp(t,a,b),19,blue);
          text(c,name,(x(a)+x(b))/2,y+14,t>=(a+b)/2?dark:muted,11,'center');});
        const end=row[row.length-1][1];seg(c,x(end),y+10,x(7),y+10,grid,1,[3,3]);
      });
      seg(c,x(7),55,x(7),152,green,2);text(c,'합류',x(7),49,green,12,'center');
      if(t>7){box(c,x(7),98,66*ramp(t,7,9),22,orange);text(c,'그리기',x(7)+4,91,orange,11);}
      return '완료된 자세 '+jobs.flat().filter(j=>t>=j[1]).length+' / 6   ·   가로축은 실행 시간';
    });
  register('Data-oriented design / cache locality',
    '같은 네 개의 위치를 순서대로 읽습니다. 한 번에 4칸이 한 캐시 라인으로 들어옵니다. 주황 테두리가 읽은 라인이고 초록은 쓴 위치입니다. 아래처럼 위치를 모으면 첫 라인을 세 번 더 재사용합니다.',
    '위치 네 개를 읽는 동안 불러온 캐시 라인 수',(c,p)=>{
      const n=Math.min(4,Math.floor(p*4.99));
      for(let row=0;row<2;row++){
        const y=70+64*row;text(c,row?'위치 배열':'개체 배열',10,y+14,muted,11);
        for(let i=0;i<16;i++){const x=78+i*19,position=row?i<4:i%4===0,idx=row?i:i/4,used=position&&idx<n;
          box(c,x,y,17,20,used?green:position?blue:panel);
          if(position)text(c,'위',x+8.5,y+14,dark,10,'center');
        }
        for(let j=0;j<4;j++)border(c,77+j*76,y-3,75,26,j<(row?Number(n>0):n)?orange:grid);
      }
      return '위치 '+n+'개를 읽음   ·   불러온 라인  위 '+n+'개 / 아래 '+Number(n>0)+'개';
    });
  register('Memory pools / allocation-free frames',
    '원은 화면에 남아 있는 입자, 아래 칸은 미리 확보한 메모리 슬롯입니다. 입자가 사라지면 같은 번호의 슬롯이 비고 다음 폭발에서 재사용됩니다. 슬롯이 몇 번 쓰였는지 아래 횟수로 확인하세요.',
    '입자 수명과 네 슬롯의 대여·반납',(c,p)=>{
      const events=[[.03,0,.3],[.07,1,.36],[.14,2,.4],[.21,3,.46],[.54,0,.84],[.59,1,.91],[.63,2,.98],[.72,3,.99]];
      const palette=[green,orange,blue,violet];
      for(const [s,id,end] of events)if(p>=s&&p<end){
        const q=ramp(p,s,end),angle=[-2.5,-1.85,-1.15,-.6][id],ox=s>.5?276:112;
        const x=ox+65*Math.cos(angle)*q,y=112+50*Math.sin(angle)*q+26*q*q;
        ring(c,x,y,8-3*q,palette[id],2);text(c,id+1,x,y-10,palette[id],10,'center');
      }
      text(c,'풀 슬롯',12,150,muted,12);for(let i=0;i<4;i++){
        const active=events.some(([s,id,e])=>id===i&&p>=s&&p<e),used=events.filter(([s,id])=>id===i&&p>=s).length,x=78+76*i;
        if(active)tile(c,x,131,61,23,'사용 '+(i+1),palette[i],11);
        else{border(c,x,131,61,23,grid);text(c,'빈 '+(i+1),x+30,147,muted,11,'center');}
        text(c,used+'회 대여',x+30,170,muted,11,'center');
      }
      return '같은 번호가 다시 사용돼도 확보한 메모리 슬롯 수는 4개';
    });
  register('Profiling / GPU timers',
    'CPU의 명령 제출과 GPU의 실제 실행을 같은 시간축에 놓았습니다. GPU가 패스 앞뒤의 타임스탬프를 기록한 뒤 두 시각을 빼 보세요. CPU 제출 완료 시각만으로는 GPU 구간 길이를 알 수 없습니다.',
    'CPU의 제출 시간과 GPU의 타임스탬프',(c,p)=>{
      const t=p*14,x=v=>82+21*v;
      for(const [r,name,a,b,col] of [[0,'CPU 제출',0,2,blue],[1,'GPU 실행',3,11,green]]){
        const y=70+r*60;text(c,name,12,y+16,col,12);seg(c,x(0),y+10,x(14),y+10,grid);
        box(c,x(a),y,(b-a)*21,19,panel);box(c,x(a),y,(b-a)*21*ramp(t,a,b),19,col);
        if(r)for(const val of [a,b])if(t>=val){diamond(c,x(val),y+9,6,orange);text(c,val+'ms',x(val),y-7,orange,12,'center');}
      }
      cursor(c,x(t),51,159);
      return t>=11?'GPU 구간 11 − 3 = 8ms   ·   CPU 제출 2ms':'주황 마름모는 GPU가 기록을 남긴 시각';
    });
  register('Overdraw',
    '벽 앞에 반투명 연기층을 하나씩 겹칩니다. 왼쪽 흰 사각형 안이 관찰할 표본입니다. 오른쪽은 같은 표본의 처리 횟수를 색으로 그린 지도입니다. 연기가 모두 겹친 곳에서는 벽까지 네 번 처리합니다.',
    '연기층의 겹침과 화면 표본당 처리 횟수',(c,p)=>{
      const circles=[[.41,.52,.30],[.66,.51,.28],[.55,.32,.28]],n=Math.min(3,Math.floor(p*3.99)),colors=['#33504e','#669178','#c6c582','#ffad79'];
      const count=(u,v)=>1+circles.slice(0,n).filter(([x,y,r])=>(u-x)**2+(v-y)**2<r*r).length;
      const size=86, top=69;
      for(let side=0;side<2;side++){
        const x=54+198*side;text(c,side?'처리 횟수':'벽과 연기',x+43,56,muted,13,'center');
        box(c,x,top,size,size,colors[0]);
        if(side){
          for(let j=0;j<20;j++)for(let i=0;i<20;i++)box(c,x+i*size/20,top+j*size/20,size/20+.2,size/20+.2,colors[count((i+.5)/20,(j+.5)/20)-1]);
        }else circles.slice(0,n).forEach(([u,v,r])=>disk(c,x+u*size,top+v*size,r*size,'#dbe8d47a'));
        border(c,x+.525*size-4,top+.475*size-4,8,8,ink);
      }
      return '벽 1회 + 관찰 표본 위 연기 '+(count(.525,.475)-1)+'겹   ·   총 처리 '+count(.525,.475)+'회';
    });
  register('Thermal throttling',
    '같은 작업을 계속 돌리는 가상 기기입니다. 세 줄의 세로축은 각각 온도, 클럭, 프레임 시간입니다. 온도 제한에 닿은 뒤 클럭을 낮추면 같은 일을 끝내는 시간이 늘어나는 구간을 보세요.',
    '온도 제한을 만났을 때 같은 프레임의 처리 시간',(c,p)=>{
      const cut=.57,temperature=t=>t<cut?45+35*t/cut:80-3*ramp(t,cut,.89),freq=t=>2.4-.8*ramp(t,cut,.75);
      const rows=[
        ['온도',temperature,42,83,orange,'°C'],['클럭',freq,1.45,2.5,blue,'GHz'],
        ['시간',t=>24/freq(t),8,16,green,'ms']
      ];
      rows.forEach(([name,fn,min,max,col,suffix],i)=>{
        const y=79+i*39,x=t=>75+251*t,point=t=>[x(t),y-(fn(t)-min)/(max-min)*24];
        text(c,name,14,y-3,col);seg(c,x(0),y,x(1),y,grid,1);
        curve(c,point,p,col,2.5);disk(c,...point(p),3,col);
        text(c,fmt(fn(p))+suffix,388,y-3,col,12,'right');
      });
      cursor(c,75+251*cut,49,157);text(c,'80°C 제한',75+251*cut,47,muted,11,'center');
      return '가로축은 연속 실행 시간   ·   수치는 온도 제어를 설명하는 예시';
    });
})();
