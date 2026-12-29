let filter53=0
function visit53(p){
 if(p===11)filter53=0
 const k=[1,2,3].indexOf(p)
 if(k<0||!hasSave)return
 if(s.round53?.day!==day48())s.round53={day:day48(),mask:0,paid:false}
 s.round53.mask|=1<<k
}
function daily53(){
 const now=day48(),d=s.round53?.day===now?s.round53:{mask:0,paid:false}
 const done=now<=(s.checkin?.last||0),n=s.checkin?.count||0
 const places=tr48(['สัมพันธ์','ราชกิจ','เดินทาง'],['Bonds','Court','Travel'],['关系','朝政','出行'])
 const todo=places.map((_,i)=>i).filter(i=>!(d.mask&(1<<i)))
 return [
 [tr48('เช็กอินประจำวัน','Daily check-in','每日签到'),+done,1,rewardGold[(n+7-(done?1:0))%7],29,done,tr48('รับได้วันละครั้ง','Once per day','每日一次')],
 [tr48('เยี่ยมชมสามเมนู','Palace rounds','巡视三处'),3-todo.length,3,10,(todo[0]??0)+1,d.paid,places.map((v,i)=>((d.mask&(1<<i))?'✓ ':'')+v).join(' · ')]]
}
function dailyReady53(){return daily53().filter((q,i)=>!q[5]&&(!i||q[1]>=q[2])).length}
function quests53(){
 const t=tr48,all=goals46().map(([name,v,max,g,p],i)=>[name,v,max,g,p,!!s.payout46?.includes(i),i<3?t('ผ่านฉาก','Scenes completed','完成剧情'):t(['ค้นหาความลับ','ช่วยชาวบ้าน','อ่านจดหมาย','ร่วมศึกตระกูล','เปิดกิจการ'],['Secrets found','People helped','Letters read','Clan contests','Businesses opened'],['秘密','帮助百姓','书信','家族战','开业'])[i-3]])
 for(const [i,[name,task,v,max,g,p]] of missions().entries())all.push([name,v,max,g,p,s.book.paid.includes(i),task])
 return all.concat(daily53(),tasks59(),tasks61(),tasks68()).map(([name,v,max,g,p,paid,task],id)=>({id,name,v:Math.min(v,max),max,g,p,paid,task,ready:!paid&&(id===20||v>=max),group:id<3?1:id<14?2:id<20?4:id<22?3:id<25||id>=28?5:6}))
}
function act53(id){
 if(page!==11)return
 const q=quests53()[id]
 if(!q||q.paid)return
 if(!q.ready)return id>=28?open68():id>=25?open61(id):id>=22?open59(id):go(q.p)
 if(s.pin53===id)delete s.pin53
 if(id<8)return collect46(id)
 if(id<20)return claim(id-8)
 if(id===20)return check48()
 if(id>=28)return reward68(q)
 if(id>=25)return reward61(q)
 if(id>=22){state59().paid.push(id);s.g+=q.g;draw();signalFX('jade','gold');return}
 if(id===21&&s.round53?.day===day48()&&s.round53.mask===7&&!s.round53.paid){
  s.round53.paid=true;s.g+=q.g;draw();signalFX('jade','gold')
 }
}
function pin53(id){
 if(page!==11||!quests53()[id]||quests53()[id].paid)return
 if(s.pin53===id)delete s.pin53
 else s.pin53=id
 draw()
}
function pinned53(){
 const q=quests53()[s.pin53]
 if(!q||q.paid)return ''
 return '<section class="pin53">'+btn('◆ '+q.name+' · '+q.v+'/'+q.max+'　'+(q.ready?tr48('ดูรางวัล','Rewards','奖励'):tr48('ไปทำ','Go','前往'))+' ›',q.ready?'show53('+q.group+')':q.id>=28?'open68()':q.id>=25?'open61('+q.id+')':q.id>=22?'open59('+q.id+')':'go('+q.p+')')+'</section>'
}
function show53(k){
 if(page!==11)go(11)
 filter53=k;draw()
 document.querySelector?.('.board53')?.scrollIntoView?.({block:'start'})
}
function board53(){
 const t=tr48,qs=quests53(),b=s.book
 const labels=t(['ทั้งหมด','หลัก','เสริม','รายวัน','สำเร็จ','วังหลัง','สัปดาห์'],['All','Main','Side','Daily','Feats','Palace','Weekly'],['全部','主线','支线','每日','成就','后宫','每周'])
 const groups=t(['','ภารกิจหลัก','ภารกิจเสริม','รายวัน · เริ่มใหม่เที่ยงคืนตามเวลาเครื่อง','ความสำเร็จ','วังหลัง','รายสัปดาห์ · เริ่มใหม่วันจันทร์ตามเวลาเครื่อง'],['','Main quests','Side quests','Daily · resets at local midnight','Achievements','Inner court','Weekly · Resets Monday, local time'],['','主线','支线','每日 · 当地午夜重置','成就','后宫','每周'])
 labels.push(t('พร้อมรับ','Claimable','可领取')+' '+qs.filter(q=>q.ready).length)
 const list=qs.filter(q=>!filter53||q.group===filter53||(filter53===7&&q.ready))
 let h='<section class="board53">'+btn(t('ความคืบหน้ารวม','Overall progress','总进度')+' · '+progress93().pct+'%','progressDialog93()')+'<h3>✧ '+t('สมุดภารกิจ','Quest journal','任务簿')+' · '+qs.filter(q=>q.paid).length+'/'+qs.length+'</h3><section class="tabs52">'+labels.map((l,i)=>'<button aria-pressed="'+(filter53===i)+'" onclick="show53('+i+')">'+l+(qs.some(q=>q.ready&&(!i||q.group===i))?' •':'')+'</button>').join('')+'</section>'
 h+='<small>'+t('• ภารกิจพร้อมรับ　▣ หีบพร้อมเปิด　◆ ปักหมุดได้ 1 งานบนหน้าเนื้อเรื่อง','• Quests ready　▣ Chests ready　◆ Pin one task to Story','• 任务奖励　▣ 宝箱　◆ 可置顶一个任务')+'</small>'
 const card=q=>'<section class="job53 '+(q.ready?'ready':'')+'"><section><b>'+(s.pin53===q.id&&!q.paid?'◆ ':'')+q.name+'</b><small>'+q.task+'　'+q.v+'/'+q.max+' · '+q.g+t(' ทอง',' gold',' 金')+'</small><progress max="'+q.max+'" value="'+q.v+'"></progress></section><section>'+btn(q.paid?t('✓ รับแล้ว','Claimed','已领取'):q.ready?t('รับทอง','Claim','领取'):t('ไปทำ','Go','前往'),'act53('+q.id+')',q.paid)+(q.paid?'':btn(s.pin53===q.id?t('ถอนหมุด','Unpin','取消'):t('ปักหมุด','Pin','置顶'),'pin53('+q.id+')'))+'</section></section>'
 if(!list.length)h+='<p>'+t('ยังไม่มีรางวัลภารกิจให้รับ','No quest rewards ready','暂无任务奖励')+'</p>'
 for(const i of [1,2,3,4,5,6]){
  if(filter53&&filter53!==7&&i!==filter53)continue
  const rows=list.filter(q=>q.group===i).sort((a,b)=>Number(b.ready)-Number(a.ready)||Number(b.id===s.pin53)-Number(a.id===s.pin53))
  if(!rows.length)continue
  const paid=rows.filter(q=>q.paid),active=rows.filter(q=>!q.paid)
  if(i===6)h+="<small>"+t("รับรางวัลครบ 3 งาน โบนัส 30 ทอง","Claim all three for 30 extra gold","领取三项奖励额外获30金")+"</small>"
  h+='<h4>'+groups[i]+'</h4>'+(i===6&&filter53===6?guide62(false):'')+active.map(card).join('')
  if(paid.length)h+='<details class="done93"><summary>✓ '+t('รับแล้ว','Claimed','已领取')+' · '+paid.length+'</summary>'+paid.map(card).join('')+'</details>'
 }
 h+='<h4>'+t('หีบรางวัล · ภารกิจทั่วไปและความสำเร็จ','Chests · original missions and feats','宝箱 · 普通任务与成就')+' '+b.paid.length+'/12</h4><section class="rail vault">'+prizes.map((v,i)=>btn(b.boxes.includes(i)?'✓':emblem(8)+Math.min(v,b.paid.length)+'/'+v+'<small>'+coins[i]+t(' ทอง',' gold',' 金')+'</small>','claim('+i+',true)',b.paid.length<v||b.boxes.includes(i))).join('')+'</section>'
 return h+routeLink()+dailyLink()+btn(t('สมุดภาพ','Gallery','画册'),'go(13)')+btn(t('กลับสู่เนื้อเรื่อง','Story','剧情'),'go(0)')+'</section>'
}

function chests94(){
 return prizes.filter((v,i)=>s.book.paid.length>=v&&!s.book.boxes.includes(i)).length
}
function notice94(){
 const n=quests53().filter(q=>q.ready).length,c=chests94()
 return tr48('ภารกิจ','Quests','任务')+(n?' • '+n:'')+(c?'　▣ '+c:'')
}
function next94(){
 const t=tr48,qs=quests53(),pin=qs[s.pin53],n=number75()+count85()
 if(pin&&!pin.paid)return ['◆ '+pin.name,pin.ready?'show53(7)':'go(11);act53('+pin.id+')']
 if(n===60&&s.fate88==null)return [t('เลือกตอนจบ','Choose an ending','选择结局'),'go(0);shelf88()']
 const ready=qs.filter(q=>q.ready)
 if(ready.length)return [t('รับรางวัลภารกิจ','Claim quest rewards','领取任务奖励')+' · '+ready.length,'show53(7)']
 if(chests94())return [t('เปิดหีบรางวัล','Open reward chests','开启宝箱')+' · '+chests94(),'show53(7);document.querySelector(".board53 .vault")?.scrollIntoView?.()']
 if(n<60)return [t('ไปฉาก ','To scene ','前往第')+(n+1)+(n===20?' · '+title75():n===40?' · '+title85():''),'go(0)']
 if(pending92()||[0,1,2].some(ready87))return [t('รางวัลตอนจบ','Ending rewards','结局奖励'),pending92()?'go(28);rewards92()':'go(28);gallery87()']
 const q=qs.find(x=>!x.paid)
 return q?[q.name,'show53('+q.group+')']:[title87(),'go(28);gallery87()']
}
function home94(){
 const t=tr48,[label,action]=next94()
 return '<div class="quick94">'+btn(t('แนะนำ','Next','推荐')+' · '+label+' ›',action.replaceAll('"','&quot;'))+btn(notice94(),'show53(0)')+'</div><details class="fold94"><summary>'+t('กิจกรรมในวัง','Palace activities','宫中活动')+'</summary>'+dailyLink()+btn('☾ '+t('จดหมาย','Letters','月下书信')+' · '+(s.moon?.path.length||0)+'/5','go(23)')+btn('♥ '+t('เข้าเฝ้าจักรพรรดิ','Visit Emperor','觐见皇帝')+' · '+s.love.visits.length+'/6','go(9)')+'</details>'
}
