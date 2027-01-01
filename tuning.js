// 각 실험은 현재 입력에서 다시 계산한다. 카드와 상세는 상태를 공유하지 않는다.
function renderTuning(parent,lesson){
  const panel=element('div',''), canvas=document.createElement('canvas'), result=element('output','');
  panel.className='tuning';
  canvas.width=840;canvas.height=388;
  canvas.setAttribute('role','img');
  canvas.setAttribute('aria-label',lesson.prompt);
  result.setAttribute('aria-live','polite');
  const c=canvas.getContext('2d');
  c.scale(2,2);
  panel.append(canvas);
  const inputs=lesson.controls.map(([name,min,max,step,start,unit])=>{
    const row=element('label',name),range=document.createElement('input'),value=element('b','');
    range.type='range';range.min=min;range.max=max;range.step=step;range.value=start;
    range.setAttribute('aria-label',name);
    range.oninput=update;
    row.append(range,value);panel.append(row);
    return {range,value,unit,start};
  });
  function update(){
    const values=inputs.map(({range,value,unit})=>{
      value.textContent=range.value+unit;
      range.setAttribute('aria-valuetext',value.textContent);
      return Number(range.value);
    });
    c.save();c.fillStyle='#0c1214';c.fillRect(0,0,420,194);
    result.textContent=lesson.draw(c,...values);
    c.restore();
  }
  const reset=element('button','처음 값으로');
  reset.onclick=()=>{for(const {range,start} of inputs)range.value=start;update()};
  panel.append(result);
  parent.replaceChildren(element('p',lesson.prompt),panel,reset);
  update();
}
(()=>{
  const green='#b4f05a',gold='#ffc94a',ice='#8dddeb',ink='#f1f5f3',gray='#34474c',red='#ff8595';
  function rect(c,x,y,w,h,color){c.fillStyle=color;c.fillRect(x,y,w,h)}
  function dot(c,x,y,r,color){c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,7);c.fill()}
  function text(c,s,x,y,color=ink){
    c.fillStyle=color;c.font='bold 13px "Malgun Gothic",sans-serif';c.fillText(s,x,y);
  }
  function lane(c,b,title){
    const top=b?97:0;
    text(c,(b?'B · ':'A · ')+title,12,top+20,b?green:ink);
    return top+58;
  }
  function tune(key,prompt,controls,draw){
    const [group,index]=key.split('-').map(Number);
    exercises.set(catalog[group-1].items[index-1].en,{prompt,controls,draw});
  }
  for(const jump of [true,false]){
    const name=jump?'유예':'보관',moment=jump?'이탈 후':'착지 전';
    tune(jump?'1-1':'1-2','흰 선은 발판 '+(jump?'이탈':'착지')+', 노란 점은 점프 입력입니다. 예시 시간을 조절해 보세요.',
      [[name+' 시간',0,jump?160:120,5,jump?80:60,' ms'],[moment+' 입력',5,jump?160:120,5,jump?50:40,' ms']],
      (c,windowMs,press)=>{
        for(const b of [0,1]){
          const duration=b?windowMs:0,ok=press<=duration,y=lane(c,b,name+' '+duration+' ms');
          const start=jump?36:286,dir=jump?1:-1;
          rect(c,36,y-3,250,6,gray);
          rect(c,start,y-9,dir*duration*1.5,18,'#4b704e');
          rect(c,start-1,y-20,2,40,ink);
          dot(c,start+dir*press*1.5,y,6,gold);
          text(c,ok?'점프 성공':'입력 무시',320,y+4,ok?green:red);
        }
        return moment+' '+press+'ms에 입력했습니다. '+(press<=windowMs?'B에서 입력을 받아 점프합니다.':'B에서도 '+(press-windowMs)+'ms 차이로 입력이 무시됩니다.');
      });
  }
  tune('1-4','접촉 직후의 60fps 예시입니다. 노란 칸은 정지한 프레임입니다.',
    [['정지 길이',0,12,1,6,'프레임'],['관찰 시점',1,18,1,8,'프레임']],(c,hold,frame)=>{
      for(const b of [0,1]){
        const n=b?hold:0,y=lane(c,b,'정지 '+n+'프레임');
        const x=104+Math.max(0,frame-n)*14;
        rect(c,77,y-22,26,23,ice);rect(c,x,y-30,20,31,b?green:ink);
        for(let i=0;i<18;i++)rect(c,30+i*20,y+10,18,9,i<n?gold:gray);
        rect(c,30+(frame-1)*20,y+22,18,3,ink);
      }
      return 'B의 정지 시간은 약 '+Math.round(hold*1000/60)+'ms입니다. '+(frame<=hold?'아직 접촉 자세입니다.':'반동이 시작된 지 '+(frame-hold)+'프레임입니다.');
    });
  tune('1-8','한 방향으로 이동할 때의 카메라입니다. 흰 점은 플레이어, 녹색 구간은 카메라가 움직이지 않는 범위입니다.',
    [['데드존 반폭',0,80,5,50,' px'],['이동 거리',0,160,5,95,' px']],(c,half,step)=>{
      for(const b of [0,1]){
        const edge=b?half:0,offset=Math.max(0,step-edge),y=lane(c,b,'카메라 이동 '+offset+' px');
        rect(c,20,y-24,380,48,gray);
        rect(c,210-edge,y-24,2*edge,48,'#426344');
        for(let x=210-offset-200;x<400;x+=40)if(x>=20)rect(c,x,y+14,2,10,gold);
        dot(c,210+step-offset,y,8,ink);
      }
      return 'B에서는 '+Math.min(step,half)+'px만큼 화면 안에서 움직이고, 카메라는 나머지 '+Math.max(0,step-half)+'px를 따라갑니다.';
    });
  tune('1-9','최고 속도는 같습니다. 노란 점은 이동을 시작한 뒤 0.1초마다 찍은 위치입니다.',
    [['가속 시간',0,2,.1,1,'초'],['이동 시간',.1,2,.1,1.2,'초']],(c,ramp,t)=>{
      function position(t,r){return t>=r?t-r/2:t*t/(2*r)}
      for(const b of [0,1]){
        const r=b?ramp:0,y=lane(c,b,'최고 속도까지 '+r+'초');
        rect(c,24,y,370,3,gray);
        for(let i=0;i<=Math.round(t*10);i++)dot(c,24+position(i/10,r)*180,y,3,gold);
        rect(c,18+position(t,r)*180,y-23,12,19,b?green:ink);
      }
      return '같은 '+t+'초 동안 B가 이동한 거리는 A의 '+Math.round(100*position(t,ramp)/t)+'%입니다.';
    });
  tune('6-15','위에서 본 시야입니다. 점의 중심이 시야 안에 있고 거리 한계 이내일 때만 남기는 예시입니다.',
    [['시선 방향',-40,40,5,0,'°'],['표시 거리',20,150,5,90,' m']],(c,angle,range)=>{
      const counts=[];
      for(const b of [0,1]){
        const y=lane(c,b,b?'시야와 거리 검사':'시야만 검사'),a=angle*Math.PI/180;
        const radius=b?range:150;
        c.save();c.beginPath();c.rect(0,y-32,420,65);c.clip();
        c.beginPath();c.moveTo(32,y);c.arc(32,y,radius*2,a-.38,a+.38);c.closePath();c.fillStyle='#314e47';c.fill();
        let count=0;
        for(let i=0;i<18;i++){
          const dx=18+i*16,dy=Math.sin(i*2.37)*26;
          const visible=Math.abs(Math.atan2(dy,dx)-a)<=.38&&Math.hypot(dx,dy)<=radius*2;
          if(visible)count++;
          dot(c,32+dx,y+dy,4,visible?green:'#687279');
        }
        dot(c,32,y,5,gold);c.restore();text(c,count+' / 18',352,y+5);counts.push(count);
      }
      return '시야에 들어온 '+counts[0]+'개 중 거리 검사로 '+(counts[0]-counts[1])+'개를 더 제외합니다. 회색 점은 제외된 대상입니다.';
    });
  tune('6-1','두 작업을 순서대로 실행하는 예시입니다. 흰 선은 한 프레임에 쓸 수 있는 시간입니다.',
    [['목표 FPS',30,120,15,60,' FPS'],['추가 작업',0,24,1,10,' ms']],(c,fps,work)=>{
      const budget=1000/fps;
      for(const b of [0,1]){
        const total=8+b*work,y=lane(c,b,'작업 '+total+' ms');
        rect(c,18,y-10,380,20,gray);rect(c,18,y-10,88,20,ice);
        rect(c,106,y-10,b*work*11,20,total>budget?red:green);
        rect(c,18+budget*11,y-19,2,38,ink);
      }
      return '프레임 예산 '+budget.toFixed(2)+'ms. B는 '+Math.abs(budget-8-work).toFixed(2)+'ms'+(budget>=8+work?' 여유가 있습니다.':' 초과합니다.');
    });
  tune('12-24','바닥의 흑백 무늬를 가로 한 줄로 봅니다. 표본 위치를 바꾸며 어떤 줄이 더 크게 깜빡이는지 보세요.',
    [['픽셀당 텍셀',1,16,1,8,'개'],['표본 이동',0,8,.25,0,' texel']],(c,span,phase)=>{
      const level=Math.floor(Math.log2(span)),size=2**level;
      for(const b of [0,1]){
        const count=b?size:1,y=lane(c,b,'밉 '+(b?level:0)+' · '+count+'개씩 읽기');
        for(let x=0;x<48;x++){
          const start=Math.floor((x*span+phase)/count)*count;
          let sum=0;
          for(let n=0;n<count;n++)sum+=Math.floor((start+n)/4)%2;
          const v=35+200*sum/count;
          rect(c,18+x*8,y-22,8,44,'rgb('+v+','+v+','+v+')');
        }
      }
      return 'B는 가까운 하위 밉 한 단계를 골라 '+size+'개씩 평균합니다. 8개 이상을 묶으면 흑백 비율이 같아 이동해도 회색이 유지됩니다.';
    });
  function material(c,center,rough,metal){
    const radius=55;
    for(let y=-radius;y<=radius;y+=2)for(let x=-radius;x<=radius;x+=2){
      const nx=x/radius,ny=y/radius,z2=1-nx*nx-ny*ny;
      if(z2<0)continue;
      const nz=Math.sqrt(z2),light=Math.max(0,-nx*.45-ny*.55+nz*.7);
      const highlight=Math.max(0,-nx*.24-ny*.3+nz*.92)**(4+130*(1-rough)**3);
      const rgb=[217,129,65].map(value=>{
        const diffuse=value*(.12+.69*light)*(1-.88*metal);
        const specular=((1-metal)*220+metal*value)*(highlight*(1.2-.6*rough)+.13*metal);
        return Math.round(Math.min(255,diffuse+specular));
      });
      rect(c,center+x,96+y,2,2,'rgb('+rgb.join(',')+')');
    }
    const gray=value=>'hsl(0 0% '+value*100+'%)';
    for(const [i,label,color] of [[0,'바탕색','#d98141'],[1,'거칠기',gray(rough)],[2,'금속성',gray(metal)]]){
      const left=center-96+i*65;
      rect(c,left,165,18,18,ink);rect(c,left+1,166,16,16,color);
      text(c,label,left+21,179);
    }
  }
  const pbr={
    prompt:'같은 바탕색과 조명에서 B의 재질만 바꿉니다. 광택의 폭과 반사색을 보여 주는 간이 모형입니다.',
    controls:[['거칠기',0,100,5,70,'%'],['금속성',0,100,5,100,'%']],
    draw(c,r,m){
      text(c,'A · 비금속, 거칠기 20%',20,24);text(c,'B · 거칠기 '+r+'%, 금속성 '+m+'%',216,24,green);
      material(c,104,.2,0);material(c,314,r/100,m/100);
      return '구 아래 세 칸은 표면 전체에 같은 값을 넣은 재질 맵입니다. 거칠기와 금속성은 흰색에 가까울수록 값이 큽니다. 거칠기가 크면 광택이 퍼지고, 금속성이 크면 반사광에 바탕색이 더 많이 섞입니다.';
    }
  };
  for(const key of ['7-1','9-11'])tune(key,pbr.prompt,pbr.controls,pbr.draw);
})();
