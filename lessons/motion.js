// 레벨 평면도의 좌표는 0~10. 연결선과 예시 이동 순서를 각각 기재한다.
const lessonRoutes={
  straight:[[[0,5],[3,5],[7,5],[10,5]],'abcd','abcd'],
  hub:[[[5,5],[0,1],[10,1],[5,10]],'ab ac ad','abacad'],
  deadEnd:[[[0,8],[0,1],[9,1],[9,8],[3,8]],'abcde','abcdedcba'],
  loop:[[[0,8],[0,1],[9,1],[9,8],[3,8]],'abcdea','abcdea'],
  ring:[[[0,5],[2,0],[8,0],[10,5],[8,10],[2,10]],'abcdefa','abcdefa'],
  eight:[[[5,5],[2,0],[0,5],[2,10],[8,0],[10,5],[8,10]],'abcdaefga','abcdaefga'],
  lanes:[[[0,5],[2,0],[8,0],[10,5],[2,10],[8,10]],'abcd ad aefd','abcd'],
  bend:[[[0,9],[8,9],[10,5],[8,1],[0,1]],'abcde','abcde'],
  parallel:[[[0,1],[5,1],[10,1],[0,9],[5,9],[10,9]],'abc def ad cf','abcf'],
  connector:[[[0,1],[5,1],[10,1],[0,9],[5,9],[10,9]],'abc def ad cf be','abef'],
  pearls:[[[0,5],[2.5,0],[2.5,10],[5,5],[7.5,0],[7.5,10],[10,5]],'abd acd deg dfg','abdfg'],
  pinch:[[[0,0],[0,5],[0,10],[4,5],[6,5],[10,0],[10,5],[10,10]],'ad bd cd de ef eg eh','adeh'],
  bypass:[[[0,0],[0,5],[0,10],[4,5],[6,5],[10,0],[10,5],[10,10]],'ad bd cd de ef eg eh af','af'],
  left:[[[5,10],[1,6],[9,6],[1,1],[9,1]],'abd ace','abd'],
  right:[[[5,10],[1,6],[9,6],[1,1],[9,1]],'abd ace','ace'],
};
// 도감 공통 캔버스의 논리 좌표로 그린다. 시각은 재생 위치 p만으로 결정한다.
function registerLessonMotion(item,compare,plot='flow'){
  const [type,...params]=plot.split(' ');
  const values=type==='route'?[]:params.map(x=>x.split(',').map(Number));
  const samples=values.flat();
  const lo=Math.min(0,...samples),hi=Math.max(0,...samples)||(lo<0?0:1);
  const gold='#ffc94a',ice='#89dcea',green='#b4f05a',white='#f1f5f3',muted='#acc0c4';
  const note=compare.map(([a,b],i)=>(i?'B':'A')+' · '+a+' → '+b).join('    /    ');
  const units={time:'막대는 같은 눈금에서 구간의 시작과 끝을 나타냅니다.',line:'두 선의 세로 눈금은 같습니다.',unit:'한 칸이 한 단위입니다.',bar:'같은 기준으로 막대 길이를 비교하세요.'};
  units.route='회색 선은 가능한 길, 흰 점은 출발지, 노란 점은 현재 위치입니다.';
  units.step='앞 값을 유지하는 방식과 두 키를 선형으로 잇는 방식입니다.';
  units.frames='밝은 구간은 양 끝 프레임을 모두 포함합니다.';
  const maps={
    sight:'부채꼴은 정면 좌우 45도입니다. 노란 점의 최종 각도를 비교하세요.',
    hearing:'바깥 원은 예시 청각 범위 6m, 노란 점은 소리가 난 곳입니다.',
    grid:'같은 면적에서 가로와 세로에 놓는 점의 수만 바꿉니다.',
    width:'문 폭은 1.2m입니다. 원의 중심이 아닌 바깥 경계가 문에 닿는지 보세요.',
    manhattan:'상하좌우로 한 칸에 1씩 듭니다. 선을 따라 흰 점부터 노란 점까지 셉니다.',
    separation:'세 점이 같은 지점으로 모일 때 가까운 이웃과의 간격을 비교합니다.',
    alignment:'작은 화살표는 각 개체의 이동 방향입니다.',
    cohesion:'노란 점이 이웃들의 중심을 따라가는지 비교합니다.',
    bsp:'분할선은 영역의 경계입니다. 작은 사각형은 각 구역에 둔 방입니다.',
    cells:'파란 칸은 벽입니다. 주변 여덟 칸 중 벽이 다섯 칸 이상이면 중심도 벽이 됩니다.',
    autoTile:'회색 칸은 타일, 밝은 선은 이웃과 이어지는 길입니다.',
    slide:'회색 벽에 부딪힌 뒤 벽에 평행한 움직임이 남는지 봅니다.',
    bounce:'같은 높이에서 떨어집니다. 노란 눈금은 첫 반동에서 도달하는 높이입니다.',
    funnel:'단계별로 남은 인원을 같은 가로 눈금에 표시합니다.',
    shapes:'색을 서서히 지운 뒤에도 원과 삼각형이 구분되는지 보세요.'
  };
  motionNotes.set(item.en,(units[type]||maps[type]||'조건에 따른 두 가지 결과입니다.')+' '+note+' (가상 예시)');
  compareStill.set(item.en,type==='bounce' ? .62 : .96);
  motions.set(item.en,(c,w,h,p)=>{
    // 16:9 카드와 좁은 상세 화면에서 모두 가독성을 유지한다.
    const k=Math.min(w/415,h/204,1.75),W=w/k,H=Math.min(245,h/k);
    c.translate(0,(h-H*k)/2);c.scale(k,k);
    const clamp=x=>Math.max(0,Math.min(1,x)),ease=x=>{x=clamp(x);return x*x*(3-2*x)};
    const label=(s,x,y,color=white,max=130,size=14,align='center')=>{
      c.font='600 '+size+'px "Malgun Gothic",sans-serif';c.textAlign=align;c.textBaseline='middle';c.fillStyle=color;
      c.fillText(s,x,y,max);
    };
    function line(x,y,u,v,col,thick=2){
      c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.strokeStyle=col;c.lineWidth=thick;c.stroke();
    }
    function box(x,y,a,b,col,r=6){if(a<=0)return;c.fillStyle=col;c.beginPath();c.roundRect(x,y,a,b,r);c.fill()}
    function dot(x,y,r,col){c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill()}
    const pad=14,third=(W-pad*2)/3;
    for(const [i,stage] of item.diagram.entries()){
      const center=pad+third*(i+.5),focus=Math.min(2,Math.floor(p*3))===i;
      label(stage,center,22,focus?gold:muted,third-24,14);
      if(i<2)label('→',center+third/2,22,muted,18);
    }
    line(pad,42,W-pad,42,'#304348');
    const y0=49,dy=(H-y0-6)/2;
    const percent=x=>(x-lo)/(hi-lo);
    for(const [i,[title,result]] of compare.entries()){
      const y=y0+dy*i,color=i?green:ice;
      const x=pad+8,X=W-pad-8,L=X-x;
      const t=ease((p-.06)/.78);
      if(type==='route'||maps[type]){
        const left=i*W/2+pad,span=W/2-2*pad,cx=left+span/2;
        if(i===0)line(W/2,56,W/2,H-14,'#304348',1);
        label((i?'B   ':'A   ')+title,cx,61,color,span-8,15);
        label(result,cx,H-20,white,span-8,15);
        if(maps[type]){
          const factor=Math.min(span/176,(H-108)/104);
          c.save();c.translate(cx,(H+40)/2);c.scale(factor,factor);
          const pi=Math.PI,grey='#44565a';
          const ring=(x,y,r,stroke,thick=1.5)=>{
            c.beginPath();c.arc(x,y,r,0,2*pi);c.strokeStyle=stroke;c.lineWidth=thick;c.stroke();
          };
          const arrow=(x,y,theta,col)=>{
            c.save();c.translate(x,y);c.rotate(theta);
            c.beginPath();c.moveTo(10,0);c.lineTo(-7,6);c.lineTo(-4,0);c.lineTo(-7,-6);c.closePath();
            c.fillStyle=col;c.fill();c.restore();
          };
          const value=samples[i];
          if(type==='sight'){
            const a=samples[2]*pi/180,deg=value*t,angle=deg*pi/180;
            c.beginPath();c.moveTo(0,40);c.arc(0,40,87,-pi/2-a,-pi/2+a);c.closePath();
            c.fillStyle=color+'20';c.fill();c.lineWidth=2;c.strokeStyle=color;c.stroke();
            line(0,40,0,-47,muted,1.5);
            const u=74*Math.sin(angle),v=40-74*Math.cos(angle);
            line(0,40,u,v,gold);dot(u,v,6,gold);dot(0,40,5,white);
            label(Math.round(deg)+'°',-44,25,white,45,15);
          }else if(type==='hearing'){
            const r=7*samples[2],d=7*value;
            ring(-16,0,r,grey,2);ring(-16,0,Math.max(1,t*r),color,3);
            line(-16,0,d-16,0,muted,1);
            dot(-16,0,5,white);dot(d-16,0,6,gold);
            if(d<=r*t)ring(d-16,0,10,color,2);
          }else if(type==='grid'){
            const n=value;
            for(let row=0;row<n;row++)for(let col=0;col<n;col++){
              const lit=row*n+col<t*n*n;
              dot(col*126/(n-1)-63,row*82/(n-1)-41,lit?4.5:3,lit?color:grey);
            }
          }else if(type==='width'){
            const unit=29,r=value*unit,gap=samples[2]*unit;
            box(-10,-49,20,49-gap,grey,2);box(-10,gap,20,49-gap,grey,2);
            const stop=r>gap?-10-Math.sqrt(r*r-gap*gap):60,at=Math.min(stop,-60+120*t);
            line(-60,0,60,0,'#506065',1);dot(at,0,r,color+'2b');ring(at,0,r,color,2.5);dot(at,0,3,white);
            if(at===stop&&r>gap)for(const side of [-1,1])dot(-10,gap*side,3,gold);
          }else if(type==='manhattan'){
            const [dx,dy]=values[i],steps=t*(dx+dy),left=-48,base=32;
            for(let j=0;j<4;j++)for(let k=0;k<3;k++)dot(left+32*j,base-32*k,3,grey);
            const x=left+32*Math.min(dx,steps),y=base-32*Math.max(0,steps-dx);
            line(left,base,x,base,color,4);line(x,base,x,y,color,4);
            dot(left,base,5,white);dot(left+32*dx,base-32*dy,6,gold);dot(x,y,3,color);
          }else if(type==='separation'){
            const gap=Math.max(i?22:4,38-34*t);
            for(const j of [-1,0,1]){
              line(-65,j*38,-65+124*t,j*gap,grey,2);dot(-65+124*t,j*gap,8,j===0?gold:color);
            }
          }else if(type==='alignment'){
            // 세로 방향의 속도가 일정하게 줄어들 때까지의 변위를 구한다.
            const side=i?t-.5*t*t:t;
            for(const j of [-1,0,1]){
              const y=j*13,at=-62+122*t;
              line(-62,y,at,y+j*29*side,grey,1.5);
              arrow(at,y+j*29*side,Math.atan2(j*29*(i?1-t:1),122),color);
            }
          }else if(type==='cohesion'){
            const x=-10+68*t;
            for(const [a,b] of [[0,-22],[18,-3],[-6,13]])dot(x+a,b,6,color);
            const y=i?36-32*t:36;
            const at=-68+68*t+(i?43*t:0);
            line(at,y,x+4,-4,grey,1.5);dot(at,y,7,gold);
          }else if(type==='bsp'){
            box(-72,-44,144,88,'#1a292e',3);line(0,-44,0,-44+88*clamp(t*3),color);
            if(value===2)for(const x of [-72,0])line(x,0,x+72*clamp(t*3-1),0,color);
            const q=clamp(t*3-2);
            for(const x of [-36,36])for(let j=0;j<value;j++){
              const height=44/value;box(x-20*q,-44+height*(2*j+1)-height*.48,40*q,height*.96,color+'8c',3);
            }
          }else if(type==='cells'||type==='autoTile'){
            for(let j=0;j<9;j++){
              const x=(j%3-1)*32,y=(Math.floor(j/3)-1)*32;
              const on=type==='cells'&&[0,1,5,8,3,2,6,7].indexOf(j)<value&&j!==4;
              box(x-15,y-15,30,30,on?ice:'#263b40',2);
            }
            if(type==='cells'){
              const next=value>=samples[2];
              if(t>.55&&next)box(-15,-15,30,30,green,2);
              label(t<.55?'?':next?'벽':'바닥',0,0,t>=.55&&next?'#0b1519':gold,30,13);
            }else{
              line(-48,0,48,0,grey,2);
              line(-48,0,48*t-48,0,color,8);line(48,0,48*(1-t),0,color,8);
              if(i)line(0,0,0,-48*clamp(2*t-1),color,8);
              if(t>.92)dot(0,0,4,gold);
            }
          }else if(type==='slide'){
            const travel=Math.min(t,.4),x=-60+60*(i?t:travel),y=-34+80*travel;
            box(-76,6,152,18,grey,3);
            line(-60,-34,-36,-2,muted);if(i&&t>=.4)line(-36,-2,x,-2,color,3);
            dot(x,y,8,color);dot(x,y,2,white);
          }else if(type==='bounce'){
            // 낙하 시간을 1로 두고 등가속도 운동을 그린다. 충돌 직후 속도에 반발 계수를 곱한다.
            let u=p*2.6-1,e=value,h;
            if(u<=0)h=1-(u+1)**2;
            else{
              while(u>2*e&&e>.002){u-=2*e;e*=value}
              h=Math.max(0,u*(2*e-u));
            }
            line(-63,41,63,41,grey,3);line(0,-39,0,33,grey,1);
            line(-26,33-72*value**2,26,33-72*value**2,gold,2);
            dot(0,33-72*h,7,color);
          }else if(type==='funnel'){
            for(const [j,count] of values[i].entries()){
              const w=1.56*count*clamp(t*3-j);
              box(-78,-43+30*j,156,26,'#1d2c31',3);
              box(-w/2,-43+30*j,w,26,color+'65',3);
              label(String(count),0,-30+30*j,white,60,16);
            }
          }else if(type==='shapes'){
            const tint=(a,b)=>'rgb('+a.map((n,j)=>Math.round(n+(b[j]-n)*t)).join(',')+')';
            const gray=[185,185,185];dot(-38,0,25,tint([129,210,242],gray));
            const second=tint([252,167,87],gray);
            if(i){c.beginPath();c.moveTo(38,-30);c.lineTo(68,24);c.lineTo(8,24);c.closePath();c.fillStyle=second;c.fill()}
            else dot(38,0,25,second);
          }
          c.restore();continue;
        }
        const [nodes,edges,path]=lessonRoutes[params[i]];
        const pos=id=>{const [u,v]=nodes[id.charCodeAt(0)-97];return [left+16+(span-32)*u/10,85+(H-135)*v/10]};
        for(const branch of edges.split(' '))for(let j=1;j<branch.length;j++)line(...pos(branch[j-1]),...pos(branch[j]),'#53666c',4);
        for(let j=0;j<nodes.length;j++)dot(...pos(String.fromCharCode(97+j)),5,'#7e9195');
        let cursor=pos(path[0]);
        for(let j=1;j<path.length;j++){
          const f=clamp(t*(path.length-1)-j+1);
          if(!f)break;
          const [a,b]=pos(path[j-1]),[d,e]=pos(path[j]);
          cursor=[a+(d-a)*f,b+(e-b)*f];
          line(a,b,...cursor,color,4);
          if(f===1)dot(d,e,5,color);
        }
        dot(...pos(path[0]),7,white);dot(...cursor,6,'#152025');dot(...cursor,4.5,gold);
        continue;
      }
      if(type==='flow'){
        const u=ease((p-.08-i*.32)/.44),cy=y+dy/2;
        const bw=Math.min(168,L*.38),a=x+bw,b=X-bw;
        box(x,cy-20,bw,40,'#203136');box(X-bw,cy-20,bw,40,u>.94?color+'2b':'#18262a');
        label((i?'B   ':'A   ')+title,x+bw/2,cy,color,bw-10,15);
        line(a,cy,b,cy,'#425358');line(a,cy,a+(b-a)*u,cy,color,3);
        dot(a+(b-a)*u,cy,5,color);
        label(result,X-bw/2,cy,u>.94?white:muted,bw-12,15);
        continue;
      }
      label((i?'B   ':'A   ')+title,x,y+17,color,L*.52,14,'left');
      label(result,X,y+17,white,L*.43,14,'right');
      const cy=y+dy*.65;
      if(type==='line'||type==='step'){
        const v=values[i],height=dy-39,bottom=y+dy-6;
        const P=j=>x+j*L/(v.length-1),Y=a=>bottom-percent(a)*height;
        line(x,Y(0),X,Y(0),'#384a50');
        for(let j=1;j<v.length;j++){
          const f=clamp(t*(v.length-1)-j+1),px=P(j-1+f),py=Y(v[j-1]+(v[j]-v[j-1])*f);
          const hold=type==='step'&&!i,a=P(j-1),b=Y(v[j-1]);
          line(a,b,P(j),hold?b:Y(v[j]),'#45565b',1.5);
          if(hold)line(P(j),b,P(j),Y(v[j]),'#45565b',1.5);
          if(f>0){
            line(a,b,px,hold?b:py,color,2.5);
            if(hold&&f===1)line(px,b,px,py,color,2.5);
            dot(px,hold&&f<1?b:py,3,color);
          }
        }
        dot(x+t*L,bottom+1,2,gold);
      }else if(type==='unit'){
        const count=values[i][0],step=Math.min(34,L/hi);
        for(let j=0;j<hi;j++){
          const at=x+step*j;box(at,cy-9,step-4,18,'#25373b',3);
          if(j<count)box(at,cy-9,(step-4)*clamp(t*hi-j),18,color,3);
        }
      }else if(type==='time'||type==='frames'){
        const start=samples[2*i],end=samples[2*i+1];
        const a=x+L*percent(start),b=x+L*percent(end),cursor=x+L*t;
        box(x,cy-2,L,4,'#304348');box(a,cy-8,b-a,16,color+'3a',3);
        box(a,cy-8,Math.min(b,cursor)-a,16,color,3);
        if(hi<=20)for(let j=1;j<hi;j++)line(x+j*L/hi,cy-7,x+j*L/hi,cy+7,'#13202488',1);
        line(cursor,cy-15,cursor,cy+15,gold,2);
        label(String(type==='frames'?start+1:start),a,cy+18,muted,34,11);
        label(String(end),b,cy+18,white,34,11);
      }else if(type==='bar'){
        const end=x+percent(samples[i]*t)*L,zero=x+percent(0)*L;
        box(x,cy-7,L,14,'#26383d',4);box(Math.min(end,zero),cy-7,Math.abs(end-zero),14,color,4);
        line(zero,cy-10,zero,cy+10,white);
        dot(end,cy,4,gold);
      }
    }
  });
}
