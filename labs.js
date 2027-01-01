/* Small, deterministic experiments. Frame times, positions and counts are teaching examples. */
function title(c,s){label(c,s,16,24,'#ebf2e8',14);}
function note(c,s,x,y,col=dim){label(c,s,x,y,col,12);}
function lanes(c,w,h,p,rows){
  const top=46,step=(h-79)/rows.length;
  rows.forEach(([name,color,position],i)=>{
    const y=top+step*(i+.57),x=20+(w-44)*clamp(position);
    note(c,name,16,y-12,color);line(c,[[18,y+5],[w-18,y+5]],'#608079',1);dot(c,x,y+5,5,color);
  });
}
function interp(c,w,h,p){
  const ms=Math.round(p*500),last=Math.floor(ms/100)*100,display=Math.max(0,ms-100);
  const x=t=>20+(w-48)*t/500, y=h*.49;
  title(c,'100ms마다 수신 · 100ms 늦게 표시');note(c,'현재 '+ms+'ms   |   최신 수신 위치 '+last/10,16,50,amber);
  line(c,[[x(0),y],[x(500),y]],dim);
  for(let t=0;t<=500;t+=100){dot(c,x(t),y,5,t<=last?amber:'#49605c');note(c,String(t/10),x(t)-5,y+25)}
  if(last>=100){line(c,[[x(last-100),y-3],[x(last),y-3]],amber,2);dot(c,x(display),y,8,mint)}
  note(c,last<100?'첫 두 표본이 모일 때까지 대기':'표시 시각 '+display+'ms  →  위치 '+(display/10).toFixed(1),16,h-23,mint);
}
bind(['Entity interpolation'],interp);
function jumpPaths(c,w,h,p,name){
  const variable=name==='Variable jump height', dt=1/240, pts=[[],[]], v0=1.6,g=3.7, trigger=variable?.16:(v0-.35)/g, end=1.23;
  for(let side=0;side<2;side++){
    let y=0,v=v0;
    for(let i=0;i<=Math.ceil(end/dt);i++){const t=i*dt;pts[side].push(Math.max(0,y));
      if(variable&&side===1&&t-dt<trigger&&t>=trigger)v*=.42;
      const gravity=(!variable&&side===0&&Math.abs(v)<.35)?g*.5:g;
      y+=v*dt-.5*gravity*dt*dt;v-=gravity*dt;
    }
  }
  const x=t=>20+(w-40)*t,endY=h-48,scale=(h-112)/.39;
  title(c,variable?'같은 점프에서 버튼을 놓는 순간':'같은 점프 · 정점 부근의 중력만 변경');
  const m=x(trigger/end);line(c,[[m,56],[m,endY]],dim,1,[3,4]);
  note(c,variable?'짧은 입력 해제':'정점 구간 진입',m-15,47);
  for(const side of [1,0]){const arr=pts[side],col=side?amber:mint;
    line(c,arr.map((v,i)=>[x(i/(arr.length-1)),endY-v*scale]),col,2,side?[4,4]:[]);
    dot(c,x(p),endY-arr[Math.floor(p*(arr.length-1))]*scale,5,col)}
  note(c,variable?'실선 · 버튼 유지':'실선 · 버튼 유지 + 정점 중력 ½',16,h-15,mint);
  c.textAlign='right';note(c,variable?'점선 · 일찍 해제':'점선 · 일반 중력',w-14,h-15,amber);c.textAlign='left';
}
bind(['Variable jump height','Apex hang / gravity modulation'],jumpPaths);
function lift(c,w,h,p){
  title(c,'리프트가 멎은 뒤에 점프');const floor=h-37,dy=(h-100)*.29,dist=(h-110)*.59;
  for(let i=0;i<2;i++){const x=w*(i?.74:.26),t0=i?.52:.32,base=floor-clamp(p/.28)*dy;
    platform(c,x-w*.13,base,w*.26,14);
    const u=clamp((p-t0)/(i?.39:.60));block(c,x,base-arc(u)*dist*(i?.57:1),i?amber:mint);
    c.textAlign='center';note(c,i?'기다렸다 점프':'정지 직후 점프',x,h-10,i?amber:mint);c.textAlign='left';}
}
bind(['Momentum preservation'],lift);
function trauma(c,w,h,p){
  title(c,'두 번의 낙하 충격 · 남은 흔들림에 더하기');
  const t1=.32,t2=.49,tau=.19;
  const intensity=[t1,t2].reduce((sum,t)=>sum+(p>=t?.53*Math.exp(-(p-t)/tau):0),0);
  const y=h*.67;c.save();c.translate(Math.sin(p*174)*intensity*13,Math.cos(p*146)*intensity*10);
  platform(c,6,y,w-12,19);
  for(const [i,t] of [t1,t2].entries()){const u=clamp((p-(t-.25))/.25);block(c,w*(.34+.3*i),y-(1-u*u)*(h*.35),i?amber:mint)}
  c.restore();note(c,'남은 충격량',16,h-12);c.fillStyle=mint;c.fillRect(95,h-22,(w-116)*intensity,9);
}
bind(['Screen shake / trauma'],trauma);
function race(c,w,h,p){
  title(c,'같은 두 차량 · 추격 보정이 시작되는 지점');
  const lead=.13+.75*p, trailing=.02+.75*p,boost=.095*clamp((p-.3)/.55);
  lanes(c,w,h,p,[['선두 차량',dim,lead],['보정 끔 · 간격 유지',amber,trailing],['보정 켬 · 격차 축소',mint,trailing+boost]]);
  note(c,p<.3?'보정 전':'추격 보정 구간',16,h-10,p<.3?dim:mint);
}
bind(['Rubber-banding (difficulty)'],race);
function pacing(c,w,h,p,name){
  const hitch=name==='Hitches / stutter',ms=p*320;
  const samples=(intervals)=>{let t=0,i=0;while(t+intervals[i%intervals.length]<=ms)t+=intervals[i++%intervals.length];return t/320};
  title(c,'이동 속도는 동일 · 프레임 표시를 느리게 재생');
  lanes(c,w,h,p,[['고른 간격 · 16ms',mint,samples([16])],[hitch?'중간에 80ms 대기':'교대 간격 · 8 / 24ms',amber,samples(hitch?[16,16,16,16,80,16,16,16,16,16,16,16,16,16,16,16]:[8,24])]]);
  note(c,'마지막으로 표시한 위치가 다음 프레임까지 유지됩니다.',16,h-14);
}
bind(['Frame pacing','Hitches / stutter'],pacing);
function percentile(c,w,h,p){
  title(c,'가상 표본 100장 · 소요 시간순 정렬');const base=h-58,bw=(w-44)/100;
  for(let i=0;i<100;i++){const height=(h-105)*(i===99?1:.1);c.fillStyle=i===99?amber:mint;c.fillRect(18+i*bw,base-height,Math.max(1,bw-.5),height)}
  const last=p>=.5;note(c,last?'100번째 · 100ms': '1~99번째 · 각 10ms',16,48,last?amber:mint);
  note(c,last?'느린 1장 = 0.1초 → 1% low 10 FPS':'최근접 순위법 p99 = 99번째 값 → 10ms',16,h-22,last?amber:mint);
}
bind(['Percentile frame times (p99 / 1 % lows)'],percentile);
function paths(c,w,h,p){
  title(c,'한 픽셀을 지나는 세 경로 · 순서대로 누적');const start=[.08,.64],surface=[.38,.75],light=[.76,.24],stop=[.92,.75];
  const paths=[[start,surface,light],[start,surface,[.52,.4],stop],[start,surface,[.30,.34],light]];
  const val=clamp(p/.88)*3,idx=Math.min(2,Math.floor(val));dot(c,light[0]*w,light[1]*h,8,amber);
  const project=q=>[q[0]*w,q[1]*h];
  paths.slice(0,idx+1).forEach((path,i)=>{const n=path.length-1,limit=i<idx?n:clamp(val-i)*n,pts=path.slice(0,1+Math.floor(limit));if(limit<n){const a=path[Math.floor(limit)],b=path[Math.floor(limit)+1],f=limit%1;pts.push([a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f])}line(c,pts.map(project),i===idx?mint:'#789391',2)});
  note(c,'카메라',10,h*.64-10);note(c,'표면',w*.38-7,h*.75+20);note(c,'광원',w*.76+12,h*.24+5,amber);
  const count=Math.floor(val),contributions=[1,0,1].slice(0,count);
  const mean=count?contributions.reduce((a,b)=>a+b,0)/count:0;
  const gray=Math.round(255*mean);
  c.fillStyle='rgb('+gray+','+gray+','+gray+')';c.fillRect(17,h-30,18,18);
  c.strokeStyle=dim;c.strokeRect(17,h-30,18,18);
  note(c,count?'설명용 기여 ['+contributions.join(', ')+']  ·  평균 '+mean.toFixed(2):'완료된 경로 없음 · 첫 표본 계산 중',44,h-16);
}
bind(['Path tracing'],paths);
function softShadow(c,w,h,p){
  title(c,'같은 차폐물 · 바닥과의 거리 변화');const separation=(.5-.5*Math.cos(p*2*Math.PI));
  for(let i=0;i<2;i++){const cx=w*(i?.73:.27),y=h*.69,r=Math.min(w*.15,70),blur=i?1+separation*16:6;
    c.fillStyle='#a0ac92';c.fillRect(cx-r-8,y-10,2*r+16,24);c.save();c.filter='blur('+blur+'px)';c.fillStyle='#1e3030';c.fillRect(cx-r*.55,y-4,1.1*r,8);c.restore();
    c.fillStyle=amber;c.fillRect(cx-r*.5,y-11-separation*(h*.32),r,7);c.textAlign='center';note(c,i?'PCSS · 폭 변화':'고정 폭 PCF',cx,h-18,i?mint:dim);c.textAlign='left';}
}
bind(['PCF / PCSS soft shadows'],softShadow);
function boxProjection(c,w,h,p){
  title(c,'평면도 · 반사 방향으로 방 경계 찾기');const x0=w*.11,x1=w*.85,y0=55,y1=h-39,s=[w*.59,h*.64],probe=[w*.34,h*.52];
  c.strokeStyle=dim;c.strokeRect(x0,y0,x1-x0,y1-y0);
  const a=-1.8+.85*Math.sin(p*2*Math.PI),dx=Math.cos(a),dy=Math.sin(a);
  const t=Math.min((y0-s[1])/dy, (dx>0?x1-s[0]:x0-s[0])/dx),hit=[s[0]+t*dx,s[1]+t*dy];
  line(c,[s,hit],mint,3);line(c,[probe,hit],amber,2,[4,4]);dot(c,...s,5,mint);dot(c,...probe,5,amber);dot(c,...hit,5,'white');
  note(c,'표면',s[0]-10,s[1]+20,mint);note(c,'프로브',probe[0]-21,probe[1]+18,amber);
  note(c,'실선 · 반사 광선     점선 · 보정된 조회 방향',16,h-10);
}
bind(['Reflection probes / box projection'],boxProjection);
function sampleMask(c,w,h,p){
  title(c,'잎 경계 한 픽셀 · 4개 표본 확대');const n=Math.min(4,Math.floor(p*5));
  const size=Math.min(36,(h-93)/2),x=w*.5-size,y=43;
  for(let i=0;i<4;i++){c.fillStyle=i<n?mint:'#475958';c.fillRect(x+i%2*size,y+Math.floor(i/2)*size,size-2,size-2)}
  note(c,'예시 커버리지 '+n+' / 4 · 마스크 배치는 장치에 따라 다름',14,h-16);
}
bind(['Alpha to coverage'],sampleMask);
function events(c,w,h,p){
  title(c,'같은 연속 입력 · 처리 시점 비교');const xs=[.12,.22,.31,.55,.66],x=t=>92+(w-116)*t;
  const rows=[['입력',xs,dim],['디바운스',[.46,.81],mint],['스로틀',[.12,.55],amber]];
  rows.forEach(([name,events,color],i)=>{const y=55+i*(h-111)/2;note(c,name,14,y+4,color);line(c,[[x(0),y],[x(1),y]],'#59716b',1);
    events.forEach(t=>{if(t<=p)dot(c,x(t),y,5,color)})});
  line(c,[[x(p),40],[x(p),h-40]],dim,1,[3,3]);note(c,'예시 · 디바운스 대기 150ms / 스로틀 선행 호출 간격 250ms',12,h-15);
}
bind(['Debounce / throttle'],events);
function wind(c,w,h,p){
  title(c,'바람이 불 때 · 뿌리 고정');const gust=Math.sin(p*Math.PI*2),base=[w*.46,h*.84],joint=[base[0]+gust*w*.023,h*.55];
  line(c,[base,joint],amber,10);
  for(const side of [-1,1]){const branch=[joint[0]+side*w*.12+gust*w*.037,h*.34+side*gust*4];line(c,[joint,branch],amber,5);
    for(let i=0;i<4;i++){const lx=branch[0]+(i-1.5)*9+4*Math.sin(p*8*Math.PI+i),ly=branch[1]-9-3*Math.cos(p*8*Math.PI+i);
      line(c,[branch,[lx,ly]],mint,2);dot(c,lx,ly,4,mint)}}
  note(c,'줄기 · 느린 기울기     가지 · 휨     잎 · 빠른 흔들림',14,h-12);
}
bind(['Wind animation (trunk, branch, leaf)'],wind);
function regression(c,w,h,p,name){
  const diff=name==='Visual regression testing';title(c,diff?'고정된 메뉴·해상도에서 위치 변경 탐지':'같은 장면과 노출 · 블룸만 켜고 끄기');
  const cols=diff?3:2;
  const shift=Math.round(6*clamp((p-.15)/.55)),bloom=p>=.4;
  for(let i=0;i<cols;i++){const cx=w*(i+.5)/cols,y=h*.53;
    if(diff){const bw=Math.min(w*.20,104),bx=cx-bw*.5;c.strokeStyle=dim;c.strokeRect(bx-4,y-26,bw+8,52);
      if(i<2){c.fillStyle=mint;c.fillRect(bx,y-10+(i?shift:0),bw,16)}else{c.fillStyle=amber;c.fillRect(bx,y-10,bw,shift);c.fillRect(bx,y+6,bw,shift)}
    }else{if(i&&bloom){const r=Math.min(h*.22,48),g=c.createRadialGradient(cx,y,1,cx,y,r);g.addColorStop(0,'#ffd98c');g.addColorStop(1,'#ffd98c00');c.fillStyle=g;c.fillRect(cx-r,y-r,2*r,2*r)}dot(c,cx,y,8,'#fffbd8')}
    c.textAlign='center';note(c,diff?['승인 기준','현재 · '+shift+'px ↓','픽셀 차이'][i]:['A · 블룸 끔',bloom?'B · 블룸 켬':'B · 블룸 끔'][i],cx,h-22);c.textAlign='left';
  }
}
bind(['A/B captures','Visual regression testing'],regression);
function interfaceDemo(c,w,h,p,name){
  const inset=p>=.5, cx=w*.5,cy=h*.53;
  if(name==="Fitts's law"){
    title(c,'출발점과 거리를 고정 · 목표 폭만 변경');
    const a=w*.14,b=w*.78;
    for(let i=0;i<2;i++){
      const y=h*(i?.72:.42),size=i?36:12;
      line(c,[[a,y],[b,y]],dim,1,[3,4]);c.fillStyle='#40695e';c.fillRect(b-size/2,y-12,size,24);
      dot(c,a+(b-a)*clamp(p*1.25),y,4,i?mint:amber);note(c,i?'넓은 목표':'좁은 목표',a,y-17);
    }
  }else if(name==='Safe area / overscan'){
    title(c,'같은 화면 잘림 · HUD 위치만 변경');
    const x=w*.12,y=42,bw=w*.76,bh=h-80,margin=16;
    c.fillStyle='#567772';c.fillRect(x,y,bw,bh);c.save();c.beginPath();c.rect(x+margin,y+margin,bw-2*margin,bh-2*margin);c.clip();
    label(c,'HP 125',x+(inset?margin+6:2),y+margin+18,mint,17);
    c.restore();c.strokeStyle=amber;c.strokeRect(x+margin,y+margin,bw-2*margin,bh-2*margin);
    note(c,inset?'안전 여백 적용 · HP 전체 표시':'가장자리 배치 · 글자 앞부분 잘림',16,h-13);
  }else{
    title(c,'같은 네 수치 · 간격과 테두리만 변경');
    const gap=inset?13:0,unit=Math.min(w*.18,70);
    ['공격','28','방어','16'].forEach((s,i)=>{const x=cx+(i-1.5)*unit+(i<2?-gap:gap);
      c.textAlign='center';label(c,s,x,cy,mint,15);c.textAlign='left';});
    if(inset){c.strokeStyle='#719d89';for(const dir of [-1,1])c.strokeRect(cx+dir*(unit+gap)-unit*.9,cy-25,1.8*unit,36)}
    note(c,inset?'공격 28과 방어 16이 두 쌍으로 묶입니다.':'모든 간격이 같습니다.',16,h-16);
  }
}
bind(["Fitts's law",'Gestalt principles','Safe area / overscan'],interfaceDemo);
function world(c,w,h,p,name){
  const y=h*.64;
  if(name==='Emergence'){
    title(c,'물에 뜨는 상자 + 위에 설 수 있는 캐릭터');const x=w*(.21+.51*p);
    c.fillStyle='#326569';c.fillRect(0,y,w,h-y);for(let i=0;i<7;i++)line(c,[[w*(i/7+p*.08)-15,y+13],[w*(i/7+p*.08)+9,y+13]],dim,2);
    c.fillStyle=amber;c.fillRect(x-28,y-9,56,17);block(c,x,y-9-h*.22*Math.max(0,1-4*p),mint);
    note(c,p<.25?'물살을 따라 상자가 이동합니다.':'탑승한 캐릭터도 상자와 함께 이동합니다.',14,h-11);
  }else{
    title(c,'방 안에서 무슨 일이 있었을까?');const x=w*.42;
    c.fillStyle='#886e58';c.fillRect(x-50,y-45,100,48);for(let i=0;i<2;i++){dot(c,x-27+54*i,y-22,7,'#d7e5c8');dot(c,x-27+54*i,y-22,4,'#4a453d')}
    c.fillStyle='#678b7a';c.fillRect(x-75,y-32,15,21);c.save();c.translate(x+71,y+7);c.rotate(.75);c.fillRect(-8,-12,16,24);c.restore();
    for(let i=0;i<5;i++){c.save();c.translate(x+35+(w*.35)*i/5,y+22+i*2+(i%2)*6);c.rotate(1.12);c.fillStyle='#a8b49c';c.fillRect(-2,-5,4,10);c.restore()}
    if(p>.48)note(c,'두 잔 · 넘어진 의자 · 방 밖으로 이어진 발자국',14,h-11);
  }
}
bind(['Emergence','Environmental storytelling'],world);
function reflection(c,w,h,p,name){
  const signX=w*(.54+.58*p),edge=w*.82,y=h*.52;
  const visible=clamp((edge-signX+14)/28);
  title(c,'카메라 화면 경계를 벗어나는 간판');
  c.strokeStyle=dim;c.strokeRect(w*.12,37,w*.70,h-76);line(c,[[w*.12,y],[edge,y]],'#638d93',2);
  c.save();c.beginPath();c.rect(w*.12,37,w*.70,y-38);c.clip();c.fillStyle=amber;c.fillRect(signX-14,y-36,28,18);c.restore();
  const miss=name==='Screen-space reflections (SSR)',hybrid=name.startsWith('Hybrid');
  const rx=w*.47+p*w*.12;
  c.fillStyle=(!miss&&(!hybrid||visible>0))?amber:hybrid?'#789d9b':amber;
  if(!miss||visible>0)c.fillRect(rx-14,y+12,28*(miss?visible:1),12);
  note(c,visible>0?'간판이 화면에 보임':miss?'화면 자료에서 간판 누락':hybrid?'프로브의 단순 반사로 대체':'장면 광선은 화면 밖 간판에 적중',14,h-12);
}
bind(['Screen-space reflections (SSR)','Ray-traced reflections','Hybrid reflections (screen-space + ray traced + probe fallback)'],reflection);
function mountain(c,w,h,p){
  title(c,'같은 산색 · 대기 경로에 따라 대비 감소');
  const fog=p;for(let i=0;i<3;i++){const depth=2-i,shift=depth*.20;
    const col=[46,75,65].map((v,k)=>Math.round(v+([171,193,195][k]-v)*fog*(depth+.15)/2.2));
    c.fillStyle='rgb('+col.join(',')+')';c.beginPath();c.moveTo(0,h*.78);
    for(let j=0;j<=40;j++){const u=j/40;c.lineTo(u*w,h*(.67-shift*.64+.08*Math.sin(u*15+i*1.5)+.03*Math.sin(u*38+i)))}
    c.lineTo(w,h*.81);c.lineTo(0,h*.81);c.closePath();c.fill();}
  note(c,'대기 산란량 증가 → 먼 능선부터 하늘색에 가까워집니다.',14,h-13);
}
bind(['Aerial perspective'],mountain);
function adaptation(c,w,h,p){
  title(c,'밝은 바깥에서 동굴로 진입');
  const enter=.24,light=p<enter?1:.10+.65*(1-Math.exp(-5*(p-enter)));
  c.fillStyle=p<enter?'#9fbcaa':'#141c20';c.fillRect(w*.10,44,w*.80,h-95);
  for(let i=0;i<3;i++){c.fillStyle='rgb('+[87,112,98].map(n=>Math.round(n*light*(1+i*.12))).join(',')+')';c.fillRect(w*(.17+.19*i),h*(.48-.04*i),w*.09,h*(.20+.04*i))}
  note(c,p<enter?'야외 · 밝은 곳에 맞춘 노출':p<.39?'진입 직후 · 윤곽이 어두움':'눈 적응 · 같은 동굴의 기둥이 드러남',14,h-13);
}
bind(['Exposure / eye adaptation'],adaptation);
function shinyWindow(c,w,h,p){
  title(c,'같은 창틀의 반사 · 거칠기만 변경');
  for(let i=0;i<2;i++){const cx=w*(i?.74:.26),cy=h*.5,r=Math.min(w*.17,(h-95)*.5);c.save();
    c.beginPath();c.arc(cx,cy,r,0,2*Math.PI);c.clip();c.fillStyle='#365058';c.fillRect(cx-r,cy-r,2*r,2*r);
    c.filter=i?'blur(4px)':'none';c.fillStyle='#ddecda';const x=cx-r*.5+Math.sin(2*Math.PI*p)*r*.1;
    for(let j=0;j<4;j++)c.fillRect(x+j%2*r*.42,cy-r*.47+Math.floor(j/2)*r*.48,r*.30,r*.36);
    c.restore();c.textAlign='center';note(c,i?'거친 표면':'매끈한 표면',cx,h-16,i?amber:mint);c.textAlign='left';}
}
bind(['Glossy reflections'],shinyWindow);

