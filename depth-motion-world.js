(() => {
  const mint = '#ace4bd', amber = '#ffc282', pale = '#eaf4e9', blue = '#8ac8ed';
  const shade = '#37565d', ink = '#142e34', tau = 2 * Math.PI;
  const sat = n => Math.max(0, Math.min(1, n));
  const mix = (a, b, t) => a + (b-a)*t;
  const hash = n => { const x = Math.sin(n*48.31+1)*914.55; return x-Math.floor(x); };
  function rect(c,x,y,w,h,color) { c.fillStyle=color; c.fillRect(x,y,w,h); }
  function path(c,points,color,width=2,fill=false) {
    c.beginPath(); points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));
    if(fill){c.closePath();c.fillStyle=color;c.fill();}
    else {c.strokeStyle=color;c.lineWidth=width;c.stroke();}
  }
  function circle(c,x,y,r,color,stroke=false){
    c.beginPath();c.arc(x,y,r,0,tau);
    if(stroke){c.strokeStyle=color;c.lineWidth=1.5;c.stroke();}
    else {c.fillStyle=color;c.fill();}
  }
  function say(c,s,x,y,color=pale,size=14,align='left'){
    c.save();c.font='600 '+size+'px "Malgun Gothic", sans-serif';c.textAlign=align;c.fillStyle=color;c.fillText(s,x,y);c.restore();
  }
  function layer(c,shape,paint){
    c.save();c.beginPath();shape.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.clip();paint();c.restore();
  }
  function chart(c,x,y,width,fn,color,amplitude){
    path(c,Array.from({length:121},(_,i)=>[x+width*i/120,y-amplitude*fn(i/120)]),color,1.8);
  }
  function scene(term,title,note,paint) {
    demonstrate(term,note,(c,w,h,p)=>{
      c.save();c.scale(w/460,h/214);rect(c,0,0,460,214,ink);
      say(c,title,15,24,pale,17);paint(c,sat(p));c.restore();
    });
  }
  scene('Subsurface scattering (SSS)','빛이 들어간 점과 다시 나오는 범위','상단의 흰 점이 표면을 비추는 위치입니다. 단면의 붉은 경로와 아래 밝기 곡선을 보세요. 붉은 성분의 산란 거리를 길게 둔 예라서 입사점에서 더 멀리까지 색이 남습니다.',(c,p)=>{
    const x=78+296*p;rect(c,18,77,424,56,'#724b49');path(c,[[18,77],[442,77]],'#edb398');
    for(let i=-4;i<=4;i++){
      const dx=i*13;
      path(c,[[x,76],[x+dx*.25,92+Math.abs(i)*2],[x+dx*.72,97+Math.abs(i)],[x+dx,76]],i%2?'#f3a59a':'#db776c',1.5);
    }
    path(c,[[x,39],[x,74]],pale,3);circle(c,x,74,4,pale);
    path(c,[[18,183],[442,183]],shade,1);
    for(const [sigma,col] of [[27,'#ff9d8c'],[9,mint]])chart(c,18,183,424,t=>Math.exp(-((18+424*t-x)**2)/(2*sigma*sigma)),col,40);
    say(c,'빨강 · 넓은 확산',18,205,'#ffab9b');say(c,'초록 · 좁은 확산',176,205,mint);
  });
  scene('Roughness / metalness workflow','같은 조명을 받는 네 표면','왼쪽 두 구는 비금속이고 오른쪽 두 구는 구리색 금속입니다. 각 쌍의 두 번째 구는 더 거칩니다. 광원이 움직일 때 반사광의 색과 폭을 각각 비교하세요.',(c,p)=>{
    const lx=.66*Math.sin((p-.5)*3.3),ly=-.42,lz=Math.sqrt(1-lx*lx-ly*ly);
    for(let j=0;j<4;j++){
      const cx=65+j*110,metal=j>=2,rough=j%2!==0;
      for(let iy=-20;iy<=20;iy++)for(let ix=-20;ix<=20;ix++){
        const nx=ix/20,ny=iy/20,d=nx*nx+ny*ny;if(d>1)continue;
        const nz=Math.sqrt(1-d),diff=Math.max(0,nx*lx+ny*ly+nz*lz);
        const spec=Math.max(0,(nx*lx+ny*ly+nz*(lz+1))/Math.sqrt(2+2*lz))**(rough?13:100);
        const base=metal?.11+.08*diff:.24+.64*diff, strength=spec*(rough?.66:1);
        const col=[205,104,62].map((v,i)=>Math.min(255,Math.round(v*base+strength*(metal?[238,133,67][i]:245))));
        rect(c,cx+ix*1.85,105+iy*1.85,2,2,'rgb('+col.join(',')+')');
      }
      say(c,rough?'거친 면':'매끈한 면',cx,168,rough?amber:mint,14,'center');
    }
    say(c,'비금속',118,196,pale,15,'center');say(c,'금속',339,196,pale,15,'center');
  });
  scene('Detail maps','가까이서 드러나는 벽돌 표면','두 창은 같은 거리에서 같은 벽돌을 확대합니다. 오른쪽만 벽돌 면에 잔입자를 겹쳤습니다. 줄눈에서는 잔입자가 끊기고 큰 벽돌 배열은 양쪽에 똑같이 남습니다.',(c,p)=>{
    const zoom=1+.7*p;
    for(let j=0;j<2;j++){
      const x=16+j*222,y=43,w=206,h=126;
      layer(c,[[x,y],[x+w,y],[x+w,y+h],[x,y+h]],()=>{
        rect(c,x,y,w,h,'#b4a18d');c.translate(x+w/2,y+h/2);c.scale(zoom,zoom);
        for(let row=-3;row<=3;row++)for(let col=-3;col<=3;col++){
          const bx=col*64+(row%2)*32,by=row*27;rect(c,bx,by,61,24,(row+col)%2?'#9b6154':'#aa7060');
          if(j)for(let k=0;k<52;k++){
            const n=k+512+row*77+col*27;
            rect(c,bx+1+hash(n)*57,by+1+hash(n+31)*20,1.8,.95,k%3?'#805448':'#d9a186');
          }
        }
      });say(c,j?'기본 재질 + 상세 입자':'기본 재질',x+w/2,194,j?mint:amber,15,'center');
    }
  });
  scene('Triplanar mapping','기울기에 따라 바뀌는 투영 가중치','왼쪽 경사면이 가팔라질수록 위에서 보는 Y 투영이 줄고 옆에서 보는 X 투영이 늘어납니다. 오른쪽 막대는 정규화한 법선 가중치입니다. 단면 회전이라 Z 성분은 0입니다.',(c,p)=>{
    const a=(.05+.9*p)*Math.PI/2,wx=Math.sin(a)/(Math.sin(a)+Math.cos(a)),wy=1-wx;
    const u=[Math.cos(a)*64,-Math.sin(a)*64],origin=[126,108],v=[29,10];
    const pts=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([s,t])=>[origin[0]+s*u[0]+t*v[0],origin[1]+s*u[1]+t*v[1]]);
    layer(c,pts,()=>{
      rect(c,0,32,250,154,'#3c5659');
      for(let k=-5;k<24;k++){c.globalAlpha=wy;path(c,[[k*18,29],[k*18+100,190]],mint,5);c.globalAlpha=wx;path(c,[[0,35+k*12],[250,35+k*12]],amber,5);}
    });path(c,[...pts,pts[0]],pale,1.3);
    for(const [i,[name,val,col]] of [['X · 옆',wx,amber],['Y · 위',wy,mint],['Z · 앞',0,blue]].entries()){
      const y=67+i*37;say(c,name,254,y+2,col);rect(c,314,y-9,112,9,shade);rect(c,314,y-9,112*val,9,col);
    }say(c,'표면 방향',83,198,pale);say(c,'투영 비중',304,198,pale);
  });
  scene('Decals','벽 모서리를 지나는 투영 자국','왼쪽 벽을 따라 옮긴 원형 페인트가 모서리에 이릅니다. 오른쪽 옆면은 투영축과 큰 각도를 이루므로 같은 투영 범위 안에 들어와도 자국을 옅게 처리했습니다.',(c,p)=>{
    const front=[[34,67],[266,50],[266,159],[34,180]],side=[[266,50],[424,81],[424,174],[266,159]];
    for(const [j,face] of [front,side].entries())layer(c,face,()=>{
      rect(c,20,37,415,152,j?'#46515c':'#677176');
      for(let y=40;y<185;y+=23)path(c,[[20,y],[440,y+(j?47:-30)]],shade,1.5);
      c.globalAlpha=j?.24:.92;const x=100+241*p;circle(c,x,110,31,amber);circle(c,x,110,19,'#905543');circle(c,x,110,9,amber);
    });path(c,[[266,50],[266,159]],pale,2);
    say(c,'정면 · 진한 페인트',35,202,amber);say(c,'옆면 · 각도 감쇠',260,202,blue);
  });
  scene('Volumetric fog / froxels','시야 격자 안의 조명과 안개','왼쪽 점에서 오른쪽 깊이 방향으로 뻗는 칸이 프록셀입니다. 광원이 위아래로 움직이면 빛이 닿은 안개 칸만 밝아집니다. 먼 칸 하나가 더 넓은 공간을 대표하는 단면입니다.',(c,p)=>{
    const eye=[25,111],yLight=62+75*p;
    const point=(depth,r)=>[eye[0]+depth*397,eye[1]+(r-.5)*(13+depth*150)];
    for(let j=0;j<10;j++)for(let i=0;i<9;i++){
      const near=(j/10)**1.65,far=((j+1)/10)**1.65;
      const [x,y]=point((near+far)/2,(i+.5)/9),illum=Math.exp(-((x-307)**2/3500+(y-yLight)**2/640));
      const poly=[point(near,i/9),point(far,i/9),point(far,(i+1)/9),point(near,(i+1)/9)];
      const a=Math.round(45+illum*168);path(c,poly,'rgb('+[a,Math.round(68+illum*107),Math.round(76+illum*50)]+')',1,true);path(c,[...poly,poly[0]],ink,.8);
    }circle(c,...eye,4,pale);circle(c,307,yLight,4,'#fff1c1');say(c,'눈',15,148,pale);say(c,'프록셀 깊이 →',124,202,blue);say(c,'점광원',348,202,amber);
  });
  scene('Height fog','같은 거리에서 고도만 다른 표식','노란 표식은 같은 거리의 탑에 달려 있습니다. 지면의 밀도를 고정하고 높이 감쇠를 키우면 높은 표식의 대비부터 회복됩니다. 오른쪽 가로 막대는 높이별 안개 밀도입니다.',(c,p)=>{
    rect(c,22,40,265,130,'#718e9a');rect(c,122,52,40,115,'#283c47');
    for(let i=0;i<4;i++)rect(c,130,59+i*29,24,8,amber);
    for(let y=43;y<171;y+=2){
      const ht=(169-y)/126,d=sat(.93*Math.exp(-Math.max(0,ht)*(.8+4.7*p)));
      rect(c,22,y,265,2,'rgba(187,207,204,'+d+')');
      if((y-43)%12===0)rect(c,307,y,114*d,5,'#bfddd7');
    }say(c,'탑 · 거리 고정',24,199,pale);say(c,'밀도 →',306,199,mint);
  });
  scene('Refraction','물에서 공기로 향하는 빛','물속 흰 입사광이 점선 법선에서 멀어집니다. 임계각 전에는 주황 굴절광이 공기로 나가고, 임계각을 넘으면 물속의 초록 반사광만 남습니다. 각도는 법선을 기준으로 잽니다.',(c,p)=>{
    const x=228,y=111,a=(9+68*p)*Math.PI/180,s=1.333*Math.sin(a);
    rect(c,18,y,424,71,'#244c61');path(c,[[18,y],[442,y]],blue);
    c.save();c.setLineDash([3,4]);path(c,[[x,39],[x,182]],'#a1b8bf',1);c.restore();
    path(c,[[x-73*Math.sin(a),y+73*Math.cos(a)],[x,y]],pale,3);
    path(c,[[x,y],[x+73*Math.sin(a),y+73*Math.cos(a)]],s>=1?mint:'#5a817a',s>=1?4:2);
    if(s<1)path(c,[[x,y],[x+75*s,y-75*Math.sqrt(1-s*s)]],amber,3);
    circle(c,x,y,3,pale);say(c,'공기',24,65,pale);say(c,'물',24,147,blue);
    say(c,'입사각 '+Math.round(a*180/Math.PI)+'°',22,202,pale);say(c,s<1?'반사 + 굴절':'전반사',283,202,s<1?amber:mint);
  });
  scene('Colour grading / LUT','색 큐브 한 단면의 입출력','두 격자에서 오른쪽으로 갈수록 빨강 입력, 위로 갈수록 초록 입력이 커집니다. 파랑 입력은 고정했습니다. 왼쪽의 선택 칸과 같은 위치를 오른쪽에서 보세요. 예시 LUT는 노란색 계열을 따뜻하게, 청록 계열을 푸르게 옮깁니다.',(c,p)=>{
    const k=Math.min(35,Math.floor(p*36)),a=k%6,b=Math.floor(k/6);
    for(let side=0;side<2;side++){
      const x=51+side*225;
      for(let i=0;i<6;i++)for(let j=0;j<6;j++){
        const r=i/5,g=1-j/5,blueIn=.45;
        const result=side?[sat(r+.20*r*g),sat(g-.19*(1-r)*g),sat(blueIn+.26*g*(1-r)-.2*r*g)]:[r,g,blueIn];
        rect(c,x+i*20,41+j*20,20,20,'rgb('+result.map(v=>Math.round(255*v))+')');
      }
      c.strokeStyle=pale;c.lineWidth=3;c.strokeRect(x+a*20+1.5,42+b*20,17,17);
      say(c,side?'LUT 출력':'원래 입력',x+60,185,side?mint:pale,14,'center');
    }say(c,'같은 색 좌표 →',230,204,blue,13,'center');
  });
  scene('TAA (temporal anti-aliasing)','움직인 경계의 표본을 다시 모으기','흰 선은 현재 프레임의 경계이고 작은 점은 픽셀 내부 표본입니다. 왼쪽은 현재 표본 하나, 오른쪽은 경계 이동량으로 이전 표본을 맞춰 누적한 결과입니다. 오른쪽의 중간색 칸 수를 보세요.',(c,p)=>{
    const n=10,size=12,shift=.35+1.5*p,frames=1+Math.min(7,Math.floor(p*8));
    const jitter=[[.5,.5],[.15,.78],[.8,.24],[.38,.08],[.68,.66],[.05,.34],[.92,.88],[.28,.55]];
    for(let side=0;side<2;side++){
      const x=45+side*228,y=42,used=side?frames:1;
      for(let j=0;j<n;j++)for(let i=0;i<n;i++){
        let lit=0;
        for(let f=0;f<used;f++){const [dx,dy]=jitter[(frames-1-f+8)%8];if(i+dx > .64*(j+dy)+shift)lit++;}
        const v=lit/used;rect(c,x+i*size,y+j*size,11.5,11.5,'rgb('+[Math.round(39+132*v),Math.round(67+143*v),Math.round(76+104*v)]+')');
      }
      path(c,[[x+shift*size,y],[x+(shift+.64*n)*size,y+n*size]],'#f4f4dfb0',1);
      say(c,side?'정렬 후 '+frames+'표본':'현재 한 표본',x+60,191,side?mint:amber,14,'center');
    }
  });
  scene('TAAU / temporal upscaling','작은 입력 격자로 큰 글자 복원','작은 입력은 출력 격자 네 칸 중 서로 다른 위치를 번갈아 읽습니다. 오른쪽의 어두운 빈 칸은 아직 이력이 없는 자리입니다. 정지 글자에서 네 지터 위상을 모으는 단순화한 예입니다.',(c,p)=>{
    const count=Math.min(4,1+Math.floor(p*4)),phase=count-1;
    const signal=(x,y)=>x===2||x===7||(y===4&&x>1&&x<8);
    for(let y=0;y<5;y++)for(let x=0;x<5;x++){
      const hit=signal(x*2+phase%2,y*2+(phase>>1));
      rect(c,53+x*22,47+y*22,21,21,hit?amber:'#3c5356');
    }
    for(let y=0;y<10;y++)for(let x=0;x<10;x++){
      const seen=(x%2+2*(y%2))<count;
      rect(c,288+x*11,47+y*11,10,10,seen?(signal(x,y)?mint:'#405b5e'):'#20393d');
    }
    say(c,'→',226,113,blue,24,'center');say(c,'5 × 5 현재 입력',108,184,amber,14,'center');
    say(c,'10 × 10 출력 · '+count+'/4',343,184,mint,14,'center');
  });
  scene('MSAA / FXAA / SMAA','한 대각선을 세 방식으로 읽기','왼쪽은 한 픽셀의 기하 커버리지 표본, 가운데는 명암 변화가 큰 픽셀, 오른쪽은 경계가 이어지는 길이입니다. FXAA와 SMAA는 완성된 영상에서 작업합니다. 색은 각 방식이 검사하는 정보를 표시합니다.',(c,p)=>{
    const offset=1.1+p*.9,cell=13;
    for(let panel=0;panel<3;panel++){
      const x=24+panel*152,y=51;
      for(let j=0;j<7;j++)for(let i=0;i<8;i++){
        const dist=i+.5-(offset+(j+.5)*.55),v=dist>0;
        rect(c,x+i*cell,y+j*cell,cell-1,cell-1,v?'#a3bfac':'#304b55');
        if(panel===0 && Math.abs(dist)<1.1){
          for(const [a,b] of [[.25,.25],[.75,.25],[.25,.75],[.75,.75]])
            circle(c,x+(i+a)*cell,y+(j+b)*cell,1.65,(i+a>offset+(j+b)*.55)?pale:'#506472');
        }
        if(panel===1&&Math.abs(dist)<.56)rect(c,x+i*cell+2,y+j*cell+2,cell-5,cell-5,amber);
        if(panel===2&&v&&dist<1){
          path(c,[[x+i*cell,y+j*cell],[x+i*cell,y+(j+1)*cell]],mint,3);
          if(i+.5>offset+j*.55 && i-.5<=offset+j*.55 && Math.floor(offset+j*.55+.5)!==Math.floor(offset+(j+1)*.55+.5))circle(c,x+i*cell,y+(j+1)*cell,3.5,amber);
        }
      }
      say(c,['MSAA','FXAA','SMAA'][panel],x+52,172,pale,16,'center');
      say(c,['면 안의 표본','명암 경계','연속된 경계'][panel],x+52,194,[blue,amber,mint][panel],13,'center');
    }
  });
  scene('Alpha testing vs alpha blending','같은 알파 띠를 글자 위에 놓기','모든 칸의 알파가 왼쪽 0에서 오른쪽 1까지 변합니다. 위는 임계값 미만을 잘라내고 아래는 같은 알파로 청록색과 바탕색을 섞습니다. 움직이는 글자가 경계에서 사라지는 방식의 차이를 보세요.',(c,p)=>{
    for(let j=0;j<2;j++){
      const x=111,y=47+j*71,w=319,h=48;
      for(let i=0;i<16;i++)rect(c,x+i*w/16,y,w/16+.4,h,i%2?'#536473':'#89969d');
      say(c,'가',x+13+p*(w-44),y+36,'#fff7d6',32);
      for(let i=0;i<100;i++){const a=i/99;rect(c,x+w*i/100,y,w/100+.45,h,'rgba(53,151,128,'+(j?a:(a>=.5?1:0))+')');}
      say(c,j?'혼합':'임계값',16,y+30,j?mint:amber);
    }say(c,'투명 0',110,197,blue);say(c,'불투명 1',428,197,mint,14,'right');
  });
  scene('Spatial audio / HRTF','방향에 따라 달라지는 두 귀의 클릭음','위에서 본 머리 주위를 주황 음원이 돕니다. 오른쪽 두 파형은 귀별 클릭 응답을 시간순으로 확대했습니다. 가까운 귀의 파형이 먼저 시작하고 먼 귀의 높은 진동은 약해집니다. 개인별 HRTF의 단순 예입니다.',(c,p)=>{
    const a=tau*p-Math.PI/2,sx=Math.cos(a)*61,sy=Math.sin(a)*52;
    circle(c,100,113,29,'#718d90');path(c,[[95,86],[100,77],[106,86]],pale,2);
    for(const [j,side] of [-1,1].entries()){
      const earX=100+side*30,dist=Math.hypot(sx-side*30,sy),far=sat((dist-30)/70);
      circle(c,earX,113,5,j?amber:mint);path(c,[[100+sx,113+sy],[earX,113]],'#8ba8a466',1);
      const y=80+j*65;say(c,j?'오른귀':'왼귀',192,y+5,j?amber:mint);
      path(c,[[250,y],[435,y]],shade,1);
      chart(c,250,y,185,t=>{const lag=t-(.1+.3*far);return lag<0?0:Math.exp(-lag*9)*(Math.sin(lag*53)+(1-far)*.6*Math.sin(lag*113))*(1-.36*far);},j?amber:mint,23);
    }
    circle(c,100+sx,113+sy,7,amber);say(c,'음원 위치',65,196,amber);say(c,'도착 시간 →',297,196,blue);
  });
  scene('Occlusion / obstruction','문 뒤의 직접음과 벽 반사음','주황 선은 직접 경로, 파란 선은 윗벽을 거치는 반사 경로입니다. 문이 내려와 직접 경로를 가리면 오른쪽 고역 막대가 더 많이 줄지만 열린 위쪽 우회로의 반사음은 남습니다.',(c,p)=>{
    const floor=157,doorTop=147-66*p,blocked=doorTop<118;
    path(c,[[20,59],[248,59],[248,floor]],shade,3);
    path(c,[[36,118],[121,61],[226,118]],blue,2);path(c,[[36,118],[226,118]],blocked?'#785d49':amber,3);
    rect(c,124,doorTop,13,floor-doorTop,'#a5aab0');circle(c,36,118,7,amber);circle(c,226,118,7,mint);
    for(const [i,[s,v,col]] of [['저역',blocked?.6:.89,amber],['고역',blocked?.18:.86,mint],['반사',.50,blue]].entries()){
      const y=66+i*34;say(c,s,274,y+3,col);rect(c,317,y-7,119,9,shade);rect(c,317,y-7,119*v,9,col);
    }say(c,blocked?'문이 직접 경로를 가림':'문 위로 직접음 통과',27,193,pale);
  });
  scene('Reverb zones / convolution reverb','같은 두 입력에서 되돌아오는 반사열','위에는 크기가 다른 두 입력 클릭, 아래에는 각각에 같은 방의 임펄스 응답을 적용한 결과가 있습니다. 두 번째 클릭 이후 첫 번째 소리의 반사와 겹치는 시간을 보세요.',(c,p)=>{
    const x=t=>104+324*t,end=p;
    const inputs=[[.07,1],[.41,.72]],response=[[0,1],[.075,.55],[.14,.38],[.20,.28],[.26,.22],[.33,.18],[.40,.12],[.47,.08],[.53,.05]];
    for(let j=0;j<2;j++){const y=j?159:93;path(c,[[104,y],[432,y]],shade,1);say(c,j?'방 안 출력':'원음 입력',13,y-7,j?mint:amber);
      for(const [start,gain] of inputs)for(const [dt,scale] of j?response:[[0,1]]){
        const t=start+dt;if(t>end)continue;path(c,[[x(t),y],[x(t),y-41*gain*scale]],dt===0?amber:mint,dt===0?3:2);
      }
    }path(c,[[x(end),43],[x(end),173]],pale,1);say(c,'주황 · 직접음',103,197,amber);say(c,'초록 · 반사음',283,197,mint);
  });
  scene('Doppler effect','움직이는 음원이 남긴 파면','오른쪽으로 움직이는 주황 음원이 같은 시간 간격으로 파면을 냅니다. 이미 나온 파면의 중심은 그때 음원이 있던 자리에 남습니다. 앞쪽 파면 사이는 좁고 뒤쪽은 넓습니다.',(c,p)=>{
    const t=2+6*p,source=t=>95+23*t;layer(c,[[17,36],[443,36],[443,174],[17,174]],()=>{
      for(let i=0;i<=Math.floor(t);i++){const r=(t-i)*33;if(r>.2)circle(c,source(i),106,r,blue,true);}
    });circle(c,source(t),106,7,amber);path(c,[[source(t)+10,106],[source(t)+25,106],[source(t)+19,101]],amber,2);
    say(c,'뒤 · 긴 파장',25,197,blue);say(c,'앞 · 짧은 파장',305,197,mint);
  });
  scene('Ambience beds','지속되는 바람과 간헐적인 새소리','위쪽 바람 층은 화면 전체에 이어지고 가운데 새소리는 몇 군데에만 나타납니다. 아래는 두 층의 합입니다. 흰 재생선이 새소리 사이에 들어가도 아래 파형이 끊기지 않습니다.',(c,p)=>{
    const wind=t=>.32*Math.sin(106*t)+.14*Math.sin(73*t)+.12*Math.sin(183*t);
    const birds=t=>[.21,.29,.64,.78].reduce((v,at)=>v+.9*Math.exp(-((t-at)**2)/.00018)*Math.sin((t-at)*460),0);
    for(const [i,[name,fn,col]] of [['바람',wind,blue],['새 울음',birds,amber],['합성',t=>.7*(wind(t)+birds(t)),mint]].entries()){
      const y=63+50*i;say(c,name,16,y+5,col);path(c,[[89,y],[435,y]],shade,1);chart(c,89,y,346,fn,col,19);
    }const x=89+p*346;path(c,[[x,36],[x,181]],pale,1.5);say(c,'시간 →',370,203,blue);
  });
  scene('Randomized variation (pitch, volume)','발소리마다 다른 재생률과 게인','같은 원음으로 만든 네 발소리입니다. 파형이 촘촘하고 빨리 끝나면 재생률이 높은 발소리이고, 세로 진폭만 작아지면 게인이 줄어든 것입니다. 흰 선으로 같은 구간을 비교하세요.',(c,p)=>{
    const rates=[1,1.35,.79,1],gains=[1,1,1,.45];
    for(let i=0;i<4;i++){
      const x=19+i*111,y=110,r=rates[i];path(c,[[x,y],[x+96,y]],shade,1);
      chart(c,x,y,96,t=>{const u=t*r;return u>.76?0:Math.sin(u*82)*Math.sin(Math.PI*u/.76)*Math.exp(-3*u)*gains[i];},i===3?amber:mint,72);
      say(c,['기준','빠르게','느리게','작게'][i],x+44,167,pale,14,'center');
    }const x=20+p*429;path(c,[[x,51],[x,145]],pale,1.5);say(c,'가로 · 시간',32,201,blue);say(c,'세로 · 진폭',299,201,amber);
  });
  scene('Audio LOD','거리로 바뀌는 군중 음원 수','점은 군중 12명, 원 테두리는 개별 음원이 실제로 재생되는 사람입니다. 귀가 멀어지면 개별 보이스를 줄이고 광장 전체의 군중 루프에 비중을 옮기는 예시 정책입니다.',(c,p)=>{
    const ear=80+333*p,center=88,dist=Math.abs(ear-center),blend=sat((dist-64)/167);
    for(let i=0;i<12;i++){
      const x=40+(i%4)*29+(i%2)*4,y=65+Math.floor(i/4)*31;
      circle(c,x,y,4.2,pale);if(i<Math.round(12*(1-blend)))circle(c,x,y,8,mint,true);
    }
    c.save();c.globalAlpha=.14+.7*blend;circle(c,85,97,55,amber,true);circle(c,85,97,60,amber,true);c.restore();
    path(c,[[34,161],[433,161]],shade,2);circle(c,ear,161,7,blue);say(c,'귀',ear,151,blue,13,'center');
    say(c,'개별 '+Math.round(12*(1-blend))+' / 12',21,200,mint);say(c,'군중 루프 '+Math.round(100*blend)+'%',256,200,amber);
  });
  scene('Adaptive / dynamic music','전투 신호와 다음 마디의 전환','보라 세로선에서 전투가 시작됩니다. 타악기 층은 그 자리부터 커지고, 아래의 구간 전환은 다음 마디 첫박까지 기다립니다. 서로 다른 두 전환 방법을 같은 시간축에 겹쳐 보였습니다.',(c,p)=>{
    const x=t=>99+339*t,trigger=.39,next=.5;
    for(let b=0;b<4;b++){const left=x(b/4);rect(c,left,50,83,111,b%2?'#2a454c':'#233e45');say(c,(b+1)+'마디',left+4,46,blue,12);}
    say(c,'선율',15,79,pale);say(c,'타악기',15,118,amber);say(c,'구간',15,151,mint);
    path(c,Array.from({length:33},(_,i)=>[x(i/32),75-[0,1,2,1,0,3,2,1][i%8]*4]),pale,2);
    for(let i=0;i<32;i++){let strength=sat((i/32-trigger)*8);rect(c,x(i/32),118-16*strength,4,2+16*strength,strength?amber:shade);}
    rect(c,x(0),131,x(next)-x(0)-1,23,'#416379');rect(c,x(next),131,x(1)-x(next),23,'#50856f');
    say(c,'탐험',x(.03),148,pale,13);say(c,'전투',x(.53),148,pale,13);
    path(c,[[x(trigger),53],[x(trigger),161]],'#ed9ed0',2);path(c,[[x(p),48],[x(p),167]],pale,2);
    say(c,'보라 · 상태 변경',26,196,'#ed9ed0');say(c,'흰색 · 재생 위치',252,196,pale);
  });
  scene('Sound priority / voice limiting','세 자리에서 바뀌는 보이스 할당','색 띠는 재생 요청이 살아 있는 시간입니다. 밝은 부분만 실제 출력됩니다. 중요도 3인 경고가 들어오면 우선순위가 낮은 바람이 잠시 가상화되고 경고가 끝난 뒤 다시 들립니다.',(c,p)=>{
    const tracks=[['바람',1,0,1],['발소리',2,.12,.94],['대사',4,.25,.84],['경고',3,.48,.72]],x=t=>98+t*337;
    const audible=t=>tracks.filter(row=>t>=row[2]&&t<row[3]).sort((a,b)=>b[1]-a[1]).slice(0,3);
    tracks.forEach((row,i)=>{
      const y=48+i*30;say(c,row[0]+' '+row[1],15,y+12,pale,13);
      for(let k=0;k<120;k++){
        const t=(k+.5)/120;if(t<row[2]||t>=row[3])continue;
        const on=audible(t).includes(row);rect(c,x(k/120),y,3.0,13,on?(i===3?amber:mint):'#455458');
      }
    });
    path(c,[[x(p),40],[x(p),158]],pale,2);say(c,'실제 출력 '+audible(p).length+' / 3',19,192,mint);say(c,'회색 · 가상 보이스',269,192,'#b4c5c7');
  });
})();
