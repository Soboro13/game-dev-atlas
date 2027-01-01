// 판정선, 작은 UI, 계측값은 원본 비율로 확대해 읽는다.
(()=>{
  const still=find('clip-image'), open=element('button','화면 확대');
  open.id='zoom-still';open.type='button';open.setAttribute('aria-haspopup','dialog');
  still.after(open);
  const dialog=document.createElement('dialog'), bar=element('div',''), name=element('strong','');
  const image=new Image(),pane=element('div',''), scale=element('button',''), close=element('button','닫기');
  dialog.id='still-viewer';name.id='still-title';dialog.setAttribute('aria-labelledby',name.id);
  bar.append(name,scale,close);pane.append(image);dialog.append(bar,pane);document.body.append(dialog);
  function magnify(on){
    pane.classList.toggle('magnified',on);
    image.style.width=on?Math.max(image.naturalWidth,pane.clientWidth*1.65)+'px':'';
    scale.textContent=on?'창에 맞추기':'더 확대';
    pane.scrollTo(0,0);
  }
  function showImage(){
    if(still.hidden||!still.getAttribute('src')||!still.naturalWidth)return;
    image.src=still.src;image.alt=still.alt;name.textContent=still.alt;
    dialog.showModal();magnify(false);close.focus();
  }
  open.onclick=still.onclick=showImage;
  scale.onclick=image.onclick=()=>magnify(!pane.classList.contains('magnified'));
  close.onclick=()=>dialog.close();
  dialog.onclick=e=>{if(e.target===dialog||e.target===pane)dialog.close()};
  // 닫기 이벤트는 다음 장면을 연 뒤에 도착할 수도 있다.
  dialog.onclose=()=>{if(!dialog.open)image.removeAttribute('src')};
  addEventListener('hashchange',()=>{if(dialog.open)dialog.close()});
})();
