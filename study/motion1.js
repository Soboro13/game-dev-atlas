// 19~28장. 공통 플레이어의 진행률에서 매 프레임을 복원한다.
(() => {
  'use strict';
  const gold='#ffcf63', cyan='#7edff4', lime='#b5ed78', red='#ff907f', lilac='#c5adff',
    white='#f3f8f9', dim='#aec5cd', rail='#435d68', dark='#102129', pi=Math.PI;
  const clamp=x=>Math.max(0,Math.min(1,x));
  const smooth=x=>x*x*(3-2*x);
  let c,t,ink;
  const at=(a,b)=>clamp((t-a)/(b-a));
  const move=(a,b)=>smooth(at(a,b));
  const pulse=(a,d=.14)=>Math.sin(pi*at(a,a+d));
  function place(x,y,fn,s=1,r=0,alpha=1){
    c.save(); c.translate(x,y); c.rotate(r); c.scale(s,s); c.globalAlpha*=clamp(alpha);
    fn(); c.restore();
  }
  function pen(col,w){c.strokeStyle=col;c.lineWidth=w;c.stroke()}
  function line(x,y,u,v,col=rail,w=2){
    c.beginPath();c.moveTo(x,y);c.lineTo(u,v);pen(col,w);
  }
  function poly(col,...points){
    c.beginPath();for(let j=0;j<points.length;j+=2)c.lineTo(points[j],points[j+1]);
    c.closePath();c.fillStyle=col;c.fill();
  }
  function rect(x,y,w,h,col,r=3){
    if(w<=0||h<=0)return;
    c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=col;c.fill();
  }
  function dot(x,y,r,col){
    if(r<=0)return;
    c.beginPath();c.arc(x,y,r,0,2*pi);c.fillStyle=col;c.fill();
  }
  function arc(x,y,r,col,w=2,f=1,start=-pi/2){
    if(r<=0||f<=0)return;
    c.beginPath();c.arc(x,y,r,start,start+2*pi*f);pen(col,w);
  }
  function arrow(x,y,u,v,col=gold,w=3){
    line(x,y,u,v,col,w);
    place(u,v,()=>poly(col,2,0,-8,-6,-6,0,-8,6),1,Math.atan2(v-y,u-x));
  }
  function text(s,x,y,col=white,size=15,max=181){
    c.font='bold '+size+'px "Malgun Gothic",sans-serif';c.fillStyle=col;
    c.textBaseline='middle';c.textAlign='center';c.fillText(s,x,y,max);
  }
  const say=(s,col=dim)=>text(s,0,49,col);
  function mark(x,y,ok,r=8){
    if(ok){line(x-r,y,x-r*.3,y+r*.7,lime,3);line(x-r*.3,y+r*.7,x+r,y-r*.8,lime,3)}
    else {line(x-r,y-r,x+r,y+r,red,3);line(x-r,y+r,x+r,y-r,red,3)}
  }
  function spark(x,y,q,col=gold){
    if(q<=0)return;
    place(x,y,()=>{
      for(let j=0;j<8;j++)place(0,0,()=>line(6,0,j%2?14:22,0,col,3),1,j*pi/4);
      dot(0,0,5,white);
    },q);
  }
  function bar(x,y,w,v,col,h=9){
    rect(x,y,w,h,rail);rect(x,y,w*clamp(v),h,col);
  }
  function slice(n,fn){for(let j=0;j<n;j++)fn(j)}
  function gem(x,y,col=gold,r=11){
    poly(col,x,y-r,x+r,y,x,y+r,x-r,y);
    poly('#ffffff85',x,y-r*.78,x,y,x-r*.78,y);
    poly('#12252d55',x,y+r*.78,x,y,x+r*.78,y);
  }
  function lock(x,y,on=true){
    arc(x+(on?0:5),y-5,6,on?dim:lime,3,.5,pi);
    rect(x-9,y-5,18,14,on?dim:lime);dot(x,y+1,2,dark);
  }
  // 인형의 기준점은 두 발 사이. 팔 길이, 자세와 중심 이동을 따로 제어한다.
  function actor(x,y,col,dir=1,{hit=0,guard=0,lean=0,down=0,walk=0,scale=1,arm=0}={}){
    place(x,y,()=>{
      c.scale(dir,1);c.translate(0,-7*down);c.rotate(-pi/2*down);
      const u=lean*9+hit*6,step=Math.sin(walk)*5;
      line(-2,-19,-10+step,0,col,6);line(3,-19,12-step,0,col,6);
      line(0,-20,u,-34,col,12);line(u-3,-33,u-10,-24,dim,5);
      dot(u,-47,9,col);rect(u,-50,10,5,dark,2);dot(u+6,-48,1.5,white);
      const ex=u+10+hit*7,ey=-23-hit*10-arm*10;
      line(u,-34,ex,ey,col,6);line(ex,ey,u+14+hit*18,-27-hit*6-guard*14-arm*14,col,6);
      dot(u+14+hit*18,-27-hit*6-guard*14-arm*14,4,white);
      if(guard)arc(u-1,-32,24,cyan,4,.28*guard,-.88*guard);
    },scale);
  }
  function floor(y=28){line(-88,y+3,88,y+3,rail,2)}
  function register(key,note,draw,still=.96){
    const [chapter,id]=key.split('-').map(Number);
    const item=catalog[chapter-1].items[id-1];
    const labels=item.cases.map(([s])=>s.split(' · '));
    motionNotes.set(item.en,note+' '+item.cases.map(([s],i)=>(i?'B':'A')+' · '+s.replace(' · ',' → ')).join(' / ')+' (가상 예시)');
    compareStill.set(item.en,still);
    motions.set(item.en,(ctx,w,h,p)=>{
      c=ctx;t=clamp(p);
      const k=Math.min(w/400,h/198),offset=Math.min(132,w/(4*k));
      c.save();c.translate(w/2,h/2);c.scale(k,k);c.lineJoin=c.lineCap='round';
      line(0,-86,0,86,rail,1);
      labels.forEach(([title,result],i)=>{
        ink=i?lime:cyan;
        place(i?offset:-offset,0,()=>{
          text((i?'B   ':'A   ')+title,0,-81,ink,17,188);
          draw(i);
          text(result,0,78,white,18,188);
        });
      });
      c.restore();
    });
  }

  // 19. 접촉 순간과 그 뒤의 행동을 같은 시간축에서 대조한다.
  register('19-7','첫 타의 별은 명중, 푸른 호는 가드입니다. 두 번째 주먹을 보세요.',i=>{
    const a=pulse(.18,.32),b=i?0:pulse(.53,.36);
    floor();actor(-27,28,gold,1,{hit:a+b,lean:b});
    actor(26+12*b,28,ink,-1,{guard:i,lean:i?0:-pulse(.34,.52)});
    spark(11,0,pulse(.32,.18),i?cyan:red);if(!i)spark(22,-6,pulse(.7,.2));
    say(t<.33?'첫 타':i?'막힘 · 멈춤':t<.65?'명중 · 후속 입력':'2타 명중',ink);
  });
  register('19-9','같은 순간에 닿은 주먹마다 상대의 체력이 줄어듭니다.',i=>{
    const a=move(.16,.43)*(1-move(.54,.76)),back=move(.53,.75);
    floor();
    for(const d of [-1,1]){
      const struck=d===1||!i,x=d*(23+(struck?15*back:0)),col=d<0?gold:ink;
      bar(d<0?-78:12,-54,66,struck&&t>=.43?.64:1,col);
      actor(x,28,col,-d,{hit:i&&d>0?0:a,lean:struck?-back:0});
      if(struck)spark(18*d,-5,pulse(.4,.23),red);
    }
    say(t<.43?'판정 확인':i?'오른쪽만 피해':'양쪽 모두 피해');
  });
  for(const id of [12,13])register('19-'+id,id===13?
    '가드가 풀린 뒤 3F에 두 번째 타격이 닿습니다. 5F 반격은 준비 중 끊깁니다.':
    '두 타격 사이의 노란 칸은 방어자가 행동을 시작할 수 있는 프레임입니다.',i=>{
    const trap=id===13,gap=trap||i,frame=Math.min(3,Math.floor(at(.33,.81)*4)),hurt=trap&&!i&&frame>=3;
    const jab=pulse(.03,.34)+move(.48,.69)*(1-move(.81,.98));
    floor();actor(-29,28,gold,1,{hit:jab});
    actor(23+(hurt?13*move(.69,.87):0),28,ink,-1,{
      guard:gap&&frame>0&&frame<3&&(!trap||!i)||hurt?0:1,
      lean:hurt?-.9:trap&&!i&&frame>0?-.42:0,arm:trap&&!i&&frame>0&&!hurt?1:0
    });
    spark(4,-5,pulse(.17),cyan);spark(hurt?18:3,-5,pulse(.67,.19),hurt?red:cyan);
    slice(5,j=>{
      const f=j+1,x=-64+32*j;
      rect(x-14,-62,28,21,f===3?red:f<3?(gap?gold:cyan):rail);
      text(f+'',x,-51,f<4?dark:dim,14);
      if(frame===f)line(x-10,-37,x+10,-37,white,3);
    });
    say(frame===0?'첫 타 가드':trap?i?'방어 유지':hurt?'3F 피격 < 5F 발동':frame+'F · 반격 준비':gap?'1~2F 입력 가능':'가드 경직 지속',hurt?red:ink);
  },.76);
  register('19-18','두 인형 모두 피해 10을 받습니다. 보호를 소모한 쪽만 돌진을 마칩니다.',i=>{
    const hit=t>=.41,dash=move(.5,.88),x=-39+(i?84:-20)*dash;
    floor();bar(-82,-52,102,hit?2/3:1,ink);text('HP '+(hit?20:30),54,-47,white,16);
    if(i&&!hit)arc(x,-2,33,cyan,3);
    if(!hit)dot(78-99*at(.06,.41),-3,8,red);
    if(i&&dash>0)slice(3,j=>line(x-14,-14+j*11,x-14-38*dash,-14+j*11,ink,2));
    actor(x,28,ink,1,{lean:hit&&!i?-1:.7,walk:i?dash*12:0,hit:i*dash});
    spark(-23,-3,pulse(.39,.22),red);say(hit?i?'보호 1 → 0 · 전진':'피해 −10 · 경직':i?'보호 1회':'돌진 준비');
  });
  register('19-20','똑같이 가드해도 잡기는 팔 안으로 상대를 끌어옵니다.',i=>{
    const a=move(.12,.46),b=i*move(.5,.87);
    floor();actor(-57+29*a,28,gold,1,{hit:a,arm:b});
    actor(24-14*b,28-19*b,ink,-1,{guard:1-b,down:.5*b});
    if(i&&t>.46)arc(12,-8-15*b,18,gold,3);
    spark(3,-5,pulse(.43,.2),i?gold:cyan);say(t<.46?'가드 유지':i?'잡기 성립':'타격 차단');
  });
  register('19-21','노란 공격자와 수비자의 중심선을 비교하세요. 아래 화살표가 접촉할 때 필요한 방어 입력입니다.',i=>{
    const a=at(.04,.7),x=-74+(i?114:34)*a,y=24-(i?52:29)*4*a*(1-a),d=x<0?1:-1;
    floor(24);line(0,-62,0,29,rail,1);
    c.setLineDash([4,4]);line(x,-62,x,29,gold,1.5);c.setLineDash([]);
    actor(0,24,ink,-d,{guard:1,scale:.78});actor(x,y,gold,d,{scale:.69,hit:move(.54,.7)});
    spark(-d*17,-2,.74*pulse(.67,.21),cyan);
    if(a===1)arrow(-31*d,48,31*d,48,ink,5);else say(i?'반대편으로 이동':'정면 접근');
  },.75);
  register('19-22','같은 순간에 기상 입력을 넣습니다. 일어나기 시작하는 시점을 보세요.',i=>{
    const u=move(i?.7:.33,i?.93:.56);
    floor();actor(6,26,ink,1,{down:1-u});
    bar(-71,-51,142,at(0,.93),ink);line(-21,-56,-21,-36,gold,3);
    say(t<.33?'다운':u===1?'행동 가능':i?'입력 · 대기':'입력 · 기상',ink);
  },.61);
  register('19-23','방어자가 일어난 순간의 공격과 회피 후 추격을 비교하세요.',i=>{
    const rise=move(.04,.36),dodge=i*move(.36,.69),follow=i*move(.69,.95);
    floor();actor(-62+25*rise+47*follow,28,gold,1,{walk:12*follow,hit:i?0:pulse(.24,.33)});
    actor(17+49*dodge,28,ink,-1,{down:1-rise+.65*Math.sin(dodge*pi),guard:i?0:rise});
    if(!i)spark(-2,-4,pulse(.38,.2),cyan);
    say(t<.36?'기상':i?t<.69?'회피 중':'회피 지점 추격':'기상 직후 방어');
  },.51);

  // 20. 발동 조건, 비용 확정, 효과의 수명과 중첩.
  register('20-1','마나가 10 이상이어도 침묵 중에는 주문을 준비할 수 없습니다.',i=>{
    actor(-45,28,ink,1,{arm:move(.05,.3)});
    text('마나 ≥ 10',28,-39);text('침묵 없음',28,-10);
    if(t>.23)mark(76,-39,true);if(t>.47)mark(76,-10,!i);
    if(!i)gem(-31,-32,gold,13*move(.47,.82));
    else if(t>.47)mark(-43,-18,false,13);
    say(t<.47?'조건 검사':i?'침묵 중':'시전 준비');
  });
  register('20-4','공이 손에서 떨어져야 비용이 차감됩니다. 취소 후 공의 위치를 보세요.',i=>{
    const q=move(.06,.42),release=i&&t>=.42,v=at(.42,.93);
    const a=i?q-move(.53,.73):q*(1-move(.26,.5));
    floor();actor(-52,28,ink,1,{hit:a,arm:1-a});
    dot(release?-14+88*v:-38+24*a,release?-5-35*4*v*(1-v):-13+8*a,8,gold);
    if(t>(i?.53:.26))mark(-53,-48,false);
    say(release?'비용 차감 · 공 유지':'비용 보존');
  });
  register('20-5','보유 태그의 앞 두 단계가 질의와 같습니다. 하위 태그까지 포함할지 비교하세요.',i=>{
    const q=move(.15,.64);
    text('State.Stun',-29,-42,ink,17);
    rect(-81,-7,102,30,ink+'35');rect(23,-7,60,30,i?rail:red+'45');
    text('State.Stun',-29,8,white,17);text('.Heavy',52,8,i?dim:red,16);
    line(-79,-24,-79+99*q,-24,ink,4);if(q===1)mark(53,-40,i);
    say(q<1?'상위 태그 검사':i?'이동 제한 적용':'이동 제한 없음');
  });
  register('20-6','버튼을 뗄 때까지 대기 작업이 남아 있어야 차지 효과가 나갑니다.',i=>{
    const q=move(0,i?.36:.62),end=i&&t>=.36,release=t>=.62;
    arc(-36,-10,31,rail,5);arc(-36,-10,31,end?rail:ink,5,q);
    if(end)mark(-36,-10,false);else if(release)gem(-36+106*move(.62,.96),-10+29*move(.62,.89));
    else dot(-36,-10,12*q,ink);
    text(release?'해제':'누름',48,-40);rect(26,-24,44,release?18:8,white);
    say(end?'취소 · 대기 종료':release?'해제 신호 전달':'차지 중');
  });
  register('20-7','빛을 생략해도 같은 양의 피해를 흡수합니다. 위쪽 막대가 남은 보호막입니다.',i=>{
    const hit=t>=.52;
    actor(-16,30,ink);
    if(!i){dot(-16,0,37,cyan+'20');arc(-16,0,35,cyan,3);arc(-16,0,39,cyan+'60',2)}
    if(!hit)dot(78-58*at(.12,.52),0,7,red);
    bar(-63,-57,126,hit?.5:1,cyan);
    spark(19,0,pulse(.49,.21),white);say(hit?'흡수 · 체력 유지':'보호막 활성');
  });
  register('20-8','섭취 시점에만 15를 더합니다. 시간이 지나도 회복한 체력이 남습니다.',i=>{
    const eat=t>=.32;
    if(!eat)gem(-46+46*move(.02,.32),-42,gold);
    else text('+'+15,0,-43,lime,18);
    bar(-80,-10,160,.4,ink,20);if(eat)rect(-16,-10,24,20,gold);
    text((eat?55:40)+' / 100',0,26);say(eat?'섭취 후 '+Math.floor(5*i*at(.32,.9))+'초':'섭취 전');
  });
  register('20-12','정화석을 켠 뒤에도 먼저 걸린 독의 시간은 계속 흐릅니다. 새 독만 튕겨 나갑니다.',i=>{
    const on=t>.27;
    actor(-12,31,ink);
    if(on)arc(-12,1,34,cyan,3);
    if(i)gem(70-40*move(.28,.56)+43*move(.56,.83),-5-33*move(.56,.83),lilac);
    else {gem(-13,-3,lilac);arc(-13,-3,17,lilac,3,.93-.53*t)}
    if(i&&t>.56)mark(34,-5,false);
    say(!on?'정화석 꺼짐':i?'새 독 차단':'독 지속 중');
  });
  register('20-13','정화의 파동이 지나간 뒤 독과 바닥의 감속 효과를 비교하세요.',i=>{
    const q=move(.27,.81);
    if(i)slice(6,j=>rect(-75+j*25,24,22,9,lilac));
    actor(-5+10*t,26,ink,1,{walk:8*t});
    if(!i)gem(-4,0-35*q,lilac,13*(1-q));
    if(q<1)arc(0,0,58*q,cyan,3);say(q<.3?'정화 시작':i?'지형 감속 지속':'독 해제');
  });
  register('20-15','두 시전자가 냉기를 한 겹씩 겁니다. 고리 하나가 한 묶음입니다.',i=>{
    const a=move(.09,.42),b=move(.42,.77);
    for(const d of [-1,1]){
      const col=d<0?gold:cyan,u=d<0?a:b;
      actor(d*66,18,col,-d,{scale:.78,hit:Math.sin(pi*u)});
      if(!i)arc(d*20,-6,17,rail,3);
      gem(d*(49-u*(i?37:29)),-6-29*Math.sin(pi*u),col,9);
    }
    if(i)arc(0,-6,28,rail,3);
    say(t<.42?'첫 냉기':t<.77?'두 번째 냉기':i?'합계 2':'각각 1 + 1',ink);
  });
  register('20-20','상한은 세 겹입니다. 네 번째 불씨가 닿을 때만 세 겹을 모두 씁니다.',i=>{
    const q=move(.09,.55),n=q<1?2+i:i?0:3;
    slice(3,j=>{arc((j-1)*44,2,17,rail);if(j<n)gem((j-1)*44,2,red,13)});
    if(q<1)gem((1-i)*44*q,-50+52*q,gold);
    if(i)spark(0,0,2.1*pulse(.53,.33),red);
    say(n+' / 3',ink);
  });

  // 21. 판정 단위와 남은 포인트를 실제 개수로 표시한다.
  register('21-6','원 위 노란 ¼이 치명타 범위입니다. 같은 추첨을 공유할 때와 따로 뽑은 예시입니다.',i=>{
    slice(4,j=>{
      const x=-63+42*j,q=at(.04+j*.17,.26+j*.17),roll=i?[.12,.68,.36,.88][j]:.12;
      arc(x,-11,15,rail,5);arc(x,-11,15,gold,5,.25);
      const theta=2*pi*(roll+(i?q:at(.04,.26))-1.25);
      if(!i||q>0)line(x,-11,x+12*Math.cos(theta),-11+12*Math.sin(theta),white,3);
      if(q===1)text(roll<.25?'치명':'일반',x,23,roll<.25?gold:dim,14);
      spark(x,-11,pulse(.25+j*.17),roll<.25?gold:white);
    });
    say(i?'추첨 4번':'추첨 1번 공유');
  });
  register('21-23','남은 점수가 있어도 앞 특성 중 하나는 배워야 다음 특성이 열립니다.',i=>{
    const q=move(.25,.67);
    for(const y of [-34,18]){
      line(-41,y,38,-8,rail,4);
      if(i&&y<0)line(-41,y,-41+79*q,y+26*q,lime,4);
      dot(-41,y,17,dark);arc(-41,y,16,rail);
      if(i&&y<0)gem(-41,y,lime);
    }
    dot(38,-8,20,dark);arc(38,-8,20,i&&q===1?lime:rail);
    lock(38,-8,!i||q<1);say('남은 점수 1');
  });
  register('21-24','한 점을 쓴 쪽만 바뀝니다. 회복량과 대기시간을 함께 비교하세요.',i=>{
    const q=move(.15,.62);
    for(const j of [0,1]){
      const x=j?42:-42,v=j?10-2*i*q:100+20*(1-i)*q;
      arc(x,-9,29,rail,5);arc(x,-9,29,j===i?ink:dim,5,v/(j?10:120));
      text(Math.round(v)+(j?'초':''),x,-9,white,17);
      text(j?'대기':'회복',x,42,j===i?ink:dim);
    }
    gem((i?42:-42)*q,-53,gold,8);
  });
  register('21-25','같은 세 점을 위쪽 생명과 아래쪽 기력에 나눠 넣습니다.',i=>{
    text('생명',-56,-12);text('기력',-56,23);
    slice(3,j=>{
      const q=move(.07+j*.22,.4+j*.22),low=i&&j>0;
      for(const y of [-12,23])arc(j*35-6,y,13,rail);
      gem(j*35-35+(29-(low?35:0))*q,-48+(low?71:36)*q,low?gold:lime,10);
    });
    say('남은 점수 '+[.4,.62,.84].filter(end=>t<end).length);
  });

  // 22. 보스, 지원병, 파티원의 상태를 구분한다.
  function boss(x,y,r=20,col=red){
    place(x,y,()=>{
      poly(col,-22,-23,-10,-16,0,-24,10,-16,22,-23,17,7,0,20,-17,7);
      poly(dark,-12,-8,-3,-4,-4,1,-11,-2,12,-8,10,-2,3,1,3,-4);
    },r/20);
  }
  function chest(x,y){
    rect(x-18,y-12,36,25,gold,5);line(x-18,y-2,x+18,y-2,dark,3);rect(x-4,y-4,8,9,dark);
  }
  register('22-1','첫 방을 비운 뒤에도 옆 방에서 나올 적이 있으면 전투를 계속합니다.',i=>{
    rect(-84,-43,79,76,rail+'60');rect(5,-43,79,76,rail+'60');
    const q=move(.38,.85);actor(-69+34*move(.05,.32),18,ink,1,{scale:.74});
    if(t<.33)boss(-19,-6,13);spark(-19,-6,pulse(.29,.2));
    if(!i)boss(57-54*q,-6,17);else if(q>.6)chest(43,-5);
    say(t<.33?'첫 방 전투':i?'남은 적 0':'증원 진입');
  });
  register('22-4','5초 안에 오른쪽 지원병을 쓰러뜨리면 회복이 취소됩니다.',i=>{
    const q=at(.07,.82),stop=i&&q>.52;
    boss(-29,0,23);bar(-72,-46,86,.7-(i?0:.25*q)+(!i&&q===1?.35:0),red);
    if(!stop){actor(48,23,lime,-1,{scale:.74});text('+',47,-35,lime,24);arc(48,-35,17,lime,2,q)}
    if(i)spark(48,0,pulse(.41,.23));else{
      spark(-30,0,pulse(.21)+pulse(.48),white);
      if(q===1)text('+',-29,-3,lime,27);
    }
    say(Math.floor(q*5)+'초'+(stop?' · 지원 차단':''));
  });
  register('22-5','마지막 10초를 재생합니다. 180초에 살아 있는 보스만 광폭화합니다.',i=>{
    const s=170+Math.floor(at(0,.8)*10),end=!i&&s>=179;
    arc(0,-7,42,rail,4);arc(0,-7,42,red,4,(s-170)/10);
    if(end)mark(0,-7,true,18);else boss(0,-7,s===180?29:18,s===180?red:gold);
    if(i)spark(0,-7,2*pulse(.79,.2),red);
    say((end?179:s)+'초'+(end?' · 승리':s===180?' · 강화':' · 경고'),end?lime:red);
  });
  register('22-8','기둥이 경비병의 시야를 가리면 순찰 경로를 벗어나지 않습니다.',i=>{
    const q=move(.34,.9),x=-60+81*q*i,y=-30+54*(i?q:at(0,.94));
    line(-60,-33,-60,29,rail,3);
    poly(gold+'30',x,y,i?80:0,-38,i?80:0,35);
    if(!i)rect(-8,-42,17,80,dim);
    actor(62,31,ink,-1,{scale:.7});boss(x,y,13,gold);
    if(i&&t>.3)arrow(x+15,y,49,10,red,2);say(i&&t>.3?'발견':'순찰');
  });
  for(const id of [10,11,12])register('22-'+id,[
    'B가 도발한 3초 동안은 B를 공격합니다. 종료 후 점수가 높은 쪽을 보세요.',
    'B에게 붙인 6초 표식이 끝나면 위협이 높은 A를 다시 고릅니다.',
    '단계 전환 때 기존 점수를 지울지 비교합니다. 전환 후 B가 먼저 10점을 얻습니다.'
  ][id-10],i=>{
    const reset=id===12,marking=id===11,end=t>.7&&(!marking||i),changed=t>.38;
    const a=reset&&i&&changed?0:80,b=reset?(i&&changed?0:20)+(t>.6?10:0):id===10&&i&&t>.55?90:20;
    const fixed=!reset&&t>.18&&!end,right=fixed||b>a;
    for(const d of [-1,1]){
      const x=65*d;
      actor(x,26,d<0?cyan:lime,-d,{scale:.72});text((d<0?'A  ':'B  ')+(d<0?a:b),x,-38);
      if(d===1&&fixed)arc(x,6,25,gold,3);
    }
    const waiting=reset&&!a&&!b;
    const x=waiting?0:(right?1:-1)*18*move(.2,.55);
    boss(x,1,15);if(!waiting)arrow(x,5,right?43:-43,5,red);
    say(waiting?'기록 초기화':reset?changed?'2단계':'1단계':end?'위협 재비교':fixed?marking?'표식 유지':'3초 도발':'위협 순위');
  });
  register('22-16','마지막 제단과 보스를 잇는 선이 끊긴 뒤에만 피해가 들어갑니다.',i=>{
    const on=!i||t<.39;
    if(on){rect(39,11,37,12,dim);gem(57,-4,cyan,15);line(41,-4,-26,-4,cyan,3);arc(-26,-4,31,cyan,4)}
    boss(-26,-4);bar(-60,-52,68,on||t<.74?1:.55,red);
    if(i)spark(57,-4,pulse(.35,.2));
    arrow(-84,-4,-72+(on?13:33)*move(.46,.74),-4,white);
    spark(on?-58:-39,-4,pulse(.72,.2));
    say(on?'제단 연결':'피해 허용');
  });
  register('22-20','마지막 파티원이 쓰러진 뒤 부활을 기다릴지, 시작점으로 보낼지 비교하세요.',i=>{
    const q=move(.15,.47),restart=i?0:move(.65,.83);
    slice(3,j=>actor(-43+j*48,20,ink,1,{scale:.65,down:(j<2?1:q)*(1-restart)}));
    if(i)arc(40,-25,18,gold,4,1-.7*t);else if(restart)text('시작점',0,-44,ink);
    say(q<1?'전투 중':restart?'다시 도전':i?'부활 대기':'전멸 확정');
  });

  // 23. 거래가 성립한 시점에만 재고가 바뀐다.
  function coin(x,y,r=11,col=gold){
    dot(x,y,r,col);arc(x,y,r*.73,dark,1.5);line(x,y-r*.4,x,y+r*.4,dark,2);
  }
  register('23-5','사과 두 개와 우유 한 병이 모두 있어야 두 물건의 주인이 함께 바뀝니다.',i=>{
    const q=i?0:move(.32,.86);
    for(const d of [-1,1]){
      rect(d*56-30,-49,60,77,rail+'66',9);
      const x=-56+d*12+112*q,y=-21-18*Math.sin(pi*q);
      dot(x,y,10,red);line(x,y-9,x+4,y-15,lime,3);
    }
    if(i){if(t>.33)mark(56,7,false)}else{
      const x=56-112*q;rect(x-9,-1,18,23,white);rect(x-6,-7,12,8,cyan);
    }
    say(t<.32?'보유량 확인':i?'사과 2개 유지':'동시 교환');
  });
  register('23-10','열쇠가 없으면 코인 50개도 차감하지 않습니다.',i=>{
    const q=i?0:move(.32,.64);
    if(q<1){
      coin(-43+43*q,-7,17);
      if(!i){arc(28-43*q,-9,10,gold,5);line(39-43*q,-9,66-43*q,-9,gold,5);line(61-43*q,-9,61-43*q,1,gold,5)}
      else {text('열쇠',44,16);if(t>.33)mark(44,-8,false)}
    }else{
      rect(-43,-31,86,47,gold,6);for(const d of [-1,1])dot(d*43,-8,7,dark);
      text('탐험권',0,-8,dark,17);
    }
    say(q===1?'코인 −50 · 열쇠 −1':'코인 50');
  });
  for(const id of [11,15,17])register('23-'+id,[
    '최저 매물 12와 매수 한도를 맞춰 봅니다.',
    '최고가 100에 최소 인상폭 5를 더합니다. 105부터 입찰할 수 있습니다.',
    '마지막으로 허용하는 단가 120과 입력값을 비교합니다.'
  ][[11,15,17].indexOf(id)],i=>{
    const cap=id===17,auction=id===15,target=cap?120:auction?105:12;
    const value=cap?120+i:auction?104+i:10+2*i,ok=cap?!i:i,q=move(.08,.7);
    const x=-73+(5+value-target)*22*q;
    text((cap?'상한 ':auction?'최소 ':'매물 ')+target,0,-49,gold,16);
    line(-73,0,81,0,rail,5);line(-73,0,x,0,ink,5);
    slice(8,j=>line(-73+j*22,-5,-73+j*22,5,dim,1));
    line(37,-20,37,10,gold,3);coin(x,-2,10,ink);text(Math.round(target-5+(5+value-target)*q),x,23,ink);
    if(q===1)mark(-56,-24,ok);
    say(q<1?'가격 비교':auction?ok?'새 최고가 105':'최고가 100 유지':cap?ok?'주문 생성':'한도 초과':ok?'매물 구입':'한도 미달');
  });
  register('23-16','위는 수요, 아래는 공급입니다. 두 막대 끝이 만나는 가격을 찾으세요.',i=>{
    const q=move(.04,.76),a=i?65:80,b=i?65:50;
    for(const j of [0,1]){
      const n=j?b:a,y=j?14:-23;
      text(j?'공급':'수요',-69,y);bar(-43,y-7,98,n*q/80,j?gold:ink,14);text(Math.round(n*q),74,y);
    }
    if(q===1)line(-43+b*98/80,-37,-43+b*98/80,28,white);
    say('수량 차이 '+(Math.round(a*q)-Math.round(b*q)));
  });

  // 24. 뽑기는 미리 정한 한 사례를 재생한다. 탐색해도 결과가 달라지지 않는다.
  function suit(x,y,n,r=9){
    if(n===0)dot(x,y,r,cyan);
    if(n===1)poly(lime,x,y-r,x+r,y+r,x-r,y+r);
    if(n===2)gem(x,y,gold,r+1);
    if(n===3)rect(x-r,y-r,2*r,2*r,lilac);
  }
  function card(x,y,n=0,s=1,selected=false){
    place(x,y,()=>{
      rect(-17,-23,34,46,selected?gold:n<0?rail:dim,5);
      rect(-15,-21,30,42,n<0?'#263d47':dark,4);
      if(n<0)text('?',0,0,dim,19);
      else {suit(0,-3,n);line(-8,13,8,13,selected?gold:rail,2)}
    },s);
  }
  for(const id of [9,10])register('24-'+id,id===9?
    '장식에서 하나를 뽑은 뒤 보상에 쓰이는 번호를 보세요. 번호는 추첨 순서입니다.':
    '세 번째 추첨 뒤에 저장했습니다. 다시 열었을 때 꺼내는 번호를 비교하세요.',i=>{
    const save=id===10,n=save?(i?3:0):i?0:1,q=move(.49,.85);
    if(save)text(t<.43?'3번 뒤 저장':i?'저장 지점':'처음부터',0,-48);
    else {
      text('장식',-56,-45);
      if(i)slice(3,j=>{dot(j*30-8,-45,12,j||t<.33?rail:lilac);text(j+1,j*30-8,-45,j||t<.33?white:dark,14)});
      else if(t>.33)arrow(-65,-7,-57,-29,lilac);
    }
    slice(4,j=>{
      const used=save?j<3&&t>(j+1)*.1&&(i||t<.49):!i&&j===0&&t>.33;
      const x=j*39-58,y=-5+(j===n?24*q:0),pick=j===n&&t>.49;
      dot(x,y,15,pick?gold:used?rail:cyan);text(j+1,x,y,used?dim:dark);
      if(used)line(x-10,y+9,x+10,y-9,red);
    });
    say(t<.49?'보상 난수열':'보상 '+(n+1)+'번',t>.49?gold:dim);
  });
  register('24-11','세 모양을 하나씩 꺼냅니다. 구분선 너머 새 묶음의 첫 모양을 보세요.',i=>{
    const seq=i?[0,1,2,2,0,1]:[0,1,2];
    for(let j=0;j<=i;j++)rect(i?j*91-88:-43,-36,85,57,rail+'70',7);
    if(i)line(0,-48,0,29,gold);
    seq.forEach((v,j)=>{
      const q=move(.04+j*.13,.26+j*.13),x=(i?-73:-27)+27*j+(j>2?10:0);
      suit(x,-11+26*q,v);
      if(i&&(j===2||j===3)&&q===1)arc(x,15,12,gold);
    });
    say(i?'첫 묶음  /  다음 묶음':'한 묶음에서 3회');
  });
  register('24-12','금색 마름모가 희귀 카드입니다. 일반 한 장을 뽑은 뒤 남은 후보를 세어 보세요.',i=>{
    const q=move(.12,.41)-(i?0:move(.52,.84));
    rect(-84,-20,166-41*q,49,rail+'77',6);
    slice(4,j=>card(j*41-61,j===3?4-48*q:4,j?0:2,.84,j===0));
    say('희귀 1 / 후보 '+(q>.5?3:4)+'장');
  });
  register('24-13','테두리 하나가 추첨 풀 하나입니다. 아래에 나온 보상 종류를 세어 보세요.',i=>{
    if(!i)rect(-76,-53,152,48,rail+'80',12);
    for(const d of [-1,1]){
      if(i)rect(d*41-32,-53,64,48,rail+'80',12);
      const q=d<0?move(.16,.55):i*move(.38,.79),x=d*41;
      if(d<0)coin(x,-29+48*q,14);else gem(x,-29+48*q,lilac,15);
    }
    say(i?'골드 + 장비':'골드 또는 장비');
  });
  register('24-16','한 칸은 추첨 한 번 또는 처치 하나입니다. 같은 보상 10개를 두 기준으로 나눕니다.',i=>{
    const n=i?100:200,done=Math.floor(n*at(.04,.85));
    slice(n,j=>{
      const x=-76+8*(j%20),y=-51+(i?15:8)*Math.floor(j/20);
      rect(x,y,6,i?12:6,j>=done?rail:(j+1)%(n/10)===0?gold:ink+'85',1);
    });
    say(Math.floor(done/(n/10))+'개 ÷ '+done+(i?'처치':'회'));
  });
  register('24-18','작은 칸은 연속 실패, 마름모는 목표 등급입니다. 10회째 보장을 받으면 실패 기록이 0이 됩니다.',i=>{
    const n=8+i,award=i&&t>=.61,reset=award&&t>.82;
    slice(10,j=>{
      const x=-76+j*17;
      rect(x-7,-51,14,18,j<n&&!reset?ink:rail);
      if(j===9)line(x-6,-28,x+6,-28,gold,3);
      if(j===n&&!reset)text(award?'◆':'?',x,-42,gold,14);
    });
    const q=move(.25,.61);
    card(0,4,award?2:-1,.96,award);
    if(!award)arc(0,4,29,gold,3,q);
    if(award)spark(0,4,1.7*pulse(.61,.2));
    say(reset?'실패 0 · 다음 1회째':award?'목표 등급 획득':n+'회 실패 · '+(n+1)+'회째',award?gold:dim);
  });
  register('24-20','금색 마름모가 희귀 카드입니다. 두 번째 팩에 이미 나오면 다섯 번째 팩의 보장이 사라집니다.',i=>{
    slice(5,j=>{
      const open=t>.11+j*.16,rare=open&&(i?j===1:j===4);
      card(-68+34*j,rare?-17:-3,!open||i&&j===4?-1:rare?2:0,.84,rare);
      text(j+1,-68+34*j,27,rare?gold:dim,14);
    });
    say(i&&t>.27?'첫 획득 완료':t>.75?'5팩째 확정':'첫 희귀 대기');
  });
  register('24-21','체크는 수집한 종류입니다. 세 종류를 다 모으면 셋 모두 다시 후보가 됩니다.',i=>{
    slice(3,j=>{
      const own=j<2+i,valid=i||!own,q=move(.26,.73);
      if(own)mark((j-1)*53,-47,true,6);
      place((j-1)*53,-10+(valid?16*q:0),()=>card(0,0,j,1,valid&&q===1),1,0,valid?1:1-.75*q);
    });
    say(t<.5?'보유 여부 확인':i?'후보 3종':'후보 1종');
  });
  register('24-25','목표는 금색 마름모입니다. 다른 최고 등급을 받은 뒤 일반 등급을 뽑아도 보장은 남습니다.',i=>{
    const done=t>.63;
    text('지정',-41,-46);gem(-9,-46,gold,10);
    card(-48,-1,3);arrow(-23,0,20,0,rail);card(48,-1,done?i?2:0:-1,1,done&&i);
    if(t>.23&&(!i||!done))lock(46,-45);
    say(t<.23?'다른 최고 등급':done?i?'지정 보장 소모':'일반 · 보장 유지':'다음 최고 등급 보장',gold);
  });

  // 25. 보관 장소와 귀속 범위, 장비 홈, 제작 결과.
  function cloth(x,y){
    rect(x-13,y-11,26,22,lilac,4);line(x-10,y-3,x+10,y-3,dark);line(x-10,y+4,x+10,y+4,dark);
  }
  function bag(x,y,s=1){
    place(x,y,()=>{
      arc(0,-13,9,gold,4,.5,pi);rect(-19,-14,38,37,gold,8);
      rect(-14,2,28,15,dark,4);line(-8,7,8,7,gold);
    },s);
  }
  function cape(x,y,s=1){
    place(x,y,()=>{
      poly(lilac,-12,-20,12,-20,24,20,0,13,-24,20);line(-11,-18,12,-18,white,3);gem(0,-15,gold,5);
    },s);
  }
  function hat(x,y){
    rect(x-15,y-16,30,19,gold,6);rect(x-23,y,46,6,gold);line(x-14,y-4,x+14,y-4,red,4);
  }
  for(const id of [7,8,9])register('25-'+id,[
    '첫 인물의 가방과 두 인물이 함께 쓰는 마을 창고를 비교하세요.',
    '처음 망토를 장착한 사람은 1번입니다. 착용자의 번호가 같아야 다시 입습니다.',
    '같은 계정의 창고로는 망토를 옮길 수 있지만 다른 계정에는 보낼 수 없습니다.'
  ][id-7],i=>{
    const storage=id===7,owner=id===8,pass=storage?i:!i;
    const q=move(.13,.43),u=move(.55,.89);
    actor(-61,27,cyan,1,{scale:.77});actor(61,27,owner&&!i?cyan:lime,-1,{scale:.77});
    text(owner?'1번':'나',-61,-44);text(owner?(i?'2번':'1번'):storage?'다른 인물':i?'친구':'내 부캐',58,-44,white,14);
    if(storage||id===9&&!i)chest(0,10);
    if(storage){
      if(!i)bag(-55,6,.75);
      cloth(-37+pass*(37*q+75*u),3-23*Math.abs(Math.sin((q+u)*pi)));
    }else cape(-46+46*q+(pass?49:-46)*u,8-20*Math.sin(q*pi),.67);
    if(!pass&&t>.45)mark(29,-12,false);
    say(owner?'1번에게 귀속':storage?i?'공동 창고':'개인 가방':i?'우편 차단':'계정 창고');
  });
  register('25-11','장화에는 마름모 모양의 이동 룬만 끼울 수 있습니다.',i=>{
    const q=move(.1,.55)-(i?move(.58,.88):0);
    poly(dim,12,-44,51,-44,51,-3,77,6,77,23,12,23);
    gem(32,-21,dark,16);suit(-58+(i?48:90)*q,-21,i?1:2,12);
    if(i&&t>.55)mark(-4,-21,false);say(!i&&t>.55?'빈 홈 0 · 이동 강화':'이동 전용 홈 1');
  });
  register('25-13','같은 망토의 옵션 하나만 교체합니다. 두 효과가 합쳐지지 않습니다.',i=>{
    const q=move(.25,.72);
    cape(-53,-5,1.24);
    text('체력',22,-35);text('집중력',28,3);
    bar(-2,-22,77,i&&q>=.5?0:1,red);bar(-2,16,77,i&&q>=.5?2/3:0,cyan);
    spark(-53,-5,pulse(.4,.3));say(i&&q>=.5?'집중력 +20':'체력 +30');
  });
  register('25-15','흐리게 보이는 모자는 미리보기입니다. 옷장에 기록하면 원본 없이도 적용됩니다.',i=>{
    const q=move(.23,.67);
    actor(37,30,ink,-1);
    if(!i||t<.42)hat(-46,-6);
    lock(-47,22,!i||t<.29);
    place(37,-47+15*q,()=>hat(0,0),.89,0,i?q:.38);
    say(i&&t>.42?'원본 분해 · 외형 유지':i?'옷장에 등록':'미등록');
  });
  register('25-18','같은 천을 가져가도 재봉대에서만 가방 제작을 시작할 수 있습니다.',i=>{
    const q=move(.09,.55);
    rect(-12,7,90,9,dim);for(const x of [-6,63])rect(x,13,8,19,rail);
    if(i){
      rect(2,-29,58,10,ink);rect(44,-27,16,33,ink);line(9,-20,9,-8+9*pulse(.5,.26),white,3);
    }else {rect(8,-17,48,24,rail,8);line(4,-21,60,-21,white,4);dot(32,-27,5,white)}
    if(i&&t>.72)bag(9,-8,.65);else cloth(-61+(i?68:27)*q,-6);
    if(!i&&t>.55)mark(-10,-9,false);
    say(i?'가방 제작법':'재봉대 필요');
  });
  register('25-20','천 세 장으로 만든 가방을 분해해 두 장을 돌려받습니다.',i=>{
    const q=i*move(.25,.82);
    if(q<.5)bag(0,-5,1.44-.8*q);
    else for(const d of [-1,1])cloth(34*d*q,-5);
    spark(0,-5,i*pulse(.4,.27));say(q<.5?'제작 비용 · 천 3장':'회수 · 천 2장');
  });

  // 26. 같은 상황에서 규칙과 정보가 바꾸는 선택.
  function flag(x,y){
    line(x,y,x,y-30,dim,3);poly(gold,x,y-31,x+20,y-24,x,y-18);
  }
  function crate(x,y){
    rect(x-14,y-14,28,28,gold);rect(x-11,y-11,22,22,dark);line(x-9,y-9,x+9,y+9,gold,3);
  }
  register('26-1','한 사람이 순서대로 밟거나 두 사람이 동시에 밟아 문을 엽니다.',i=>{
    const q=move(.08,.4),u=move(.48,.78);
    floor();
    for(const d of [-1,1])rect(32*d-17,23,34,7,(i?u:d<0?q:u)===1?lime:rail);
    if(i)for(const d of [-1,1])actor(d*(67-35*u),23-20*Math.sin(pi*u),d<0?cyan:lime,-d,{scale:.78});
    else actor(-72+40*q+64*u,23-20*(Math.sin(pi*q)+Math.sin(pi*u)),cyan,1,{scale:.78});
    lock(0,-47,u<1);say(u===1?'문 열림':i?'신호에 맞춰 점프':'왼쪽 먼저');
  });
  function ridge(){
    poly(rail,-90,30,-41,-30,-16,2,12,-48,74,30);
    poly(dim,-2,-22,12,-48,26,-18,12,-26);
    flag(61,23);
  }
  register('26-2','같은 목적지까지 이동 단계를 생략하거나 깃발을 보고 직접 길을 찾습니다.',i=>{
    const q=i?move(.08,.92):+(t>.42);
    ridge();actor(-66+108*q,30-19*Math.sin(q*pi),ink,1,{scale:.59,walk:q*16});
    if(!i)for(const x of [-66,55])spark(x,12,pulse(.29,.29),cyan);
    say(i?'깃발을 따라 이동':'즉시 이동');
  });
  register('26-3','상자의 높이와 위치가 달라집니다. 인형이 이동하는 길을 보세요.',i=>{
    const q=move(.09,.5),u=move(.5,.93);
    floor();
    if(i){
      rect(36,-27,51,57,rail);crate(5,14);crate(-29+34*q,14-28*q-30*Math.sin(pi*q));
      actor(-60+115*u,28-56*u-27*Math.sin(pi*u),ink,1,{scale:.56});
    }else{
      crate(-24+93*q,14);actor(-53+93*q,28,ink,1,{scale:.72,hit:q,walk:15*q});
    }
    say(i?'두 칸 높이':'통로 확보');
  });
  register('26-4','5점이 되는 순간 남은 시간을 계속 쓰는지 보세요.',i=>{
    const done=t>=.38;
    text((done?5:4)+'   −   3',0,-30,ink,27);
    bar(-73,4,146,.8-(i?t:Math.min(t,.38))*.7,gold,12);
    if(done&&!i)flag(68,-15);
    say(!i&&done?'시간 정지':'남은 시간');
  });
  register('26-7','화살표는 강한 쪽에서 약한 쪽으로 향합니다. 불씨와 상대를 잇는 선을 보세요.',i=>{
    const pts=[[0,-44],[55,23],[-55,23]];
    pts.forEach(([x,y],j)=>{
      const [u,v]=pts[(j+1)%3],f=j===(i?2:0)?move(.07,.7):1;
      const pos=.26+.46*f;
      if(f)arrow(x+(u-x)*.26,y+(v-y)*.26,x+(u-x)*pos,y+(v-y)*pos,j===(i?2:0)?gold:rail);
      text(['불씨','덩굴','물방울'][j],x,y,[red,lime,cyan][j],16);
    });
  });
  register('26-8','상대가 고른 날씨에서 더 높은 점수를 주는 도구를 선택합니다.',i=>{
    const q=move(.18,.72);
    for(const j of [0,1]){
      const x=j?45:-45,n=(i?[1,4]:[5,2])[j];
      if(j)hat(x,-21);else{arc(x,-19,20,cyan,6,.5,pi);line(x,-19,x,0,white,3)}
      bar(x-30,11,60,n/5*q,j===i?lime:rail);
      text(n+'점',x,41);
      if(q===1&&j===i)mark(x+27,-41,true,6);
    }
  });
  register('26-10','앞뒤를 번갈아 고르면 다음 면을 알 수 있습니다. 독립 추첨은 매번 두 면의 가능성이 같습니다.',i=>{
    slice(5,j=>{
      const x=-68+34*j,q=move(.04+j*.12,.2+j*.12);
      dot(x,-11,15,q<1?rail:(i?[1,1,0,1,0][j]:j%2)?cyan:gold);
      text(q<1?'?':(i?[1,1,0,1,0][j]:j%2)?'뒤':'앞',x,-11,dark);
    });
    say(t<.72?'이전 선택':i?'다음 · 앞뒤 각 ½':'다음 · 뒤');
  });
  register('26-13','탐험가는 주변을 보고 걷고, 안내자는 전체 지도에서 갈 곳을 짚습니다.',i=>{
    const q=move(.14,.86),x=-68+130*q,y=25-53*Math.sin(pi*q);
    c.save();
    if(!i){c.beginPath();c.arc(x,y,36,0,2*pi);c.clip()}
    slice(7,j=>rect(-82+j*24,-49,21,82,rail+'50'));
    slice(6,j=>line(-68+130*j/6,25-53*Math.sin(pi*j/6),-68+130*(j+1)/6,25-53*Math.sin(pi*(j+1)/6),dim,3));
    gem(62,25,gold,9);c.restore();
    if(i)arrow(28,-23,57,10,gold);else actor(x,y+9,ink,1,{scale:.49,walk:14*q});
    if(i)arc(62,25,9+5*q,gold,2);
    say(i?'표식 전송':'주변만 보임');
  });
  register('26-14','두 번째 사람이 결정하기 전에 첫 선택을 볼 수 있는지 비교하세요.',i=>{
    const open=t>.73;
    for(const j of [0,1]){
      const x=j?44:-44,chosen=t>(j?.53:.21);
      rect(x-32,-43,64,65,rail+'70',8);
      if(chosen&&(!i||open))arrow(x,-11,x+(i||!j?-21:21),-11,j?lime:cyan,4);
      else if(chosen)lock(x,-10);else text('?',x,-10);
      text(j?'두 번째':'첫 번째',x,38);
    }
    if(!open&&t>.21&&!i)arrow(-10,-10,10,-10);
  },.64);
  register('26-15','이미 쓴 카드는 양쪽에 공개됩니다. 남은 세 장의 앞면이 보이는지 살펴보세요.',i=>{
    card(-68,-4,2,.84);line(-43,-36,-43,29,rail);
    slice(3,j=>card(-19+39*j,-5-11*move(.05+j*.17,.4+j*.17),i?-1:[1,0,3][j],.92));
    text('사용',-68,40);text('손패 3장',23,40,ink);
  });
  register('26-18','다리 입구가 닫히기 전에 경고를 받으면 아래 길로 돌아갈 수 있습니다.',i=>{
    rect(-21,-52,42,88,cyan+'30');
    line(-73,-24,74,-24,rail,13);line(-53,-24,-53,24,rail,8);line(-53,24,54,24,rail,8);line(54,24,54,-24,rail,8);
    const q=at(.12,.88),x=i?-53+107*clamp((q-.24)*2):-70+39*clamp(q*2),
      y=i?-24+48*(clamp(q*4)-clamp((q-.75)*4)):-24;
    if(i&&t<.51)text('!',0,-48,gold,21);
    if(t>.51)rect(-24,-32,48,16,red);
    flag(65,-24);dot(x,y,8,ink);say(t<.51?i?'봉쇄 예고':'이동 중':'다리 봉쇄');
  });
  for(const id of [19,21])register('26-'+id,id===19?
    '앞서 왼쪽을 두 번 골랐습니다. 차단을 예상한 경우 다른 문으로 갑니다.':
    '겉모습이 같은 두 문입니다. 오른쪽의 푸른 물결은 물소리 단서입니다.',i=>{
    const q=move(.38,.87);
    for(const d of [-1,1]){
      rect(48*d-22,-41,44,55,rail);rect(48*d-18,-37,36,51,dark);dot(48*d+10,-9,3,gold);
    }
    if(id===19){text('←  ←',-49,-54,dim);if(i&&t>.18)mark(-48,-15,false)}
    else if(i)slice(3,j=>arc(43,-14,6+j*6+4*Math.sin(t*9),cyan,2,.32,-1));
    else text('?',0,-30,dim,21);
    actor((i?48:-48)*q,33-19*q,ink,i?1:-1,{scale:.58,walk:13*q});
    say(id===19?'이전 선택 · 왼쪽 2회':i?'물소리 감지':'정보 없음');
  });
  register('26-20','같은 시간 동안 이동합니다. 큰 가방은 네 칸이 늘지만 속도가 느려집니다.',i=>{
    const q=at(.03,.94),x=-63+(i?126:82)*q;
    floor();flag(73,26);actor(x,25,ink,1,{walk:22*q,scale:.72});bag(x-12,4,i?.44:.8);
    slice(4,j=>rect(-40+j*21,-51,17,16,i?rail:gold));
    say(i?'기본 용량':'추가 4칸');
  });
  register('26-24','위의 지형에 아래 타일을 놓습니다. 마지막 지형에 쓸 타일을 남겨야 하는지 보세요.',i=>{
    const seq=i?[2,0,1]:[0,1,2];
    slice(3,j=>{
      rect(-73+55*j,-45,42,39,rail);
      if(i)suit(-52+55*j,-25,seq[j]);
      const n=seq[j],q=move(.06+.23*j,.34+.23*j);
      card(-52+n*55+55*(j-n)*q,23-48*q,n,.75,q===1&&i);
    });
    say(i?'마름모 → 원 → 삼각형':'어떤 순서든 통과');
  },.59);
  register('26-25','같은 마름모 카드를 익숙한 조합에 쓰거나 새 조합에 넣어 봅니다.',i=>{
    card(-45,-5,0);card(45,-5,i?3:0);
    const q=move(.12,.69);card(0,-36+31*q,2,1,q===1);
    if(i)spark(0,-6,1.5*pulse(.65,.3));else arc(0,-7,30,gold,3,1-.86*q);
    say(i?'새 카드와 조합':'기존 조합 반복');
  });

  // 27. 런과 전투의 경계, 덱과 손패 사이를 오가는 카드.
  for(const id of [1,2])register('27-'+id,id===1?
    '중간에 멈춘 뒤 도전 번호와 방, 금색 유물이 그대로인지 비교하세요.':
    '사망 뒤 방과 장비를 유지하는지 보세요. 새 도전을 해도 발견 도감은 남습니다.',i=>{
    const q=move(.32,.76),fresh=i&&q>.5;
    line(-63,-3,63,-3,rail,5);
    slice(4,j=>rect(-77+42*j,-17,28,28,j<=(fresh?0:2)?ink:rail));
    text('도전 #'+(fresh?2:1),-32,-46,ink);
    if(!fresh)gem(42,-46,gold);
    if(id===2&&t>.18&&t<.51)mark(21,-4,false);
    else actor(i&&fresh?-63:21,5,white,1,{scale:.54});
    say(t<.34?id===1?'일시 중단':'사망':id===2?'발견 도감 유지':fresh?'첫 방 · 유물 없음':'3번 방 · 유물 유지');
  });
  for(const id of [4,5])register('27-'+id,id===4?
    '위가 원본, 아래가 재생성한 지도입니다. 중간 추첨 한 번이 뒤의 방을 바꿀 수 있습니다.':
    '위는 오늘의 지도입니다. 날짜가 바뀌면 새 지도와 규칙으로 도전합니다.',i=>{
    for(const j of [0,1]){
      const y=j?12:-33,seq=i&&j?(id===4?[0,2,3,0]:[1,3,2,1]):[0,1,2,3];
      line(-64,y,64,y,rail,3);
      seq.forEach((n,k)=>{
        if(!j||t>.12+.18*k)suit(-63+42*k,y,n,12);
      });
    }
    say(id===4?i?'2번째 값 건너뜀':'같은 순서':i?'다음 날':'오늘');
  });
  register('27-10','휴식은 체력 12를 회복합니다. 연습은 체력을 그대로 두고 카드를 강화합니다.',i=>{
    const q=move(.18,.75);
    bar(-75,-17,86,.45+(i?0:.4*q),lime,16);
    text('체력',-32,-37);card(52,-9,1,1.2,i&&q===1);
    if(q===1)text(i?'+':'+12',i?52:-32,i?-50:19,gold,20);
    spark(i?52:-32,-7,pulse(.58,.23));say('한 가지만 선택');
  });
  // 보상 선택 전에 덱은 양쪽 모두 여덟 장이다. 다음 전투에서는 선택한 카드도 같이 섞인다.
  function deck(count,q=0,y=20){
    const order=[4,3,1,7,5,2,6,0,8];
    slice(count,j=>{
      const dest=(order[j]+(count===9?3:0))%count;
      const x=17*((1-q)*j+q*dest-(count-1)/2);
      card(x,y+Math.sin(pi*q)*(j%2?8:-8),j===8?2:j%2,.59,j===8);
    });
  }
  register('27-13','금색 카드는 한 장입니다. 임시 카드는 전투가 끝나면 사라지고 보상 카드는 다음 전투에 섞입니다.',i=>{
    const add=move(.27,.59),shuffle=move(.62,.92),n=8+(i&&add===1?1:0);
    deck(n,shuffle,17);
    if(add<1)place(i?68*add:0,-33+(i?50:-12)*add,()=>card(0,0,2,1-.41*add,true),1,0,i?1:1-add);
    if(add===1)text(shuffle===1?'다음 전투':'덱 섞기',0,-36,ink,16);
    else if(i){card(-46,-33,0,.81);card(46,-33,1,.81)}
    say('덱 '+n+'장',ink);
  });
  register('27-14','봄비로 새싹을 뽑습니다. 새싹이 행동권을 보충한 경우에만 열매를 쓸 수 있습니다.',i=>{
    const ready=t>.47,played=i&&t>.79;
    slice(3,j=>{
      const x=-55+55*j;
      const active=j===0?t<.28:j===1?t>.28&&!ready:played;
      card(x,-9-(active?14:0),j===1&&t<.27?-1:j,.91,active);
      text(['봄비','새싹','열매'][j],x,22);
    });
    if(ready&&!i)mark(55,-10,false);
    if(ready&&i&&!played)gem(-56,47,lime,7);
    say(played?'열매 사용':ready?'행동권 '+i:'카드 뽑기');
  });
  register('27-17','세 장 중 한 장을 덱에 넣거나 모두 건너뜁니다. 먼저 받은 금화는 어느 쪽도 잃지 않습니다.',i=>{
    const q=move(.4,.83),picked=t>.22;
    deck(!i&&q===1?9:8,0,31);coin(-75,-38,10);
    slice(3,j=>{
      const chosen=!i&&j===1;
      if(q<1)place((j-1)*40+(chosen?68*q:0),-40+(chosen?71*q:0),
        ()=>card(0,0,[1,2,0][j],.81-.22*q,chosen&&picked),1,0,chosen?1:1-q);
    });
    if(q<1&&(i||q===0)){
      rect(-44,-17,88,23,i&&picked?gold:rail);
      text('건너뛰기',0,-5,i&&picked?dark:white,14);
    }else if(q===1)text(i?'기존 구성 유지':'보상 1장 추가',0,-16,ink,16);
  });
  for(const id of [21,24])register('27-'+id,id===21?
    '별똥별을 사용합니다. 다시 섞을 때 버린 카드는 돌아오지만 소멸한 카드는 빠집니다.':
    '안개 길이 턴 종료 때 손에 남으면 소멸합니다. 사용한 카드는 버림 더미에 남습니다.',i=>{
    const q=move(id===24&&i?.47:.14,.67),back=id===21&&!i?move(.69,.94):0;
    for(const j of [0,1]){
      const x=j?59:-59;
      rect(x-20,-7,40,44,rail+'66');
      text(j?'소멸':'버림',x,-25,j?red:dim);
    }
    const travel=q-back;
    card((i?59:-59)*travel*travel,-34+47*(1-(1-travel)**2),2,.87,true);
    say(id===21?t<.68?'사용 후 이동':'다시 섞기':t<.47?i?'손에 보유':'사용':'턴 종료');
  });

  // 28. 행동 가지와 실제 행동, 거리·경로 검사를 함께 표시한다.
  function branch(right,leftLabel,rightLabel){
    for(const d of [-1,1]){
      const col=(d>0)===!!right?ink:rail;
      line(0,-55,d*22,-34,col,3);
      text(d<0?leftLabel:rightLabel,d*51,-34,col===rail?dim:ink,14,53);
    }
    dot(0,-55,6,white);
  }
  for(const id of [1,8])register('28-'+id,id===1?
    '손님이 오면 정리하던 점원이 응대 쪽으로 이동합니다.':
    '같은 시간에 손님이 도착합니다. 왼쪽 진열대를 다 정리하기 전에 방향을 바꾸는지 보세요.',i=>{
    const arrive=(i||id===8)&&t>.24,start=i?.24:.67,q=arrive?move(start,start+.28):0;
    branch(arrive&&t>=start,'정리','응대');
    actor(-36+75*q,31,ink,q?1:-1,{scale:.78,walk:12*q});
    if(arrive)actor(67,31,gold,-1,{scale:.72});
    slice(3,j=>rect(-78,j*13-8,Math.min(t,i?.24:1)>.2*j+.12?24:13,10,cyan));
    say(arrive?'손님 도착':'진열 정리');
  },.55);
  register('28-2','기록된 손님 번호를 읽어 같은 번호를 찾아갑니다. 값이 없으면 기다립니다.',i=>{
    const known=i&&t>.29,q=known?move(.3,.9):0;
    rect(-65,-58,130,30,rail);text('대상   '+(known?'2번':'비어 있음'),0,-43);
    actor(-60+83*q,27,ink,1,{scale:.79,walk:13*q});
    actor(56,27,gold,-1,{scale:.79});text('2',79,-10,gold);
    if(known&&q<.55)arrow(3,-24,43,-14,ink);
    say(known?'기록 읽기':'대상 없음');
  });
  for(const id of [3,6])register('28-'+id,id===3?
    '우선 직접 안내합니다. 이동이 막힌 경우에만 표지판을 가리킵니다.':
    '이동 태스크는 도착했을 때 성공합니다. 길이 막혔을 때의 반환값과 비교하세요.',i=>{
    const q=move(.06,.78),x=-65+(i?42:109)*q;
    floor();flag(72,26);actor(x,26,ink,1,{scale:.78,walk:16*q,hit:i&&q===1?1:0});
    if(i)rect(-4,-27,11,57,rail);
    if(q===1){
      if(id===3&&i){line(1,-36,1,-57,dim);arrow(-13,-52,28,-52,gold)}
      else mark(x,-40,!i);
    }
    say(q<1?'이동 시도':i?id===3?'표지판 안내':'경로 없음':'도착');
  });
  register('28-4','찾기, 집기, 배달을 순서대로 시도합니다. 집기에 실패하면 재료가 그 자리에 남습니다.',i=>{
    const q=move(.04,.33),u=i*move(.48,.9);
    slice(3,j=>{
      const x=(j-1)*58;
      text(['찾기','집기','배달'][j],x,-44,t>.1+j*.34&&(j<2||i)?ink:dim);
    });
    actor(-70+35*q+73*u,28,ink,1,{scale:.78,walk:12*(q+u)});
    gem(-16+73*u,19-17*i*move(.33,.46));rect(45,15,32,14,rail);
    if(!i&&t>.41)mark(-16,-6,false);say(!i&&t>.41?'집기 실패':u?'배달 중':'재료 발견');
  });
  register('28-5','30 미만인지 검사합니다. 30은 경계에 걸려 휴식 조건을 통과하지 않습니다.',i=>{
    const q=move(.29,.9);
    branch(i,'순찰','휴식');
    actor(-18+(i?64:-37)*q,29,ink,i?1:-1,{scale:.74,walk:q*10,down:q*i});
    rect(7,28,60,6,lilac);say((30-i)+' < 30  '+(i?'참':'거짓'));
  });
  register('28-9','종소리는 위치만 알려 줍니다. 손님을 직접 보아야 안내가 시작됩니다.',i=>{
    const q=move(.18,.9),seen=i&&t>.41;
    actor(-64+75*q,27,ink,1,{scale:.78,walk:12*q});
    if(seen){
      poly(cyan+'2b',-64+75*q,-10,80,-50,80,24);actor(59,26,gold,-1,{scale:.85});
      if(t>.68)text('…',49,-42,white,23);
    }else{
      arc(44,-9,12,gold,6,.5,pi);line(29,-6,59,-6,gold,4);dot(44,0,3,gold);
      slice(2,j=>arc(44,-9,18+9*j+6*Math.sin(t*9),cyan,2,.27,2.3));
    }
    say(seen?'시야로 확인':'소리 위치로 이동');
  });
  register('28-11','안쪽은 최초 발견 8m, 바깥은 유지 10m입니다. 9m에 도착하기 전 경로를 보세요.',i=>{
    const d=i?7+2*move(.22,.81):11-2*move(.22,.81);
    const x=-64;
    for(const n of [10,8])arc(x,-4,13*n,n===(i?10:8)?ink:rail,3,.10,-.10*pi);
    line(x,-4,x+13*d,-4,dim,2);dot(x,-4,7,white);dot(x+13*d,-4,8,gold);
    text('8m',20,-49);text('10m',69,-56);
    say(d.toFixed(1)+'m · '+(i?'인식 유지':'미발견'));
  });
  function bread(x,y,baked=true){
    rect(x-16,y-11,32,22,baked?gold:white,10);
    if(baked)for(const j of [-6,2,10])line(x+j,y-9,x+j-4,y-2,dark,2);
  }
  function stove(x,y){
    rect(x-21,y,42,25,rail);arc(x,y+12,8,red,4,.5,pi);line(x-24,y,x+24,y,white,3);
  }
  register('28-18','마감한 식당은 계획에서 빼고 재료를 구한 뒤 조리합니다.',i=>{
    const q=move(.11,i?.47:.7),u=i*move(.5,.84);
    const x=-65+(i?57:98)*q+36*u;
    poly(gold,22,-29,54,-53,83,-29);rect(30,-29,47,20,rail);
    if(i)mark(55,-27,false);
    if(i){stove(59,11);if(q<1)gem(-6,18,lime)}
    actor(x,i?29:25,ink,1,{scale:.57,walk:(q+u)*12});
    if(t>.82)bread(x+29,-2);say(i?u?'요리':'재료 채집':'식당 방문');
  });
  register('28-19','보유 상태를 먼저 읽습니다. 빵이 없으면 시장에서 구입하는 단계가 필요합니다.',i=>{
    const q=i*move(.14,.63),eat=move(i?.68:.22,i?.92:.45);
    actor(-41+68*q,24,ink,1,{arm:eat*.8});
    if(i){rect(41,-31,38,58,rail);text('시장',60,-46)}
    if(eat<1)bread((i?57:-22)-12*eat,-5-15*eat);
    say(eat===1?'배부름':i&&q<1?'빵 없음 · 이동':'빵 보유');
  });
  register('28-20','재료를 가진 인형이 조리대에 닿아야 불을 켤 수 있습니다.',i=>{
    const q=i?1:move(.2,.91);
    actor(-62+77*q,27,ink,1,{scale:.8,walk:i?0:14*q});stove(57,2);
    place(-42+77*q,0,()=>bread(0,0,false),.72);
    if(i)gem(57,-15,red,10+3*Math.sin(t*14));
    text('재료',-57,-47);mark(-24,-47,true,6);
    text('접근',35,-47);mark(70,-47,q===1,6);
    say(i?'조리 시작':q===1?'조리대 도착':'조리대까지 이동');
  },.61);
  register('28-21','한 번 구운 뒤 계획에 남은 반죽을 보세요. 소모를 빼먹으면 같은 반죽을 또 쓰려 합니다.',i=>{
    const q=move(.14,.58);
    stove(0,4);
    if(!i||q<1)bread(-58,-7,false);
    if(q===1)bread(58,-7);
    else if(q>0)gem(0,-13,red,14*Math.sin(pi*q));
    if(t>.67){if(!i)arrow(-37,-7,-7,-7,red);else mark(-58,-7,false)}
    text('반죽',-58,-42);text('빵',58,-42);say('반죽 '+(i&&q===1?0:1)+'  /  빵 '+(q===1?1:0));
  });
  for(const id of [22,25])register('28-'+id,id===22?
    '점선은 가까워도 벽에 막힌 자리입니다. 이동 검사를 통과한 자리와 비교하세요.':
    '벽 너머에만 후보가 있습니다. 점수를 깎을 때와 아예 제외할 때를 비교하세요.',i=>{
    const many=id===22,q=move(.21,.74);
    rect(-3,-57,12,90,dim);
    actor(-27,19,ink,1,{scale:.61});
    c.setLineDash([4,4]);line(-26,1,31,1,red);c.setLineDash([]);arc(31,1,12,red);
    if(many){line(-26,1,-70,-37,rail);arc(-70,-37,12,ink)}
    if(i&&t>.23)mark(31,1,false);
    if(!i||many)gem(i?-70:31,i?-37:1,gold,9*q);
    say(t<.23?'후보 조사':i?many?'도달 가능':'후보 없음':many?'가까운 자리':'감점 후 채택');
  });
})();
