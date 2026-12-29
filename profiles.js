const say=(th,en)=>english?(chinese?dicta48.get(en)??en:en):th
let slot=0
const records=[null,null,null],rawSlots=[null,null,null],damaged=new Set()
const slotKey=i=>i===0?key:key+'.slot'+(i+1)
function identity(name=''){
 let id=Array.from(crypto.getRandomValues(new Uint8Array(6)),x=>x.toString(16).padStart(2,'0')).join('').toUpperCase()
 return {id:'EK-'+id.slice(0,6)+'-'+id.slice(6),name}
}
function loadSlots(){
 try{
  const recent=Number(localStorage.getItem(key+'.last'))
  for(let i=0;i<3;i++){
   const raw=rawSlots[i]=localStorage.getItem(slotKey(i))
   if(raw===null)continue
   try{
    let state=JSON.parse(raw)
    if(!Number.isInteger(state.n)||state.n<0||state.n>20||!Array.isArray(state.a)||!Array.isArray(state.m)||!Array.isArray(state.v)||!Array.isArray(state.c))throw Error()
    records[i]=state
   }catch{damaged.add(i)}
  }
  slot=records[recent]?recent:Math.max(0,records.findIndex(Boolean))
 }catch{persist=false}
 if(records[slot]){
  s=records[slot];hasSave=true
  if(!s.profile){s.profile=identity();storeSlot()}
 }
}
function storeSlot(){
 s.profile??=identity()
 records[slot]=s
 if(!persist||damaged.has(slot))return
 try{
  if(localStorage.getItem(slotKey(slot))!==rawSlots[slot])throw Error()
  const raw=JSON.stringify(s)
  if(raw!==rawSlots[slot]){localStorage.setItem(slotKey(slot),raw);rawSlots[slot]=raw}
  if(localStorage.getItem(key+'.last')!==String(slot))localStorage.setItem(key+'.last',String(slot))
 }catch{persist=false}
}
function caption(i){return say('ช่อง ','Slot ')+(i+1)}
function profileName(state){return state.profile?.name||say('ฮองเฮา','Empress')}
function profileUI(){
 const root=$('main>section')
 if(page===7&&s.profile?.name){
  const label=$('.mirror b')
  if(label)label.textContent='✧ '+s.profile.name+' ✧'
 }
 if(page===0&&s.n===19&&s.profile?.name){
  const label=$('article strong')
  if(label)label.textContent=profileName(s)
 }
 if(page===8||page===5){
  const bar=document.createElement('button')
  bar.className='account';bar.onclick=slotList
  bar.textContent=hasSave?(s.badge!=null?'♛ '+honorList()[s.badge][0]+' · ':'')+caption(slot)+' · '+profileName(s)+'　›':say('เลือกช่องบันทึก','Save slots')+'　›'
  const host=page===8?$('.throne'):root
  host.prepend(bar)
  if(page===5&&hasSave){
   let code=document.createElement('small');code.className='pid';code.textContent='Profile ID · '+s.profile.id
   bar.after(code)
  }
 }
 if(!persist){
  const alert=document.createElement('small')
  alert.className='pid';alert.textContent=say('บันทึกไม่ได้ ความคืบหน้าใหม่อยู่ในแท็บนี้เท่านั้น','Save unavailable. New progress stays in this tab only.')
  root.prepend(alert)
 }
}
function slotList(){
 dlg.close()
 dlg.innerHTML='<h3>'+say('โปรไฟล์และเซฟ','Profiles & saves')+'</h3>'+transferBtn()+'<section class="slots"></section><p>'+say('แต่ละช่องมี ID แยกกัน เก็บบนเบราว์เซอร์นี้เท่านั้น','Each ID is local to this browser. No cloud sync.')+'</p>'+btn(say('ปิด','Close'),'dlg.close()')
 records.forEach((state,i)=>{
  const card=document.createElement('section')
  card.className='slotcard'+(hasSave&&i===slot?' current':'')
  const name=document.createElement('strong')
  name.textContent=caption(i)+(state?' · '+profileName(state):'')+(hasSave&&i===slot?' ✓':'')
  card.append(name)
  if(damaged.has(i)){card.append(say('อ่านเซฟไม่ได้ จึงป้องกันการเขียนทับ','Unreadable save. Overwrite blocked.'))}
  else if(state){
   const info=document.createElement('small')
   info.textContent=(state.n===20?(state.arc85?title85():title75())+' · '+label75(state):say('ฉาก ','Scene ')+(state.n+1)+'/60')+' · '+say('ทอง ','Gold ')+state.g+' · ♥ '+(state.love?.visits?.length||0)+'/6'
   const code=document.createElement('code')
   code.textContent=state.profile?.id||'v2.0'
   if(state.w){
    const icon=document.createElement('i')
    icon.className='miniFace';icon.style.cssText=lookStyle(state.profile,state.w)
    card.prepend(icon)
   }
   card.append(info,code)
   card.insertAdjacentHTML('beforeend',btn(say('เล่นต่อ','Play'),'selectSlot('+i+')')+btn(say('เปลี่ยนชื่อ','Rename'),'nameForm('+i+')'))
  }else card.insertAdjacentHTML('beforeend',btn(say('สร้างตัวละคร','Create character'),'nameForm('+i+')'))
  $('.slots').append(card)
 })
 dlg.showModal()
}
function selectSlot(i){
 if(!records[i]||damaged.has(i))return
 slot=i;s=records[i];hasSave=true;resume57()
}
function nameForm(i,seen=false){
 if(damaged.has(i))return
 if(!seen&&!records[i])return prologue50(0,i)
 dlg.close()
 const label=say('พระนามฮองเฮา','Empress name')
 dlg.innerHTML='<h3>'+caption(i)+' · '+label+'</h3><form class="naming"><input required maxlength="24" autocomplete="off" aria-label="'+label+'" placeholder="'+say('กรอกชื่อ','Enter name')+'"><small>'+say('สูงสุด 24 ตัวอักษร','Up to 24 characters')+'</small><button type="submit">'+(records[i]?say('บันทึกชื่อ','Save name'):say('เริ่มเกม','Start game'))+'</button></form>'+btn(say('ยกเลิก','Cancel'),'slotList()')
 let input=$('.naming input');input.value=records[i]?.profile?.name||''
 $('.naming').onsubmit=e=>{
  e.preventDefault()
  const name=input.value.trim()
  if(!name){input.value='';input.reportValidity();return}
  saveName(i,name)
 }
 dlg.showModal();input.focus()
}
function saveName(i,name){
 if(damaged.has(i)||!name.trim()||name.length>24)return
 if(records[i]){
  const target=records[i]
  target.profile??=identity()
  target.profile.name=name.trim()
  if(i===slot)storeSlot()
  else if(persist){
   try{
    if(localStorage.getItem(slotKey(i))!==rawSlots[i])throw Error()
    let raw=JSON.stringify(target);localStorage.setItem(slotKey(i),raw);rawSlots[i]=raw
   }catch{persist=false}
  }
  draw();slotList()
 }else{
  slot=i;s=fresh();s.profile=identity(name.trim());hasSave=true;go(0);fitStart(true);auto80(0)
 }
}
function startEmpty(){
 const i=records.findIndex((v,i)=>!v&&!damaged.has(i))
 if(i<0)slotList();else nameForm(i)
}

let fitting=null
function lookStyle(profile,w){
 if(w.gala!=null)return galaStyle(w.gala)
 if(w.fair!=null)return silkSeason(w.fair)
 const atlas=(profile?.face===1?2:0)+(profile?.hair===1?1:0)
 return pos(w.r,w.h)+';background-image:url(silk'+(atlas||'')+'.webp);background-size:300% 200%'
}
function fitStart(firstVisit=false){
 fitting={firstVisit,face:s.profile.face||0,hair:s.profile.hair||0,r:s.w.r,h:s.w.h,slot}
 fittingRoom()
}
function fitPick(k,i){
 fitting[k]=i
 fittingRoom()
}
function fittingRoom(){
 const d=fitting,price=d.r===2&&!s.w.paid?40:0
 const row=(label,k,options)=>'<fieldset><legend>'+label+'</legend>'+options.map((t,i)=>'<button aria-pressed="'+(d[k]===i)+'" onclick="fitPick(&quot;'+k+'&quot;,'+i+')">'+t+'</button>').join('')+'</fieldset>'
 const wordsFor=t=>english?translateLine(t):t
 dlg.innerHTML='<section class="studio"><h3>✧ '+say('ห้องแต่งองค์','Dressing room')+' ✧</h3><figure style="'+lookStyle(d,d)+'"></figure>'+
 row(say('ใบหน้า','Face'),'face',say(['อ่อนหวาน','สง่างาม'],['Gentle','Regal']))+
 row(say('ทรงผม','Hair'),'hair',say(['เกล้าสูง','หน้าม้าผมยาว'],['High bun','Long fringe']))+
 row(say('ชุด','Robe'),'r',silk.map((t,i)=>wordsFor(t)+(i===2&&!s.w.paid?' · 40':'')))+
 row(say('เครื่องประดับ','Jewelry'),'h',jewel.map(wordsFor))+
 '<small>'+wordsFor(effects[d.r])+'<br>'+wordsFor(effects[3+d.h])+'</small><section class="fitbuttons">'+btn(say('ยกเลิก','Cancel'),'fitCancel()')+
 btn(price>s.g?say('ทองไม่พอ','Not enough gold'):price?say('ซื้อและบันทึก · 40 ทอง','Buy & save · 40 gold'):say('บันทึกรูปลักษณ์','Save look'),'fitSave()',price>s.g)+'</section></section>'
 if(!dlg.open)dlg.showModal()
}
function fitCancel(){const teach=fitting?.firstVisit;fitting=null;dlg.close();if(teach&&typeof requestAnimationFrame==="function")requestAnimationFrame(()=>{if(page===0&&!dlg.open&&s.n===0)tour51()})}
function fitSave(){
 const d=fitting
 if(!d||d.slot!==slot)return
 if(d.r===2&&!s.w.paid){
  if(s.g<40)return
  s.g-=40;s.w.paid=true
 }
 Object.assign(s.profile,{face:d.face,hair:d.hair})
 delete s.w.gala;delete s.w.fair
 Object.assign(s.w,{r:d.r,h:d.h})
 fitCancel();if(page===8)storeSlot();draw()
}

function track93(){
 s.peak93=Math.max(s.peak93||0,s.n+count75()+count85())
 let mask=s.jobs93||0
 for(const i of s.payout46||[])mask|=1<<i
 for(const i of s.book?.paid||[])mask|=1<<(i+8)
 s.jobs93=mask
}
function progress93(){
 const t=tr48
 const rows=[
 [t('ฉากที่ผ่าน','Story scenes','剧情进度'),s.peak93||0,60,0],
 [t('ภารกิจถาวร','Permanent quests','常驻任务'),(s.jobs93||0).toString(2).split('1').length-1,20,11],
 [title87(),count87()+total88(),20,28],
 [t('ฉายา','Titles','称号'),s.honors?.length||0,13,29]]
 return {rows,pct:Math.floor(100*rows.reduce((v,r)=>v+r[1],0)/113)}
}
function profile93(){
 const t=tr48,{rows,pct}=progress93()
 const badge=s.badge==null?t('เลือกฉายา','Choose title','选择称号'):honorList()[s.badge][0]
 return '<section class="folio93"><button onclick="go(29)">✦ '+badge+' ›</button><strong>'+t('ความคืบหน้ารวม','Overall progress','总进度')+' · '+pct+'%</strong><progress max="100" value="'+pct+'"></progress><div>'+rows.map(([label,v,max,p],i)=>'<button class="'+(v===max?'gold93':'')+'" onclick="'+(p===28?'go(28);gallery87()':'go('+p+')')+'"><b>'+['✧','❖','✿','♛'][i]+' '+v+'/'+max+(v===max?' ✓':'')+'</b><small>'+label+'</small></button>').join('')+'</div><small>'+t('สะสมข้ามรัชกาลในช่องนี้ · นับภารกิจถาวรเมื่อรับรางวัล','Across reigns in this slot · Claim permanent quests to count them','同一存档跨朝累计 · 常驻任务领奖后计入')+'</small></section>'
}
function progressDialog93(){
 pop(tr48('ประวัติฮองเฮา','Empress profile','皇后档案'),'',profile93())
 dlg.scrollTop=0
}
