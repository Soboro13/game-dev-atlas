// 29~40장 중 기본 흐름도로 등록되던 항목만 덮어쓴다.
// 각 장면은 같은 시간축을 두 조건에 적용한다. 이전 프레임에 의존하지 않는다.
(()=>{
  'use strict';
  const ink='#0c1214',white='#f1f5f3',ice='#89dcea',green='#b4f05a',gold='#ffc94a',
    red='#ff8490',gray='#a4b6bd',slate='#425963',dim='#243940',blue='#246383',sand='#c49c64';
  const clamp=t=>Math.max(0,Math.min(1,t)),mix=(a,b,t)=>a+(b-a)*t;
  const {sin,cos,PI,abs,floor}=Math;
  const repeat=(count,fn)=>{for(let i=0;i<count;i++)fn(i)};
  // 동작이 끝나면 차이가 사라지는 예시는 중간 장면을 정지 화면으로 쓴다.
  const still={
    '29-3':.68,'29-10':.48,'29-12':.46,'30-1':.42,'30-5':.23,'30-16':.38,
    '30-18':.65,'30-20':.44,'30-22':.42,'32-11':.49,'33-2':.55,'33-3':.52,
    '33-5':.48,'33-9':.46,'33-14':.43,'33-18':.48,'34-6':.48,'34-13':.56,'34-25':.56,
    '38-9':.57,'39-1':.74,'40-12':.61
  };
  function chapter(n,hints){
    for(const [index,hint] of Object.entries(hints)){
      const {en,cases}=catalog[n-1].items[index-1];
      const titles=cases.map(([s])=>s.split(' · '));
      motionNotes.set(en,hint+' '+cases.map(([,s],i)=>(i?'B':'A')+' · '+s).join('  ')+' (가상 예시)');
      compareStill.set(en,still[n+'-'+index]??.91);
      motions.set(en,(c,w,h,p)=>{
        const wide=w/h>2.12, W=wide?560:410,H=wide?156:220,k=Math.min(w/W,h/H);
        c.save();c.translate((w-W*k)/2,(h-H*k)/2);c.scale(k,k);
        c.lineCap='round';c.lineJoin='round';c.textBaseline='middle';c.textAlign='center';
        c.fillStyle=dim;
        if(wide)c.fillRect(279,10,2,136);else c.fillRect(10,109,390,2);
        titles.forEach(([condition,result],i)=>{
          c.save();
          c.translate(wide?10+i*280:143,wide?31:8+110*i);
          const color=i?green:ice;
          function label(s,x,y,col,max,size){
            c.font='bold '+size+'px "Malgun Gothic",sans-serif'; c.fillStyle=col;c.fillText(s,x,y,max);
          }
          label((i?'B':'A')+'  '+condition,wide?130:-71,wide?-14:33,color,wide?252:131,wide?18:16);
          label(result,wide?130:-71,wide?108:61,white,wide?252:131,wide?17:16);
          c.beginPath();c.rect(0,0,260,94);c.clip();
          scene(c,n,+index,!!i,p,color);
          c.restore();
        });
        c.restore();
      });
    }
  }

  function scene(c,n,id,b,p,tint){
    const range=(a,z)=>clamp((p-a)/(z-a)),t=range(.07,.85),late=range(.45,.83);
    function local(x,y,r,fn){c.save();c.translate(x,y);c.rotate(r);fn();c.restore()}
    function fade(a,fn){c.save();c.globalAlpha*=clamp(a);fn();c.restore()}
    function box(x,y,w,h,color=slate,r=3){
      if(w<=0||h<=0)return;
      c.fillStyle=color;c.beginPath();c.roundRect(x,y,w,h,r);c.fill();
    }
    function circle(x,y,r,color=gold,width=0){
      c.beginPath();c.arc(x,y,r,0,2*PI);
      if(width){c.lineWidth=width;c.strokeStyle=color;c.stroke()}else{c.fillStyle=color;c.fill()}
    }
    function path(a,color=white,size=3){
      c.beginPath();c.moveTo(a[0],a[1]);
      for(let j=2;j<a.length;j+=2)c.lineTo(a[j],a[j+1]);
      if(size){c.strokeStyle=color;c.lineWidth=size;c.stroke()}else{c.fillStyle=color;c.fill()}
    }
    const poly=(a,col)=>path(a,col,0);
    const line=(x,y,u,v,col=white,width=3)=>path([x,y,u,v],col,width);
    function text(s,x,y,col=white,size=16,max=126){
      c.font='bold '+size+'px "Malgun Gothic",sans-serif';c.fillStyle=col;c.fillText(s,x,y,max);
    }
    function arrow(x,y,u,v,col=tint,width=3){
      line(x,y,u,v,col,width);
      local(u,v,Math.atan2(v-y,u-x),()=>path([-7,-5,0,0,-7,5],col,width));
    }
    function mark(x,y,ok){
      circle(x,y,11,ink);
      if(ok)path([x-6,y,x-2,y+5,x+7,y-5],green,4);
      else {line(x-5,y-5,x+5,y+5,red,4);line(x-5,y+5,x+5,y-5,red,4)}
    }
    function pawn(x,y,col=gold){
      circle(x,y,8,ink);circle(x,y,6,col);circle(x-1,y-2,2,white);
    }
    function walk(a,q=t,col=gold,width=4){
      const u=clamp(q)*(a.length/2-1),j=Math.min(floor(u)*2,a.length-4);
      const x=mix(a[j],a[j+2],u-j/2),y=mix(a[j+1],a[j+3],u-j/2);
      path([...a.slice(0,j+2),x,y],col,width);pawn(x,y,col);
    }
    function flag(x,y,col=green){
      line(x,y,x,y-26,white);poly([x,y-27,x+16,y-21,x,y-15],col);
    }
    function lock(x,y,open=false){
      const col=open?green:gold;
      path([x-7,y,x-7,y-13,x+7,y-13,x+7,y-(open?9:0)],col,4);
      box(x-12,y-4,24,17,col);circle(x,y+3,3,ink);line(x,y+3,x,y+8,ink);
    }
    function wave(x,y,w,h,col=tint,phase=p*8,cycles=4){
      const a=[];repeat(81,i=>a.push(x+i*w/80,y+h*sin(i/40*PI*cycles-phase)*sin(i*PI/80)));
      path(a,col);
    }
    function tower(x,y,h,col=tint){
      box(x-11,y-h,22,h,col,1);poly([x-16,y-h,x,y-h-14,x+16,y-h],col);
      box(x-5,y-h+4,10,8,ink);box(x-4,y-12,8,12,ink);
    }
    function coin(x,y){circle(x,y,10,gold);circle(x,y,7,sand,2);line(x,y-3,x,y+3,ink)}
    function parcel(x,y,col=sand){box(x-14,y-12,28,24,col);box(x-3,y-12,6,24,ink,0);line(x-12,y,x+12,y,ink,2)}
    function face(x,y,col=tint,mood=1){
      circle(x,y,16,col);for(const dx of [-6,6])circle(x+dx,y-4,2,ink);
      path([x-6,y+5,x,y+5+3*mood,x+6,y+5],ink,2);
    }
    function grid(x,y,cols,rows,step,fn){
      repeat(cols*rows,i=>fn(x+(i%cols)*step,y+floor(i/cols)*step,i%cols,floor(i/cols)));
    }

    if(n===29){
      flag(235,51);
      switch(id){
        case 1:
          box(12,28,228,35,slate);
          repeat(5,i=>{
            const x=14+i*46,h=i===2?14:32;
            if(b&&i===2)return;
            poly([x,46-h,x+46,46-h,x+46,46+h],blue);
            poly([x,46-h,x,46+h,x+46,46+h],tint+'66');
            line(x,46-h,x+46,46+h,tint,1.5);
          });
          walk([26,46,235,46],b?Math.min(.33,t):t);
          if(b&&t>.34)mark(130,46,false);
          break;
        case 3:{
          box(8,31,99,59,slate);box(107,77,145,13,slate);
          if(b){for(const x of [115,137])line(x,24,x,76,tint);repeat(5,i=>line(115,30+i*10,137,30+i*10,tint))}
          arrow(159,22,159,63,gray);if(b)arrow(185,63,185,22,green);
          walk([39,23,126,23,126,69,212,69],t<.5?t*2:b?2-2*t:1);
          if(!b&&t>.57)mark(185,42,false);
          break;
        }
        case 5:
          box(90,2,80,90,blue);repeat(3,i=>wave(95,41+20*i,70,4,ice,p*5,3));
          box(74,10,113,17,sand);repeat(10,i=>line(80+11*i,12,80+11*i,25,dim,2));
          walk(b?[20,62,230,62]:[20,62,68,18,193,18,230,62]);
          break;
        case 6:
          path([18,62,60,62,60,16,201,16,201,62,239,62],slate,23);line(60,62,201,62,slate,23);
          parcel(132,59,red);for(const x of [123,141])circle(x,73,5,white);
          if(b){box(108,42,48,4,red);walk([18,62,60,62,60,16,201,16,201,62,239,62])}
          else walk([18,62,108,62],Math.min(1,t*2));
          break;
        case 10:
          if(b)grid(12,15,6,3,37,(x,y,i,j)=>arrow(x,y,x+15,y+(1-j)*(3+i),slate,2.5));
          repeat(3,i=>{
            const a=[15,17+i*30,108,17+i*30,222,47];
            if(!b)path(a,[ice,green,red][i],3);
            walk(a,t*(1-i*.1),gold,b?1:2);
          });
          break;
        case 12:
          line(12,47,230,47,slate,2);
          repeat(b?2:1,i=>{
            const x=i?229-202*t:21+202*t,y=47+(i?1:-1)*(b?21*sin(PI*t):0);
            if(b)path([21,47,70,47,124,i?68:26,182,47,229,47],dim);
            circle(x,y,12,i?ice:gold);arrow(x,y,x+(i?-1:1)*19,y+(i?1:-1)*(b?7*cos(t*PI):0),white);
          });
          break;
      }
    }


    if(n===30){
      const ground=()=>line(8,82,252,82,slate,5);
      const village=()=>{
        ground();
        repeat(7,i=>tower(26+i*34,80,i===3&&b?57:29,i===3&&b?gold:slate));
      };
      switch(id){
        case 1:
          if(!b){
            box(10,18,80,58,dim);box(148,18,102,58,dim);
            line(201,18,201,36,slate,7);line(201,59,201,76,slate,7);
            arrow(34,47,34+197*t,47,ice);text('?',119,25,gold,20);
          }else{
            box(10,68,80,20);box(148,68,102,20);path([207,66,207,19,237,19,237,66],tint,4);
            const x=22+210*t;pawn(x,60-43*sin(PI*clamp((x-82)/75)));
          }
          break;
        case 3:
          grid(24,9,10,4,23,(x,y)=>circle(x,y,1.7,slate));
          repeat(3,i=>line(24+46*i,32,68+46*i,32,ice,13));
          local(162+(b?0:10)+15*(1-t),32+(b?0:8),PI*(t-1)/6,()=>{
            path([0,0,46,0,46,46],gold,13);circle(0,0,4,ink);
          });
          if(t>.95)mark(160,65,b);
          break;
        case 4:
          village();arrow(95,12,95+32*t,12,b?gold:gray);
          fade(t,()=>{if(!b)repeat(3,i=>text('?',60+i*68,21,gray))});
          break;
        case 5:{
          ground();tower(229,80,54,gold);
          const x=15+t*157,blocked=!b&&x<123;
          path([x,56,blocked?Math.max(x,108):229,blocked?mix(56,22,Math.max(0,108-x)/(229-x)):22],blocked?red:green);
          box(108,b?64:18,15,b?16:62,slate);box(104,b?60:14,23,7,tint);
          pawn(x,56);line(x,65,x,78,white,4);break;
        }
        case 6:
        case 16:{
          tower(199,50,32,gold);repeat(3,i=>tower(75+32*i,61,18,gray));
          path([2,83,82,69,160,73,254,59],blue,13);
          path([2,83,82,69,160,73,254,59],ice,2);
          const aperture=id===6?(b?136:14+5*t):b?17+120*late:140;
          const mid=id===6&&!b?37:130;
          for(const d of [-1,1]){
            const edge=mid+d*aperture;
            poly([mid+d*260,0,edge-d*12,0,edge,48,edge+d*12,94,mid+d*260,94],dim);
          }
          if(id===16)circle(130,37,5+3*t,gold);
          pawn(id===6&&!b?37:35+90*t,85);break;
        }
        case 7:
          village();box(114,42,32,40,gray);box(120,52,20,30,gold,8);
          if(b)for(const d of [-1,1]){
            const x=130+d*(88-54*t);
            poly([130+d*130,0,x,0,x+d*13,45,x,94,130+d*130,94],dim);
            path([x,0,x+d*13,45,x,94],slate);
          }else pawn(26+t*208,86);
          break;
        case 8:
          ground();line(12,37,173,37,slate,8);tower(228,77,46,gray);
          box(124,49,28,32,b?green:dim,12);box(132,61,12,20,ink);
          if(!b){flag(202,38);path([24,28,145,28,202,10],gold);line(145,28,201,43,gold)}
          pawn(24+t*112,b?72:25);break;
        case 18:{
          box(5,28,61,63);box(191,78,65,13);parcel(21,14);
          const a=[48,20,67,20];
          if(b)a.push(191,70);else repeat(5,i=>a.push(67+25*i,30+i*10,92+25*i,30+i*10));
          a.push(224,70);path(a.map((v,i)=>i%2?v+8:v),slate,7);
          walk(a,t<.52?t/.52:b?1:(1-t)/.48);if(b&&t>.55)mark(171,33,false);break;
        }
        case 20:{
          ground();flag(228,77);
          fade(b?1-late:1,()=>repeat(5,i=>{
            const x=231-((t*280+i*71)%167);arrow(x,15+i*12,x-35,15+i*12,ice,2);
          }));
          const x=24+201*(b?late:t);
          if(!b){line(x,62,x,28,white);poly([x-24,37,x-16,26,x,21,x+16,26,x+24,37],gold)}
          pawn(x,69);break;
        }
        case 21:{
          ground();box(28,14,51,66,blue);box(36,22,35,58,b&&t>.89?ink:dim);
          function bell(x,y){poly([x-11,y+8,x-7,y-6,x,y-10,x+7,y-6,x+11,y+8],ice);circle(x,y+10,3,ice)}
          if(b)bell(53,42);else circle(53,42,10,red,4);
          local(213,39,sin(t*12)*.4,()=>bell(0,0));
          walk([213,70,b?55:150,70],late);break;
        }
        case 22:
          path([25,46,60,13,200,13,235,46,200,81,60,81,25,46],b?slate:dim,17);
          circle(130,47,15,gold,4);
          repeat(3,i=>{
            const y=13+i*34;
            if(b&&i!==1){if(t<.6)coin(155,y);walk([54,y,216,y],t,i?ice:green)}
            else walk([48,y,130,47],t,[green,ice,red][i]);
          });break;
        case 23:
          poly([22,40,130,4,238,40],slate);box(32,40,196,40,dim);box(110,40,40,32,slate);
          if(b){for(const x of [89,170])line(x,30,x,88,tint,2);
            arrow(33,53,70,53);circle(122,48,11,gold,4);line(131,57,141,67,gold,4);flag(209,60)}
          else text('1',130,55,white,20);
          walk([15,83,244,83]);break;
      }
    }

    if(n===31){
      const tile=(x,y,col)=>box(x,y,35,35,col,2);
      const grass='#427a57',flower=(x,y)=>{
        for(const d of [-1,1]){circle(x+6*d,y,6,red);circle(x,y+6*d,6,red)}circle(x,y,5,gold);
      };
      switch(id){
        case 1:
          repeat(2,row=>{
            let prev;
            repeat(8,i=>{
              const x=17+i*32,y=23+47*row+(b&&row?[0,-9,8,8,-9,-9,8,0]:[0,8,8,-9,-9,8,-9,0])[i];
              if(prev)line(...prev,x,y,slate,5);
              box(x-9,y-9,18,18,i===0?ice:i===7?green:i<=t*7?gold:dim);prev=[x,y];
            });
          });break;
        case 8:
          repeat(6,i=>{
            const x=21+i*36,on=i<=t*5,water=!b&&i===3;
            tile(x,30,on?(water?blue:grass):dim);
            if(on){if(water)wave(x,47,35,6,ice,0,2);else box(x,42,35,10,sand,0)}
            else if(b&&i===floor(t*5)+1){line(x+2,47,x+13,47,sand,8);text('?',x+25,48,gray)}
            else text('?',x+17,48,gray);
          });
          if(t>.61)mark(129,19,b);break;
        case 12:
          repeat(2,i=>grid(23+123*i,12,3,2,36,(x,y,u,v)=>{
            tile(x,y,u===1?(t>.45&&(b||i===0)?sand:gray):grass);
            if(u===1)line(x+17,y+6,x+17,y+29,ink,2);
          }));break;
        case 13:
          repeat(3,i=>{
            const x=72+i*38;
            tile(x,51,i===1&&!b&&t>.18?dim:grass);
            if(i===1&&t>.18&&t<.75)flower(x+17,b?22:68);
            if(i===1&&t>=.75)mark(x+17,23,b);
          });break;
        case 14:
          line(130,36,130,87,sand,8);box(72,12,116,47,slate);
          local(130,35,0,()=>{c.scale(b?1-2*t:1,.95);arrow(-38,0,38,0,gold,7)});
          pawn(130+(b?-1:1)*86*t,80);break;
        case 15:{
          const changed=t>.5,src=!b&&changed?1:2,dst=b&&changed?1:2;
          for(const x0 of [9,155]){
            grid(x0,8,4,2,24,(x,y,u,v)=>{
              const pick=v===1&&u===(x0===9?src:dst);
              box(x,y,22,22,pick?gold:slate);
              if(v&&(x0===9||pick)){
                if((x0===9?u:src)===2)box(x+4,y+5,14,12,ink);
                else circle(x+11,y+11,6,ink);
              }
            });
          }
          arrow(115,32,143,32);
          text('('+src+', 1)',57,74);text('('+(dst+6)+', 3)',203,74);break;
        }
        case 16:
          grid(40,12,5,2,36,(x,y,u)=>{
            tile(x,y,u<3||!b?grass:sand);
            if(u===2&&b)poly([x+35,y,x+35-19*t,y,x+35-29*t,y+18,x+35-19*t,y+35,x+35,y+35],sand);
            if(u<2||!b)path([x+8,y+16,x+13,y+22,x+18,y+13],green,2);
          });pawn(42+t*174,48);break;
        case 19:
          repeat(6,i=>{const x=16+38*i;box(x,65,36,22,b?sand:gray);
            if(b)line(x+4,75,x+30,75,dim,2);else line(x+18,65,x+10,85,slate,2)});
          pawn(26+194*t,57-abs(sin(t*PI*4))*19);
          wave(48,19,164,13-6*abs(sin(t*PI*4)),tint,t*16,b?4:11);break;
        case 20:
          box(115,29,30,43,sand);circle(130,33,29,grass);for(const x of [102,158])circle(x,39,22,grass);
          box(b?113:78,b?50:8,b?34:104,b?23:75,red+'55');
          line(b?113:78,b?50:8,b?113:78,b?73:81,red);
          walk(b?[12,68,92,68,109,83,149,83,171,68,245,68]:[12,68,69,68]);break;
      }
    }

    if(n===32){
      function speech(x,y,s,width=91,col=white){
        box(x,y,width,28,col,9);poly([x+8,y+24,x+3,y+35,x+23,y+24],col);
        text(s,x+width/2,y+15,ink,15,width-10);
      }
      function key(x,y){
        circle(x,y,8,gold,4);line(x+8,y,x+28,y,gold,5);line(x+24,y,x+24,y+7,gold,5);
      }
      function letter(x,y){
        box(x-14,y-10,28,20,white);path([x-13,y-9,x,y+1,x+13,y-9],slate,2);
      }
      const show=t>.43;
      if(id<=4){
        face(29,49);const gone=id===4&&b&&show;
        speech(48,8,gone?'잘 가요':id===2&&show?'부두로!':'어디로?',81);
        if(!gone){
          const special=id===1?!(b&&show):id===3?b&&show:true;
          if(special)speech(145,7,['','지도 받기','부두 위치','등대 내부','배편 문의'][id],106,tint);
          speech(145,special?51:27,'마을 안내',106,gray);
          if(special)poly([131,14+3*sin(p*12),141,21,131,28+3*sin(p*12)],gold);
        }
        if(id===1&&b&&show)path([64,57,81,49,99,57,114,49,114,75,98,83,81,75,64,83],gold,0);
        if(id===2){path([58,61,112,61,100,73,70,73],ice,0);text(b?'×2':'×1',86,84)}
        if(id===3&&b)key(71,66);
        if(gone)arrow(149,48,155+78*late,48);
        return;
      }
      switch(id){
        case 5:
          repeat(2,i=>{
            const y=21+52*i,Y=b?47:y;
            if(i)path([12,69,27,69,27,77,37,77],white,5);
            else poly([7,19,43,19,34,30,16,30],ice);
            walk([50,y,112,y,154,Y,187,Y],t,i?gold:ice);
            if(!b||i===1)tower(221,Y+19,25,tint);
          });break;
        case 6:
        case 9:{
          const skip=b,done=t>.45;
          face(25,49);tower(226,78,48,slate);
          speech(48,10,skip?(id===6?'등대 입구':'시간표'):'첫인사',101);
          if(!skip&&id===6&&done)key(84,66);
          if(!skip&&id===9&&done)speech(59,51,'안내인입니다',125,tint);
          if(skip&&id===9){circle(110,65,18,ice,3);path([110,52,110,65,110+12*sin(PI*t),65-12*cos(PI*t)],white)}
          if(skip&&id===6)walk([67,71,224,71]);break;
        }
        case 7:
          flag(23,68,b?green:gray);face(85,57);
          fade(t,()=>speech(103,6,b?'어제 맡긴 짐은?':'항구 소식이에요',149));
          if(b)parcel(166,65);else wave(109,64,117,11,ice);break;
        case 10:
          wave(8,24,105,15,tint);
          speech(11,51,b&&show?'다음 대사':'첫 대사',104);
          repeat(3,i=>box(147,13+i*27,93,17,i===(b&&show?1:0)?gold:slate));
          if(b&&t>.8)mark(239,22,false);break;
        case 11:{
          const light=range(.1,.62);
          tower(42,82,58,gray);
          fade(light,()=>poly([42,28,248,3,248,53],gold+'bb'));
          fade(b?range(.63,.81):range(.15,.33),()=>speech(94,56,'빛을 따라가요',143));
          break;
        }
        case 12:
          repeat(2,i=>{
            const y=24+i*46;face(24,y,ice,i?-1:1);speech(44,y-16,'안녕',65);
            text(b&&i?'02':'01',130,y,tint);
            wave(151,y,100,b&&i?7:15,tint,t*16,b&&i?3:6);
          });break;
        case 13:
          face(222,42);
          repeat(3,i=>letter(24+i*35+(b?late*(130-i*26):0),44-21*sin(PI*clamp(t*3-i))));
          if(b&&late>.8){coin(52,42);mark(242,68,true)}else lock(157,43);
          break;
        case 14:
          tower(31,76,47,slate);walk([46,69,129,69],t*(b?1:.53));flag(129,68);
          letter(208,31);lock(208,68,b&&t>.94);break;
        case 20:
          repeat(2,i=>{
            const x=16+i*135;box(x,12,93,71,dim);box(x,12,93,21,slate);
            text(i?'다음 날':'오늘',x+46,23);
            if(i===0)mark(x+46,56,true);else if(b&&show)letter(x+46,56);else lock(x+46,57);
          });
          if(!b&&show)mark(96,57,false);
          if(b)arrow(114,48,114+31*t,48);
          break;
      }
    }

    if(n===33){
      // 발과 손의 위치를 직접 그린다. 같은 색은 두 클립의 같은 쪽 팔다리다.
      function rig(x,y,step,hand=null,scale=1,lean=0){
        local(x,y,0,()=>{
          c.scale(scale,scale);
          const sx=lean,sy=-49;
          line(0,-29,sx,sy,tint,9);circle(sx,-63,9,white);circle(sx+5,-64,2,ink);
          for(const d of [-1,1]){
            const col=d===1?gold:gray,f=step*d;
            const foot=5*d+14*f,high=id===5&&d===1?10*clamp(1-t/.4):5*Math.max(0,-f);
            path([0,-29,foot/2+4+high,-15-high,foot,-3-high,foot+6,-3-high],col,5);
            if(d===1&&hand){
              const [u,v]=hand,dx=u-sx,dy=v-sy,len=Math.hypot(dx,dy)||1;
              const h=Math.sqrt(Math.max(0,17*17-len*len/4));
              path([sx,sy,sx+dx/2-dy*h/len,sy+dy/2+dx*h/len,u,v],gold,5);
              circle(u,v,5,white);
            }else path([sx,sy,sx+4*d-9*f,-35,sx+8*d-15*f,-25],col,4);
          }
        });
      }
      const step=cos(PI*t*3),greet=q=>[23+9*sin(q*PI*2),-68+4*cos(q*PI*2)];
      const track=(x,w,q,col=tint)=>{line(x,84,x+w,84,slate,5);line(x,84,x+w*q,84,col,5);pawn(x+w*q,84)};
      line(10,77,250,77,dim,3);
      switch(id){
        case 1:{
          const q=b?(t*1.6)%1:Math.min(1,t*1.6);
          rig(121,76,cos(q*PI*2));track(37,186,q);break;
        }
        case 2:
        case 3:
        case 4:
        case 13:{
          const stop=id===2 ? (b ? .83 : .37) : id===3 ? (b ? .72 : .35) : 1.15;
          const cycle=id===2 ? .23 : .58;
          const u=clamp(t/.14)*clamp((stop+.15-t)/.15),[x,y]=greet((Math.min(t,stop)-.14)/cycle);
          const hand=id===4&&!b?null:[mix(11,x,u),mix(-23,y,u)];
          rig(id===13&&b?44+t*156:119,77,id===13&&b?step:0,hand);
          if(id===4){path([19,29,42,29,58,46,89,46],slate,5);mark(58,46,b)}
          else if(id!==13){
            repeat(3,i=>box([15,54,210][i],82,[35,152,35][i],8,[ice,gold,green][i]));
            pawn(t<.14?15+t*240:t<stop?54+150*(t-.14)/cycle%150:210+35*clamp((t-stop)/.15),86);
          }
          break;
        }
        case 5:{
          const hit=b ? .4 : .8;
          const phase=Math.min(1,t/.4);
          rig(81,77,2*phase-1);track(24,211,t);
          line(24+211*hit,72,24+211*hit,90,gold);
          if(t>=hit){wave(139,34,99,17*(1-clamp((t-hit)/.48)),gold);text(b?'접지':'0.4 s',189,64)}
          if(t>=.4)circle(103,73,9,ice,2);break;
        }
        case 8:
        case 9:
          repeat(2,i=>{
            // 두 번째 클립의 접지 키가 34% 앞에 있다. 마커를 쓰면 그만큼 재생 위치를 늦춘다.
            const offset=id===9 ? i*.34 : 0;
            const time=id===9 ? (t+1-(b?offset:0))%1 : (t+(b?0:i*.5))%1;
            rig(61+131*i,76,cos((time+offset)*PI*2),null,1,i*7);
            const start=14+130*i;
            track(start,99,time);
            if(id===9){
              const at=start+99*(.5-offset);
              line(at,76,at,92,gold,2);
            }
          });break;
        case 11:
          rig(41+t*84,77,b?1.3*step:.55*step,null,1,b?10:1);
          text('3.5',205,22,white,21);line(169,50,241,50,slate,5);pawn(205,50);
          text('3',169,68);text('4',241,68);break;
        case 14:{
          const arm=q=>q<.42?-.4-q*2:b?-1.24*Math.exp(-7*(q-.42))*cos((q-.42)*9):0;
          rig(55,77,step*(1-t),[-30*sin(arm(t)),-49+30*cos(arm(t))]);
          const a=[];repeat(61,i=>a.push(106+i*2.35,63+arm(i/60*t)*37));path(a,tint,3);break;
        }
        case 15:
          box(148,8,85,70,slate);line(148,27,167,27,white,5);circle(148,27,6,green);
          rig(117,78,0,[12+19*t,-35-(b?16:0)*t]);break;
        case 16:
          rig(57,84,0,greet(t),1.06);arrow(105,46,141,46);
          rig(190,84,0,b?greet(t):[13-11*t,-62],.82);break;
        case 18:{
          const q=1-(1-t)**2;
          flag(222,76);
          rig(31+184*q,76,cos(PI*4*(b?q:Math.min(1,t*2)))*(b?1-q:clamp(1-t*2)));
          track(30,185,b?q:Math.min(1,t*2));break;
        }
        case 20:
          arrow(36,83,166,8,slate);
          repeat(6,i=>{
            if(t<i/6)return;
            local(39+i*22,82-i*12.7+(i%2?-6:2),b?-PI/6:0,()=>{box(-9,-4,19,8,gold,4);circle(6,0,3,ink)});
          });
          arrow(171,48,233,48,ice);text('30°',202,71);break;
      }
    }

    if(n===34){
      const floorY=78;
      function button(x,y,name,pressed){
        box(x-29,y-17,58,42,slate,7);box(x-29,y-19+(pressed?7:0),58,35,pressed?gold:white,7);
        text(name,x,y+(pressed?6:0),ink,15,52);
      }
      function pad(x,y,active){
        box(x-42,y-20,84,46,slate,17);line(x-29,y,x-11,y);line(x-20,y-9,x-20,y+9);
        repeat(4,i=>circle(x+20+11*cos(i*PI/2),y+11*sin(i*PI/2),5,i===1&&active?gold:gray));
      }
      const pressed=t>.2&&t<.56;
      switch(id){
        case 4:{
          const up=b&&t>=.8;
          button(46,33,'0.8 s',!up);
          line(13,77,155,77,slate,7);line(13,77,13+142*Math.min(1,t/.8),77,gold,7);
          line(119.5,67,119.5,86,white,3);text('0.6',119,54);
          local(202,42,up ? .38*sin(35*p) : 0,()=>{
            poly([-23,17,-15,9,-13,-12,0,-21,13,-12,15,9,23,17],up?gold:gray);circle(0,21,5,white);
          });
          if(up)circle(202,42,36,ice,2);break;
        }
        case 6:
          if(b)pad(50,43,pressed);else button(50,43,'Space',pressed);
          line(112,77,253,77,slate,4);pawn(121+t*120,69-51*sin(PI*clamp((t-.2)/.7)));
          break;
        case 7:
          button(43,43,'←',pressed);
          if(b)repeat(3,i=>box(93+i*55,24,48,46,i===(t>.32?1:2)?gold:slate));
          else {line(92,63,248,63,slate,4);pawn(225-80*t,52)}
          break;
        case 10:
          if(b)pad(54,47,t>.42);
          else {grid(6,26,5,3,15,(x,y)=>box(x,y,13,13,slate));box(88,31,24,38,gray,10);line(100,32,100,45,ink)}
          fade(t,()=>{if(b){circle(165,48,17,gold);text('A',165,49,ink)}else button(159,47,'Enter',false);
            text('확인',220,49)});break;
        case 11:
          button(46,42,'J',pressed);arrow(85,46,124,46);
          if(b){text('공격',172,26);text('점프',172,68);if(t>.35){text('↕',172,47,gold,22);text('?',230,46,red,30)}}
          else {text('점프',170,47);if(t>.35)mark(223,46,true)}
          break;
        case 13:
        case 25:{
          line(9,floorY,250,floorY,slate,5);
          const q=clamp((t-.5)*2),x=22+99*Math.min(1,t*2),push=b?59*q:0;
          if(id===13){
            circle(x+(b?5:-72)*q,64,12,gold);
            if(b)parcel(147+push,65,ice);
            else {box(133,16,25,61,slate);repeat(4,i=>line(136,29+i*14,155,19+i*14,gray,2))}
          }else{
            if(b)parcel(x,65,ice);
            parcel(149+push,65,gold);
            if(!b)fade(t,()=>text('Z z',172,32,ice,22));
            else if(q>0)arrow(148+push,36,179+push,36);
          }
          break;
        }
        case 15:
          line(7,79,252,79,slate,5);
          box(25+t*185,8+(b?42*Math.min(1,t*t*1.8):0),19,27,gold,9);
          break;
        case 16:
        case 17:
        case 18:{
          const wall=id===18&&!b,collectible=id===16?b:id===17&&!b;
          const x=wall?Math.min(120,25+t*206):25+t*206;
          const sensed=x>=120&&!wall&&(id!==17||b);
          if(wall)box(131,11,17,72,slate);
          else {
            box(131,8,65,78,sensed?green+'33':dim);
            for(const u of [131,196])line(u,9,u,85,sensed?green:gray);
            if(id===16){
              face(161,19,ice);coin(161,77);
              if(sensed)mark(213,b?77:19,true);
            }else if(id===18&&!sensed)coin(164,46);
            else if(x>=120)mark(163,24,sensed);
          }
          if(collectible)coin(x,48);else if(id===16)local(x,48,0,()=>{c.scale(.64,.64);face(0,0,ice)});else pawn(x,48);
          break;
        }
      }
    }

    if(n===35){
      if(id===4){
        face(29,47);repeat(3,i=>{
          const y=16+31*i,valid=b||i===0;
          line(49,47,110,y,dim,5);
          if(valid)line(49,47,49+61*t,mix(47,y,t),gold);
          text(['안내','수집','배달'][i],149,y,valid?white:gray);
          circle(208,y,11,valid&&t>.8?green:slate,4);
        });
      }else if(id===5){
        repeat(3,i=>{
          const x=48+i*82;
          text(['인원','실력','지역'][i],x,17);
          if(i===0)grid(x-9,39,2,2,17,(u,v)=>circle(u,v,6,u<x?ice:gold));
          if(i===1){line(x-22,47,x+22,47,slate,5);pawn(x-10,47,ice);pawn(x+8,47,gold)}
          if(i===2){circle(x-14,48,14,ice,3);circle(x+(b?1:18),48,14,gold,3)}
          if(t*3>i)mark(x,78,i!==2||b);
        });
      }else if(id===6){
        repeat(2,i=>{
          const count=b?3:i?2:4,y=24+i*46;
          repeat(4,j=>circle(29+j*48,y,14,j<count&&t*4>j?(i?ice:gold):dim));
          if(t>.75)mark(229,y,count>=3);
        });
        line(147,6,147,88,white,2);
      }else{
        repeat(2,i=>{
          const y=23+i*47;
          face(23,y,i?ice:gold);
          if(!b)repeat(3,j=>path([83+j*37,y-8,96+j*37,y+6,109+j*37,y-8],gold,6));
          else {box(55,y-6,(105+i*8)*t,12,i?ice:gold);text(i?'1130':'1050',209,y)}
          if(!b)fade(t,()=>mark(213,y,true));
        });
      }
    }

    if(n===36){
      switch(id){
        case 1:
          grid(19,11,4,2,39,(x,y,i,j)=>{
            box(x,y,33,33,i<2||i===2&&t>.3?slate:dim);
            if(i<3){if(b&&i===2&&!j&&t>.55)mark(x+16,y+16,true);else coin(x+16,y+16)}
            else lock(x+16,y+16);
          });
          if(b&&t>.55)coin(113+106*range(.55,.77),27);
          if(t>.3&&t<.55)path([102,22,113,33,124,22],white,2);
          break;
        case 13:{
          const x=b?46:20;repeat(9,i=>box(9+26*i,34,22,23,dim));
          line(x,46,x+182*t,46,gold,4);pawn(x,46,ice);pawn(x+182*t,46);
          text(b?'화':'월',x,16);text(b?'화':'월',x+182,16);
          text('+7일',x+91,75,tint);break;
        }
        case 22:
          face(25,47);text('3일',85,19);
          repeat(7,i=>box(51+i*11,37,8,22,i<3?gold:dim));
          flag(151,59,b?green:gray);if(b)mark(181,44,true);
          if(t>.4)mark(232,46,!b);break;
        case 24:
          path([20,75,87,75,87,27,163,27,163,66,227,66],dim,16);
          flag(227,66);
          if(!b)walk([20,75,87,75,87,27,163,27,163,66,227,66]);
          else {walk([20,75,87,75,163,66,227,66]);parcel(122,38,gold)}
          break;
        case 27:{
          const x=b?66:103,X=b?194:157;
          circle(x,47,42,ice+'33');circle(X,47,42,green+'33');
          circle(x,47,42,ice,2);circle(X,47,42,green,2);
          text('A',x-19,28,ice);text('B',X+19,28,green);
          face(mix(21,b?x:130,t),49,gold);break;
        }
      }
    }

    if(n===37||n===38){
      const changed=t>.47;
      function sheet(x,y,col=slate){
        poly([x-17,y-22,x+7,y-22,x+17,y-12,x+17,y+22,x-17,y+22],col);
        poly([x+7,y-22,x+7,y-12,x+17,y-12],white);repeat(3,i=>line(x-10,y-6+i*9,x+9,y-6+i*9,ink,3));
      }
      function device(x,y,col=slate){
        box(x-36,y-25,72,48,col);box(x-31,y-20,62,37,ink);line(x-14,y+28,x+14,y+28,col,5);
      }
      function tree(x,y){
        line(x,y,x,y-15,sand,5);poly([x-14,y-9,x,y-39,x+14,y-9],green);
      }
      function apple(x,y){
        circle(x-5,y,9,red);circle(x+5,y,9,red);line(x,y-8,x+5,y-15,green,4);
      }
      function bread(x,y){
        box(x-19,y-10,38,20,sand,10);for(const dx of [-8,1,10])line(x+dx,y-6,x+dx-3,y+1,white,2);
      }
      function cup(x,y){
        circle(x+11,y-2,7,white,3);box(x-13,y-8,26,18,white,5);line(x-9,y-6,x+9,y-6,sand,3);
      }
      function disk(x,y,col=tint){
        box(x-19,y-19,38,38,col);box(x-10,y-19,19,13,ink);box(x-11,y,22,16,white);line(x-6,y+6,x+6,y+6,slate);
      }
      if(n===37)switch(id){
        case 1:
        case 7:
          if((b&&id===1)||(!b&&id===7)){
            line(128,31,56,50,tint);line(128,31,200,50,tint);sheet(128,27);
          }
          repeat(2,i=>{
            const x=55+i*148;
            device(x,57);if(id===1)cup(x,54);else apple(x,54);
            if(id===7&&b){if(!i||!changed)apple(x+18,27);apple(x-12,27)}
            else repeat(2+Number(changed&&(id===7||!i||b)),j=>coin(x-25+j*25,16));
          });break;
        case 2:{
          const y=24+47*Number(changed);
          for(const Y of [24,71])box(10,Y-19,126,38,dim);
          bread(38,y);text('Bread',91,y);apple(38,95-y);line(11,y+17,11+124*t,y+17,gold,2);
          arrow(139,b?y:24,182,47);
          if(!b&&changed)apple(218,47);else bread(218,47);
          break;
        }
        case 3:
          bread(35,32);text('Bread',35,64);
          sheet(104,43);text(b?'소비품':'제작법',104,81,tint);
          fade(t,()=>{
            if(b){coin(172,44);text('+ HP',221,45,green)}
            else {text('밀',161,45);text('+',185,45);poly([212,26,201,46,212,58,223,46],ice)}
          });break;
        case 9:
          repeat(3,i=>{box(14,9+i*26,94,21,i===1&&b?blue:slate);line(42,19+i*26,94,19+i*26,gray,3)});
          text('/',28,45);device(200,46);
          if(b){box(113,43,44*t,6,green);if(t>.8)tree(200,61)}
          else fade(t,()=>text('…',200,43,gray,21));break;
        case 10:
          repeat(2,i=>{
            const y=24+i*46,q=i?range(.22,.49):range(.05,.71);
            text(i?'B':'A',16,y,i?green:ice);box(34,y-4,98,8,dim);box(34,y-4,98*q,8,i?green:ice);
          });
          device(209,46);if(p>.49)text(p>.71&&!b?'A':'B',209,45,p>.71&&!b?ice:green,22);
          if(p>.71&&b)mark(148,24,false);break;
        case 11:
          sheet(40,33);text('숲',40,73);text(b?'테마':'지역',100,47,tint);
          fade(t,()=>{
            if(b){circle(193,46,38,slate);for(const [x,y,col] of [[177,30,green],[209,37,ice],[178,62,gold]])circle(x,y,10,col)}
            else {path([144,70,182,60,219,73,247,61],ice,6);for(const x of [165,192,220])tree(x,55)}
          });break;
        case 12:
          repeat(4,i=>{
            const x=37+i*62,pick=i===(b?3:1);
            disk(x,39,pick&&changed?gold:slate);text(i===3?'자동':String(i+1),x,78);
            if(pick)pawn(x,8+t*25);
          });break;
        case 13:
          device(44,55);device(216,55);
          for(const x of [115,130,145])circle(x,x===130?20:26,14,gray);
          disk(44,52,gold);if(b){path([78,46,130,24,181,46],green);if(t>.44)mark(130,25,true);if(t>.8)disk(216,52,gold)}
          else if(changed)mark(130,41,false);
          break;
        case 14:
          tree(45,66);walk([54,74,202,74]);
          if(!b){tower(195,63,39,gold);tower(230,63,21,gray)}
          else {line(201,66,201,43,green,5);repeat(5,i=>circle(201+12*cos(i*2*PI/5),37+12*sin(i*2*PI/5),8,red));circle(201,37,7,gold)}
          break;
        case 15:
          if(!b)box(12,12,236,69,changed?red+'55':dim);
          repeat(2,i=>{
            const x=16+i*118;
            if(b)box(x,12,110,69,!i&&changed?red+'55':dim);
            disk(x+26,45);parcel(x+77,45);
            if(changed&&(!b||!i))mark(x+54,67,false);
          });break;
        case 17:
          disk(39,37);text('v1',39,77);disk(216,37);text(b&&changed?'v2':'v1',216,77);
          lock(128,30,!b&&changed);
          if(changed){if(b)mark(128,69,false);else arrow(74,68,183,68,green)}
          break;
        case 18:
          face(31,46,gold);text(b?'#7':'@1',77,46);
          repeat(2,i=>{
            const y=23+i*48;
            face(222,y,(i===0)!==changed?gold:ice);text('@'+(i+1),173,y,gray);
          });
          arrow(101,46,146,b&&changed?71:23,tint);
          if(changed)mark(116,76,b);break;
        case 19:
          disk(31,36);text(b?'v2':'v1',31,77);face(99,34);flag(143,45);coin(101,74);
          if(b||changed){
            text('v2',213,77,green);path([209,25,220,19,232,28,230,40,209,57,188,40,186,28,198,19,209,25],red,0);
            fade(t,()=>mark(151,74,true));
          }else text('?',211,36,gold,24);break;
        case 20:
          box(29,20,66,48,slate);path([30,21,62,45,94,21],white);
          if(changed){mark(90,64,true);if(b)coin(199,44);else mark(199,44,false)}
          else lock(199,44);
          if(b)path([22,74,22,83,229,83,229,74],tint);
          break;
      }
      if(n===38)switch(id){
        case 1:
          repeat(3,i=>{
            const x=42+i*87;
            if(i<2&&!b){text('?',x,47,gray,22);return}
            if(t*3>=i||!b){sheet(x,36,i===2?gold:gray);repeat(i===2?3:2,j=>coin(x-17+j*19,76))}
          });
          if(!b)fade(t,()=>circle(216,36,31,ice,2));break;
        case 2:
          box(16,11,228,72,dim);sheet(56,46);text(b?'HP +':'가격',119,46);
          fade(t,()=>{if(b)mark(193,46,true);else{tree(184,68);coin(222,48)}});break;
        case 3:
        case 4:
        case 23:{
          const split=id!==3||b,merge=id===4&&b;
          line(24,65,234,65,slate,5);
          if(split)path([59,65,95,25,170,25,...(merge?[210,65]:[])],id===23&&!b?slate:tint,5);
          for(const x of [24,59,210])circle(x,65,7,gray);
          if(id===3){coin(112,split?25:65);flag(158,65)}
          if(id===4){sheet(137,25);if(t>.72){if(b)mark(219,31,true);else text('…',219,31,gold,24)}}
          if(id===23){text('β',148,12,green);text('v1',149,82,ice)}
          if((id===23||id===3)&&b){walk([24,65,59,65,95,25,170,25]);if(id===3)walk([24,65,231,65],t,ice)}
          else if(id===4)walk(merge?[59,65,95,25,170,25,210,65]:[59,65,95,25,170,25]);
          else walk([24,65,231,65]);break;
        }
        case 5:
          repeat(2,i=>{
            const y=25+i*44;box(9,y-16,65,32,dim);
            text(i?'120':'80',41,y,i?gold:ice);
            line(74,y,74+96*t,mix(y,b?47:y,t),i?gold:ice);
            if(!b&&t>.75)text(i?'120':'80',208,y);
          });if(b&&t>.67){text('?',212,46,gold,25);mark(174,46,false)}break;
        case 6:
          for(const x of [28,232])face(x,47,x===28?ice:gold);
          sheet(130,47);arrow(49,47,53+51*t,47);
          if(b)lock(179,47);else arrow(211,47,207-51*t,47,gold);break;
        case 8:
          device(42,46);if(!b||!changed)apple(42,46);else text('?',42,46,red,22);
          apple(160+60*t,31);text(b&&changed?'#B':'#A',160+60*t,63);
          if(b&&changed)mark(113,44,false);else line(79,44,144+60*t,44,tint);break;
        case 9:
          sheet(32,45);
          if(b){disk(121,46);if(t>.2)tree(221,65)}
          else {repeat(8,i=>circle(121+23*cos(i*PI/4+t*7),46+23*sin(i*PI/4+t*7),6,i/8<t?gold:dim));if(t>.93)tree(221,65)}
          break;
        case 10:
          repeat(5,i=>{
            const x=30+i*50;circle(x,28,11,t*5>i?tint:slate);
            if(b&&t*5>i)mark(x,66,i<3);
          });
          if(!b&&t>.83){path([30,51,30,67,230,67,230,51],gray);mark(130,67,false)}
          break;
        case 11:
        case 14:
        case 18:
        case 22:{
          const missing=id===18?!b:id===22?false:b;
          repeat(3,i=>{
            const x=30+i*62;
            if(missing&&i===2){if(changed)mark(x,44,false);return}
            if(id===22&&i===2){wave(x-23,36,47,15,gold);text(b?'EN':'KO',x,72)}
            else if(id===18&&i===2)text('가',x,44,gold,22);
            else if(id===11&&i===2){line(x-9,57,x+10,29,gold,7);line(x+1,25,x+19,36,gold,8)}
            else if(i===1)tree(x,64);
            else sheet(x,46,id===14&&i===2?sand:gray);
          });
          if(id===14&&!b)text('이전',154,82,gold,14);
          if(t>.72){if(missing)lock(226,46);else parcel(226,46,tint)}break;
        }
        case 13:
          repeat(2,i=>{const x=56+i*148;parcel(x,31);text(b?'v2 · #A':'Build',x,69,tint)});
          fade(t,()=>{if(b)mark(130,43,true);else text('?',130,43,gold,26)});break;
        case 16:
          device(67,44);tree(67,61);
          if(!b){wave(132,46,112,22);line(132,71,244,71,gray)}
          else {disk(187,42);if(changed)mark(226,63,true)}
          break;
        case 19:
        case 24:{
          parcel(35,44);const run=b||id===24;
          if(run&&t>.2){device(123,45);if(t>.49){if(b)tree(123,61);else mark(123,45,false)}}
          if(b&&t>.74){if(id===19)tower(217,71,41);else arrow(188,46,239,46)}
          if(!run)fade(t,()=>mark(78,44,true));
          break;
        }
        case 25:
          box(106,14,51,69,slate);box(114,22,35,62,b&&changed?ink:blue);
          if(!b||!changed)lock(131,47);
          walk([17,73,b?238:95,73]);
          if(b&&!changed){circle(38+t*135,22,8,gold,4);line(47+t*135,22,67+t*135,22,gold,5)}
          if(changed)mark(222,24,b);
          break;
      }
    }

    // 파형과 믹서는 신호의 변화를 설명하는 그림이다. 실제 소리를 만들지 않는다.
    if(n===39){
      switch(id){
        case 1:
        case 2:{
          const phase=.75*t,x=18+240*phase;
          repeat(8,i=>{
            box(9+30*i,47,28,13,b&&id===2?sand:slate);
            if(id===1&&phase*8>=i&&(!b||i%2===0))wave(6+30*i,77,25,10,gold,0,2);
          });
          pawn(x,39-25*abs(sin(phase*PI*4)));
          if(id===2)wave(24,77,210,11,tint,19*t,b?6:14);
          break;
        }
        case 3:
        case 9:
          repeat(3,i=>{
            const y=17+30*i,lower=id===3?b&&i<2:b?i===2:i<2;
            const amplitude=lower?1-.8*t:1;
            text((id===3?['배경','이동','메뉴']:['파도','걸음','대사'])[i],28,y);
            wave(58,y,100,13*amplitude,i===2?gold:ice,t*13,3+i*2);
            line(173,y,241,y,slate,6);pawn(173+68*amplitude,y,i===2?gold:ice);
          });break;
        case 6:
          repeat(2,i=>{const x=38+i*77;parcel(x,36,!i||b?tint:dim);text(i?'항구':'공통',x,72);if(i&&!b)mark(x,36,false)});
          if(b)wave(156,46,96,t*24,gold);else{line(161,46,249,46,gray);fade(t,()=>mark(205,46,false))}
          break;
        case 7:
          repeat(4,i=>{
            const x=36+i*62;box(x-26,10,52,46,i===(t<.5||!b?1:3)?blue:dim);
            wave(x-20,32,40,14,ice,0,i+1);text(String(i+1),x,74);
          });
          if(b&&t>.5)mark(98,32,false);
          pawn(t<.5||!b?98:222,54-11*abs(sin(PI*t*2)));break;
        case 8:
          repeat(3,i=>{
            const x=12+i*82,on=i===(b?Math.min(2,floor(t*3)):0);
            line(x+34,5,x+34,20,gray);box(x,20,68,46-i*12,on?gold:slate);
            if(on)wave(x,81,68,10,ice,t*10,2+i*2);
          });break;
        case 10:
          wave(11,45,69,33,gold,t*13);
          repeat(4,i=>wave(82+i*43,45,42,(b?25:5)*.7**i,tint,t*13));
          break;
        case 13:
          repeat(8,i=>{
            const x=9+i*31,festival=b&&i>=4;
            box(x,19,28,53,festival?green+'55':blue);text(String(i%4+1),x+14,46);
          });
          line(132,8,132,84,white);line(10+238*t,13,10+238*t,81,gold,5);
          break;
      }
    }

    if(n===40){
      function bell(x,y){
        poly([x-15,y+9,x-10,y+2,x-9,y-9,x,y-15,x+9,y-9,x+10,y+2,x+15,y+9],gold);
        circle(x,y+13,4,white);circle(x,y,19+5*sin(p*19),gold,1.5);
      }
      function caption(s){box(6,59,248,32,dim);text(s,130,76,white,16,237)}
      switch(id){
        case 2:
          box(2,6,256,82,'#cbdada');poly([2,44,57,22,135,50,184,32,258,40,258,88,2,88],'#e6efef');
          repeat(12,i=>circle(10+i*21,(i*41+t*61)%75+8,3,white));
          if(b)box(53,32,154,32,dim);
          text('눈길 조심하세요',130,49,'#ffffff',17);break;
        case 4:
          // 가운데 평면도에는 고정된 음원과 회전하는 시야, 양쪽에는 화면 기준 표시를 그린다.
          box(55,1,150,92,dim);circle(77,47,7,gold);
          local(135,47,b?PI*t:0,()=>{
            poly([-39,-33,0,0,39,-33],blue);arrow(0,9,0,-29,ice);pawn(0,0);
          });
          bell(b&&t>.5?233:27,47);break;
        case 5:
          tower(217,51,32);path([12,49,96,49,121,24,188,24],slate,8);
          walk([12,49,96,49,121,24,188,24]);if(b&&p>.22)caption('등대 쪽으로 가자!');break;
        case 6:
        case 15:{
          const moving=id===15&&!b;
          local(130+(moving?sin(t*54)*13:0),28+(moving?cos(t*43)*6:0),0,()=>{
            const zoom=moving?1+t*.48:1;c.scale(zoom,zoom);
            box(-36,-25,72,52,slate);box(-28,-19,56,46,ink);
            const w=28*(id===6?t:1-t);
            for(const x of [-28,28-w])box(x,-19,w,46,gray,0);
          });
          if(b&&t>.95)caption(id===6?'[뒤쪽에서 철문 닫히는 소리]':'✓  문이 열렸습니다');
          break;
        }
        case 7:
          face(54,29,ice);face(207,29,gold);wave(91,29,78,13,gray);
          caption((b?(t>.45?'동료  ':'안내인  '):'')+(t>.45?'다리로 가자.':'탑이 보입니다.'));break;
        case 8:
          box(19,10,140,41,dim);lock(42,29);text('다음 장',104,31);
          wave(175,30,75,14,tint);
          caption(b&&t>.36?'잠김 · 첫 장을 마치세요':'다음 장');break;
        case 9:
          face(25,31,ice);face(231,31,gold);
          local(68+121*t,29,0,()=>{
            poly([-23,-11,-9,-18,9,-11,23,-18,23,11,9,18,-9,11,-23,18],white);
            path([-19,5,-4,-8,4,7,17,-5],blue);
          });
          if(b&&t>.35)caption('동료가 지도를 건넨다.');else wave(57,75,145,10,gray);break;
        case 10:
          text('L',16,22);text('R',16,71);line(31,22,105,22,slate);wave(31,71,74,17,gold);
          if(b){path([105,71,134,22,163,22],ice);wave(161,22,70,12,gold)}
          else line(105,22,231,22,gray);
          mark(236,22,b);bell(203,65);break;
        case 11:
          face(31,30);wave(62,30,179,16,gold);
          if(b)caption(('동료  다리에서 만나자!').slice(0,Math.ceil(13*t)));
          break;
        case 12:
          repeat(b?2:1,i=>box(25+i*161,16,i?26:61,13,t>=i*.8?gold:dim));
          line(25,71,234,71,slate,5);pawn(25+209*Math.min(t,b ? .8 : .3),71);
          line(25+209*t,8,25+209*t,42,white,2);
          break;
      }
    }
  }


  chapter(29,{
    1:'다리 위 삼각형이 이어지는지 보세요.',3:'내려간 뒤 반대쪽 화살표가 있는지 보세요.',
    5:'위는 다리, 아래는 물길입니다.',6:'수레 앞에 도착하기 전에 우회하는지 보세요.',
    10:'세 경로와 여러 주민이 함께 읽는 화살표를 비교하세요.',12:'노란 원과 파란 원이 서로 비켜 가는 방향을 보세요.'
  });
  chapter(30,{
    1:'점프 구간과 문까지의 거리를 비교하세요.',3:'노란 모서리를 돌려 격자에 붙입니다.',
    4:'지붕 위로 솟은 탑을 찾으세요.',5:'시선이 가판대에 먼저 닿는지 보세요.',
    6:'강과 마을, 뒤쪽 탑이 함께 보이는지 확인하세요.',7:'바위 사이에 남는 입구를 보세요.',
    8:'높이에 따라 길 아래 입구와 먼 목적지가 보입니다.',16:'불빛과 광장이 보이는 순서를 비교하세요.',
    18:'내려온 뒤 짐을 가지러 돌아가는 길을 보세요.',20:'화살표가 바람입니다. 이동을 시작하는 순간을 비교하세요.',
    21:'오른쪽 종과 문에 새긴 표시를 비교하세요.',22:'가장자리의 보너스를 따라가는 경로를 보세요.',
    23:'산장에 도착해 단서를 찾고 탈출합니다.'
  });
  chapter(31,{
    1:'두 번 생성한 결과입니다. 양 끝과 중간 방 여섯 개를 비교하세요.',
    8:'오른쪽으로 이어지는 길 옆에 어떤 조각이 놓이는지 보세요.',12:'두 지도의 가운데 길이 함께 바뀌는지 보세요.',
    13:'꽃을 지운 자리에 잔디가 남는지 보세요.',14:'표지판의 좌우 반전을 보세요.',
    15:'왼쪽은 원본 시트, 오른쪽은 지도 일부입니다.',16:'가운데 조각이 이웃의 지형을 어떻게 잇는지 보세요.',
    19:'같은 걸음에 연결한 소리의 차이를 파형으로 나타냈습니다.',20:'붉은 영역은 충돌 범위입니다.'
  });
  chapter(32,{
    1:'지도 요청이 다음 대화에도 남는지 보세요.',2:'부두를 물은 뒤 같은 선택지를 다시 찾으세요.',
    3:'열쇠가 있을 때 질문이 하나 더 생깁니다.',4:'마지막 질문까지 사라진 뒤의 응답을 보세요.',
    5:'배와 도보 경로가 끝나는 항구 장면의 수를 세어 보세요.',6:'소개를 거쳐 열쇠를 받는지 입구로 바로 가는지 보세요.',
    7:'약속 표시와 다음 날 첫마디를 비교하세요.',9:'시작한 대목에 따라 처음 보는 정보가 달라집니다.',
    10:'오른쪽의 밝은 막대가 현재 대사입니다.',11:'등대 빛이 다 켜지기 전에 대사가 뜨는지 보세요.',
    12:'같은 인사말을 읽는 두 목소리의 번호와 파형을 보세요.',13:'편지 세 통을 모은 뒤 보상이 나오는 시점을 보세요.',
    14:'항구 안내 목표에 도착해야 배달이 열립니다.',20:'날짜별로 배달 기록을 나눕니다.'
  });
  chapter(33,{
    1:'첫 보행 주기가 끝난 뒤 재생 위치를 보세요.',2:'시작, 반복, 마침 구간에서 손이 움직이는 횟수를 세어 보세요.',
    3:'손을 내릴 때 반복 구간의 어디까지 진행했는지 보세요.',4:'재생 중인 인사가 몸에 전달되는지 보세요.',
    5:'발이 닿는 순간과 파형이 나타나는 순간을 비교하세요.',8:'노란 다리가 함께 앞으로 나가는지 보세요.',
    9:'같은 쪽 발이 닿는 순서를 비교하세요.',11:'속도는 3.5로 같습니다. 두 전환 기준 사이에서 직전 동작을 유지합니다.',
    13:'손을 흔드는 동안에도 발걸음이 이어지는지 보세요.',14:'오른쪽 선은 팔 각도의 변화입니다.',
    15:'흰 손끝과 초록 손잡이의 간격을 보세요.',16:'작은 체형에서 손이 얼굴과 겹치는지 보세요.',
    18:'아래 표시가 정지 동작의 진행도입니다. 실제 위치와 비교하세요.',20:'파란 화살표는 시선, 노란 자국은 발 방향입니다.'
  });
  chapter(34,{
    4:'0.6초에 준비가 끝난 뒤 버튼을 놓는지 보세요.',6:'입력 장치가 달라도 점프 궤적은 같습니다.',
    7:'같은 왼쪽 입력이 어디에 적용되는지 보세요.',10:'사용 중인 장치와 확인 표시를 비교하세요.',
    11:'새로 지정한 키에 기존 행동이 있는지 보세요.',13:'충돌 뒤 벽과 상자의 위치를 비교하세요.',
    15:'수직 속도를 바꿀 때의 낙하를 보세요.',16:'진입한 물체와 일치하는 층에 표시가 생깁니다.',
    17:'센서는 캐릭터 층만 읽습니다.',18:'중앙을 통과한 뒤에도 움직이는지 보세요.',
    25:'왼쪽에서 온 상자가 정지한 상자를 깨웁니다.'
  });
  chapter(35,{
    4:'연결된 역할의 수를 보세요.',5:'지역을 나타내는 두 원이 겹치는지 보세요.',
    6:'세로선 왼쪽의 세 자리가 두 팀 모두 찼는지 확인하세요.',12:'같은 등급인 두 사람의 내부 평점 차이를 보세요.'
  });
  chapter(36,{
    1:'보상을 받은 칸에 수령 표시가 남는지 보세요.',13:'각 집단의 시작일부터 일곱 칸 뒤까지 셉니다.',
    22:'가입 경과일이 같아도 첫 지역 완료 여부가 다릅니다.',24:'안내 경로 외에 선물도 달라졌는지 보세요.',
    27:'원이 겹친 부분은 두 실험에 함께 참여하는 경우입니다.'
  });
  chapter(37,{
    1:'같은 차를 보여 주는 두 화면의 동전 수를 보세요.',2:'목록 순서가 바뀌어도 빵을 찾는지 보세요.',
    3:'행 이름이 같아도 표에 따라 읽는 값이 다릅니다.',7:'사과 위의 동전은 가격, 사과 개수는 가게별 재고입니다.',
    9:'오른쪽에 나무가 표시되는 시점을 보세요.',10:'아래 B의 요청이 먼저 끝납니다. 뒤늦은 A가 도착할 때를 보세요.',
    11:'같은 숲 이름으로 지형과 색상 자료를 각각 조회합니다.',12:'세 수동 칸과 자동 칸 중 어디에 저장하는지 보세요.',
    13:'왼쪽 기기에서 저장한 기록이 어디까지 전달됐는지 보세요.',14:'같은 시작점에서 갈라진 두 기기의 기록입니다.',
    15:'붉은색은 함께 처리해야 하는 기록의 범위입니다.',17:'왼쪽에서 읽어 둔 버전과 오른쪽 서버 버전을 비교하세요.',
    18:'두 동료의 자리가 바뀌어도 노란 동료를 찾는지 보세요.',19:'우정 등급을 채운 뒤에도 기존 보상 수량은 같습니다.',
    20:'편지에 수령 표시가 남을 때 동전도 지급되는지 보세요.'
  });
  chapter(38,{
    1:'수정 전후의 동전 수를 비교할 수 있는지 보세요.',2:'한 변경에 어떤 자료가 묶였는지 보세요.',
    3:'동전은 상점 변경, 깃발은 임무 변경입니다.',4:'위쪽 수정이 아래 기준선에 합쳐졌는지 보세요.',
    5:'두 수정이 같은 줄에 겹치는지 보세요.',6:'양쪽 작업자가 동시에 가운데 파일을 편집하는지 보세요.',
    8:'아이콘 이동 후 식별자와 원래 화면을 보세요.',9:'가운데 계산 과정과 오른쪽 결과가 나타나는 때를 보세요.',
    10:'처음 실패한 변경을 찾을 수 있는지 보세요.',11:'빌드에 필요한 도구가 빠지면 진행을 멈춥니다.',
    13:'두 결과를 구별할 수 있는 버전과 식별 표시를 보세요.',14:'이전 파일이 남아 있는지 보세요.',
    16:'진단 표시와 저장 복원 검사 장면을 비교하세요.',18:'번역 파일이 묶음에 포함됐는지 보세요.',
    19:'묶음 생성 뒤 화면까지 열어 본 범위를 비교하세요.',22:'공통 파일 옆의 음성 언어만 바뀝니다.',
    23:'노란 경로가 어느 빌드까지 이어지는지 보세요.',24:'첫 맵을 연 뒤 다음 검사로 넘어가는지 보세요.',
    25:'열쇠 소모와 문 통과를 함께 확인하세요.'
  });
  chapter(39,{
    1:'아래 파형 하나는 발소리 요청 한 번입니다.',2:'같은 걸음에 표면별로 다른 파형이 붙습니다.',
    3:'일시 정지 후에도 그대로인 소리를 찾으세요.',6:'항구 자료가 준비되어야 파형이 나타납니다.',
    7:'첫 추첨은 2번입니다. 다음에 다시 뽑을 수 있는지 보세요.',8:'왼쪽부터 낮은 음, 중간 음, 높은 음입니다.',
    9:'함께 움직이는 음량 조절점을 보세요.',10:'맨 앞 원음은 같고 뒤따르는 잔향만 달라집니다.',
    13:'흰 선이 네 마디 경계입니다. 다음 구간의 색을 비교하세요.'
  });
  chapter(40,{
    2:'눈 위의 흰 글자 뒤에 배경판을 놓습니다.',4:'가운데 노란 점은 고정된 음원입니다. 시야가 돌 때 화면 가장자리의 종을 보세요.',
    5:'이동 도중에도 안내가 글로 나오는지 보세요.',6:'문이 닫힐 때 어떤 설명이 뜨는지 보세요.',
    7:'대사가 바뀔 때 말한 사람을 알 수 있는지 보세요.',8:'파형 아래 글은 화면 읽기가 전달하는 정보입니다.',
    9:'종이 소리만 들을 때와 해설을 더할 때를 비교하세요.',10:'오른쪽 신호가 왼쪽 출력에도 도달하는지 보세요.',
    11:'음성에 이름과 문장이 함께 나타나는지 보세요.',12:'위는 버튼을 누른 구간, 아래는 달린 거리입니다.',
    15:'문이 열릴 때 카메라와 완료 표시를 비교하세요.'
  });
})();
