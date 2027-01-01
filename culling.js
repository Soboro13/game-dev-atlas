/* Top-down visibility diagrams use local world coordinates. Dashed geometry is diagnostic. */
const cullingDrawing = (() => {
  const ink='#ecf3ef', dim='#a2b6b4', active='#aee4a1', ray='#75c7db', hidden='#82969b', amber='#ffc579';
  const worldW=294,worldH=138;
  function line(c,points,color,width=1.5,dashed=false){
    c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.strokeStyle=color;c.lineWidth=width;c.setLineDash(dashed?[4,3]:[]);c.stroke();c.setLineDash([]);
  }
  function polygon(c,points,fill,stroke){
    c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();
    if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=1.4;c.stroke()}
  }
  function label(c,text,x,y,color=ink,size=13,align='left'){
    c.fillStyle=color;c.font='600 '+size+'px "Malgun Gothic",sans-serif';c.textAlign=align;c.fillText(text,x,y);c.textAlign='left';
  }
  function camera(c,x,y,angle){
    c.save();c.translate(x,y);c.rotate(angle);polygon(c,[[9,0],[-6,-5],[-4,0],[-6,5]],'#ffcc7a','#fff0bd');c.restore()
  }
  function object(c,id,x,y,on,ghost,r=9){
    if(!on&&!ghost)return;
    c.fillStyle=on?'#315344':'#2c383b';
    c.fillRect(x-r,y-r,r*2,r*2);
    line(c,[[x-r,y-r],[x+r,y-r],[x+r,y+r],[x-r,y+r],[x-r,y-r]],on?active:hidden,1.5,!on);
    label(c,id,x,y+4,on?ink:dim,11,'center')
  }
  const objects=[['A',91,36],['B',150,64],['C',218,114],['D',265,22]];
  function items(c,points,test,ghost){
    return points.map(([id,x,y])=>{const on=test(x,y);object(c,id,x,y,on,ghost);return [id,on]});
  }
  function frustum(c,p,ghost){
    const x=27,y=70,angle=(p-.5)*.89,half=.30,near=14,far=222;
    const co=Math.cos(angle),si=Math.sin(angle),slope=Math.tan(half);
    function local(z,side){return [x+co*z-si*side,y+si*z+co*side]}
    polygon(c,[local(near,-near*slope),local(far,-far*slope),local(far,far*slope),local(near,near*slope)],'#274845',ray);
    line(c,[[x,y],local(far,0)],'#82aca7',1,true);
    const states=items(c,objects,(ox,oy)=>{
      const dx=ox-x,dy=oy-y,z=co*dx+si*dy,k=-si*dx+co*dy;
      // Test the entire axis-aligned square against each of the four planes.
      const r=9,depthExtent=r*(Math.abs(co)+Math.abs(si));
      const lowExtent=r*(Math.abs(-si+slope*co)+Math.abs(co+slope*si));
      const highExtent=r*(Math.abs(si+slope*co)+Math.abs(-co+slope*si));
      return z+depthExtent>=near&&z-depthExtent<=far&&k+slope*z>=-lowExtent&&slope*z-k>=-highExtent;
    },ghost);camera(c,x,y,angle);return {states,status:'회전하는 카메라',end:'시야와 경계가 겹치면 유지'};
  }
  function occlusion(c,p,ghost){
    const x=20,y=18+p*104,wallX=118,lo=49,hi=92;
    const atEdge=wy=>y+(wy-y)*(worldW-x)/(wallX-x);
    polygon(c,[[wallX,lo],[worldW,atEdge(lo)],[worldW,atEdge(hi)],[wallX,hi]],'#34383a');
    for(const wy of [lo,hi])line(c,[[x,y],[worldW,atEdge(wy)]],'#9a865f',1,true);
    line(c,[[wallX,lo],[wallX,hi]],amber,6);
    const points=[['A',77,74],['B',175,69],['C',232,35],['D',242,108]];
    const states=items(c,points,(ox,oy)=>{
      if(ox-9<=wallX)return true;
      return [-9,9].some(dx=>[-9,9].some(dy=>{const iy=y+(oy+dy-y)*(wallX-x)/(ox+dx-x);return iy<lo||iy>hi}))
    },ghost);camera(c,x,y,0);return {states,status:'카메라가 옆으로 이동',end:'벽 뒤에 완전히 숨으면 제외'};
  }
  function distance(c,p,ghost){
    const x=33+158*p,y=73,radius=83;
    c.beginPath();c.arc(x,y,radius,0,Math.PI*2);c.fillStyle='#254742';c.fill();c.strokeStyle=ray;c.lineWidth=1.5;c.stroke();
    line(c,[[x,y],[x+radius,y]],ray,1,true);label(c,'반경',x+38,y-5,ray,11);
    const states=items(c,objects,(ox,oy)=>Math.hypot(ox-x,oy-y)<=radius,ghost);
    camera(c,x,y,0);return {states,status:'고정된 거리 기준',end:'소품 중심과 카메라의 거리'};
  }
  function portal(c,p,ghost){
    const x=28,y=93,angle=-.83+1.52*p,half=.25;
    let low=angle-half,high=angle+half;
    const walls=[[107,56,97],[204,49,76]],roomEdges=[0,107,204,worldW],states=[['A',true]];
    const project=(angle,z)=>y+Math.tan(angle)*(z-x);
    polygon(c,[[x,y],[107,project(low,107)],[107,project(high,107)]],'#285053',ray);
    for(const [i,[z,top,bottom]] of walls.entries()){
      low=Math.max(low,Math.atan2(top-y,z-x));high=Math.min(high,Math.atan2(bottom-y,z-x));
      const visible=low<high;states.push([i===0?'B':'C',visible]);
      if(visible){const far=roomEdges[i+2];polygon(c,[[z,project(low,z)],[far,project(low,far)],[far,project(high,far)],[z,project(high,z)]],'#285053',ray)}
    }
    states.forEach(([id,on],i)=>object(c,id,(roomEdges[i]+roomEdges[i+1])/2,27,on,ghost));
    for(const [z,top,bottom] of walls){line(c,[[z,0],[z,top]],amber,4);line(c,[[z,bottom],[z,worldH]],amber,4);line(c,[[z,top],[z,bottom]],ray,1,true)}
    camera(c,x,y,angle);return {states,status:'A에서 두 문을 관찰',end:'앞 문을 통과한 시야만 전달'};
  }
  function pvs(c,p,ghost){
    const cuts=[73,147,221],gaps=[35,104,35],path=[[26,67],[73,35],[109,62],[147,104],[183,75],[221,35],[267,60]];
    const u=p*(path.length-1),i=Math.min(path.length-2,Math.floor(u)),f=u-i;
    const x=path[i][0]+(path[i+1][0]-path[i][0])*f,y=path[i][1]+(path[i+1][1]-path[i][1])*f;
    const region=cuts.filter(z=>x>=z).length,names=['A','B','C','D'],table=['ABC','ABCD','ABCD','BCD'];
    const states=names.map((id,i)=>{
      const on=table[region].includes(id);
      if(on){c.fillStyle=i===region?'#37533f':'#263d39';c.fillRect(i*73.5+1,1,72,136)}
      object(c,id,37+i*73.5,23,on,ghost);return [id,on]
    });
    cuts.forEach((z,i)=>{line(c,[[z,0],[z,gaps[i]-11]],amber,4);line(c,[[z,gaps[i]+11],[z,worldH]],amber,4)});
    line(c,path,'#7d9990',1,true);camera(c,x,y,0);
    return {states,status:'현재 구역 '+names[region]+' · 표 조회',end:'미리 저장한 후보  '+table[region].split('').join(' · ')};
  }
  function size(c,p,ghost){
    const zoom=.45+1.75*p,base=[3.5,5.5,10,16];
    const states=base.map((d,i)=>{
      const diameter=zoom*d,on=diameter>=6,x=47+66*i,y=65;
      if(on||ghost){c.beginPath();c.arc(x,y,diameter/2,0,Math.PI*2);c.fillStyle=on?active:hidden;if(on)c.fill();else{c.strokeStyle=hidden;c.setLineDash([2,2]);c.stroke();c.setLineDash([])}}
      label(c,'ABCD'[i],x,99,ink,14,'center');label(c,diameter.toFixed(1)+' px',x,117,dim,11,'center');return ['ABCD'[i],on]
    });label(c,'화면 투영 지름',12,21,ray,12);
    return {states,status:'같은 거리에서 줌 변경',end:'기준 지름 6 px'};
  }
  function backface(c,p,ghost){
    const theta=p*Math.PI*1.85,co=Math.cos(theta),cx=146;
    const pts=[[cx-56*co,108],[cx+56*co,108],[cx,22]],front=co>=0;
    if(front)polygon(c,pts,'#38614b',active);
    else if(ghost)line(c,[...pts,pts[0]],hidden,2,true);
    if(front||ghost)pts.forEach(([x,y],i)=>label(c,'ABC'[i],x,y+(i===2?-5:17),ink,12,'center'));
    return {states:[['면 ABC',front]],status:'삼각형 하나를 회전',end:front?'감김 방향 · 앞면':'감김 방향 · 뒷면'};
  }
  const scenes={frustum,occlusion,distance,portal,pvs,size,backface};
  return (c,w,h,p,kind='frustum',ghost=true)=>{
    const scale=Math.min(w/446,h/213);c.save();c.translate((w-446*scale)/2,(h-213*scale)/2);c.scale(scale,scale);
    c.fillStyle='#182d31';c.fillRect(8,34,302,146);c.save();c.translate(12,38);c.beginPath();c.rect(0,0,worldW,worldH);c.clip();
    for(let x=0;x<worldW;x+=18)line(c,[[x,0],[x,worldH]],'#244045',.7);
    for(let y=0;y<worldH;y+=18)line(c,[[0,y],[worldW,y]],'#244045',.7);
    const state=scenes[kind](c,p,ghost);c.restore();
    label(c,state.status,11,25,ink,15);label(c,'판정 결과',328,25,dim,13);
    state.states.forEach(([name,on],i)=>{
      const y=55+30*i;label(c,name,329,y,ink,13);
      label(c,on?'후보':'제외',426,y,on?active:dim,13,'right');
      line(c,[[328,y+8],[428,y+8]],'#365054',1)
    });
    label(c,state.end,11,201,ray,13);c.restore();
  };
})();
const cullingKey='Culling (frustum, occlusion, distance, small-object)';
const cullingObservations={
  frustum:'노란 카메라는 제자리에서 회전합니다. 사각형의 중심이 시야 밖에 있어도 한 모서리가 파란 경계에 걸치면 오른쪽 표에 후보로 남습니다.',
  occlusion:'주황색 벽의 양 끝에서 뻗은 점선을 따라가세요. B의 네 모서리가 모두 점선 사이에 들어갈 때만 B가 제외됩니다.',
  distance:'카메라와 함께 움직이는 원의 반지름은 일정합니다. 원이 소품의 중심을 지나는 순간에 오른쪽 표가 바뀝니다.',
  portal:'재생 막대를 가운데로 옮긴 뒤 양쪽으로 조금씩 움직여 보세요. 파란 시야가 첫 번째 문에 닿아도 두 번째 문까지 이어지려면 각도가 더 맞아야 합니다.',
  pvs:'노란 카메라를 한 방 안에서 움직이면 후보 표가 유지됩니다. A에서 B로 문턱을 넘는 순간 D가 후보에 추가됩니다.',
  size:'재생 막대를 옮겨 B의 투영 지름을 6픽셀 위아래로 바꿔 보세요. 거리를 고정해도 확대율에 따라 판정이 달라집니다.',
  backface:'삼각형이 옆으로 돌아서면 아래쪽 A와 B의 순서가 바뀝니다. 제외한 대상 표시를 끄면 뒷면을 향하는 구간에서 삼각형이 사라집니다.'
};
motions.set(cullingKey,(c,w,h,p)=>cullingDrawing(c,w,h,p));
motionNotes.set(cullingKey,'삼각형은 카메라, 사각형은 물체입니다. 회전하는 시야에 일부라도 걸친 사각형은 후보로 남습니다.');
