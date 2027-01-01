/* 비교 실험 그래픽(조작감 6개 용어).
   같은 입력을 조건 A·B 두 줄에 동시에 넣고, 그 용어의 규칙을 매 프레임 0초부터 다시 계산해 결과를 나란히 그린다.
   재생 위치(0~1)를 실험 시간으로 바꿔 쓰므로 기존 무대의 재생·일시정지·속도·되감기가 그대로 동작한다.
   좌표: x는 줄 너비의 비율(0~1), y는 바닥에서 잰 높이(줄 높이 단위, 위쪽이 +). 도형만 쓴다.
   두 조건과 수치는 catalog.js 의 cases 를 그대로 옮긴 것이고, 수치가 없는 용어는 그림 안에 수치를 쓰지 않는다. */
const compareStill=new Map(); // 움직임 줄이기 설정에서 보여 줄 정지 장면의 재생 위치
function whenVisible(el,fn){
  // 화면에 보일 때만 재생하도록, 보임 여부가 바뀔 때마다 알려 준다.
  if(!('IntersectionObserver' in window)){fn(true);return null}
  const observer=new IntersectionObserver(entries=>fn(entries[entries.length-1].isIntersecting));observer.observe(el);return observer;
}
(()=>{
  const C={bg:'#0c1214',grid:'rgba(255,255,255,.06)',block:'#1d2a2d',ink:'#f1f5f3',dim:'#a7b6b1',good:'#b4f05a',bad:'#ff7d8c',warn:'#ffc94a'};
  const DT=1/240,FONT='"Malgun Gothic",sans-serif';

  function text(c,s,x,y,color=C.ink,{size=12,weight=400,align='left'}={}){
    c.font=weight+' '+size+'px '+FONT;c.fillStyle=color;c.textAlign=align;c.fillText(s,x,y);c.textAlign='left';
  }
  function vline(c,x,y1,y2,color,dash=[3,3]){
    c.save();c.strokeStyle=color;c.lineWidth=1;c.setLineDash(dash);c.beginPath();
    c.moveTo(Math.round(x)+.5,y1);c.lineTo(Math.round(x)+.5,y2);c.stroke();c.restore();
  }
  // 노란 점선 칸: "아직 규칙이 받아 주는 구간"처럼 볼 곳을 가리킨다.
  function zone(c,x,y,w,h,label,align='left'){
    c.save();c.fillStyle=C.warn+'26';c.fillRect(x,y,w,h);c.strokeStyle=C.warn;c.setLineDash([3,3]);c.strokeRect(x+.5,y+.5,w,h);c.restore();
    if(label)text(c,label,align==='left'?x+w+8:x-8,y+13,C.warn,{align});
  }
  function body(c,x,y,color,w=16,h=22){c.fillStyle=color;c.beginPath();c.roundRect(x-w/2,y-h,w,h,4);c.fill()}
  function ground(c,L,x1,x2,color){
    const a=L.X(x1),b=L.X(x2);c.fillStyle=C.block;c.fillRect(a,L.base,b-a,12);
    if(color){c.globalAlpha=.55;c.fillStyle=color;c.fillRect(a,L.base,b-a,2);c.globalAlpha=1}
  }
  function trail(c,L,points,color){
    c.fillStyle=color;c.globalAlpha=.4;
    for(const [x,y] of points)c.fillRect(L.X(x)-1,L.Y(y)-12,2,2);
    c.globalAlpha=1;
  }
  function ticks(c,L,marks,color=C.warn){c.fillStyle=color;for(const x of marks)c.fillRect(Math.round(L.X(x))-1,L.base-8,2,10)}

  // 공통 틀: 점 격자 배경, 두 줄 레인, 줄 이름과 결과 글자. 각 용어는 조건·상태·규칙·그림만 정한다.
  function experiment(en,spec){
    const {seconds,still,note,conditions,make,step,draw,result}=spec;
    function simulate(t){
      const states=conditions.map(make),n=Math.floor(t/DT+1e-6);
      for(let k=0;k<n;k++)states.forEach((s,i)=>step(s,conditions[i],DT,k*DT));
      return states;
    }
    motions.set(en,(c,w,h,p)=>{
      c.fillStyle=C.bg;c.fillRect(0,0,w,h);
      c.fillStyle=C.grid;for(let x=12;x<w;x+=24)for(let y=12;y<h;y+=24)c.fillRect(x,y,1,1);
      const t=Math.min(1,Math.max(0,p))*seconds,states=simulate(t),H=h/2;
      c.fillStyle='rgba(255,255,255,.08)';c.fillRect(0,Math.round(H),w,1);
      conditions.forEach((cond,i)=>{
        const top=i*H,base=Math.round(top+H*.74),L={w,H,top,base,t,X:x=>x*w,Y:y=>base-y*H};
        c.save();c.beginPath();c.rect(0,top,w,H);c.clip();
        draw(c,states[i],cond,L);
        text(c,'AB'[i]+' · '+cond.name,12,top+20,cond.color,{size:13,weight:700});
        const r=result(states[i],cond);if(r)text(c,r,w-12,top+20,cond.color,{size:13,weight:700,align:'right'});
        c.restore();
      });
    });
    motionNotes.set(en,note);compareStill.set(en,still);
  }

  // 1-1 코요테 타임: 발판을 떠나고 50ms 뒤 같은 순간 점프를 누른다. 유예 시간 안이면 지상 점프로 처리한다.
  {
    const START=.08,EDGE=.46,LAND=.60,END=.93,SPEED=.3,G=8.8,JUMP=3,PRESS=.05;
    experiment('Coyote time',{
      seconds:3.2,still:.72,
      conditions:[{name:'유예 0ms',grace:0,color:C.bad},{name:'유예 80ms',grace:.08,color:C.good}],
      note:'두 사각형은 같은 속도로 발판 끝을 지나고, 떠난 지 50ms 뒤 같은 순간에 점프를 누릅니다(흰 점선). 노란 칸은 아직 점프가 되는 80ms 구간입니다. 위쪽 빨간 줄은 유예가 0ms라 그대로 떨어지고, 아래쪽 초록 줄만 그 칸 안에서 눌러 건너편 발판에 올라섭니다.',
      make:()=>({x:START,y:0,vy:0,air:0,press:null,jumped:false,landed:false,state:'run',trail:[],k:0}),
      step(s,cond,dt){
        if(++s.k%8===0)s.trail.push([s.x,s.y]);
        if(s.state==='fall'){s.vy-=G*dt;s.y+=s.vy*dt;return}
        if(s.state!=='run')return;
        s.x+=SPEED*dt;
        const support=(s.x<EDGE||s.x>LAND)&&s.y<=0&&s.vy<=0;
        if(support){if(s.jumped)s.landed=true;s.y=0;s.vy=0;s.air=0}else s.air+=dt;
        if(s.press===null&&s.x>EDGE&&s.air>=PRESS){s.press=s.x;if(s.air<=cond.grace){s.vy=JUMP;s.jumped=true}}
        if(s.air>0){s.vy-=G*dt;s.y+=s.vy*dt}
        if(s.y<-.14)s.state='fall';else if(s.x>END)s.state='done';
      },
      draw(c,s,cond,L){
        ground(c,L,START-.03,EDGE,cond.color);ground(c,L,LAND,.97,cond.color);
        if(cond.grace){const x=L.X(EDGE);zone(c,x,L.base-36,L.X(EDGE+SPEED*cond.grace)-x,36,'아직 점프 가능')}
        if(s.press!==null){const x=L.X(s.press);vline(c,x,L.base-50,L.base+2,C.ink);text(c,'점프 입력',x,L.base-56,C.ink,{align:'center'})}
        trail(c,L,s.trail,cond.color);
        body(c,L.X(s.x),L.Y(s.y),cond.color);
      },
      result:s=>s.state==='fall'?'떨어짐':s.landed?'건너감':''
    });
  }

  // 1-2 점프 버퍼링: 높은 발판에서 떨어지다가 착지 40ms 전에 점프를 누른다. 보관 시간 안에 착지하면 그 순간 점프한다.
  {
    const START=.08,LEDGE=.30,HIGH=.28,SPEED=.25,G=8.8,JUMP=3,END=.93;
    const OFF=(LEDGE-START)/SPEED,LAND_T=OFF+Math.sqrt(2*HIGH/G),PRESS_T=LAND_T-.04;
    const xAt=t=>START+SPEED*t,yAt=t=>t<=OFF?HIGH:Math.max(0,HIGH-.5*G*(t-OFF)**2);
    experiment('Jump buffering',{
      seconds:3.6,still:.45,
      conditions:[{name:'입력 보관 안 함',keep:0,color:C.bad},{name:'60ms 보관',keep:.06,color:C.good}],
      note:'두 사각형은 같은 높이에서 떨어지고, 착지 40ms 전 같은 순간에 점프를 누릅니다(흰 고리). 노란 칸은 아래쪽 줄이 입력을 보관하는 착지 전 60ms 구간입니다. 위쪽 빨간 줄은 그 입력을 버려 착지한 뒤 그대로 달리고, 아래쪽 초록 줄은 착지한 첫 순간 다시 뜁니다.',
      make:()=>({x:START,y:HIGH,vy:0,grounded:true,stored:0,press:null,landX:null,outcome:'',trail:[],k:0}),
      step(s,cond,dt,time){
        if(++s.k%8===0)s.trail.push([s.x,s.y]);
        if(time<PRESS_T&&time+dt>=PRESS_T){
          s.press=[s.x,s.y];
          if(s.grounded){s.vy=JUMP;s.grounded=false}else if(cond.keep)s.stored=cond.keep;else s.outcome='drop';
        }
        if(s.stored>0)s.stored=Math.max(0,s.stored-dt);
        s.x=Math.min(END,s.x+SPEED*dt);
        const support=s.x<=LEDGE?HIGH:0;
        if(s.grounded&&s.y>support)s.grounded=false;
        if(!s.grounded){
          s.vy-=G*dt;s.y+=s.vy*dt;
          if(s.y<=support&&s.vy<=0){
            s.y=support;s.vy=0;s.grounded=true;
            if(s.landX===null){s.landX=s.x;if(s.stored>0){s.stored=0;s.vy=JUMP;s.grounded=false;s.outcome='jump'}}
          }
        }
      },
      draw(c,s,cond,L){
        c.fillStyle=C.block;c.fillRect(L.X(START-.04),L.Y(HIGH),L.X(LEDGE)-L.X(START-.04),L.base-L.Y(HIGH));
        ground(c,L,START-.04,.97,cond.color);
        if(cond.keep){const t=LAND_T-cond.keep,x=L.X(xAt(t)),y=L.Y(yAt(t));zone(c,x,y,Math.max(3,L.X(xAt(LAND_T))-x),L.base-y,s.outcome?'':'입력 보관 60ms')}
        trail(c,L,s.trail,cond.color);
        if(s.press){const x=L.X(s.press[0]),y=L.Y(s.press[1])-11;c.strokeStyle=C.ink;c.lineWidth=1.5;c.beginPath();c.arc(x,y,13,0,Math.PI*2);c.stroke();text(c,'점프 입력',x-18,y-6,C.ink,{align:'right'})}
        if(s.landX!==null&&s.outcome)text(c,s.outcome==='drop'?'입력 무시':'보관한 입력 실행',L.X(s.landX),L.base+26,cond.color,{align:'center'});
        body(c,L.X(s.x),L.Y(s.y),cond.color);
      },
      result:s=>s.landX===null?'':s.outcome==='jump'?'착지 첫 순간 다시 뜀':'착지 후 그대로 달림'
    });
  }

  // 1-3 입력 버퍼링: 베기가 끝나기 직전에 찌르기를 누른다. 대기 칸이 있으면 첫 연계 프레임에 꺼내 쓴다.
  {
    const SLASH_AT=.3,SLASH=.9,THRUST=.6,OPEN=SLASH_AT+SLASH,PRESS_T=OPEN-.25,T=2.6;
    experiment('Input buffering',{
      seconds:T,still:.64,
      conditions:[{name:'연계 직전 입력 폐기',queue:false,color:C.bad},{name:'다음 입력 하나 보관',queue:true,color:C.good}],
      note:'두 줄 모두 베기 동작이 끝나기 직전, 노란 선에서 찌르기를 누릅니다. 오른쪽 띠의 흰 칸이 베기, 점선 뒤가 연계가 가능한 구간입니다. 위쪽 빨간 줄은 그 입력을 버려 베기가 끝나면 대기 자세로 돌아가고, 아래쪽 초록 줄은 입력을 대기 칸에 담아 두었다가 첫 연계 프레임에 찌르기를 시작합니다.',
      make:()=>({act:'idle',since:0,queued:null,dropped:false,pressed:false,segments:[]}),
      step(s,cond,dt,time){
        const start=(move,at)=>{s.act=move;s.since=0;s.segments.push({move,from:at,to:null})};
        const input=move=>{if(s.act==='idle')start(move,time);else if(cond.queue&&!s.queued)s.queued=move;else s.dropped=true};
        if(time<SLASH_AT&&time+dt>=SLASH_AT)input('slash');
        if(time<PRESS_T&&time+dt>=PRESS_T){s.pressed=true;input('thrust')}
        if(s.act==='idle')return;
        s.since+=dt;
        if(s.since>=(s.act==='slash'?SLASH:THRUST)){
          s.segments.at(-1).to=time+dt;s.act='idle';s.since=0;
          if(s.queued){const move=s.queued;s.queued=null;start(move,time+dt)}
        }
      },
      draw(c,s,cond,L){
        const cx=L.X(.15),b=L.base;
        ground(c,L,.04,.32,null);
        body(c,cx,b,C.ink,18,26);
        if(s.act==='slash'){
          const k=s.since/SLASH,end=-2.1+2.8*k;
          c.strokeStyle=C.ink;c.lineWidth=3;c.lineCap='round';c.beginPath();c.arc(cx+4,b-14,32,Math.max(-2.1,end-1.1),end);c.stroke();
        }
        if(s.act==='thrust'){const k=Math.min(1,s.since/(THRUST*.4));c.fillStyle=cond.color;c.fillRect(cx+10,b-16,64*k,4)}
        if(s.act==='idle'&&s.segments.length)text(c,'대기 자세',cx,b-34,C.dim,{align:'center'});
        if(cond.queue){
          const qx=L.X(.27),qy=b-40;c.strokeStyle=C.dim;c.lineWidth=1;c.strokeRect(qx+.5,qy+.5,12,12);
          if(s.queued){c.fillStyle=C.warn;c.fillRect(qx+3,qy+3,7,7)}
          text(c,'대기 칸',qx+18,qy+11,C.dim);
        }
        const x1=L.X(.42),x2=L.X(.95),y=b-14,tx=time=>x1+(x2-x1)*Math.min(time,T)/T;
        c.fillStyle=C.block;c.fillRect(x1,y,x2-x1,14);
        for(const seg of s.segments){
          const a=tx(seg.from),z=tx(seg.to??L.t);
          c.fillStyle=seg.move==='slash'?'rgba(241,245,243,.32)':cond.color;c.fillRect(a,y,z-a,14);
          if(z-a>30)text(c,seg.move==='slash'?'베기':'찌르기',a+4,y+11,seg.move==='slash'?C.ink:C.bg,{size:11});
        }
        vline(c,tx(OPEN),y-4,y+22,C.dim);text(c,'연계 가능',tx(OPEN)+4,y+30,C.dim);
        if(s.pressed){
          const x=tx(PRESS_T);vline(c,x,y-20,y+16,C.warn,[]);text(c,'찌르기 입력',x,y-26,C.warn,{align:'center'});
          if(s.dropped)text(c,'버림',x,y+30,C.bad,{align:'center'});
        }
        vline(c,tx(L.t),y-3,y+17,C.ink,[]);
      },
      result:s=>{
        const thrust=s.segments.find(seg=>seg.move==='thrust');
        if(thrust)return '첫 연계 프레임에 찌르기';
        return s.dropped&&s.act==='idle'&&s.segments.length?'대기 자세로 돌아감':'';
      }
    });
  }

  // 1-4 히트스톱: 같은 속도로 표적에 닿는다. 아래 줄은 닿은 순간 두 대상을 잠깐 멈춘 뒤 반동을 시작한다.
  {
    const START=.2,FROM=.12,CONTACT=.46,SPEED=.42,STOP=.2,PUSH=.55,FRICTION=1.3,T=2.3,FPS=30;
    experiment('Hitstop',{
      seconds:T,still:.5,
      conditions:[{name:'정지 없이 통과',stop:0,color:C.ink},{name:'접촉 자세를 잠시 유지',stop:STOP,color:C.ink}],
      note:'두 줄의 왼쪽 사각형이 같은 속도로 표적에 닿습니다(흰 점선). 아래 띠는 프레임마다 움직였는지를 찍은 것으로, 노란 칸이 두 대상이 함께 멈춘 프레임입니다. 위 줄은 주먹이 닿자마자 표적이 밀려나고, 아래 줄은 주먹과 표적이 같은 자리에 머문 뒤 반동이 시작됩니다.',
      make:()=>({ax:FROM,tx:CONTACT,tv:0,hit:null,hold:0,frames:[],acc:0,moved:false,held:false,pushed:false}),
      step(s,cond,dt,time){
        let moved=false;
        if(s.hit===null){
          if(time>=START){s.ax=Math.min(CONTACT,s.ax+SPEED*dt);moved=true;if(s.ax>=CONTACT){s.hit=time;s.hold=cond.stop;if(!cond.stop){s.tv=PUSH;s.pushed=true}}}
        }else if(s.hold>0){s.held=true;s.hold-=dt;if(s.hold<=0){s.tv=PUSH;s.pushed=true}}
        else if(s.tv>0){s.tx+=s.tv*dt;s.tv=Math.max(0,s.tv-FRICTION*dt);moved=true}
        s.moved=s.moved||moved;s.acc+=dt;
        if(s.acc>=1/FPS){s.frames.push(s.held?'hold':s.moved?'move':'still');s.acc-=1/FPS;s.moved=false;s.held=false}
      },
      draw(c,s,cond,L){
        const b=L.base,ax=L.X(s.ax),tx=L.X(s.tx);
        ground(c,L,.04,.97,null);
        vline(c,L.X(CONTACT),b-52,b+2,C.ink);text(c,'접촉',L.X(CONTACT),b-56,C.ink,{align:'center'});
        if(s.hit!==null&&s.hold>0)zone(c,ax-34,b-48,58,48,'둘 다 멈춤');
        c.fillStyle=C.dim;c.fillRect(tx,b-44,16,44);
        body(c,ax-21,b,cond.color,18,26);c.fillStyle=cond.color;c.fillRect(ax-12,b-19,12,6);
        if(s.hit!==null&&L.t-s.hit<.12+cond.stop){c.strokeStyle=C.warn;c.lineWidth=2;c.beginPath();for(const a of [-.9,-.3,.3,.9]){c.moveTo(ax+Math.cos(a)*8,b-16+Math.sin(a)*8);c.lineTo(ax+Math.cos(a)*16,b-16+Math.sin(a)*16)}c.stroke()}
        const x1=L.X(.14),x2=L.X(.95),cell=(x2-x1)/(T*FPS);
        text(c,'프레임',12,b+25,C.dim);
        s.frames.forEach((f,i)=>{c.fillStyle=f==='hold'?C.warn:f==='move'?'rgba(241,245,243,.3)':C.block;c.fillRect(x1+i*cell,b+16,Math.max(1,cell-1),9)});
      },
      result:(s,cond)=>!s.pushed?'':cond.stop?'멈춘 뒤 밀려남':'닿자마자 밀려남'
    });
  }

  // 1-9 가속 곡선: 같은 순간 이동 키를 누른다. 같은 시간 간격마다 위치를 찍어 속도 변화를 보인다.
  {
    const FROM=.08,END=.9,VMAX=.32,PRESS=.25,EVERY=.2,RAMP=1;
    experiment('Acceleration curves',{
      seconds:3.8,still:.58,
      conditions:[{name:'즉시 가속',ramp:0,color:C.ink},{name:'점진 가속',ramp:RAMP,color:C.ink}],
      note:'두 사각형은 같은 순간 이동 키를 누릅니다(노란 점선). 노란 눈금은 같은 시간 간격마다 찍은 발자국입니다. 위 줄은 첫 구간부터 눈금 사이가 같고, 아래 줄은 눈금 사이가 처음에는 좁다가 점점 벌어집니다.',
      make:()=>({x:FROM,v:0,marks:[],next:PRESS,done:false}),
      step(s,cond,dt,time){
        if(time<PRESS||s.done)return;
        s.v=cond.ramp?Math.min(VMAX,s.v+VMAX/cond.ramp*dt):VMAX;
        if(time>=s.next){s.marks.push(s.x);s.next+=EVERY}
        s.x+=s.v*dt;
        if(s.x>=END){s.x=END;s.done=true}
      },
      draw(c,s,cond,L){
        ground(c,L,.04,.97,null);
        vline(c,L.X(FROM),L.base-50,L.base+2,C.warn);text(c,'이동 키 누름',L.X(FROM)+6,L.base-40,C.warn);
        ticks(c,L,s.marks);
        body(c,L.X(s.x),L.base,cond.color);
      },
      result:(s,cond)=>s.marks.length<5?'':cond.ramp?'간격이 점점 벌어짐':'같은 시간에 같은 거리'
    });
  }

  // 1-10 감속과 마찰 곡선: 같은 속도로 달리다가 같은 위치에서 키를 놓는다. 바닥 마찰에 따라 제동 거리가 달라진다.
  {
    const FROM=.06,RELEASE=.40,EDGE=.70,V=.36,G=8.8,EVERY=.15;
    experiment('Deceleration / friction curves',{
      seconds:2.9,still:.8,
      conditions:[{name:'흙바닥',stop:.16,color:C.good},{name:'빙판',stop:.48,color:C.bad}],
      note:'두 사각형은 같은 속도로 달리다가 노란 점선에서 동시에 키를 놓습니다. 노란 눈금은 같은 시간 간격의 발자국이라 간격이 좁아질수록 느려진 것입니다. 위쪽 흙바닥 줄은 속도가 빠르게 줄어 발판 끝 전에 서고, 아래쪽 빙판 줄은 남은 속도 때문에 발판 끝을 넘어 떨어집니다.',
      make:()=>({x:FROM,y:0,v:V,vy:0,released:false,marks:[],next:0,state:'run'}),
      step(s,cond,dt,time){
        if(s.state==='fall'){s.x+=s.v*dt;s.vy-=G*dt;s.y+=s.vy*dt;return}
        if(s.state==='stop')return;
        if(!s.released&&s.x>=RELEASE){s.released=true;s.next=time}
        if(s.released){
          if(time>=s.next){s.marks.push(s.x);s.next+=EVERY}
          s.v=Math.max(0,s.v-V*V/(2*cond.stop)*dt);
        }
        s.x+=s.v*dt;
        if(s.x>EDGE)s.state='fall';else if(s.released&&s.v===0)s.state='stop';
      },
      draw(c,s,cond,L){
        ground(c,L,.02,EDGE,cond.color);
        vline(c,L.X(RELEASE),L.base-56,L.base+2,C.warn);text(c,'키 놓음',L.X(RELEASE),L.base-60,C.warn,{align:'center'});
        text(c,'발판 끝',L.X(EDGE),L.base+26,C.dim,{align:'center'});
        ticks(c,L,s.marks);
        body(c,L.X(s.x),L.Y(s.y),cond.color);
      },
      result:s=>s.state==='stop'?'발판 끝 전에 멈춤':s.state==='fall'?'발판 끝을 넘어 떨어짐':''
    });
  }
})();
