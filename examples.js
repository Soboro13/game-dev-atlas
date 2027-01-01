function buffering(c,w,h,p){
  const x=t=>26+(w-52)*t, y=h*.64, land=.48, press=.40;
  label(c,'착지 전 입력을 저장한 경우',18,26,'#eef4ed',15);
  platform(c,0,y,w,20);
  const height=t=>t<land? (1-(t/land)**2)*h*.33:h*.37*arc(clamp((t-land)/.52));
  const points=Array.from({length:101},(_,i)=>[x(i/100),y-height(i/100)]);
  line(c,points,mint,2,[3,4]);block(c,x(p),y-height(p),mint);
  label(c,'입력',x(press)-22,y+44,amber);label(c,'착지',x(land)+5,y+44,mint);
  line(c,[[x(press),y+25],[x(land),y+25]],amber,4);
  label(c,p<press?'낙하 중':p<land?'점프 입력 저장':'착지 프레임에 점프 실행',18,53,p>=press?amber:dim,12);
}
bind(['Jump buffering'],buffering);
function surface(c,w,h,p,name){
  const distance=Math.min(w*.23,120),r=Math.min(w*.112,h*.26),y=h*.55,light=Math.sin(p*2*Math.PI)*.42;
  const pairs={
    'Anisotropy':['균일한 결','방향이 있는 결'],
    'Clear coat':['기본 재질','투명 코팅층'],
    'Bloom / glare':['원래 광원','번진 빛'],
    'Depth of field / bokeh':['초점면의 점광원','초점 밖의 점광원']
  };
  const names=pairs[name];
  [0,1].forEach(i=>{
    const cx=w*.5+(i?distance:-distance);
    const emitter=name==='Bloom / glare'||name==='Depth of field / bokeh';
    if(emitter){
      const amount=.5-.5*Math.cos(p*2*Math.PI);
      const radius=r*(.22+(i?amount*(name==='Bloom / glare'?1.03:.52):0));
      const g=c.createRadialGradient(cx,y,0,cx,y,radius);g.addColorStop(0,'#fffbd1');g.addColorStop(i?.45:.92,i?'#f8e39caa':'#fcebb1');g.addColorStop(1,'#ffe19a00');c.fillStyle=g;c.fillRect(cx-radius,y-radius,2*radius,2*radius);
      if(name==='Bloom / glare')dot(c,cx,y,r*.2,'#fffbd1');
    }else{
      const g=c.createRadialGradient(cx-r*.4,y-r*.5,2,cx,y,r*1.1);g.addColorStop(0,'#a1b9a9');g.addColorStop(.55,'#59817b');g.addColorStop(1,'#243d42');c.fillStyle=g;c.beginPath();c.arc(cx,y,r,0,Math.PI*2);c.fill();
      c.save();c.clip();const glow=(a,b,k)=>{c.save();c.translate(cx+(name==='Anisotropy'?0:r*light),y-r*.32);c.rotate(name==='Anisotropy'?p*Math.PI:-.36);c.scale(a,b);const g=c.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,'rgba(255,251,211,'+k+')');g.addColorStop(1,'rgba(252,248,209,0)');c.fillStyle=g;c.fillRect(-1,-1,2,2);c.restore()};
      if(name==='Clear coat'){glow(r*.66,r*.54,.68);if(i)glow(r*.21,r*.13,1)}
      else if(name==='Anisotropy')glow(r*(i?.75:.32),r*(i?.10:.32),1);
      else glow(r*(i?.83:.23),r*(i?.67:.22),i?.72:1);
      c.restore();
    }
    c.textAlign='center';label(c,names[i],cx,y+r+29,i?mint:dim,13);c.textAlign='left';
  });
  label(c,names.join(' / '),18,26,'#edf4e9',15);
}
bind(['Anisotropy','Clear coat','Bloom / glare','Depth of field / bokeh'],surface);
function frameEffect(c,w,h,p,name){
  const x=w*(.19+p*.59),y=h*.55,r=Math.min(24,w*.04);
  label(c,name==='Motion blur'?'노출 중 이동한 구간':name==='Motion vectors'?'이전 위치에서 현재 위치로':'이전 프레임의 색이 남은 자리',18,26,'#edf4e9',15);
  if(name==='Motion vectors'){
    dot(c,x-35,y,r,'#496361');line(c,[[x-32,y-35],[x,y-35],[x-7,y-39]],amber,2);
  }else{
    const n=name==='Motion blur'?24:4;
    for(let i=n;i>0;i--){c.globalAlpha=(1-i/(n+1))*(name==='Motion blur'?.18:.5);dot(c,x-i*(name==='Motion blur'?1.6:12),y,r,mint)}c.globalAlpha=1;
  }
  dot(c,x,y,r,mint);label(c,'이동 방향 →',18,h-16,dim);
}
bind(['Ghosting','Motion blur','Motion vectors'],frameEffect);
function focusGrid(c,w,h,p,name){
  const top=48, width=Math.min(64,(w-64)/4,(h-top-23)/2),gap=6,x=(w-4*width-3*gap)/2;
  const focus=name==='Focus states / controller navigation',stage=Math.min(5,Math.floor(p*6));
  const active=focus?[0,1,2,6,7,7][stage]:Math.min(7,Math.floor(p*9)-1);
  const actions=['시작','오른쪽 →','오른쪽 →','아래 ↓','오른쪽 →','확인 · 장비 착용'];
  label(c,focus?'패드 입력  '+actions[stage]:'자리를 먼저 확보한 뒤 콘텐츠 표시',18,26,'#edf4e9',15);
  for(let i=0;i<8;i++){const px=x+i%4*(width+gap),py=top+Math.floor(i/4)*(width+gap);
    const ready=focus||i<=active;
    c.fillStyle=focus&&i===active?'#336951':'#30484d';c.fillRect(px,py,width,width);
    if(ready)dot(c,px+width/2,py+width/2,width*.19,i%2?amber:mint);
    else line(c,[[px+9,py+width/2],[px+width-9,py+width/2]],'#53706e',5);
    if(focus&&i===active){c.strokeStyle=mint;c.lineWidth=3;c.strokeRect(px,py,width,width);if(stage===5)label(c,'✓',px+4,py+14,amber)}
  }
}
bind(['Focus states / controller navigation','Skeleton screens / placeholders'],focusGrid);
