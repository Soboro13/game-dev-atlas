// 동작과 입력을 같은 시점에서 비교한다. 라벨과 결과는 각 장의 비교 예시를 따른다.
(()=>{
  'use strict';
  const ink='#0c1214',white='#f1f5f3',ice='#89dcea',green='#b4f05a',gold='#ffc94a',
    red='#ff8490',gray='#a4b6bd',slate='#425963',dim='#243940',blue='#246383';
  const {sin,cos,PI}=Math, tau=2*PI;
  const clamp=t=>Math.max(0,Math.min(1,t));
  const ease=t=>t*t*(3-2*t);
  const demos=[
    [33,12,.25,'두 사람의 발은 같은 박자로 움직입니다. 확대된 어깨가 점선에서 얼마나 올라가는지 보세요.'],
    [33,17,.96,'노란 점이 1.2m 앞의 목표입니다. 마지막에 앞발과 노란 점 사이에 간격이 남는지 보세요.'],
    [34,22,.78,'노란 화살표는 같은 크기의 힘입니다. 축에서 힘의 작용선까지 수직 거리를 비교하세요.'],
    [39,15,.50,'흰 재생선이 두 번째 마디를 지날 때 축제곡과 북소리 중 어느 구간인지 보세요. 소리 없이 표시한 예시입니다.'],
    [40,1,.96,'같은 폭에 보상 이름과 수량이 모두 보이도록 글자를 키우면서 줄을 바꿉니다.'],
    [40,13,.55,'2초 동안 버튼을 누른 횟수와 문이 열리는 시점을 비교하세요. 버튼을 누르면 노란색으로 바뀝니다.'],
    [40,14,.54,'같은 시간이 흘렀을 때도 답을 고를 수 있는 쪽을 찾으세요. 제한 시간이 지나면 기본 대사가 나옵니다.']
  ];
  for(const [chapter,index,still,hint] of demos){
    const {en,cases}=catalog[chapter-1].items[index-1];
    const labels=cases.map(([s])=>s.split(' · '));
    compareStill.set(en,still);
    motionNotes.set(en,hint+' '+cases.map(([,s],i)=>(i?'B':'A')+' · '+s).join('  ')+' (가상 예시)');
    motions.set(en,(c,w,h,p)=>{
      const wide=w/h>2.12,W=wide?560:410,H=wide?156:220,k=Math.min(w/W,h/H);
      c.save();c.translate((w-W*k)/2,(h-H*k)/2);c.scale(k,k);
      c.lineCap='round';c.lineJoin='round';c.textBaseline='middle';c.textAlign='center';
      c.fillStyle=dim;
      if(wide)c.fillRect(279,10,2,136);else c.fillRect(10,109,390,2);
      labels.forEach(([condition,result],i)=>{
        c.save();c.translate(wide?10+i*280:143,wide?31:8+110*i);
        const tint=i?green:ice;
        function text(s,x,y,color=white,size=16,max=250){
          c.font='bold '+size+'px "Malgun Gothic",sans-serif';c.fillStyle=color;c.fillText(s,x,y,max);
        }
        text((i?'B':'A')+'  '+condition,wide?130:-71,wide?-14:33,tint,wide?18:16,wide?252:131);
        text(result,wide?130:-71,wide?108:61,white,wide?17:16,wide?252:131);
        c.beginPath();c.rect(0,0,260,94);c.clip();
        draw(c,chapter+'-'+index,i,p,tint,text);
        c.restore();
      });
      c.restore();
    });
  }
  function draw(c,key,b,p,tint,text){
    const range=(a,z)=>clamp((p-a)/(z-a));
    function box(x,y,w,h,color,r=4){
      c.fillStyle=color;c.beginPath();c.roundRect(x,y,w,h,r);c.fill();
    }
    function path(pts,col,width=3){
      c.beginPath();c.moveTo(pts[0],pts[1]);
      for(let j=2;j<pts.length;j+=2)c.lineTo(pts[j],pts[j+1]);
      if(width){c.lineWidth=width;c.strokeStyle=col;c.stroke()}else{c.fillStyle=col;c.fill()}
    }
    function disk(x,y,r,col,width=0,start=0,end=tau){
      c.beginPath();c.arc(x,y,r,start,end);
      if(width){c.lineWidth=width;c.strokeStyle=col;c.stroke()}else{c.fillStyle=col;c.fill()}
    }
    function guide(pts,col=gray){
      c.setLineDash([4,5]);path(pts,col,1.5);c.setLineDash([]);
    }
    function arrow(x,y,u,v,col=gold){
      path([x,y,u,v],col,3);
      const a=Math.atan2(v-y,u-x);
      for(const s of [-.6,.6])path([u,v,u-8*cos(a+s),v-8*sin(a+s)],col,3);
    }
    switch(key){
      case '33-12': {
        const stride=sin(tau*3*p),rise=b*.5*(1-cos(tau*2*p))/2;
        const y=54-3*stride*stride,shoulder=y-25-8*rise;
        path([7,86,109,86],slate,2);
        for(const side of [-1,1]){
          const d=side*stride,foot=56+18*d,lift=Math.max(0,side*cos(tau*3*p))*8;
          path([56,y,61+9*d,69-lift,foot,83-lift,foot+6,83-lift],side<0?gray:white,5);
        }
        path([56,y,56,shoulder],tint,13);disk(57,shoulder-13,8,white);
        disk(61,shoulder-14,1.6,ink);
        path([56,shoulder,53-10*stride,shoulder+13,61-16*stride,shoulder+21],white,4);
        guide([67,shoulder,124,29]);guide([67,y,124,66]);
        // 확대한 상체에서 발걸음에 따른 상하 이동을 빼고 호흡 변화만 비교한다.
        const top=43-26*rise,spread=29+10*rise;
        box(124,4,127,86,dim,14);
        disk(187,18,10,white);
        path([187,28,187,78],gray,5);
        path([187-spread,top,187,top-5,187+spread,top],tint,7);
        for(const side of [-1,1]){
          const sx=187+side*spread;
          path([sx,top,sx+side*6,top+22],white,5);disk(sx,top,5,gold);
          path([187+side*5,top+6,187+side*18,top+11,187+side*14,70,187+side*5,74],tint,3);
        }
        guide([134,43,240,43],white);
        break;
      }
      case '33-17': {
        const t=range(.08,.83),x=30+145*t+b*29*ease(range(.31,.79));
        const y=78-26*ease(t)-22*sin(PI*t);
        box(0,80,260,12,dim);box(193,54,67,38,slate);
        path([193,54,259,54],tint,3);disk(204,54,5,gold);
        path([233,43,233,9],gold,2);path([233,9,253,16,233,23],gold,0);
        guide([30,78,30,88,204,88,204,56]);
        for(let i=0;i<12;i++){
          const q=i/12;
          disk(30+145*q+b*29*ease(clamp((.08+.75*q-.31)/.48)),78-26*ease(q)-22*sin(PI*q),2,gray);
        }
        const foot=y,hip=foot-17+8*sin(PI*t);
        path([x-8,hip,x-19,hip+7,x-21,foot-2],gray,4);
        path([x-8,hip,x+2,hip+5,x-4,foot,x,foot],white,4);
        path([x-8,hip,x-5,hip-13],tint,8);disk(x-4,hip-22,6,white);
        path([x-5,hip-12,x+2,hip-7,x+10,hip-13],tint,3);
        if(t===1){
          if(b)path([220,69,226,75,237,62],green,4);
          else{path([175,60,175,67,204,67,204,60],red,2);text('0.2m',148,65,red,15)}
        }
        break;
      }
      case '34-22': {
        const arm=b?38:19,angle=-(range(.1,.88)**2)*(b?2:1),x=66+arm;
        disk(66,48,42,dim);disk(66,48,42,slate,2);
        for(let i=0;i<8;i++){
          const a=angle+i*PI/4;
          path([66+30*cos(a),48+30*sin(a),66+39*cos(a),48+39*sin(a)],i===0?tint:slate,i===0?6:3);
        }
        guide([x,9,x,87]);path([66,48,x,48],tint,5);
        path([x-9,48,x-9,39,x,39],white,1.5);
        disk(66,48,7,white);disk(66,48,3,ink);disk(x,48,4,gold);
        arrow(x,48,x,10);text('4N',x+21,14,gold,15);
        text('4N  ×  '+(b?'1m':'0.5m'),190,32,white,18);
        text('= '+(b?'4':'2')+'N·m',190,62,tint,20);
        break;
      }
      case '39-15': {
        const segments=b?[[0,1,'탐험',ice],[1,2,'북 1마디',gold],[2,3,'축제',green]]:[[0,1,'탐험',ice],[1,3,'축제',green]];
        for(const [from,to,name,col] of segments){
          const x=7+82*from,w=82*(to-from);
          text(name,x+w/2,15,col,15);
          box(x,30,w-3,51,dim,6);
          for(let j=4;j<w-4;j+=4){
            const r=(j-4)%20;
            const amp=from===0?5+6*sin(j*.11)**2:col===gold?19*Math.exp(-r/7):8+12*cos(j*.3)**2;
            path([x+j,55-amp,x+j,55+amp],col,2.5);
          }
        }
        const x=8+242*p;
        path([x,30,x,84],white,3);path([x-6,26,x+6,26,x,34],white,0);
        break;
      }
      case '40-1': {
        const size=16+8*b*ease(range(.15,.65)),lines=[''];
        c.font='bold '+size+'px "Malgun Gothic",sans-serif';
        for(const word of ['빛나는','마법','결정','× 12']){
          const i=lines.length-1,s=(lines[i]+' '+word).trim();
          if(c.measureText(s).width>180)lines.push(word);else lines[i]=s;
        }
        const lineHeight=size+6,height=lines.length*lineHeight+18;
        box(5,47-height/2,250,height,dim,10);
        path([17,43,26,34,40,34,49,43,33,61],tint,0);
        path([17,43,49,43,33,61,27,43,33,34,39,43,33,61],blue,1.6);
        c.textAlign='left';
        lines.forEach((s,i)=>text(s,60,47+(i-(lines.length-1)/2)*lineHeight,white,size));
        break;
      }
      case '40-13': {
        const t=range(.07,.81),count=p<.07?0:b?1:Math.min(8,1+Math.floor(t*8));
        const down=count>0&&(b?t<.065:t<1&&t*8%1<.44);
        const amount=count?(b?t:count/8):0,open=ease(range(.81,.99));
        disk(38,46,28,slate,4);if(amount)disk(38,46,28,tint,4,-PI/2,-PI/2+tau*amount);
        disk(38,46,down?17:21,down?gold:dim);text('E',38,46,down?ink:white,21);
        text(count+' / '+(b?1:8)+'회',115,31,white,17);
        text(open===1?'열림':Math.round(100*amount)+'%',115,62,tint,18);
        box(167,8,85,78,slate,6);box(174,15,71,71,blue,2);
        path([200,50,219,50,212,43,219,50,212,57],white,3);
        for(const s of [-1,1]){
          const x=209+s*32*open;
          box(s<0?174:x+1,15,35-32*open,71,dim,1);
          if(open<.8)disk(x+s*7,52,3,gold);
        }
        break;
      }
      case '40-14': {
        const limit=b?15:5,left=Math.max(0,limit-15*p);
        disk(40,47,30,slate,4);
        if(left)disk(40,47,30,tint,4,-PI/2,-PI/2+tau*left/limit);
        text(Math.ceil(left)+'초',40,47,left?white:red,18);
        if(left){
          text('어디로 갈까?',169,16,white,16);
          for(const [i,name] of ['숲길로','강가로'].entries()){
            box(85,31+i*31,167,27,dim,5);text(name,169,44+i*31,white,15);
          }
        }else{
          box(85,13,167,69,dim,9);text('기본 대사',169,32,gray,15);text('숲길로 가자.',169,59,white,17);
        }
      }
    }
  }
})();
