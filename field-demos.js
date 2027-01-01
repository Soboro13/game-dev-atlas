/* Matched before/after illustrations with one controlled input per experiment. */
function demonstrate(term,caption,draw){bind([term],draw);motionNotes.set(term,caption);}
const tau=Math.PI*2;
function cardScene(c,w,h,p,titleText,choices,draw){
  title(c,titleText);
  const area={w:(w-46)/2,h:h-89};
  for(let i=0;i<2;i++){const x=15+i*(area.w+16),y=43;
    c.save();c.translate(x,y);c.beginPath();c.rect(0,0,area.w,area.h);c.clip();
    c.fillStyle='#223d43';c.fillRect(0,0,area.w,area.h);draw(c,area.w,area.h,i,p);c.restore();
    c.textAlign='center';note(c,choices[i],x+area.w/2,h-17,i?mint:dim);c.textAlign='left';
  }
}
function hash(j){const n=Math.sin(j*47.763+1.109)*3529.47;return n-Math.floor(n);}
function blade(c,x,y,len,bend,col){c.fillStyle=col;c.beginPath();c.moveTo(x-2,y);c.quadraticCurveTo(x+bend*.1,y-len*.67,x+bend,y-len);c.quadraticCurveTo(x+bend*.39,y-len*.6,x+2,y);c.fill()}
demonstrate('Grass blades','같은 바람을 받는 풀밭입니다. 오른쪽에서는 밑동은 지면에 남고, 각 잎의 끝이 길이와 바람에 따라 다르게 휩니다.',(c,w,h,p)=>cardScene(c,w,h,p,'풀의 접지점과 움직이는 잎 끝',['정지한 풀','바람에 휘는 풀'],(c,W,H,i)=>{
  for(let j=0;j<55;j++){const x=hash(j)*W,y=H*(.66+.26*hash(j+99)),len=H*(.19+.30*hash(j+20));
    blade(c,x,y,len,i*len*.4*Math.sin(tau*p+x/W*2),j%3?'#86b98a':'#badd92');}
}));
demonstrate('Procedural scattering','같은 난수 후보를 같은 순서로 늘려 놓습니다. 오른쪽에서는 이미 놓인 돌과 너무 가까운 후보를 제외하므로 돌 사이의 최소 간격이 남습니다.',(c,w,h,p)=>cardScene(c,w,h,p,'같은 후보 · 최소 간격 검사',['모든 후보 배치','가까운 후보 제외'],(c,W,H,i)=>{
  const accepted=[];for(let j=0;j<Math.max(1,Math.floor(p*80));j++){const x=8+hash(j*2)*(W-16),y=8+hash(j*2+1)*(H-16);
    if(i&&accepted.some(a=>Math.hypot(x-a[0],y-a[1])<15))continue;
    accepted.push([x,y]);dot(c,x,y,4+hash(j+15)*2,dim);}
}));
demonstrate('Leaf litter','낙엽 수와 모양은 같습니다. 오른쪽은 홈에 쌓이는 위치 규칙을 더해 낙엽 띠와 드러난 지면이 구별됩니다.',(c,w,h,p)=>cardScene(c,w,h,p,'숲 바닥 · 낙엽의 분포',['균일 분포','홈에 모인 분포'],(c,W,H,i)=>{
  const groove=x=>H*(.46+.14*Math.sin(x/W*6));line(c,Array.from({length:40},(_,k)=>[W*k/39,groove(W*k/39)]),'#4e6054',8);
  for(let j=0;j<Math.floor(10+80*p);j++){const x=hash(j)*W,y=i&&j%4?groove(x)+(hash(j+71)-.5)*18:hash(j+61)*H;
    c.save();c.translate(x,y);c.rotate(hash(j+13)*Math.PI);c.fillStyle=j%2?'#cba473':'#ac875e';c.beginPath();c.ellipse(0,0,4,2,0,0,tau);c.fill();c.restore();}
}));
demonstrate('Biome / ecotope rules','같은 지도에 왼쪽에서 오른쪽으로 수분이 증가하는 조건을 주었습니다. 오른쪽에서는 건조한 구역에 관목, 젖은 구역에 갈대가 모입니다.',(c,w,h,p)=>cardScene(c,w,h,p,'식생 후보는 같고 수분 규칙만 변경',['규칙 없이 혼합','수분에 따라 배치'],(c,W,H,i)=>{
  const g=c.createLinearGradient(0,0,W,0);g.addColorStop(0,'#675f46');g.addColorStop(1,'#355956');c.fillStyle=g;c.fillRect(0,0,W,H);
  for(let j=0;j<Math.floor(12+p*35);j++){const x=hash(j)*W,y=12+hash(j+74)*(H-20);
    if((i?x/W:hash(j+36))>.5){for(let k=-1;k<2;k++)blade(c,x+k*2,y,12,k*4,'#bdd498')}else{dot(c,x,y-2,4,'#799069');dot(c,x+3,y,3,'#a6aa72')}}
}));
demonstrate('Cloth simulation','두 망토의 위쪽 고정점은 같은 움직임을 따릅니다. 오른쪽은 연결된 점들의 거리 제약과 관성으로 아래쪽이 뒤늦게 흔들립니다.',(c,w,h,p)=>cardScene(c,w,h,p,'같은 고정점 이동 · 연결된 천 조각',['고정된 장식','거리 제약을 둔 천'],(c,W,H,side)=>{
  const n=8,len=H*.68/(n-1),anchor=t=>W*(.45+.18*Math.sin(t*tau));
  const pts=Array.from({length:n},(_,j)=>({x:anchor(0),y:12+j*len,oldX:anchor(0),oldY:12+j*len}));
  if(side){const frames=Math.floor(p*120);
    for(let k=1;k<=frames;k++){for(let j=1;j<n;j++){const q=pts[j],x=q.x,y=q.y;q.x+=(x-q.oldX)*.989;q.y+=(y-q.oldY)*.989+.20;q.oldX=x;q.oldY=y;}
      pts[0].x=anchor(k/120);
      for(let pass=0;pass<10;pass++)for(let j=1;j<n;j++){const a=pts[j-1],b=pts[j],dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)||1,s=(d-len)/d;
        if(j>1){a.x+=dx*s*.5;a.y+=dy*s*.5}b.x-=dx*s*(j===1?1:.5);b.y-=dy*s*(j===1?1:.5);}
    }
  }else pts.forEach(q=>q.x=anchor(p));
  line(c,pts.map(q=>[q.x,q.y]),side?mint:dim,8);for(const q of pts)dot(c,q.x,q.y,2,'#234d40');dot(c,pts[0].x,12,6,amber);
}));
demonstrate('Silhouette detail','두 가방에 같은 손잡이를 그렸습니다. 내부 명암을 검게 없애면 실루엣 밖으로 솟은 손잡이만 윤곽으로 구별됩니다.',(c,w,h,p)=>cardScene(c,w,h,p,'손잡이가 내부에 있는가, 외곽을 바꾸는가',['표면에 그린 손잡이','밖으로 솟은 손잡이'],(c,W,H,i)=>{
  c.fillStyle='#9eb5ad';c.fillRect(0,0,W,H);const x=W*.24,y=H*.45,bw=W*.52,bh=H*.34;
  c.fillStyle=p<.45?'#41635e':'#142423';c.fillRect(x,y,bw,bh);c.strokeStyle=p<.45?'#83a69a':'#142423';c.lineWidth=6;
  c.beginPath();c.arc(W*.5,i?y+2:y+bh*.70,Math.min(bh*.38,bw*.24),Math.PI,tau);c.stroke();
}));
demonstrate('Snow / dust accumulation','같은 도형에서 눈의 양을 늘립니다. 위를 향한 면에 쌓이고 수직 벽과 아래쪽 면은 드러나는지 보세요.',(c,w,h,p)=>cardScene(c,w,h,p,'방향에 따른 눈의 축적',['눈이 오기 전','상향 면에 적설'],(c,W,H,i)=>{
  const x=W*.20,y=H*.52;for(let j=0;j<2;j++){const xx=x+W*.34*j,yy=y-j*H*.20;c.fillStyle='#536d66';c.fillRect(xx,yy,W*.35,H*.41+j*H*.2);
    if(i){c.fillStyle='#dbece5';c.fillRect(xx,yy-2-p*8,W*.35,2+p*8)}}
  if(i)for(let k=0;k<27;k++)dot(c,hash(k)*W,((hash(k+80)+p)%1)*H*.72,1.3,'#dbece5');
}));
function optics(c,w,h,p,name){
  const specs={
    'White balance':['전구 아래 회색 카드','따뜻한 색 치우침','중립 보정'],
    'Vignetting':['같은 표면의 중심과 모서리','균일한 밝기','주변부 감광'],
    'Lens distortion':['같은 격자 · 반경별 좌표 이동','원래 격자','렌즈 왜곡'],
    'Chromatic aberration':['같은 흰 경계 · RGB 상 위치','채널 정렬','색 채널 어긋남'],
    'Film grain / sensor noise':['정지된 벽을 연속 촬영','기준 영상','시간에 따라 바뀌는 입자'],
    'Halation':['고대비 경계에 남는 따뜻한 번짐','원래 경계','할레이션 근사'],
    'Disocclusion':['같은 기둥이 이동한 뒤 벽의 표본 출처','이전 프레임','현재 · 새로 보이는 영역']
  };
  const [head,a,b]=specs[name];cardScene(c,w,h,p,head,[a,b],(c,W,H,i)=>{
    if(name==='Lens distortion'){
      function warp(x,y){const xx=2*x/W-1,yy=2*y/H-1,k=i*(.07+.07*p)*(xx*xx+yy*yy);return [W*.5*(1+xx*(1+k)),H*.5*(1+yy*(1+k))]}
      for(let j=1;j<10;j++){for(const vertical of [false,true]){line(c,Array.from({length:31},(_,k)=>warp((vertical?j/10:k/30)*W,(vertical?k/30:j/10)*H)),mint,1.4)}}return;
    }
    if(name==='Chromatic aberration'){
      c.fillStyle='#060a0b';c.fillRect(0,0,W,H);c.globalCompositeOperation='lighter';
      ['#f00000','#00f000','#0000f0'].forEach((col,k)=>{const shift=i*(k-1)*(2+2*p);c.fillStyle=col;c.fillRect(W*.65+shift,H*.22,5,H*.53);c.fillRect(W*.49+shift,H*.46,W*.34,4)});return;
    }
    if(name==='Disocclusion'){
      const old=W*.34,width=W*.18,now=old+i*.32*W*p;
      for(let j=0;j<10;j++){c.fillStyle=j%2?'#607e71':'#789384';c.fillRect(j*W/10,0,W/10,H)}
      if(i){c.fillStyle='#e8b87d';c.fillRect(old,0,Math.min(now-old,width),H)}
      c.fillStyle='#284448';c.fillRect(now,0,width,H);return;
    }
    if(name==='Halation'){
      c.fillStyle='#10191a';c.fillRect(0,0,W,H);const x=W*(.46+.05*Math.sin(tau*p));
      if(i){c.save();c.filter='blur(6px)';c.fillStyle='#ff7954';c.fillRect(x-4,H*.18-2,W*.15+8,H*.61+4);c.restore()}
      c.fillStyle='#fbfde2';c.fillRect(x,H*.18,W*.15,H*.61);return;
    }
    if(name==='White balance'){
      const amount=i?p:0;
      const gains=[1+.16*(1-amount),1,.71+.29*amount];
      const neutral=value=>'rgb('+gains.map(g=>Math.round(value*g)).join(',')+')';
      c.fillStyle=neutral(59);c.fillRect(0,0,W,H);
      [211,153,96].forEach((value,j)=>{c.fillStyle=neutral(value);c.fillRect(W*(.1+.27*j),H*.32,W*.23,H*.37)});
      c.fillStyle='#102326';c.fillRect(0,H-23,W,23);
      label(c,'보정 '+Math.round(amount*100)+'%',6,H-7,'#edf5e7',12);return;
    }
    c.fillStyle='#91a39d';c.fillRect(0,0,W,H);
    if(i&&name==='Vignetting'){const g=c.createRadialGradient(W/2,H/2,H*.08,W/2,H/2,Math.hypot(W,H)*.51);g.addColorStop(0,'#10252100');g.addColorStop(1,'rgba(9,22,19,'+(.45+.5*p)+')');c.fillStyle=g;c.fillRect(0,0,W,H)}
    if(i&&name==='Film grain / sensor noise'){for(let j=0;j<850;j++){const value=hash(j+Math.floor(p*60)*1000);c.fillStyle=value>.5?'#dce8dc':'#41554f';c.globalAlpha=.15+value*.27;c.fillRect(hash(j)*W,hash(j+801)*H,1.8,1.8)}}
  });
}
for(const [en,caption] of Object.entries({
  'White balance':'따뜻한 빛 아래에서 같은 회색 카드 세 장을 찍었습니다. 왼쪽은 기준 사진입니다. 오른쪽은 재생할수록 붉은 채널을 낮추고 푸른 채널을 높여 끝에서 회색 카드의 세 채널 값이 같아집니다.',
  'Vignetting':'중앙과 모서리에 같은 색을 깔았습니다. 오른쪽은 주변부 감광이 강해지지만 중심에는 같은 밝기가 남습니다.',
  'Lens distortion':'가로·세로 선을 같은 간격으로 놓았습니다. 오른쪽은 중심과의 거리에 따라 좌표를 옮겨 가장자리에서 곡률이 커집니다.',
  'Chromatic aberration':'흰 십자선의 구성 색을 오른쪽에서만 서로 다른 위치에 그립니다. 밝은 경계의 양쪽에서 다른 색이 갈라집니다.',
  'Film grain / sensor noise':'회색 면과 카메라를 고정했습니다. 오른쪽에서 프레임마다 달라지는 미세한 점들이 장면 표면과 별도로 보입니다.',
  'Halation':'같은 밝은 면의 가장자리를 보세요. 오른쪽에만 필름 안에서 되돌아온 빛을 본뜬 따뜻한 색의 띠가 생깁니다.',
  'Disocclusion':'왼쪽 기둥이 가렸던 벽이 오른쪽 프레임에서 드러납니다. 새로 노출된 부분을 주황색으로 표시했습니다. 과거 프레임의 그 자리에 있던 색은 기둥의 색입니다.'
}))demonstrate(en,caption,optics);
function lightSamples(c,w,h,p,name){
  const isDirect=name==='Next-event estimation',multi=name==='Multi-bounce GI';
  title(c,isDirect?'표면점에서 작은 광원의 가시성 검사':multi?'추가 반사로 빛이 닿는 표면':'수면이 광선을 굴절시켜 만드는 집광');
  if(!isDirect&&!multi){
    const top=h*.35,base=h*.80;line(c,[[14,base],[w-14,base]],amber,2);
    const wave=x=>top+5*Math.sin(2*Math.PI*x/95+tau*p);
    line(c,Array.from({length:100},(_,i)=>{const x=15+i*(w-30)/99;return [x,wave(x)]}),mint,2);
    for(let x=18;x<w-17;x+=11){const xx=x-Math.cos(tau*x/95+tau*p)*17;line(c,[[x,38],[x,wave(x)],[xx,base]],'#e3e7a88a',1.3);dot(c,xx,base,2,amber)}
    note(c,'바닥에서 광선이 모이는 위치가 수면과 함께 움직입니다.',14,h-12);return;
  }
  const a=[w*.20,h*.29],wall=[w*.73,h*.42],floor=[w*.50,h*.75],ceil=[w*.26,h*.38];dot(c,...a,9,amber);
  if(multi){const pts=[a,wall,floor,ceil],n=Math.min(3,Math.floor(p*3)+1);
    for(let i=0;i<n;i++){line(c,[pts[i],pts[i+1]],i===0?amber:mint,3);dot(c,...pts[i+1],6,mint)}
    note(c,['직접광 · 광원 → 벽','1회 반사 · 벽 → 바닥','2회 반사 · 바닥 → 천장'][n-1],14,h-14);
  }else{const blocked=p>=.5;dot(c,...floor,7,mint);line(c,[floor,a],blocked?dim:mint,2,[5,4]);
    if(blocked){const x=(a[0]+floor[0])*.5,y=(a[1]+floor[1])*.5;c.fillStyle=amber;c.fillRect(x-22,y-5,44,10)}
    note(c,blocked?'차폐물에 막혀 이 광원 표본의 직접광 기여 0':'표면에서 고른 광원점까지 열림 · 직접광 기여',14,h-14);}
}
demonstrate('Caustics','평행하게 들어오던 광선의 방향이 굽은 수면에서 달라집니다. 바닥 선 위에서 도착점이 몰리는 곳이 밝아지는 원리를 그린 단면도입니다.',lightSamples);
demonstrate('Multi-bounce GI','한 경로를 따라 광원, 벽, 바닥, 천장 순서로 보세요. 추가 반사를 허용하면 이전 단계에서 직접 밝힐 수 없던 다음 표면에도 빛이 전달됩니다.',lightSamples);
demonstrate('Next-event estimation','표면을 방문했을 때 광원의 한 점을 직접 골랐습니다. 두 점 사이에 차폐물이 들어서면 그 표본의 직접광 기여가 0이 됩니다.',lightSamples);
function relief(c,w,h,p){
  title(c,'같은 표면 단면 · 비스듬한 시선으로 비교');
  const angle=.88*Math.sin(tau*p),labels=['노멀 · 명암','POM · 시차','변위 · 윤곽'];
  for(let panel=0;panel<3;panel++){
    const W=(w-50)/3,H=h-90,left=13+panel*(W+12),top=45;
    const z=u=>7+5*Math.sin(u*.18)+3*Math.sin(u*.37);
    c.save();c.translate(left,top);c.beginPath();c.rect(0,0,W,H);c.clip();
    c.fillStyle='#324c4f';c.fillRect(0,0,W,H);
    const ground=H*.4;
    for(let x=0;x<W;x++){
      let u=x;
      if(panel>0){for(let depth=16;depth>=0;depth-=.5){u=x-angle*depth;if(depth<=z(u))break}}
      const slope=(z(u+.2)-z(u-.2))/.4;
      const intensity=clamp(.58-.34*slope+.10*Math.sin(u*.23));
      const color=[76+115*intensity,67+92*intensity,49+64*intensity];
      const y=ground-(panel===2?z(u):0);
      c.fillStyle='rgb('+color.map(Math.round).join(',')+')';c.fillRect(x,y,1.15,H*.86-y);
      if(Math.floor((u+1100)/12)%2){c.fillStyle='#2c383633';c.fillRect(x,y,1.15,H*.86-y)}
    }
    c.restore();c.textAlign='center';note(c,labels[panel],left+W/2,h-16,panel===2?mint:dim);c.textAlign='left';
  }
}
demonstrate('Normal mapping','왼쪽은 모양을 옮기지 않고 법선에 따른 명암만 그립니다. 시선이 오갈 때 가운데는 무늬 위치가 달라지고, 오른쪽은 바깥 윤곽까지 요철을 따릅니다.',relief);
demonstrate('Parallax occlusion mapping (POM)','가운데에서는 비스듬한 시선을 따라 높이장과 만나는 첫 위치에서 무늬를 읽습니다. 안쪽 무늬가 옆으로 밀려도 윗변의 직선은 그대로입니다.',relief);
demonstrate('Displacement / tessellation','세 그림은 같은 높이 정보를 씁니다. 오른쪽에서만 조밀하게 나눈 표면 점을 실제로 올려 위쪽 윤곽이 바뀝니다. 가로 움직임은 시선 방향을 바꾸는 단면 도식입니다.',relief);

