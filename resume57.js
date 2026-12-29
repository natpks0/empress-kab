// Keep UI location separate from portable character saves.
let auto57=true, locationOK57=true
function routeKey57(i=slot){return slotKey(i)+'.screen57'}
function clear57(i){
 try{localStorage.removeItem(routeKey57(i))}catch{locationOK57=false}
}
function playable57(p){
 return Number.isInteger(p)&&p>=0&&p<=29&&p!==5&&p!==8&&(p!==26||s.outside?.at!=null)
}
function remember57(){
 if(!persist||!hasSave||!locationOK57||!playable57(page)||!s.profile?.id||damaged.has(slot))return
 try{
  if(localStorage.getItem(key+".last")!==String(slot))return
  const view={id:s.profile.id,n:s.n,p:page,y:Math.max(0,Math.round(window.scrollY||0)),filter53,bondGroup,pin,innerPin,district}
  const k=routeKey57(),val=JSON.stringify(view)
  if(localStorage.getItem(k)!==val&&localStorage.getItem(slotKey(slot))===rawSlots[slot])localStorage.setItem(k,val)
 }catch{locationOK57=false}
}
function apply57(v){
 const bounded=(x,max,fallback=0)=>Number.isInteger(x)&&x>=0&&x<=max?x:fallback
 filter53=page===11?bounded(v.filter53,7):0
 bondGroup=page===1||page===4?bounded(v.bondGroup,3):0
 if(page===3)pin=bounded(v.pin,5)
 if(page===24)innerPin=bounded(v.innerPin,2)
 if(page===25)district=bounded(v.district,1,1)
}
function resume57(){
 if(!hasSave)return go(8)
 let view
 try{if(locationOK57)view=JSON.parse(localStorage.getItem(routeKey57()))}catch{}
 if(!view||view.id!==s.profile?.id||view.n!==s.n||!playable57(view.p))view={p:0}
 if(!Number.isInteger(view.y)||view.y<0||view.y>100000)view.y=0
 // Restoring a screen never counts as a new daily visit.
 init()
 go(view.p,view)
 if(show95&&(s.n||s.was95))recap95()
}
function boot57(){
 try{auto57=localStorage.getItem(key+'.auto57')!=='off'}catch{locationOK57=false}
 if(window.history&&'scrollRestoration' in window.history)window.history.scrollRestoration='manual'
 if(auto57&&hasSave&&persist&&!damaged.has(slot))resume57()
 else draw()
}
function toggle57(){
 auto57=!auto57
 try{localStorage.setItem(key+'.auto57',auto57?'on':'off')}catch{locationOK57=false}
 draw()
}
function settings57(){
 const t=tr48
 return '<section class="resume57"><button aria-pressed="'+auto57+'" onclick="toggle57()">'+t('เล่นต่ออัตโนมัติ','Auto continue','自动继续')+' · '+(auto57?t('เปิด','On','开启'):t('ปิด','Off','关闭'))+'</button><small>'+
 (!locationOK57||!persist?t('จำหน้าล่าสุดไม่ได้ในเบราว์เซอร์นี้','Browser storage unavailable','浏览器无法保存页面'):auto57?t('เปิดเกมครั้งหน้าจะกลับสู่หน้าที่เล่นล่าสุดในช่องนี้','Reopen at the last played screen in this slot.','下次打开将返回本存档的上次游戏页面。'):t('เปิดเกมที่หน้าแรก กดเล่นต่อเพื่อกลับไปหน้าล่าสุด','Start at the title. Continue returns to the last screen.','从首页开始，点击继续返回上次页面。'))+'</small>'+option95()+btn(t('กลับหน้าหลัก','Title screen','返回首页'),'go(8)')+'</section>'
}
window.addEventListener('pagehide',remember57)
document.addEventListener('visibilitychange',()=>{if(document.hidden)remember57()})
let scrollTimer57
window.addEventListener('scroll',()=>{
 clearTimeout(scrollTimer57)
 scrollTimer57=setTimeout(remember57,200)
},{passive:true})

let show95=true
try{show95=localStorage.getItem('ek.recap95')!=='off'}catch{}
function option95(){
 return btn(tr48('สรุปเมื่อเล่นต่อ','Recap on resume','继续时回顾')+' · '+(show95?tr48('เปิด','On','开启'):tr48('ปิด','Off','关闭')),'toggle95()')
}
function toggle95(){
 show95=!show95
 try{localStorage.setItem('ek.recap95',show95?'on':'off')}catch{}
 draw()
}
function track95(){
 const a=[...s.a,...s.p.j,s.love.h]
 if(s.now95&&a.some((v,i)=>v!==s.now95[i]))s.was95=s.now95
 s.now95=a
}
function title95(){return tr48('ความเดิมตอนที่แล้ว','Previously at court','前情回顾')}
function link95(){return btn('✧ '+title95()+' ›','recap95()')}
function latest95(){
 const n=number75()+count85(),t=tr48
 if(!n)return t('คดีบรรณาการกำลังจะเริ่ม','The tribute case awaits.','贡品案即将开始')
 const j=(n-1)%20
 const row=n>40?lines85()[j]:n>20?story75()[j]:scene(j)
 const k=n>40?s.arc85.log[j]:n>20?s.seal75[j]:answer52(j)
 const end=s.fate88!=null?titles88()[s.fate88]:n===20?s.end:''
 return '<b>'+n+'/60 · '+row[0]+'</b>'+(k>=0?'<div>❖ '+row[2+k]+'</div>':'')+(end?'<div>✧ '+end+'</div>':'')
}
function changes95(){
 const t=tr48,a=s.now95,b=s.was95
 if(!b)return t('ยังไม่มีการเปลี่ยนแปลงที่บันทึกไว้','No changes recorded yet.','暂无变动记录')
 return a.map((v,i)=>{
  if(v===b[i])return ''
  const who=i===12?t('ความรักของจักรพรรดิ','Emperor’s love','皇帝的爱'):names[i%6]+' · '+(i<6?t('สัมพันธ์','Bond','好感'):t('ริษยา','Jealousy','嫉妒'))
  return '<div>'+who+' <b>'+b[i]+' → '+v+' ('+(v>b[i]?'+':'')+(v-b[i])+')</b></div>'
 }).join('')
}
function recap95(){
 const t=tr48,[label,action]=next94()
 dlg.close()
 pop(title95(),'', '<section class="recap95">'+latest95()+'<hr><strong>'+t('ความสัมพันธ์ที่เปลี่ยนล่าสุด','Latest relationship changes','最近关系变化')+'</strong>'+changes95()+'</section>'+link96()+btn(t('แนะนำ','Next','推荐')+' · '+label+' ›','dlg.close();'+action.replaceAll('"','&quot;')))
 dlg.scrollTop=0
}

function state96(){return [...s.a,...s.p.j,s.love.h,s.r,s.o,s.e,s.g]}
function record96(before){
 const i=number75()+count85()-1
 s.history96??=Array(i).fill(null)
 s.history96[i]=state96().map((v,k)=>v-before[k])
}
function title96(){return tr48('ไทม์ไลน์คำตัดสิน','Decision timeline','决策时间线')}
function link96(){return btn('❖ '+title96()+' · '+label75()+' ›','timeline96()')}
function entry96(i,story,finale){
 const t=tr48,j=i%20,row=i<20?scene(j):i<40?story[j]:finale[j]
 const k=i<20?answer52(j):i<40?s.seal75[j]:s.arc85.log[j]
 const delta=s.history96?.[i],effects=[]
 if(delta){
  const labels=t(['ความรัก','บารมี','ความสงบ','หลักฐาน','ทอง'],['Love','Prestige','Order','Evidence','Gold'],['真心','威望','治安','证据','金'])
  delta.forEach((v,a)=>{
   if(!v)return
   const key=a<12?names[a%6]+' '+(a<6?'♥':t('ริษยา','Envy','嫉妒')):labels[a-12]
   effects.push('<span>'+key+' '+(v>0?'+':'')+v+'</span>')
  })
  if(!delta.slice(0,13).some(Boolean))effects.push('<small>'+t('ความสัมพันธ์คงเดิม','Bonds unchanged','关系未变')+'</small>')
 }else effects.push('<small>'+t('เซฟเดิมไม่มีบันทึกผลกระทบ','Effects unavailable in older save','旧存档未记录影响')+'</small>')
 if(i>=20){
  const labels=t(['หลักฐานคดี','พยาน','เอกสาร','แรงสนับสนุน'],['Case evidence','Witness','Records','Support'],['本案证据','证人','文书','支持'])
  effects.push('<span>'+labels[(i<40?0:2)+k]+' +'+(i>=40&&(j===4||j===14)?3:1)+'</span>')
 }
 const context=i>=40?row[1].replace('@',prince74(s.arc85.prince)):row[1]
 return '<article><b>'+String(i+1).padStart(2,'0')+' · '+row[0]+'</b><div>❖ '+(k>=0?row[k+2]:t('ไม่ได้บันทึกคำตอบ','Choice unavailable','未记录选择'))+'</div>'+effects.join(' ')+'<details><summary>'+t('อ่านเหตุการณ์','Read scene','查看情节')+'</summary>'+context+'</details></article>'
}
function timeline96(group=0){
 const t=tr48,n=number75()+count85(),story=n>20?story75():[],finale=n>40?lines85():[]
 const tabs=[t('ทั้งหมด','All','全部'),'1–20','21–40','41–60',t('สัมพันธ์','Bonds','关系')]
 const rows=[]
 for(let i=n-1;i>=0;i--){
  if(group===4?!s.history96?.[i]?.slice(0,13).some(Boolean):group&&group!==1+Math.floor(i/20))continue
  rows.push(entry96(i,story,finale))
 }
 const nav=tabs.map((label,k)=>'<button aria-pressed="'+(group===k)+'" onclick="timeline96('+k+')">'+label+'</button>').join('')
 dlg.close()
 pop(title96()+' · '+n+'/60',t('รัชกาลนี้ · ล่าสุดก่อน · ผลรวมเมื่อจบฉาก','This reign · Newest first · Net changes per scene','本朝 · 最新在前 · 每幕净变化'),'<section class="tabs52 nav96">'+nav+'</section><section class="trail96">'+(rows.join('')||t('ยังไม่มีบันทึกในหมวดนี้','No entries in this section','本栏暂无记录'))+'</section>')
 dlg.scrollTop=0
}
