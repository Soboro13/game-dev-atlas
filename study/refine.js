// 비교에 필요한 값과 장면을 같은 진행 위치에서 재현한다.
(()=>{
  'use strict';
  const paper='#edf4f4',lime='#b4f05a',gold='#ffc94a',cyan='#87deed',pink='#ff889b',mid='#9bafb9',panel='#21373e',dark='#10191d';
  const {sin,cos,PI}=Math,cycle=p=>.5-.5*cos(2*PI*p);
  function scene(key,pose,note,draw){
    const [ch,no]=key.split('-'),{en}=catalog[ch-1].items[no-1];
    compareStill.set(en,pose);motionNotes.set(en,note);
    motions.set(en,(c,w,h,p)=>{
      const k=Math.min(w/415,h/213);
      c.save();c.translate((w-415*k)/2,(h-213*k)/2);c.scale(k,k);
      const text=(s,x,y,color=paper,size=15,align='left')=>{
        c.textAlign=align;c.textBaseline='middle';c.font='600 '+size+'px "Malgun Gothic",sans-serif';c.fillStyle=color;c.fillText(s,x,y);
      };
      const box=(x,y,a,b,color)=>{c.fillStyle=color;c.fillRect(x,y,a,b)};
      const line=(x,y,X,Y,color=mid,t=2)=>{c.strokeStyle=color;c.lineWidth=t;c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.stroke()};
      const dot=(x,y,r,color)=>{c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,2*PI);c.fill()};
      draw({c,p,text,box,line,dot});c.restore();
    });
  }
  scene('9-12',.35,'노란 광원이 좌우로 움직입니다. 화살표는 픽셀마다 다르게 읽은 법선입니다. 빛을 향하는 쪽이 밝아져도 실제 표면의 윤곽은 평평합니다.',({p,text,box,line,dot})=>{
    const x=55+305*cycle(p);
    text('노멀 맵  ·  빛을 향한 면 찾기',14,17);
    dot(x,49,10,gold);line(x,49,207,130,gold,1);
    for(let i=0;i<16;i++){
      const X=27+24*i,a=sin((i+.5)*PI/4)*.95,L=Math.atan2(x-X,81),v=Math.max(0,cos(L-a));
      box(X-12,130,24,41,'hsl(189 42% '+(18+v*60)+'%)');
      const A=X+24*sin(a),B=129-24*cos(a);
      line(X,129,A,B,cyan);
      for(const b of [a-.48,a+.48])line(A,B,A-7*sin(b),B+7*cos(b),cyan);
    }
    line(15,130,399,130,paper);text('법선 방향은 다름',15,192,cyan);text('윤곽은 직선',393,192,paper,15,'right');
  });
  scene('9-13',.76,'시선이 표면에 들어오는 곳은 같습니다. 점선은 평면에서 바로 읽는 위치, 노란 점은 시선을 따라가며 높이장과 처음 만난 곳입니다. 두 위치가 벌어져도 실제 윤곽은 바뀌지 않습니다.',({p,text,box,line,dot,c})=>{
    const slope=1.32*cos(PI*p),X=y=>207+(y-82)*slope,H=x=>126+21*sin(x*.042);
    let y=82;while(y<H(X(y)))y+=.25;
    text('시차 차폐 매핑  ·  높이장 단면',15,17);
    for(let x=15;x<400;x++)box(x,H(x),1,169-H(x),panel);
    line(15,82,400,82,cyan);text('표면',15,67,cyan,14);
    c.setLineDash([4,3]);line(207,82,207,172,mid);c.setLineDash([]);
    line(X(40),40,X(y),y,gold);dot(X(40),40,6,paper);text('시점',X(40)+12,40,paper,13);
    dot(207,82,4,cyan);dot(X(y),y,6,gold);line(X(y),y,X(y),172,gold,1);
    line(X(y),172,207,172,gold,3);text('평면 기준',15,194,cyan);text('처음 만난 무늬 위치',399,194,gold,15,'right');
  });
  scene('9-14',.92,'한 면을 작은 삼각형으로 나눈 다음 높이값에 맞춰 정점을 옮깁니다. 점선으로 남긴 원래 모서리와 실제 윗변을 비교하세요. 분할만으로는 돌출되지 않습니다.',({p,c,text,line,dot})=>{
    const n=p<.15?1:p<.32?4:16,m=Math.min(1,Math.max(0,(p-.42)*2));
    text('테셀레이션  →  변위',14,18);text(n*2+'개 삼각형',400,18,cyan,14,'right');
    c.setLineDash([5,5]);line(14,110,400,110,mid);c.setLineDash([]);
    let prev;
    for(let i=0;i<=n;i++){
      const x=20+i*374/n,y=110-56*m*sin(PI*i/n)**2*(.7+.3*cos(6*PI*i/n));
      if(i){line(prev[0],175,x,175,mid);line(prev[0],175,x,y,mid,1);line(...prev,x,y,lime,3)}
      line(x,y,x,175,cyan,1);dot(x,y,3,lime);prev=[x,y];
    }
    text(m?'높이값으로 정점 이동  ·  윤곽 변화':'면 분할  ·  윤곽 유지',15,195,m?lime:cyan);
  });
  for(const [key,mode,note] of [
    ['10-1',0,'위는 전체 장면이고 하늘색 테두리 안만 카메라에 찍힙니다. 아래는 같은 수면의 반사 결과입니다. 화면 안에서 찾을 수 없는 간판은 현재 프레임의 SSR만으로 복원할 수 없습니다.'],
    ['10-2',1,'위쪽은 광선 경로를 옆에서 본 단면입니다. 카메라에 직접 안 보이는 간판도 광선 추적 대상에 포함되어 있으면 수면에서 반사된 광선이 간판에 닿습니다.'],
    ['10-6',2,'현재 화면에서 먼저 간판을 찾습니다. 실패하면 이 예시에서는 미리 저장한 프로브로 전환합니다. 프로브에는 과거의 파란 간판이 찍혀 있어 색과 위치가 현재 장면과 다릅니다.']
  ])scene(key,.5,note,({p,text,line,box,dot,c})=>{
    const x=189+153*cycle(p),outside=x>273;
    const sign=(X,y,col)=>{box(X-16,y-10,32,20,col);box(X-10,y-4,20,3,dark);box(X-10,y+2,11,3,dark)};
    text('카메라에 보이는 범위',19,17,cyan,14);text('화면 밖',341,17,mid,14,'center');
    box(15,32,385,80,panel);c.strokeStyle=cyan;c.lineWidth=2;c.strokeRect(15,32,259,80);
    box(x-2,60,4,51,mid);sign(x,57,gold);
    const hit=(x+50)/2;line(15,111,400,111,cyan);
    if(mode===1){line(50,57,hit,111,lime);line(hit,111,x,57,lime);dot(hit,111,4,lime);dot(50,57,5,paper);text('시점',28,81,paper,12)}
    box(15,118,385,55,'#18313e');text('수면 반사',25,144,cyan,14);
    if(outside&&mode===0){c.setLineDash([3,3]);c.strokeStyle=mid;c.strokeRect(hit-17,134,34,21);text('정보 없음',hit+28,145,pink,13)}
    else sign(mode===2&&outside?161:hit,145,mode===2&&outside?cyan:gold);
    text(mode===1?'광선 추적  ·  장면에서 교점 확인':!outside?'화면 공간  ·  현재 화면에서 찾음':mode===0?'화면 공간  ·  반사 누락':'프로브 대체  ·  저장된 간판',17,193,outside&&mode===0?pink:lime);
  });

  scene('19-6',.6,'두 경우 모두 방어자는 8F가 지나야 행동할 수 있습니다. 공격자가 먼저 움직이면 양수, 방어자가 먼저 움직이면 음수입니다. 초록 칸은 다시 행동할 수 있는 시간입니다.',({p,text,box,line})=>{
    const f=Math.min(12,Math.floor(p*14));
    text('접촉 후  '+f+'F',15,15);text('행동 가능',398,15,lime,14,'right');
    for(const [i,t] of [5,10].entries()){
      const y=45+84*i;
      text((i?'B   8 − 10 = −2F':'A   8 − 5 = +3F'),15,y,i?pink:cyan);
      for(const [j,end] of [t,8].entries()){
        const Y=y+23+24*j;
        text((j?'방어 ':'공격 ')+end+'F',15,Y,mid,13);
        for(let k=0;k<12;k++)box(93+k*25,Y-8,23,17,k<end?panel:lime);
      }
      line(92+f*25,y+10,92+f*25,y+60,gold,3);
    }
  });
  // 두 점수는 행을 고른 사람, 열을 고른 사람 순이다.
  function matrix(key,rows,cols,values,order,captions,note){
    scene(key,.34,note,({p,text,box})=>{
      const step=Math.min(order.length-1,Math.floor(p*order.length)),active=order[step],single=typeof values[0]==='number';
      text(single?'내 점수':'내 점수, 상대 점수',14,20,mid,14);
      for(let i=0;i<2;i++){
        text('상대 · '+cols[i],190+i*138,47,i===active%2?gold:mid,14,'center');
        text('나 · '+rows[i],14,85+i*50,i===Math.floor(active/2)?lime:mid,14);
      }
      values.forEach((v,i)=>{
        const x=125+i%2*138,y=62+Math.floor(i/2)*50;
        box(x,y,131,46,i===active?lime:panel);
        text(single?String(v):v.join(' , '),x+65,y+23,i===active?dark:paper,19,'center');
      });
      text(captions[step],207,187,gold,15,'center');
    });
  }
  matrix('26-5',['숲','강'],['숲','강'],[[2,2],[4,4],[4,4],[2,2]],[0,2,3,1],
    ['숲에서 나누면 두 개씩','나만 강으로 가면 네 개씩','강에서 나누면 두 개씩','나만 숲으로 가면 네 개씩'],
    '내가 고른 행과 상대가 고른 열이 만나는 칸을 보세요. 각 장소의 열매 네 개를 한곳에서 나눌 때와 다른 곳에서 각각 가질 때를 비교합니다.');
  matrix('26-6',['A','B'],['북쪽','남쪽'],[5,4,3,2],[2,0,3,1],
    ['상대가 북쪽일 때 B는 3점','북쪽에서 A가 2점 유리','상대가 남쪽일 때 B는 2점','남쪽에서도 A가 2점 유리'],
    '한 열 안에서 두 행의 내 점수를 비교하세요. 상대의 선택이 달라져도 A가 항상 B보다 2점 높습니다.');
  matrix('26-8',['우산','모자'],['흐림','맑음'],[5,1,2,4],[0,3],
    ['흐림에는 우산이 3점 유리','맑음에는 모자가 3점 유리'],
    '상대가 날씨를 정하면 그 열에서 더 높은 점수를 고릅니다. 어느 열을 보느냐에 따라 최선의 선택이 바뀝니다.');
  matrix('26-9',['동쪽','서쪽'],['동쪽','서쪽'],[[3,3],[0,0],[0,0],[3,3]],[0,2,0,1,0],
    ['둘 다 동쪽에서 시작','나만 서쪽으로 바꾸면 3 → 0','다시 둘 다 동쪽','상대만 서쪽으로 바꿔도 3 → 0','혼자 바꿔서 얻는 이득이 없음'],
    '둘 다 동쪽을 고른 상태에서 한 명씩만 움직여 보세요. 두 사람 모두 혼자 바꿔 이득을 볼 수 없습니다. 둘 다 서쪽인 조합도 같은 이유로 균형입니다.');
  matrix('26-12',['물 주기','휴식'],['물 주기','휴식'],[[3,3],[0,5],[5,0],[1,1]],[0,2,1,3],
    ['함께 물을 주면 각자 3점','나만 쉬면 5점, 상대는 0점','상대만 쉬면 5점, 나는 0점','둘 다 쉬면 각자 1점'],
    '어느 열에서나 내 점수는 쉬는 쪽이 높습니다. 상대도 같은 이유로 쉬면 합계가 6점에서 2점으로 줄어듭니다.');
})();
