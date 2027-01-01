/* Offline, scrub-driven cross sections, sampling experiments and material previews. */
(() => {
  'use strict';
  const gold = '#ffd188', green = '#a8e6cd', blue = '#85bded', pink = '#ef9792';
  const ink = '#192f34', paper = '#e6f2e8', grid = '#486268', steel = '#68888a';
  const pi = Math.PI, sin = Math.sin, cos = Math.cos;
  const mix = (a,b,t) => a+(b-a)*t;
  const rgb = (r,g,b) => 'rgb('+[r,g,b].map(v=>Math.round(clamp(v,0,255))).join(',')+')';
  const wave = p => .5-.5*cos(p*2*pi);
  const curve = (steps,fn) => Array.from({length:steps+1},(_,i)=>fn(i/steps));
  const srgb = value => value<=.0031308 ? value*12.92 : 1.055*Math.pow(value,1/2.4)-.055;
  const gray = value => rgb(value,value,value);
  function rect(c,x,y,w,h,col){ c.fillStyle=col; c.fillRect(x,y,w,h); }
  function frame(c,x,y,w,h,col,width=1){ c.strokeStyle=col; c.lineWidth=width; c.strokeRect(x,y,w,h); }
  function poly(c,points,col){ c.fillStyle=col; c.beginPath(); points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y)); c.closePath(); c.fill(); }
  function ellipse(c,x,y,rx,ry,col,angle=0){
    c.fillStyle=col; c.beginPath(); c.ellipse(x,y,rx,ry,angle,0,2*pi); c.fill();
  }
  function textAt(c,str,x,y,col=paper,size=11,align='center'){
    c.save(); c.textAlign=align; label(c,str,x,y,col,size); c.restore();
  }
  function arrow(c,a,b,col,width=1.6){
    line(c,[a,b],col,width);
    const t=Math.atan2(b[1]-a[1],b[0]-a[0]);
    poly(c,[b,[b[0]-5*cos(t-.54),b[1]-5*sin(t-.54)],[b[0]-5*cos(t+.54),b[1]-5*sin(t+.54)]],col);
  }
  function view(heading,labels,draw){
    return (c,w,h,p)=>{
      const n=labels.length, unit=n===1?356:174, gap=8;
      const scale=Math.min((w-22)/356,(h-51)/103);
      const left=(w-(unit*n+gap*(n-1))*scale)/2, top=29+(h-51-103*scale)/2;
      label(c,heading,16,top-7,paper,w<480?15:14);
      labels.forEach((s,i)=>{
        const x=left+i*(unit+gap)*scale;
        c.save(); c.translate(x,top); c.scale(scale,scale);
        c.beginPath(); c.rect(0,0,unit,103); c.clip();
        rect(c,0,0,unit,103,'#233d42'); draw(c,p,i); c.restore();
        const fontSize=w<480?13:12;
        c.save();c.font='600 '+fontSize+'px "Malgun Gothic", sans-serif';
        const fitted=Math.min(fontSize,fontSize*(unit*scale-3)/Math.max(1,c.measureText(s).width));c.restore();
        textAt(c,s,x+unit*scale/2,top+103*scale+16,i===1?green:paper,fitted);
      });
    };
  }
  // Low-resolution buffers are reused, but every pixel is recomputed from the selected time.
  const buffers = new Map();
  function pixels(c,x,y,w,h,cols,rows,paint,smooth=false){
    const key=cols+'x'+rows;
    if(!buffers.has(key)){
      const cvs=document.createElement('canvas'); cvs.width=cols; cvs.height=rows;
      const g=cvs.getContext('2d'); buffers.set(key,{cvs,g,img:g.createImageData(cols,rows)});
    }
    const {cvs,g,img}=buffers.get(key);
    for(let j=0,k=0;j<rows;j++)for(let i=0;i<cols;i++){
      const color=paint((i+.5)/cols,(j+.5)/rows,i,j);
      for(let n=0;n<3;n++)img.data[k++]=color?color[n]:0;
      img.data[k++]=color?255:0;
    }
    g.putImageData(img,0,0); c.save(); c.imageSmoothingEnabled=smooth; c.drawImage(cvs,x,y,w,h); c.restore();
  }
  function orb(c,x,y,r,shader){
    pixels(c,x-r,y-r,2*r,2*r,72,72,(u,v)=>{
      const nx=2*u-1, ny=1-2*v, zz=1-nx*nx-ny*ny;
      return zz>0?shader(nx,ny,Math.sqrt(zz)):null;
    },true);
  }
  function ggx(nh,a){
    const a2=a*a, den=nh*nh*(a2-1)+1;
    return a2/(pi*den*den);
  }

  demonstrate('PBR (physically based rendering)',
    '주황 점은 두 공을 비추는 같은 광원입니다. 도자기는 넓게 밝아지고 광택만 흰색에 가깝습니다. 구리에서는 바탕색을 띤 정반사가 광원 방향을 따라 움직입니다.',
    view('같은 빛 아래의 도자기와 구리',['도자기 · 확산과 정반사','구리 · 색을 띤 정반사'],(c,p,metal)=>{
      const lx=.85*sin(2*pi*p), ly=.39, lz=Math.sqrt(1-lx*lx-ly*ly);
      const hh=Math.hypot(lx,ly,lz+1), rough=metal?.22:.28;
      const base=[.75,.32,.14], geom=n=>2*n/(n+Math.sqrt(rough*rough+(1-rough*rough)*n*n));
      orb(c,87,53,41,(x,y,z)=>{
        const nl=clamp(x*lx+y*ly+z*lz), nh=clamp((x*lx+y*ly+z*(lz+1))/hh);
        return base.map(albedo=>{
          const f0=metal?albedo:.04, fres=f0+(1-f0)*Math.pow(1-(lz+1)/hh,5);
          const spec=ggx(nh,rough)*geom(nl)*geom(z)*fres/(4*Math.max(.0001,nl*z));
          const radiance=.018+3*nl*((metal?0:(1-fres)*albedo/pi)+spec);
          return 255*srgb(radiance/(1+radiance));
        });
      });
      dot(c,87+lx*69,10,3.5,gold);
    }));

  demonstrate('Linear colour space',
    '검정과 흰색의 혼합 비율을 바꿉니다. 가로축은 흰빛의 비율, 세로축은 표시할 sRGB 값입니다. 절반에서 수치를 직접 평균하면 0.50, 광량을 평균한 뒤 인코딩하면 약 0.74입니다.',
    view('흰빛의 비율과 화면에 보낼 값',['sRGB 수치를 직접 혼합','선형 광량 혼합 후 인코딩'],(c,p,i)=>{
      const val=i?srgb(p):p, f=i?srgb:v=>v;
      line(c,[[13,12],[13,81],[124,81]],steel,1);
      line(c,curve(48,u=>[13+109*u,81-66*f(u)]),i?green:gold,2.5);
      line(c,[[13+109*p,81],[13+109*p,81-66*val]],paper,1,[2,2]);
      dot(c,13+109*p,81-66*val,3,paper);
      rect(c,131,21,32,45,gray(val*255)); frame(c,131,21,32,45,steel);
      textAt(c,val.toFixed(2),147,82); textAt(c,'흰빛 '+Math.round(p*100)+'%',68,97);
    }));

  demonstrate('HDR rendering',
    '창밖 산과 하늘의 장면 광량을 각각 2와 4로 잡았습니다. 노출을 낮추면 오른쪽에서는 산등성이가 드러납니다. 왼쪽은 처음에 두 값을 모두 1로 잘라 같은 회색으로 남습니다.',
    view('창밖 풍경 · 노출 0 EV → −3 EV',['1에서 잘라 저장','장면 광량을 유지'],(c,p,i)=>{
      const tone=v=>gray(255*srgb(Math.min(1,(i?v:Math.min(1,v))*2**(-3*p))));
      rect(c,9,6,156,88,tone(.12)); rect(c,25,11,124,68,tone(4));
      poly(c,[[25,64],[52,40],[72,51],[99,25],[149,58],[149,79],[25,79]],tone(2));
      rect(c,23,78,128,4,tone(.36)); rect(c,84,10,4,69,tone(.22));
      textAt(c,'−'+(3*p).toFixed(1)+' EV',87,99);
    }));

  function hitCircle(ox,oy,dx,dy,x,y,r){
    const a=ox-x,b=oy-y,t=-(a*dx+b*dy),d=t*t-a*a-b*b+r*r;
    if(d<0)return Infinity;
    const s=Math.sqrt(d); return t-s>=0?t-s:t+s>=0?t+s:Infinity;
  }
  demonstrate('Ray tracing (hardware ray queries)',
    '왼쪽 눈에서 한 방향씩 광선을 쏩니다. 점선은 같은 직선의 연장이고, 밝은 실선은 가장 가까운 교차점에서 끝납니다. 아래 색 띠는 지금까지 각 방향에서 처음 만난 물체입니다.',
    view('눈에서 쏜 광선이 처음 만나는 표면',['아래 띠의 가로축은 광선을 돌린 순서'],(c,p)=>{
      const objects=[[134,43,21,blue],[219,34,24,pink],[259,68,14,green]];
      const ox=18,oy=51;
      const cast=u=>{
        const a=mix(-.39,.33,u), dx=cos(a),dy=sin(a);
        const far=Math.min((332-ox)/dx,dy<0?(6-oy)/dy:dy>0?(80-oy)/dy:Infinity);
        let t=far, color=steel;
        for(const [x,y,r,col] of objects){const d=hitCircle(ox,oy,dx,dy,x,y,r);if(d<t){t=d;color=col;}}
        return [ox+dx*t,oy+dy*t,color,ox+dx*far,oy+dy*far];
      };
      for(const [x,y,r,col] of objects)dot(c,x,y,r,col);
      line(c,[[ox,6],[332,6],[332,80],[ox,80]],steel,1.2);
      const [x,y,col,farX,farY]=cast(p);
      line(c,[[ox,oy],[farX,farY]],'#ceebeb67',1,[3,3]);
      line(c,[[ox,oy],[x,y]],gold,2); dot(c,x,y,3,paper);dot(c,ox,oy,4,gold);
      rect(c,9,87,338,10,ink);
      for(let j=0;j<=Math.floor(p*160);j++)rect(c,10+j*2.08,88,2.25,8,cast(j/160)[2]);
      frame(c,9,87,338,10,steel); dot(c,10+332.8*p,92,2,col);
    }));

  demonstrate('BVH / BLAS / TLAS',
    '가로 광선의 높이를 바꾸면 두 인스턴스의 바깥 상자부터 검사합니다. 초록은 광선이 지난 상자입니다. 그 안의 작은 상자와 삼각형까지 내려가 실제로 맞은 면을 주황색으로 표시합니다.',
    view('위치가 다른 두 인스턴스 · 같은 삼각형 메시',['큰 상자 TLAS 리프　·　작은 상자 BLAS　·　주황 삼각형 적중'],(c,p)=>{
      const y=9+82*p; line(c,[[5,y],[349,y]],paper,1,[4,3]);
      for(const [ox,oy] of [[42,12],[205,40]]){
        const outer=y>=oy&&y<=oy+51;
        frame(c,ox,oy,102,51,outer?green:steel,2);
        for(const [bx,by] of [[ox+6,oy+5],[ox+52,oy+22]]){
          const inside=outer&&y>=by&&y<=by+23;
          frame(c,bx,by,43,23,inside?green:grid);
          for(const [a,b,d] of [[[bx+3,by+18],[bx+12,by+2],[bx+22,by+18]],[[bx+21,by+21],[bx+30,by+8],[bx+40,by+21]]]){
            const touched=inside&&y>=b[1]&&y<=a[1];
            poly(c,[a,b,d],touched?gold:'#577178');
          }
        }
      }
      arrow(c,[4,y],[29,y],gold);
    }));

  demonstrate('Radiance cache / irradiance cache',
    '바닥 세 지점에 간접광을 기록했습니다. 위 부채꼴은 가운데 지점에 들어온 방향별 빛입니다. 흰 점이 움직일 때 바닥 색은 양옆의 저장된 확산 조도를 거리 비율로 섞어 얻습니다.',
    view('방향별 입사광을 저장하고 바닥의 확산광을 조회',['부채꼴은 입사 방향　·　하단 띠는 캐시를 보간한 색'],(c,p)=>{
      const stops=[[255,157,76],[179,176,139],[81,151,226]];
      function at(u){const n=Math.min(1,Math.floor(u*2)),t=u*2-n;return stops[n].map((v,j)=>mix(v,stops[n+1][j],t));}
      for(let j=0;j<11;j++){
        const a=pi+j*pi/11,b=a+pi/11, power=17+30*Math.exp(-((j-2)**2)/4)+16*Math.exp(-((j-9)**2)/3);
        c.fillStyle=rgb(...at(j/10));c.beginPath();c.moveTo(178,58);c.arc(178,58,power,a,b);c.fill();
      }
      for(let j=0;j<3;j++){const x=36+142*j;dot(c,x,66,5,rgb(...stops[j]));}
      const x=36+284*p;
      const gradient=c.createLinearGradient(36,0,320,0);
      stops.forEach((color,j)=>gradient.addColorStop(j/2,rgb(...color)));rect(c,36,80,284,11,gradient);
      const n=p<.5?0:1;
      for(let j=n;j<=n+1;j++)line(c,[[36+142*j,67],[x,80]],paper,.7,[2,2]);
      frame(c,x-4,77,8,17,paper,1.6);
    }));

  demonstrate('DDGI (dynamic diffuse GI probes)',
    '왼쪽 문이 열리면 방 안의 프로브가 차례로 새 간접광 값을 받습니다. 원은 프로브이고, 흰 테두리 안 물체는 점선으로 연결한 네 프로브의 값을 위치에 따라 보간합니다.',
    view('열리는 문과 방 안에 퍼지는 확산 간접광',['노랑은 높은 간접 조도　·　흰 테두리는 움직이는 물체'],(c,p)=>{
      const open=clamp((p-.1)*2.7), nx=6,ny=3;
      const val=(ix,iy)=>.07+.93*clamp((p-.12-ix*.048-iy*.018)*3)*(1-ix*.13)*(1-.15*Math.abs(iy-1));
      const color=v=>rgb(41+195*v,65+124*v,76+41*v);
      rect(c,12,7,20,88,'#cba468'); rect(c,32,7,7,88,steel);
      rect(c,32,48-25*open,7,50*open,gold);
      for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){
        const x=57+54*i,y=20+30*j;
        if(i<nx-1)line(c,[[x,y],[x+54,y]],grid,.8);
        if(j<ny-1)line(c,[[x,y],[x,y+30]],grid,.8);
        dot(c,x,y,5,color(val(i,j)));
      }
      const u=.3+4.45*p,v=1+.5*sin(2*pi*p), ix=Math.floor(u),iy=Math.floor(v);
      const x=57+54*u,y=20+30*v;
      let light=0;
      for(let b=0;b<2;b++)for(let a=0;a<2;a++){
        light+=val(ix+a,iy+b)*(a?u-ix:1-u+ix)*(b?v-iy:1-v+iy);
        line(c,[[57+54*(ix+a),20+30*(iy+b)],[x,y]],'#dce9cd99',.9,[2,2]);
      }
      dot(c,x,y,8,paper);dot(c,x,y,6.5,color(light));
    }));

  demonstrate('Surfels',
    '굽은 표면을 방향과 면적이 있는 작은 조각으로 나눴습니다. 짧은 선은 각 조각의 법선입니다. 광원이 이동하면 광원을 향하는 조각이 밝아지고, 등지는 조각은 어두워집니다.',
    view('표면 조각의 방향과 빛을 받는 양',['타원은 표면 조각　·　가는 선은 법선　·　노란 점은 광원'],(c,p)=>{
      const lamp=[25+305*p,7]; dot(c,...lamp,5,gold);
      const f=x=>63+17*sin(x/42)+9*sin(x/23);
      line(c,curve(100,u=>[14+328*u,f(14+328*u)]),grid,2);
      for(let j=0;j<19;j++){
        const x=18+j*17.6,y=f(x),s=17/42*cos(x/42)+9/23*cos(x/23);
        const n=Math.hypot(s,1),nx=s/n,ny=-1/n,dx=lamp[0]-x,dy=lamp[1]-y;
        const k=clamp((dx*nx+dy*ny)/Math.hypot(dx,dy));
        ellipse(c,x,y,8.4*n,2.7,rgb(61+k*182,75+k*127,84+k*54),Math.atan(s));
        line(c,[[x,y],[x+nx*11,y+ny*11]],green,1);
      }
    }));

  demonstrate('Voxel GI',
    '장면 단면을 격자 중심에서 표본화했습니다. 가는 벽이 굵은 칸의 중심 사이에 놓이면 왼쪽에서는 간접광이 벽 너머로 새고, 오른쪽의 촘촘한 격자는 벽을 포착합니다. 노란 칸은 빛이 전달된 공기 칸입니다.',
    view('같은 얇은 벽을 두 크기의 복셀로 표본화',['굵은 칸 · 벽을 놓침','작은 칸 · 벽을 보존'],(c,p,i)=>{
      const step=i?6:18,ox=6,oy=6,wall=93,sourceX=18,sourceY=78;
      for(let row=0;oy+(row+.5)*step<98;row++)for(let col=0;ox+(col+.5)*step<170;col++){
        const x=ox+(col+.5)*step,y=oy+(row+.5)*step;
        const solid=Math.abs(x-wall)<=2.1&&y>28;
        const direct=Math.abs(x-sourceX)+Math.abs(y-sourceY);
        const around=Math.abs(wall-sourceX)+(sourceY-24)+Math.abs(x-wall)+Math.abs(y-24);
        const d=i&&x>wall&&y>28?around:direct, energy=Math.max(0,1-d/(28+230*p))*.89;
        rect(c,x-step/2,y-step/2,step-.7,step-.7,solid?steel:rgb(38+199*energy,64+117*energy,68+13*energy));
      }
      line(c,[[wall,28],[wall,97]],'#e8f3e7',1,[2,2]); dot(c,sourceX,sourceY,4,gold);
    }));

  demonstrate('ReSTIR (DI / GI)',
    '위·아래 줄은 조명 조건이 같은 두 픽셀의 직접광 후보입니다. 원의 크기는 가중치, 흰 테두리는 각 줄의 대표입니다. 두 대표를 줄의 가중치 합에 따라 다시 뽑습니다. 간접광에서는 다른 표면을 거쳐 온 경로가 후보가 됩니다.',
    view('이웃 픽셀의 광원 후보를 대표 표본으로 합치기',['후보 광원 → 픽셀별 대표 → 합친 대표'],(c,p)=>{
      const colors=[gold,blue,pink,green],weights=[2,1,5,3], count=1+Math.floor(7*clamp(p/.83));
      const reservoirs=[];
      for(let row=0;row<2;row++){
        const y=28+row*46; let sum=0,pick=0;
        for(let j=0;j<count;j++){
          const k=Math.floor(hash(11+j+27*row)*4);
          sum+=weights[k]; if(hash(66+row*31+j)<weights[k]/sum)pick=j;
          dot(c,20+18*j,y,2.5+Math.sqrt(weights[k])*1.6,colors[k]);
        }
        const chosen=Math.floor(hash(11+pick+27*row)*4), xx=20+18*pick;
        c.strokeStyle=paper;c.lineWidth=1.5;c.beginPath();c.arc(xx,y,8.3,0,2*pi);c.stroke();
        arrow(c,[157,y],[186,y],steel); dot(c,202,y,8,colors[chosen]);
        textAt(c,'합 '+sum,229,y+4); reservoirs.push({color:colors[chosen],sum});
      }
      const [a,b]=reservoirs, pick=hash(117+count)<a.sum/(a.sum+b.sum)?0:1;
      for(const [j,y] of [28,74].entries())line(c,[[251,y],[280,51],[309,51]],j===pick?green:grid,j===pick?2:1);
      frame(c,311,38,26,26,green);dot(c,324,51,8,reservoirs[pick].color);
    }));

  demonstrate('Importance sampling',
    '가로로 늘어선 열은 방향, 배경 막대의 높이는 그 방향의 밝기입니다. 점은 뽑힌 표본입니다. 오른쪽은 밝은 방향을 자주 뽑되 각 기여를 선택 확률로 나눕니다. 숫자는 전체 밝기 합의 추정값입니다.',
    view('밝은 두 방향이 있는 조명 · 실제 합 24',['균등 확률로 추출','밝기에 비례해 추출'],(c,p,i)=>{
      const v=[1,1,1,1,1,1,7,7,1,1,1,1],total=v.reduce((a,b)=>a+b,0);
      const counts=Array(12).fill(0),n=1+Math.floor(p*47);let estimate=0;
      v.forEach((k,j)=>rect(c,9+13*j,80-k*7,11,k*7,'#627774'));
      for(let m=0;m<n;m++){
        const r=hash(m+7);
        let j=0;
        if(i){let s=v[0];while(s<=r*total&&j<v.length-1)s+=v[++j];}
        else j=Math.floor(r*12);
        const probability=i?v[j]/total:1/12; estimate+=v[j]/probability;
        const lane=counts[j]++;dot(c,11+j*13+(lane%3)*3.1,78-Math.floor(lane/3)*4,1.6,i?green:gold);
      }
      line(c,[[7,82],[168,82]],steel,1);
      textAt(c,'표본 '+n+'개   추정 '+(estimate/n).toFixed(1),87,98);
    }));

  demonstrate('Russian roulette',
    '여덟 경로가 같은 가중치로 출발합니다. 각 갈림에서 생존 확률은 ½입니다. 회색 ×는 종료, 초록 선의 굵기는 남은 경로의 가중치입니다. 생존 횟수가 많은 한 경로는 드물지만 그만큼 큰 가중치를 받습니다.',
    view('확률 종료와 생존 가중치',['가로축은 반사 횟수　·　생존할 때마다 가중치 ×2'],(c,p)=>{
      for(let j=0;j<=3;j++){const x=20+j*103;line(c,[[x,8],[x,96]],grid,1,[2,4]);}
      for(let row=0;row<8;row++){
        let x=20,y=12+row*11.1;dot(c,x,y,2.2,gold);
        for(let j=0;j<3;j++){
          const phase=clamp(p*3-j);if(!phase)break;
          const nextX=x+103, nextY=clamp(y+(hash(26+row*7+j)-.5)*9,6,97);
          line(c,[[x,y],[mix(x,nextX,phase),mix(y,nextY,phase)]],j?green:gold,1.1*2**j);
          if(phase<1)break;
          if(hash(8+row*9+j)>=.5){
            line(c,[[nextX-3,nextY-3],[nextX+3,nextY+3]],steel,1.5);
            line(c,[[nextX-3,nextY+3],[nextX+3,nextY-3]],steel,1.5);break;
          }
          dot(c,nextX,nextY,2.2+j,green); x=nextX;y=nextY;
        }
      }
    }));

  const envPalette = [[52,87,117],[240,188,108],[55,75,87],[111,157,185],[211,230,230],[87,109,126],[60,86,82],[48,66,65]];
  function env(u,y){
    const sector=((Math.floor(u*8)%8)+8)%8;
    if(y<-.15)return [57+sector*2,66+sector*2,62+sector*2];
    const col=envPalette[sector];
    return col.map(v=>v*(.78+.22*Math.max(0,y)));
  }
  function envBall(c,x,y,r,turn){
    orb(c,x,y,r,(nx,ny,nz)=>{
      const rx=2*nx*nz,ry=2*ny*nz,rz=2*nz*nz-1;
      return env(Math.atan2(rx,rz)/(2*pi)+turn+.5,ry);
    });
  }
  demonstrate('Light probes / reflection probes',
    '왼쪽의 노란 프로브와 파란 프로브 사이에서 공이 이동합니다. 공의 확산광은 위치에 따라 섞입니다. 오른쪽 흰 선은 공 위의 표면점과 그 점의 반사 방향에서 읽은 환경 색 칸을 연결합니다.',
    view('위치로 섞는 조도와 방향으로 읽는 반사',['라이트 프로브 · 위치 보간','반사 프로브 · 방향 조회'],(c,p,i)=>{
      if(!i){
        const x=31+112*p;
        line(c,[[24,68],[150,68]],steel,2);dot(c,24,68,7,gold);dot(c,150,68,7,blue);
        orb(c,x,48,20,(nx,ny,nz)=>{
          const diffuse=.40+.57*clamp(.23*nx+.75*ny+.62*nz);
          return [mix(237,99,p),mix(178,167,p),mix(104,230,p)].map(v=>v*diffuse);
        });
        for(const [j,t] of [1-p,p].entries()) rect(c,31+j*57,84,54*t,4,j?blue:gold);
      }else{
        envBall(c,87,54,34,0);
        const a=mix(-1.05,1.05,p),nx=sin(a/2);
        const point=[87+34*nx,54],sector=Math.floor((a/(2*pi)+.5)*8);
        line(c,[point,[34.5+sector*15,13]],paper,1.2,[2,2]);dot(c,...point,2.6,gold);
        for(let j=0;j<8;j++)rect(c,27+j*15,5,15,7,rgb(...envPalette[j]));
        frame(c,27+sector*15,4,15,9,paper);
      }
    }));

  demonstrate('Image-based lighting (IBL)',
    '왼쪽은 방위별 하늘과 창, 바닥을 펼친 환경 이미지입니다. 이미지를 가로로 돌리면 오른쪽 공에 비치는 금빛 창과 푸른 하늘도 돌아갑니다. 공과 카메라는 고정되어 있습니다.',
    view('환경 이미지의 방향을 공의 반사 방향과 대응',['가로는 방위각 · 위는 하늘','같은 환경을 비추는 공'],(c,p,i)=>{
      if(i){envBall(c,87,51,44,p);return;}
      pixels(c,9,15,156,73,96,40,(u,v)=>env(u+p,1-2*v),false);
      line(c,[[87,10],[87,93]],paper,1,[3,3]);
      arrow(c,[56,96],[118,96],gold);
    }));

  function areaVisibility(x,s){
    // Source y=10, blocker y=48 and receiver y=88 in this cross section.
    const atBlock=s+(x-s)*(48-10)/(88-10);
    return atBlock<78||atBlock>97;
  }
  demonstrate('Area lights',
    '상단의 빛나는 선이 넓어집니다. 같은 가림막 아래에서 바닥 지점마다 보이는 광원 표본의 비율을 밝기로 표시했습니다. 면적이 커질수록 완전한 그림자 양옆의 반그림자가 넓어집니다.',
    view('광원의 폭과 반그림자의 폭',['작은 광원','점점 넓히는 광원'],(c,p,i)=>{
      const half=i?3+32*p:3;
      rect(c,87-half,8,half*2,5,gold);rect(c,78,46,19,4,steel);
      for(const s of [87-half,87+half])for(const b of [78,97]){
        const x=s+(b-s)*(88-10)/(48-10);line(c,[[s,13],[b,48],[x,88]],'#ffdb9f86',.8);
      }
      pixels(c,5,87,164,9,164,1,(u,v,j)=>{
        const x=5+j;
        let n=0;for(let j=0;j<32;j++)if(areaVisibility(x,87-half+2*half*(j+.5)/32))n++;
        const k=n/32;return [38+196*k,58+149*k,64+75*k];
      });
    }));

  demonstrate('Photometric lights / IES profiles',
    '왼쪽 곡선은 가상의 등기구 배광 단면으로, 중심에서 멀수록 그 각도의 광도가 큽니다. 아래쪽으로 광도를 모을수록 오른쪽 바닥의 밝은 띠가 좁아집니다. 정면 광도와 등기구 높이는 고정했습니다.',
    view('등기구의 방향별 광도와 바닥 조도',['극좌표 배광 · 아래가 정면','바닥 단면 · 노랑이 밝음'],(c,p,i)=>{
      const exp=1+18*p;
      if(!i){
        for(const r of [24,48,68]){c.strokeStyle=grid;c.lineWidth=1;c.beginPath();c.arc(87,15,r,0,pi);c.stroke();}
        for(let j=0;j<7;j++){const a=j*pi/6;line(c,[[87,15],[87+69*cos(a),15+69*sin(a)]],grid,.7);}
        const pts=curve(90,u=>{const a=(u-.5)*pi,r=67*Math.pow(Math.max(0,cos(a)),exp);return [87+r*sin(a),15+r*cos(a)];});
        poly(c,pts,'#b7a35c77');line(c,pts,gold,2);dot(c,87,15,3,paper);
      }else{
        dot(c,87,13,4,gold);
        for(let x=5;x<169;x++){const dx=x-87,dist=Math.hypot(dx,57),k=57/dist;
          const e=Math.pow(k,exp+1)*57*57/(dist*dist);
          rect(c,x,74,1.2,16,rgb(39+202*e,57+151*e,65+63*e));
          if(x%12===3)line(c,[[87,16],[x,73]],'rgba(255,210,133,'+(.05+.55*e)+')',1);
        }
      }
    }));

  demonstrate('Light clustering / tiled lighting',
    '각 원은 광원이 닿는 범위이고 흰 네모는 조사할 화면 타일입니다. 타일이 이동할 때 그 사각형과 겹치는 원만 오른쪽 목록에 남습니다. 목록은 타일 안 픽셀들이 검사할 후보입니다.',
    view('화면 타일과 겹치는 광원 찾기',['왼쪽은 화면 타일　·　오른쪽은 선택 타일의 광원 목록'],(c,p)=>{
      const n=Math.min(17,Math.floor(p*18)),tx=10+n%6*32,ty=6+Math.floor(n/6)*30;
      const lamps=[[43,23,27,gold],[108,61,33,green],[158,16,22,blue],[165,80,22,pink]];
      for(let j=0;j<3;j++)for(let i=0;i<6;i++)frame(c,10+i*32,6+j*30,32,30,grid,.8);
      let count=0;
      lamps.forEach(([x,y,r,col],j)=>{
        const dx=x-clamp(x,tx,tx+32),dy=y-clamp(y,ty,ty+30),hit=dx*dx+dy*dy<=r*r;
        c.fillStyle=col+'25';c.strokeStyle=col;c.lineWidth=hit?2:1;c.beginPath();c.arc(x,y,r,0,2*pi);c.fill();c.stroke();dot(c,x,y,2.5,col);
        textAt(c,String(j+1),x+7,y+3,col,9);
        if(hit){dot(c,246+count*23,54,7,col);textAt(c,String(j+1),246+count*23,58,ink,10);count++;}
      });
      frame(c,tx+1,ty+1,30,28,paper,2.5);textAt(c,'후보 '+count+' / 4',284,30);arrow(c,[205,53],[228,53],paper);
    }));

  demonstrate('Physically based sun and sky intensity',
    '가상의 맑은 날을 단순화해 태양 직달 법선 조도를 80 klx, 하늘의 수평 조도를 8 klx로 두었습니다. 태양이 높아질수록 수평면에 닿는 직사광은 커집니다. 차양 아래는 하늘빛만 받는다고 가정하며 두 곳의 노출은 같습니다.',
    view('태양 고도에 따라 달라지는 수평면 조도',['노랑은 직사광　·　파랑은 하늘빛　·　막대 길이는 조도'],(c,p)=>{
      const a=(7+72*p)*pi/180,sun=[71+68*cos(a),83-68*sin(a)],direct=80*sin(a);
      rect(c,12,83,143,8,steel);line(c,[[71,83],sun],gold,1.6);dot(c,...sun,6,gold);
      line(c,[[71,83],[145,83]],paper,1.2);textAt(c,Math.round(7+72*p)+'°',37,75);
      for(const [j,value] of [direct+8,8].entries()){
        const y=23+45*j;
        textAt(c,(j?'차양 아래 ':'햇빛 아래 ')+value.toFixed(1)+' klx',253,y,paper,12);
        rect(c,182,y+7,150,8,ink);rect(c,182,y+7,8*1.7,8,blue);
        if(!j)rect(c,182+8*1.7,y+7,direct*1.7,8,gold);
      }
    }));

  demonstrate('Shadow maps',
    '광원이 위에서 수직으로 비춥니다. 왼쪽의 밝은 막대는 광원에 먼저 보이는 물체입니다. 오른쪽 그래프에서 주황 선은 저장한 첫 깊이, 흰 점은 바닥의 깊이입니다. 흰 점이 더 깊은 구간이 그림자입니다.',
    view('광원에서 잰 첫 깊이와 바닥 깊이 비교',['위에서 본 광선의 단면','가로는 광원 텍셀 · 아래로 깊어짐'],(c,p,i)=>{
      const left=58,right=106,ground=77,top=32,x=12+150*p;
      const blocked=x>=left&&x<=right;
      if(!i){
        for(let xx=14;xx<164;xx+=8)line(c,[[xx,9],[xx,xx>=left&&xx<=right?top:ground]],'#eed39272',.8);
        rect(c,left,top,right-left,5,gold);rect(c,8,ground,158,8,'#b0c2ac');rect(c,left,ground,right-left,8,ink);
        arrow(c,[x,9],[x,blocked?top:ground],green);dot(c,x,ground,3,paper);
      }else{
        line(c,[[10,9],[10,ground],[164,ground]],steel,1);
        line(c,[[11,ground],[left,ground],[left,top],[right,top],[right,ground],[164,ground]],gold,2);
        line(c,[[x,10],[x,ground]],green,1.3,[2,2]);dot(c,x,blocked?top:ground,3.8,gold);dot(c,x,ground,2.6,paper);
        textAt(c,blocked?'바닥 > 저장 깊이':'바닥 = 저장 깊이',87,97);
      }
    }));

  demonstrate('Virtual shadow maps',
    '왼쪽은 가상 섀도 맵입니다. 카메라에 보이는 수신면이 흰 사각형만큼의 그림자 값을 요청합니다. 겹친 페이지에만 물리 슬롯을 배정하고, 각 슬롯에 그 페이지의 광원 깊이를 기록합니다. 색이 어두울수록 가까운 깊이입니다.',
    view('수신면이 요청한 가상 페이지와 실제 깊이 타일',['왼쪽은 가상 주소 공간　·　오른쪽은 할당된 물리 슬롯'],(c,p)=>{
      const size=15,ox=20,oy=6,qx=2+83*p,qy=8+31*wave(p),rw=26,rh=18;
      function depth(u,v){return Math.hypot(u-36,v-33)<17?.22:u>65&&u<105&&v>26&&v<58?.40:.82;}
      let slot=0;
      for(let j=0;j<6;j++)for(let i=0;i<8;i++){
        const x=i*size,y=j*size, used=x<qx+rw&&x+size>qx&&y<qy+rh&&y+size>qy;
        if(used){
          const sx=205+(slot%3)*42,sy=6+Math.floor(slot/3)*30;
          for(let v=0;v<5;v++)for(let u=0;u<5;u++){
            const d=depth(x+(u+.5)*3,y+(v+.5)*3),col=rgb(38+d*135,64+d*145,68+d*131);
            rect(c,ox+x+3*u,oy+y+3*v,3.1,3.1,col);rect(c,sx+4.4*u,sy+4.4*v,4.6,4.6,col);
          }
          frame(c,sx,sy,22,22,green);textAt(c,String(1+i+j*8),sx+31,sy+15,paper,10);
          slot++;
        }
        frame(c,ox+x,oy+y,size,size,used?green:grid,.75);
      }
      frame(c,ox+qx,oy+qy,rw,rh,paper,2);
      arrow(c,[148,50],[185,50],gold);
    }));

  demonstrate('Ray-traced shadows',
    '바닥의 흰 점에서 점광원으로 차폐 광선을 쏩니다. 기둥을 먼저 만나면 광선은 첫 교차점에서 끝납니다. 바닥의 어두운 띠는 같은 검사를 모든 위치에 적용한 결과입니다.',
    view('바닥에서 광원까지 열린 구간 검사',['흰 점은 바닥 표본　·　원은 차폐물　·　노란 점은 광원'],(c,p)=>{
      const lamp=[75,8],cx=156,cy=49,r=15,floor=84;
      function visibility(x){
        const len=Math.hypot(lamp[0]-x,lamp[1]-floor),dx=(lamp[0]-x)/len,dy=(lamp[1]-floor)/len;
        const t=hitCircle(x,floor,dx,dy,cx,cy,r);return {dx,dy,dist:Math.min(len,t),open:t>=len};
      }
      pixels(c,9,floor,338,9,338,1,(u,v,j)=>visibility(9+j).open?[207,186,139]:[25,47,52]);
      const x=14+328*p,v=visibility(x),end=[x+v.dx*v.dist,floor+v.dy*v.dist];
      dot(c,cx,cy,r,steel);dot(c,...lamp,5,gold);
      if(!v.open)line(c,[end,lamp],grid,.8,[2,2]);
      arrow(c,[x,floor],end,v.open?green:pink,2);dot(c,...end,2.6,v.open?gold:pink);dot(c,x,floor,3,paper);
    }));

  demonstrate('Contact shadows',
    '같은 발이 바닥에 닿았다가 올라옵니다. 두 장면 모두 넓고 흐린 그림자가 있습니다. 오른쪽은 발바닥과 바닥의 거리가 짧을 때 발 가장자리에 붙는 좁고 진한 접촉 그림자를 더합니다.',
    view('발바닥과 지면이 가까워지는 순간',['넓은 그림자만','짧은 거리의 차폐 추가'],(c,p,i)=>{
      const gap=25*clamp(1-1.35*wave(p)),y=77-gap;
      rect(c,0,77,174,26,'#b8b39b');
      ellipse(c,95,80,43+gap*.28,5,'#94958a');ellipse(c,96,80,30+gap*.13,3.7,'#858a7e');
      if(i){
        const k=Math.exp(-gap/5);
        ellipse(c,84,78.5,28+gap*.14,2.9,'rgba(38,50,47,'+k*.87+')');
      }
      poly(c,[[62,y-43],[80,y-43],[82,y-16],[91,y-10],[106,y-8],[111,y-3],[110,y],[59,y],[58,y-7],[62,y-12]],'#778c86');
      line(c,[[59,y-2],[88,y-2],[109,y-2]],ink,2.2);
      line(c,[[65,y-39],[77,y-39]],green,2);
    }));

  demonstrate('Specular occlusion',
    '흰 표면점에서 반사 방향을 따라가면 밝은 창에 닿습니다. 홈의 턱이 높아져 경로를 막으면 오른쪽 광택에서 창의 기여가 사라집니다. 이 비교에서는 표면의 기본색과 거칠기를 고정했습니다.',
    view('홈의 턱이 밝은 환경 반사 방향을 가리는가',['홈 단면과 반사 방향','표면의 반사 하이라이트'],(c,p,i)=>{
      const wall=10+53*wave(p),floor=83,lidY=floor-wall;
      const start=[39,82],win=[141,12],wallX=86,hitY=start[1]+(win[1]-start[1])*(wallX-start[0])/(win[0]-start[0]),occluded=lidY<hitY;
      if(!i){
        rect(c,5,floor,164,8,steel);rect(c,wallX,lidY,14,wall,steel); rect(c,131,8,23,6,gold);
        line(c,[start,win],grid,1.3,[3,3]);arrow(c,start,occluded?[wallX,hitY]:win,occluded?pink:gold);
        dot(c,...start,3,paper);
      }else{
        pixels(c,11,13,152,69,70,31,(u,v)=>{
          const highlight=occluded?0:Math.exp(-((u-.54)**2/.006+(v-.50)**2/.022));
          return [51+200*highlight,73+157*highlight,76+86*highlight];
        },true);
        textAt(c,occluded?'창 방향 가림':'창 방향 열림',87,97,occluded?pink:gold);
      }
    }));

  demonstrate('Capsule shadows (characters)',
    '왼쪽 캡슐은 몸통과 다리뼈를 감싼 근사체입니다. 오른쪽은 위에서 본 바닥입니다. 각 캡슐을 바닥에 투영하고 높이에 따라 차폐를 퍼뜨리므로, 발을 벌리면 양발 아래의 짙은 자국이 갈라집니다.',
    view('캐릭터 자세에서 바닥의 부드러운 차폐로',['정면 · 뼈를 감싼 캡슐','평면 · 바닥에 투영한 차폐'],(c,p,i)=>{
      const spread=8+22*wave(p);
      const bones=[
        [[87,0,65],[87,0,40],8],[[83,0,39],[83-spread*.55,-2,22],4.8],
        [[83-spread*.55,-2,22],[83-spread,-6,3],4],
        [[91,0,39],[91+spread*.55,3,22],4.8],[[91+spread*.55,3,22],[91+spread,8,3],4]
      ];
      if(!i){
        c.save();c.lineCap='round';
        for(const [a,b,r] of bones){
          const path=[[a[0],83-a[2]],[b[0],83-b[2]]];line(c,path,green,r*2);line(c,path,'#386058',1.3);
        }
        c.restore();line(c,[[35,85],[139,85]],steel,1.4);
      }else{
        pixels(c,7,8,160,86,84,45,(u,v)=>{
          const x=7+160*u,y=(v-.5)*72;
          let occlusion=0;
          for(const [a,b,r] of bones){
            const dx=b[0]-a[0],dy=b[1]-a[1],den=dx*dx+dy*dy;
            const t=den?clamp(((x-a[0])*dx+(y-a[1])*dy)/den):.75;
            const z=mix(a[2],b[2],t),width=r+z*.23,dist2=(x-mix(a[0],b[0],t))**2+(y-mix(a[1],b[1],t))**2;
            occlusion+=Math.exp(-dist2/(2*width*width))*.72/(1+z*.045);
          }
          return [194,185,158].map(n=>n*Math.exp(-occlusion));
        },true);
      }
    }));

  demonstrate('BRDF',
    '빛은 왼쪽에서 같은 각도로 들어옵니다. 초록 곡선의 반지름은 각 관찰 방향의 BRDF 값이고, 흰 점은 현재 관찰 방향에서 읽은 값입니다. 확산면의 값은 일정하고 광택면은 거울 반사 방향 근처에서 커집니다.',
    view('입사 방향 고정 · 관찰 방향을 돌리며 반사 함수 읽기',['확산 반사 · 일정한 반지름','광택 반사 · 한 방향의 큰 값'],(c,p,i)=>{
      const x=82,y=87, lightAngle=-.62, a=mix(-1.24,1.24,p);
      const radius=t=>i?6+64*Math.pow(Math.max(0,cos(t+lightAngle)),32):43;
      const pos=(t,r)=>[x+r*sin(t),y-r*cos(t)];
      line(c,[[8,y],[166,y]],steel,2);line(c,[[x,y],[x,13]],grid,1,[3,3]);
      arrow(c,pos(lightAngle,74),pos(lightAngle,5),gold);
      const pts=curve(100,u=>{const t=(u-.5)*pi;return pos(t,radius(t));});
      poly(c,[[x,y],...pts],'#82c9ab38');line(c,pts,green,2);
      line(c,[[x,y],pos(a,75)],paper,1,[3,2]);dot(c,...pos(a,radius(a)),3.5,paper);
    }));

  demonstrate('GGX / microfacet model',
    '거칠기를 올리면 왼쪽 미세면의 법선이 여러 방향으로 흩어집니다. 오른쪽 가로축은 평균 법선에서 벗어난 각도, 세로축은 GGX 분포 밀도입니다. 좁고 높은 봉우리가 낮고 넓어지는 모양을 같은 로그 눈금으로 비교하세요.',
    view('표면 거칠기와 GGX 법선 분포',['미세면 방향 표본','가로 각도 ±75° · 세로 로그 눈금'],(c,p,i)=>{
      const a=.16+.58*p;
      if(!i){
        for(let j=0;j<14;j++){
          const u=hash(j+39), slope=a*Math.sqrt(u/(1-u))*cos(2*pi*hash(14+j));
          const s=Math.atan(slope),x=12+j*11.4,y=61;
          line(c,[[x-5*cos(s),y+5*sin(s)],[x+5*cos(s),y-5*sin(s)]],green,2.7);
          arrow(c,[x,y],[x-15*sin(s),y-15*cos(s)],gold,1);
        }
        textAt(c,'분포 폭 α = '+a.toFixed(2),87,90);
      }else{
        line(c,[[10,8],[10,88],[165,88]],steel,1);
        for(const d of [.1,1,10]){const yy=88-70*Math.log10(1+d*10)/2.2;line(c,[[10,yy],[165,yy]],grid,.8,[2,3]);}
        const pts=curve(90,u=>[11+152*u,88-70*Math.log10(1+10*ggx(cos((u-.5)*pi*150/180),a))/2.2]);
        line(c,pts,green,2.4);dot(c,87,pts[45][1],3,gold);
      }
    }));

  demonstrate('Multi-scatter / energy compensation',
    '홈으로 수직 입사한 광선이 한 미세면에서 반사되어 맞은편 미세면에 닿습니다. 왼쪽처럼 한 번만 세면 그 뒤의 기여가 빠집니다. 오른쪽은 두 번째 반사로 홈을 빠져나오는 빛을 보여 줍니다.',
    view('미세면 사이에서 다시 튀어 나오는 빛',['첫 반사만 추적','두 번째 반사까지 추적'],(c,p,i)=>{
      const v=[[23,30],[87,94],[151,30]];
      poly(c,[[5,30],...v,[169,30],[169,101],[5,101]],'#586c70');line(c,v,steel,2);
      for(let j=0;j<4;j++){
        const x=39+j*10,y=x+7,xx=174-x;
        const points=[[x,7],[x,y],[xx,y],[xx,7]],colors=[gold,'#e5b679',green];
        for(let k=0;k<(i?3:2);k++){
          const t=clamp(3*p-k);if(!t)break;
          const a=points[k],b=points[k+1],tip=[mix(a[0],b[0],t),mix(a[1],b[1],t)];
          line(c,[a,tip],colors[k],1.7);dot(c,...tip,2,colors[k]);
          if(k===2&&t>.9)arrow(c,[xx,18],[xx,7],green);
        }
      }
    }));

  demonstrate('Sheen',
    '두 천의 바탕색과 광원은 같습니다. 오른쪽의 가는 섬유층에서만, 비스듬히 보는 가장자리에 넓은 광택이 더해집니다. 광원이 옆으로 돌면 그 밝은 테두리도 방향을 바꿉니다.',
    view('같은 천 바탕에 섬유 광택 더하기',['기본 확산광만','섬유층의 부드러운 광택 추가'],(c,p,i)=>{
      const a=mix(-1.22,1.22,p),lx=sin(a)*.93,ly=.36,lz=Math.sqrt(1-lx*lx-ly*ly);
      orb(c,87,51,41,(x,y,z)=>{
        const nl=clamp(x*lx+y*ly+z*lz);
        const base=.22+.76*nl;
        const fiber=i*Math.pow(1-z,1.65)*(.15+.85*nl)*155;
        const weave=.96+.035*cos(100*x)*cos(100*y);
        return [113*base*weave+fiber,64*base*weave+.83*fiber,75*base*weave+.84*fiber];
      });
      dot(c,87+69*lx,9,3.3,gold);
    }));

  function stencil(x,y){
    const xx=((x%52)+52)%52;
    const arch=Math.abs(Math.hypot(xx-25,y-29)-13)<2.4&&y<=29;
    return arch||((Math.abs(xx-12)<2.4||Math.abs(xx-38)<2.4)&&y>=28&&y<=57)
      || (Math.abs(y-43)<2.2&&xx>12&&xx<38);
  }
  demonstrate('Translucency / transmission',
    '뒤쪽 표지판의 획이 두 판 뒤에서 함께 움직입니다. 맑은 판은 같은 위치의 윤곽을 전달하고, 반투명 판은 주변 여러 위치에서 온 빛을 섞어 가는 획을 흐립니다.',
    view('같은 표지판을 통과시킨 빛',['맑은 판 · 또렷한 획','산란하는 판 · 흐린 획'],(c,p,i)=>{
      pixels(c,8,12,158,77,91,46,(u,v)=>{
        const x=u*145-42*p,y=v*71;
        let k=0;
        if(!i)k=stencil(x,y)?1:0;
        else{
          const weights=[1,4,6,4,1];
          for(let b=0;b<5;b++)for(let a=0;a<5;a++)if(stencil(x+(a-2)*3.1,y+(b-2)*3.1))k+=weights[a]*weights[b]/256;
        }
        return [211-161*k,218-143*k,193-111*k];
      },true);
      frame(c,8,12,158,77,i?steel:green);
    }));

  demonstrate('Thin-film interference',
    '왼쪽에서 주황 광선 하나는 막 윗면에서, 다른 하나는 아랫면에서 반사합니다. 막 두께가 변하면 두 빛의 경로 차이가 바뀝니다. 오른쪽 곡선은 파장별 상대 반사 세기이고, 색 띠는 세 파장으로 근사한 혼합색입니다.',
    view('얇은 막 두께와 반사광의 파장별 간섭',['두 경계에서 되돌아오는 빛','가로 파장 400~700 nm · 세로 세기'],(c,p,i)=>{
      const thickness=170+370*p,ang=.33, op=2*1.42*thickness*cos(ang);
      const power=lambda=>(1-cos(2*pi*op/lambda))*.5;
      if(!i){
        const y1=42,y2=55+23*p,shift=(y2-y1)*Math.tan(ang);
        rect(c,7,y1,159,y2-y1,'#477975');line(c,[[7,y1],[166,y1]],green);line(c,[[7,y2],[166,y2]],green);
        arrow(c,[34,8],[56,y1],gold);arrow(c,[56,y1],[78,8],gold);
        line(c,[[56,y1],[56+shift,y2],[56+2*shift,y1]],gold,1.6);
        arrow(c,[56+2*shift,y1],[78+2*shift,8],gold);
        textAt(c,Math.round(thickness)+' nm',119,y1+(y2-y1)/2+4,paper,11);
      }else{
        line(c,[[10,8],[10,69],[164,69]],steel,1);
        line(c,curve(100,u=>[11+151*u,68-52*power(400+300*u)]),green,2.2);
        rect(c,11,79,151,14,rgb(...[625,530,460].map(l=>45+197*power(l))));
      }
    }));

  demonstrate('Texture bombing / anti-tiling',
    '카메라가 두 바닥을 따라 같은 속도로 움직입니다. 왼쪽의 타원형 돌과 작은 흠집은 일정 간격으로 반복됩니다. 오른쪽은 타일마다 돌의 중심과 회전을 달리해 같은 열로 이어지는 흔적을 끊습니다.',
    view('같은 돌 무늬의 반복과 분산 배치',['고정 위치 · 고정 회전','타일별 위치 · 회전 변화'],(c,p,i)=>{
      rect(c,0,0,174,103,'#687066');
      const size=33,offset=32*p;
      for(let row=-1;row<4;row++)for(let col=-1;col<7;col++){
        const seed=1021+row*43+col,dx=i?(hash(seed)-.5)*16:0,dy=i?(hash(43+seed)-.5)*14:0;
        const x=col*size+15-offset+dx,y=row*size+14+dy,angle=i?hash(seed+27)*pi:-.28;
        c.save();c.translate(x,y);c.rotate(angle);
        ellipse(c,0,2,9,5,'#49594f');ellipse(c,0,0,9,5,'#9b9c83');
        line(c,[[-5,-1],[-1,-2],[2,0]],'#d0c6a4',.9);ellipse(c,9,7,3,1.9,'#adb09a',.2);c.restore();
      }
    }));

  function toolMask(x,y){
    const body=x>=12&&x<=137&&y>=20&&y<=78;
    const distHandle=Math.abs(Math.hypot(x-136,y-49)-17);
    const handle=x>=134&&distHandle<=5;
    if(!body&&!handle)return null;
    const rim=body?Math.min(x-12,137-x,y-20,78-y):8;
    const groove=body&&x>25&&x<115&&Math.abs(y-58)<2;
    const exposed=Math.max(handle?.89:0,.94*Math.exp(-rim/5),.66*Math.exp(-((x-119)**2/160+(y-35)**2/100)));
    return {exposed,groove};
  }
  demonstrate('Weathering / wear masks',
    '왼쪽 마스크의 흰 부분이 먼저 닳습니다. 오른쪽은 같은 마스크를 칠한 금속에 적용한 결과입니다. 손잡이와 모서리부터 바탕 금속이 드러나고, 가로 홈에는 어두운 먼지가 남습니다.',
    view('마모 정도로 도장 아래 금속 드러내기',['흰색은 먼저 닳을 곳','도장 · 노출된 금속 · 홈의 먼지'],(c,p,i)=>{
      pixels(c,1,0,172,102,114,68,(u,v,ix,iy)=>{
        const mask=toolMask(u*174,v*103);if(!mask)return null;
        const noise=hash(ix+iy*151), amount=clamp((p*1.15+mask.exposed-1.04+(noise-.5)*.33)*7);
        if(!i){const d=28+206*mask.exposed;return [d,d,d];}
        if(mask.groove)return [56,51,43];
        return [mix(54,193,amount),mix(106,174,amount),mix(99,140,amount)].map(n=>n+(noise-.5)*14);
      },false);
    }));

  const roadHeight=x=>29+15*cos(x*.057)+6*sin(x*.145)+4*cos(x*.21);
  demonstrate('Wetness / puddles',
    '왼쪽은 노면 단면입니다. 빗물이 늘면 돌의 표면색이 먼저 짙어지고 낮은 홈에 수평 수면이 생깁니다. 오른쪽 평면도에서 길 건너의 밝은 줄무늬가 비치는 곳은 수면이 노면을 덮은 부분입니다.',
    view('노면의 젖음과 낮은 홈의 수면',['단면 · 파란색은 고인 물','위에서 본 노면 · 수면의 반사'],(c,p,i)=>{
      const level=3+42*p;
      if(!i){
        const profile=curve(174,u=>[u*174,91-roadHeight(u*174)]);
        poly(c,[[0,103],...profile,[174,103]],rgb(139-56*p,119-47*p,98-34*p));
        const waterY=91-level;
        for(let start=0;start<profile.length;start++){
          if(profile[start][1]<=waterY)continue;
          let end=start;while(end+1<profile.length&&profile[end+1][1]>waterY)end++;
          poly(c,[[start,waterY],...profile.slice(start,end+1),[end,waterY]],'#588799');
          line(c,[[start,waterY],[end,waterY]],'#b6dce2',1.2); start=end;
        }
      }else{
        pixels(c,0,0,174,103,100,60,(u,v,x,y)=>{
          const z=roadHeight(u*174)+3*sin(v*8),wet=level>z;
          if(wet){const lit=(Math.floor((u+.14*v)*15)%5)===2;return lit?[204,207,173]:[72+v*22,113+v*21,131+v*15];}
          const grain=(hash(x+131*y)-.5)*34;return [140-55*p+grain,119-45*p+grain,96-32*p+grain];
        },false);
      }
    }));

  function signTex(u,v){
    const border=Math.min(u,1-u,v,1-v)<.037;
    const shaft=u>.12&&u<.60&&v>.45&&v<.55;
    const head=u>=.54&&u<.83&&Math.abs(v-.5)<(.83-u)*.85;
    const stripes=u>.13&&u<.40&&v>.21&&v<.30&&Math.floor(u*59)%2===0;
    return border||shaft||head||stripes;
  }
  demonstrate('Texel density',
    '같은 폭 1 m 표지판을 두 텍스처로 표현했습니다. 카메라가 가까워질 때 오른쪽은 가는 세로줄과 화살촉이 더 오래 구분됩니다. 왼쪽에서 크게 보이는 네모 하나가 원본 텍스처의 한 텍셀입니다.',
    view('같은 표지판에 배정한 텍셀 수와 확대',['1 m에 16텍셀','1 m에 64텍셀'],(c,p,i)=>{
      const n=i?64:16,zoom=1+1.15*p;
      c.save();c.translate(87,51);c.scale(zoom,zoom);
      pixels(c,-61,-38,122,76,n,n,(u,v)=>signTex(u,v)?[238,222,162]:[52,105,100]);
      c.restore();
    }));

  function terrain(u,v){
    const ridge=sin(12*u+2*cos(5*v))+cos(10*v+3*u);
    const minor=sin(74*u+19*v)*cos(61*v-7*u);
    if(ridge<-.65)return [66+9*minor,114+8*minor,139+10*minor];
    if(Math.abs(ridge+.6)<.13)return [191,175,122];
    return [110+ridge*15+minor*20,136+ridge*8+minor*18,93+minor*11];
  }
  demonstrate('Virtual texturing',
    '큰 지형 텍스처의 거친 밉을 먼저 상주시켰습니다. 흰 사각형이 가리키는 가까운 지점 주변 네 페이지만 고해상도로 올립니다. 오른쪽 네 슬롯의 번호와 왼쪽 타일 위치를 맞춰 보세요.',
    view('이동하는 관찰 위치와 고해상도 텍스처 페이지',['왼쪽은 지형의 가상 텍스처　·　오른쪽은 상세 페이지 캐시'],(c,p)=>{
      const ix=Math.min(6,Math.floor(p*7)),iy=1+Math.floor(wave(p)*2.99);
      pixels(c,13,6,144,90,24,15,(u,v)=>terrain(u,v));
      for(let j=0;j<5;j++)for(let i=0;i<8;i++)frame(c,13+i*18,6+j*18,18,18,'#263c4680',.6);
      for(let j=0;j<2;j++)for(let i=0;i<2;i++){
        const col=ix+i,row=iy+j,x=13+col*18,y=6+row*18;
        const sx=211+i*64,sy=6+j*47,sample=(u,v)=>terrain((col+u)/8,(row+v)/5);
        pixels(c,x,y,18,18,16,16,sample);frame(c,x,y,18,18,green,.9);
        rect(c,x+1,y+1,14,9,'#192f34c9');textAt(c,String(row*8+col+1),x+8,y+8,paper,8);
        pixels(c,sx,sy,34,34,16,16,sample);frame(c,sx,sy,34,34,green,.9);
        textAt(c,String(row*8+col+1),sx+47,sy+21,paper,11);
      }
      frame(c,13+ix*18,6+iy*18,36,36,paper,1.8);
      arrow(c,[166,52],[194,52],gold);
    }));

  function stoneZ(u,v){
    return .22+.60*Math.exp(-((u-.48)**2/.062+(v-.56)**2/.079))
      +.20*Math.exp(-((u-.69)**2/.009+(v-.44)**2/.042))+.035*sin(u*25+v*12);
  }
  demonstrate('Scanned / photogrammetry materials',
    '왼쪽은 두 촬영 위치와 바위의 단면입니다. 두 사진에서 같은 특징을 짝지으면 관측선의 교차로 표면점을 복원할 수 있습니다. 오른쪽은 복원된 높이와 바탕색을 새 빛으로 비춘 예시입니다. 광원이 돌아갈 때 명암 방향도 바뀝니다.',
    view('대응점으로 복원한 형상에 새 조명 적용',['사진 두 장의 대응점과 관측선','복원한 표면의 재조명'],(c,p,i)=>{
      if(!i){
        const profile=u=>87-58*stoneZ(u,.54),point=[17+140*p,profile(p)];
        poly(c,[[17,96],...curve(64,u=>[17+140*u,profile(u)]),[157,96]],'#65766c');
        line(c,curve(64,u=>[17+140*u,profile(u)]),steel,2);
        for(const [j,cam] of [[15,10],[154,10]].entries()){
          const col=j?blue:gold;
          rect(c,cam[0]-5,cam[1]-3,10,6,col);line(c,[cam,point],col,1.3);
          const planeY=cam[1]+10;
          line(c,[[cam[0]-(j?57:4),planeY],[cam[0]+(j?4:57),planeY]],steel,1);
          const t=10/(point[1]-cam[1]);dot(c,mix(cam[0],point[0],t),planeY,2.1,col);
        }
        dot(c,...point,3.2,paper);
      }else{
        const lx=.78*sin((p-.25)*2*pi),ly=.46,lz=Math.sqrt(1-lx*lx-ly*ly);
        pixels(c,17,6,140,90,78,52,(u,v)=>{
          if(((u-.5)/.48)**2+((v-.52)/.45)**2>1)return null;
          const dzdx=(stoneZ(u+.005,v)-stoneZ(u-.005,v))*27,dzdy=(stoneZ(u,v+.005)-stoneZ(u,v-.005))*27;
          const k=.28+.72*clamp((-dzdx*lx-dzdy*ly+lz)/Math.hypot(dzdx,dzdy,1));
          const fleck=sin(63*u+v*17)*sin(33*v)*7;
          return [173+fleck,151+fleck,118+fleck].map(n=>n*k);
        },true);
        dot(c,87+67*lx,8,3.2,gold);
      }
    }));

  demonstrate('Material layering / blending',
    '같은 돌바닥에 흙의 양을 늘립니다. 왼쪽에서는 모든 픽셀이 같은 비율로 흙색에 가까워집니다. 오른쪽에서는 각 위치의 높이를 읽어 낮은 홈부터 흙으로 덮으므로 높은 돌이 오래 남습니다.',
    view('흙의 양은 같게 올리고 혼합 규칙만 변경',['균일 가중치 혼합','표면 높이에 따른 마스크'],(c,p,i)=>{
      pixels(c,2,3,170,97,91,53,(u,v,x,y)=>{
        const row=Math.floor(v*3.2),xx=(u*4.1+(row%2)*.5)%1,yy=v*3.2-row;
        const edge=Math.min(xx,1-xx,yy*.8,(1-yy)*.8);
        const noise=hash(x+y*107), height=clamp(edge*3.2+.08*sin(u*32+v*12)+.09*noise);
        const k=i?clamp((p*1.28-.11-height)*10):p;
        const stone=[91+63*height,105+56*height,108+47*height],soil=[135,93,54];
        return stone.map((n,j)=>mix(n,soil[j],k)+(noise-.5)*(8+17*k));
      });
    }));

  demonstrate('Planar reflections',
    '왼쪽 단면의 파란 점은 수면 아래로 대칭시킨 가상 카메라입니다. 기둥 꼭대기에서 이 점으로 이은 선이 파란 수면을 지나야 그 꼭대기가 비칩니다. 오른쪽은 흰 카메라가 기둥에 다가갈 때 보이는 영상입니다. 물가에 잘리던 반사상이 드러나는 위치를 보세요.',
    view('평면을 기준으로 카메라를 대칭 이동',['단면 · 실제 카메라와 가상 카메라','화면 · 수면에 비친 기둥'],(c,p,i)=>{
      const camX=8+52*p,mirrorY=57,eye=22,camY=mirrorY-eye,virtualY=mirrorY+eye;
      const near=61,far=149,objects=[[144,39,19,gold],[100,29,-16,green]];
      if(!i){
        line(c,[[4,mirrorY],[170,mirrorY]],steel,1);line(c,[[near,mirrorY],[far,mirrorY]],blue,2.5);
        dot(c,camX,camY,4,paper);dot(c,camX,virtualY,4,blue);
        line(c,[[camX,camY+4],[camX,virtualY-4]],steel,.8,[2,3]);
        for(const [x,z,,col] of objects){
          const y=mirrorY-z,crossing=mix(camX,x,eye/(eye+z)),hit=crossing>=near&&crossing<=far;
          rect(c,x-2.5,y,5,z,col);
          line(c,[[camX,virtualY],[crossing,mirrorY]],col,1,[2,2]);
          if(hit)line(c,[[camX,camY],[crossing,mirrorY],[x,y]],col,1.4);
          else line(c,[[crossing,mirrorY],[x,y]],steel,1,[2,2]);
          dot(c,crossing,mirrorY,2,hit?paper:steel);
        }
      }else{
        const horizon=34,focal=54,groundY=x=>horizon+focal*eye/(x-camX);
        const waterTop=groundY(far),waterEnd=Math.min(104,groundY(near));
        rect(c,0,horizon,174,103-horizon,'#445550');rect(c,0,waterTop,174,waterEnd-waterTop,'#345f6c');
        for(const [x,z,side,col] of objects){
          const s=focal/(x-camX),xx=87+side*s,foot=groundY(x),ht=z*s,r=3.5*s;
          rect(c,xx-r,foot-ht,2*r,ht,col);rect(c,xx-1.65*r,foot-ht,3.3*r,2.7*s,col);
          c.save();c.beginPath();c.rect(0,waterTop,174,waterEnd-waterTop);c.clip();c.globalAlpha=.58;
          rect(c,xx-r,foot,2*r,ht,col);rect(c,xx-1.65*r,foot+ht-2.7*s,3.3*r,2.7*s,col);c.restore();
        }
        line(c,[[0,waterTop],[174,waterTop]],'#86b6ba',.7);
      }
    }));
})();
