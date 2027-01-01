/* Coordinates are illustrative. The time axis is normalized to a single loop. */
const motions = new Map();
const bind = (names, paint) => names.forEach(name => motions.set(name, paint));
const mint = '#b6e9ac', amber = '#ffc283', dim = '#86a5a2';
const clamp = (x, lo=0, hi=1) => Math.max(lo, Math.min(hi,x));
function line(c,pts,color,width=2,dash=[]){
  c.save();c.strokeStyle=color;c.lineWidth=width;c.setLineDash(dash);c.beginPath();
  pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.stroke();c.restore();
}
function dot(c,x,y,r,color){c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill()}
function label(c,text,x,y,color=dim,size=13){c.fillStyle=color;c.font='600 '+size+'px "Malgun Gothic", sans-serif';c.fillText(text,x,y)}
function block(c,x,y,color){
  c.save();c.translate(x,y);c.fillStyle=color;c.beginPath();c.roundRect(-8,-16,16,16,4);c.fill();
  c.fillStyle='#203c39';c.fillRect(2,-12,3,4);c.restore();
}
function platform(c,x,y,w,h){
  c.fillStyle='#345552';c.fillRect(x,y,w,h);c.fillStyle='#83ac95';c.fillRect(x,y,w,3);
  for(let i=x+8;i<x+w-4;i+=15)line(c,[[i,y+7],[i-4,y+13]],'#53756e',1);
}
function jump(c,w,h,p){
  const left=26,right=w-25, edge=left+(right-left)*.32, landing=left+(right-left)*.83;
  const ground=h*.66, take=.39,land=.84;
  const pos=(t,assist)=>{
    const x=left+(right-left)*t;
    const fall=Math.max(0,t-.32);
    let y=ground+Math.min(h*.28,fall*fall*h*4.8);
    if(assist && t>=take){const u=clamp((t-take)/(land-take));y=ground+(1-u)*h*.024-4*u*(1-u)*h*.37}
    return [x,y];
  };
  label(c,'점프 입력 유예',18,25,'#e2eee5',15);
  platform(c,0,ground,edge,24);platform(c,landing,ground,w-landing,24);
  for(const [on,color] of [[false,amber],[true,mint]]){
    const end=on?1:.62;
    const points=Array.from({length:91},(_,i)=>pos(i*end/90,on));
    line(c,points,color,1.6,on?[]:[4,5]);const [x,y]=pos(Math.min(p,end),on);
    if(on)block(c,x,y,color);else dot(c,x,y-5,5,color);
  }
  const [ix,iy]=pos(take,true);line(c,[[ix,ground+26],[ix,ground-46]],'#d7ede078',1,[3,4]);
  label(c,'점프 입력',ix-22,ground-50,'#e0eae0',12);
  dot(c,22,h-16,4,mint);label(c,'유예 적용',33,h-12,mint);
  dot(c,119,h-16,4,amber);label(c,'미적용',130,h-12,amber);
}
bind(['Coyote time'],jump);
function traces(title,a,b,fnA,fnB,axis='진행 시간 →'){
  return (c,w,h,p)=>{
    const x0=28,y0=h-54,dx=w-58,dy=h-117;
    label(c,title,19,26,'#edf5eb',15);
    for(let i=0;i<=4;i++){const y=y0-dy*i/4;line(c,[[x0,y],[w-24,y]],'#50757260',1,[3,5])}
    for(const [fn,col,dash] of [[fnB,amber,[5,4]],[fnA,mint,[]]]){
      const pts=Array.from({length:151},(_,i)=>[x0+dx*i/150,y0-dy*clamp(fn(i/150))]);
      line(c,pts,col,2,dash);dot(c,x0+dx*p,y0-dy*clamp(fn(p)),5,col);
    }
    dot(c,21,h-17,4,mint);label(c,a,32,h-12,mint,12);
    const offset=47+c.measureText(a).width;dot(c,offset,h-17,4,amber);label(c,b,offset+10,h-12,amber,12);
    c.textAlign='right';label(c,axis,w-22,y0+20,dim,11);c.textAlign='left';
  };
}
const linear=t=>t, smooth=t=>t*t*(3-2*t), arc=t=>4*t*(1-t);
bind(['Acceleration curves'],traces('이동 키를 누른 뒤 속도','완만한 가속','즉시 가속',t=>smooth(clamp(t*1.6)),()=>1));
bind(['Deceleration / friction curves'],traces('키를 놓은 뒤 속도','얼음','흙',t=>1-clamp(t*1.1),t=>1-clamp(t*3.8)));
bind(['Fast fall'],traces('급강하 입력 전후의 높이','급강하','일반 점프',t=>t<.5?arc(t):1-clamp((t-.5)*3.8),arc));
bind(['Camera damping / smoothing'],traces('목표가 바뀐 뒤 카메라 위치','카메라','추적 대상',t=>t<.25?.15:.15+.73*(1-Math.exp(-7*(t-.25))),t=>t<.25?.15:.88));
bind(['Easing curves'],traces('패널이 이동한 거리','완급 적용','등속 이동',smooth,linear));
bind(['Input dead zones / response curves'],traces('스틱 기울기와 출력','데드존 적용','원래 입력',t=>clamp((t-.2)/.8)**1.4,linear,'스틱 기울기 →'));
bind(['Turn rate / sensitivity curves'],traces('스틱 기울기와 회전 속도','미세 조준 곡선','선형 감도',t=>t*t,linear,'스틱 기울기 →'));
bind(['Fresnel'],traces('표면을 보는 각도와 반사율','각도별 반사','정면 반사율',t=>.04+.96*(1-Math.cos(t*Math.PI/2))**5,()=>.04,'정면 → 스치는 각도'));
function collision(c,w,h,p,name){
  const hit=.45, x=w*.64, y=h*.64;
  label(c,name==='Hitstop'?'접촉 순간의 정지':name==='Impact frame'?'접촉 순간의 명암':'충격 이후의 카메라 변위',18,26,'#eef4ed',15);
  c.save();
  if(name.startsWith('Screen')&&p>hit){const a=12*Math.exp(-9*(p-hit));c.translate(a*Math.sin(p*104),a*Math.cos(p*131))}
  platform(c,0,y+2,w,28);
  const stop=name==='Hitstop'?.16:.02, after=clamp((p-hit-stop)/.39);
  const player=w*.16+(x-w*.16-17)*clamp(p/hit);
  block(c,player,y,mint);c.fillStyle=amber;c.fillRect(x+after*w*.23-9,y-26,20,26);
  if(p>=hit&&p<hit+stop){dot(c,x-10,y-16,5,'#fff');label(c,'접촉',x-36,y-48,amber)}
  if(name==='Impact frame' && p>=hit&&p<hit+.045){c.fillStyle='#eee9ca';c.fillRect(0,42,w,h-76);c.fillStyle='#192b2d';c.fillRect(x-15,y-38,28,38);line(c,[[x-47,y-62],[x-7,y-20],[x+32,y-61]],'#172729',7)}
  c.restore();label(c,'접근',18,h-14,dim);label(c,'접촉',w*.46,h-14,p>=hit?mint:dim);label(c,'반동',w*.8,h-14,after?mint:dim);
}
bind(['Hitstop','Impact frame'],collision);
function bounce(c,w,h,p){
  const t=p*2%1, ground=h*.75, y=ground-100*4*t*(1-t), a=1+.38*Math.exp(-t*17)+.38*Math.exp(-(1-t)*17)-.17*Math.abs(Math.cos(t*Math.PI));
  label(c,'접지 순간의 형태 변화',18,26,'#eef4ed',15);platform(c,0,ground,w,22);
  c.fillStyle=mint;c.beginPath();c.ellipse(w*.5,y-16/a,16*a,16/a,0,0,2*Math.PI);c.fill();
  label(c,'낙하 · 접지 · 반발',18,h-14,dim);
}
bind(['Squash and stretch'],bounce);
function resolution(c,w,h,p,name){
  const cx=w*.5,cy=h*.53,size=Math.min(66,h*.25)*(1-.58*p);
  const n=p<.35?22:p<.72?12:6;
  label(c,'거리 증가에 따른 형상 단순화',18,26,'#edf4e9',15);
  const poly=Array.from({length:n+1},(_,i)=>[cx+size*Math.cos(2*Math.PI*i/n),cy+size*Math.sin(2*Math.PI*i/n)]);
  c.fillStyle='#538f77';c.beginPath();poly.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.fill();line(c,poly,mint);
  poly.forEach(pt=>line(c,[[cx,cy],pt],'#9dcba066',1));
  label(c,'외곽 꼭짓점 '+n+'개',18,h-15,mint);
}
bind(['LOD (level of detail)'],resolution);
