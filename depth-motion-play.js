/* Seekable illustrations for the four remaining terms in categories 1–4. */
(() => {
  const ink = '#edf4ec', quiet = '#a1b8b6', grid = '#365457', panel = '#213a40';
  const mint = '#b5e6ac', gold = '#ffd08d', blue = '#8ed3e8', pink = '#ffa69d';
  const lerp = (a,b,t) => a+(b-a)*t;
  const between = (t,a,b) => Math.max(0,Math.min(1,(t-a)/(b-a)));
  function rect(c,x,y,w,h,color) { c.fillStyle=color; c.fillRect(x,y,w,h); }
  function words(c,str,x,y,color=quiet,size=12) { label(c,str,x,y,color,size); }
  function frame(c,x,y,w,h,color=grid) { c.strokeStyle=color; c.lineWidth=1.5; c.strokeRect(x,y,w,h); }
  function drawing(term, caption, render) {
    demonstrate(term,caption,(c,w,h,p) => {
      const s=Math.min((w-8)/380,(h-6)/187);
      c.save(); c.translate((w-380*s)/2,(h-187*s)/2); c.scale(s,s);
      render(c,p); c.restore();
    });
  }
  drawing('Corner correction','같은 폭만큼 천장 끝에 걸치는 점프다. 왼쪽은 머리가 닿는 순간 떨어지고, 오른쪽은 빈 곳까지 살짝 옮긴 뒤 더 올라간다. 점선은 보정 전 몸의 오른쪽 끝이다.',(c,p) => {
    words(c,'머리가 천장 끝에 걸렸을 때',5,17,ink,15);
    for (let pass=0; pass<2; pass++) {
      c.save(); c.translate(5+pass*188,26);
      rect(c,0,0,182,130,panel);
      for(let x=12;x<182;x+=13) line(c,[[x,0],[x,129]],'#2d454a',1);
      for(let y=13;y<130;y+=13) line(c,[[0,y],[182,y]],'#2d454a',1);
      rect(c,86,0,96,42,'#496568'); rect(c,86,39,96,3,gold);
      rect(c,0,114,182,16,'#415c58'); rect(c,0,114,182,2,mint);
      const contact=.36, lift=p<contact?between(p,0,contact):1;
      const after=between(p,contact,1), shift=pass?between(p,contact,.49)*7:0;
      const x=73-shift;
      let top=lerp(96,42,1-(1-lift)**1.6);
      if(p>=contact) top=pass?42-30*Math.sin(between(p,.48,.84)*Math.PI/2)+84*between(p,.84,1)**2:42+54*after**2;
      line(c,[[91,45],[91,111]],quiet,1,[3,3]);
      rect(c,x,top,18,18,pass?mint:blue);rect(c,x+3,top+4,3,3,panel);
      if(p>=contact&&p<.78){
        if(pass){
          line(c,[[90,55],[81,55],[84,52]],gold,2);
          words(c,'빈 쪽으로',108,62,gold,11);
        } else {line(c,[[88,38],[93,46]],pink,2);line(c,[[93,38],[88,46]],pink,2);}
      }
      words(c,pass?'빈 위치를 찾아 보정':'보정 없이 충돌',5,151,pass?mint:blue,13);
      c.restore();
    }
  });

  function walk(points,t) {
    const lengths=points.slice(1).map(([x,y],i)=>Math.hypot(x-points[i][0],y-points[i][1]));
    let d=t*lengths.reduce((sum,n)=>sum+n,0);
    for(let j=0;j<lengths.length;j++){
      if(d<=lengths[j]||j===lengths.length-1){
        const f=Math.min(1,d/lengths[j]);return [lerp(points[j][0],points[j+1][0],f),lerp(points[j][1],points[j+1][1],f)];
      }
      d-=lengths[j];
    }
  }
  drawing('Meaningful choice','열쇠 하나로 의무실과 지름길 중 한 곳만 연다. 민트색 선은 문을 연 뒤 실제로 이동할 경로다. 의무실을 고르면 체력이 차지만 우회해야 하고, 지름길을 고르면 체력이 낮은 채 먼저 출구에 닿는다.',(c,p)=>{
    words(c,'열쇠 하나로 어느 문을 열까?',5,17,ink,15);
    for(let side=0;side<2;side++){
      c.save();c.translate(5+side*188,25);rect(c,0,0,182,130,panel);
      const upper=[[13,70],[41,70],[41,37],[135,37],[135,70],[165,70]];
      const direct=[[13,70],[165,70]],chosen=side?direct:upper;
      line(c,upper,'#526d70',10);line(c,direct,'#526d70',10);
      const unlock=p>=.2;
      if(unlock)line(c,chosen,mint,3);
      for(const [dx,dy,selected] of [[41,49,!side],[83,70,side]]){
        if(unlock&&selected){line(c,[[dx-2,dy-7],[dx+7,dy-12]],gold,3);}
        else {rect(c,dx-4,dy-7,8,14,gold);rect(c,dx-1,dy-2,2,5,panel);}
      }
      rect(c,86,32,13,11,'#27544f');rect(c,91,33,3,9,mint);rect(c,88,36,9,3,mint);
      frame(c,159,63,12,14,ink);
      const travel=between(p,.21,side?.70:.97),[x,y]=walk(chosen,travel);
      dot(c,x,y,5,blue);
      words(c,'의무실',55,24,quiet,11);words(c,'출구',148,91,quiet,11);
      const hearts=!side&&travel>.48?3:1;
      words(c,'체력',7,116,quiet,11);
      for(let h=0;h<3;h++){rect(c,34+h*12,106,9,9,h<hearts?pink:grid);}
      words(c,unlock?'남은 열쇠 0':'남은 열쇠 1',82,116,gold,12);
      words(c,side?'지름길 · 먼저 도착':'의무실 · 체력 회복',3,151,side?blue:mint,13);
      c.restore();
    }
  });

  function star(c,x,y,filled,color) {
    c.beginPath();
    for(let i=0;i<10;i++){const a=i*Math.PI/5-Math.PI/2,r=i%2?4.5:10;
      const px=x+r*Math.cos(a),py=y+r*Math.sin(a);if(i)c.lineTo(px,py);else c.moveTo(px,py);}
    c.closePath();c.lineWidth=1.6;c.strokeStyle=color;if(filled){c.fillStyle=color;c.fill();}c.stroke();
  }
  drawing('Optimistic UI','하늘과 숲을 차례로 즐겨찾기에 추가한다. 하늘 요청이 늦게 실패하고 숲 요청은 먼저 성공한다. 실패 직후 위쪽 화면에서 하늘 별만 비고 확인된 숲 별은 남는지 본다.',(c,p)=>{
    words(c,'저장 응답이 입력과 다른 순서로 올 때',5,17,ink,15);
    const first=p>=.15,second=p>=.34,confirmed=p>=.60,failed=p>=.81;
    for(let row=0;row<2;row++){
      const y=30+row*48;rect(c,5,y,370,41,panel);words(c,row?'서버 확정':'화면 표시',14,y+25,row?blue:mint,13);
      for(let i=0;i<2;i++){
        const x=100+i*136;frame(c,x,y+5,119,30,grid);
        const on=row?(i===1&&confirmed):(i?second:first&&!failed);
        star(c,x+17,y+20,on,on?(row?blue:gold):quiet);words(c,i?'숲':'하늘',x+35,y+24,on?ink:quiet,13);
      }
    }
    const events=[[.15,'하늘 요청'],[.34,'숲 요청'],[.60,'숲 확정'],[.81,'하늘 실패']];
    const left=12,right=369,where=t=>lerp(left,right,t);
    line(c,[[left,151],[right,151]],grid,3);line(c,[[left,151],[where(p),151]],mint,3);
    for(const [t,txt] of events){const color=t===.81?pink:t===.60?blue:gold;
      dot(c,where(t),151,p>=t?4.7:3,p>=t?color:grid);words(c,txt,where(t)-24,173,p>=t?color:quiet,11);}
  });

  drawing('Progressive disclosure','공격력과 강화 비용은 접힌 화면에서도 읽힌다. 계산 내역을 펼치면 기본 공격력과 속성 보너스가 새로 보이고, 아래 버튼은 늘어난 높이만큼 밀려난다.',(c,p)=>{
    words(c,'처음 보이는 정보와 펼쳐 보는 계산식',5,17,ink,15);
    const t=between(p,.27,.70),open=t*t*(3-2*t),height=44*open;
    rect(c,18,25,344,155,panel);
    words(c,'강철검 강화',31,46,ink,14);words(c,'공격력 32 → 40',31,68,mint,14);words(c,'비용 100 G',250,67,gold,13);
    line(c,[[30,78],[347,78]],grid,1);words(c,'계산 내역',48,94,ink,12);
    c.save();c.translate(36,89);c.rotate(open*Math.PI/2);line(c,[[-2,-4],[2,0],[-2,4]],blue,2);c.restore();
    if(height>0){c.save();c.beginPath();c.rect(31,99,310,height);c.clip();
      rect(c,31,99,316,44,'#2b4648');words(c,'기본 공격력',40,115,quiet,11);words(c,'32',152,115,ink,12);
      words(c,'속성 보너스',40,133,quiet,11);words(c,'+8',152,133,mint,12);
      rect(c,196,110,116,5,blue);rect(c,196,128,29,5,mint);c.restore();}
    const y=104+height;rect(c,31,y,316,23,'#426456');words(c,'강화하기',162,y+16,ink,12);
  });
})();

