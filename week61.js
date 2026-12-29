function monday61(date=new Date()){
 const d=new Date(date.getFullYear(),date.getMonth(),date.getDate(),12)
 d.setDate(d.getDate()-(d.getDay()+6)%7)
 return day48(d)
}
function week61(write=false){
 const key=monday61()
 if(s.week61?.key===key)return s.week61
 const w={key,court:0,meet:0,secret:0,paid:[]}
 if(write)s.week61=w
 return w
}
function tasks61(){
 const t=tr48,w=week61()
 return [
 [t('นัดลับใต้แสงจันทร์','Moonlit rendezvous','月下之约'),w.meet,2,25,9,w.paid.includes(25),t('ตอบคำเชิญจักรพรรดิ','Answer invitations','回应邀约')],
 [t('สองวันในวังหลัง','Two days at court','后宫两日'),w.court,2,25,2,w.paid.includes(26),t('ตัดสินคำร้องไทเฮา','Rule on petitions','裁决请示')],
 [t('หลังม่านหยก','Behind the jade curtain','玉帘之后'),+!!w.secret,1,20,9,w.paid.includes(27),t('ตอบบทสนทนาลับ','Answer the secret dialogue','回应密谈')]]
}
function reward61(q){
 const w=week61(true)
 if(!q.ready||w.paid.includes(q.id))return
 w.paid.push(q.id)
 const bonus=w.paid.length===3?30:0
 s.g+=q.g+bonus
 draw();signalFX('jade','gold')
 pop(q.name,tr48('ทอง +','Gold +','黄金 +')+q.g+(bonus?tr48('<br>ครบสามภารกิจ · โบนัส 30 ทอง','<br>All three completed · 30 bonus gold','<br>完成三项 · 额外30金'):''))
}
function open61(id){
 if(id===26){go(2);audience58();return}
 go(9)
 if(id===27)secret61()
 else meet61()
}
function meetingLink61(){
 const t=tr48,w=week61()
 return '<section class="meet61">'+btn('✉ '+t('คำเชิญจักรพรรดิ','Imperial invitation','帝王邀约')+(s.date61?.day===today()&&s.date61.reply?' ✓':' ›'),'meet61()')+btn('❖ '+t('หลังม่านหยก','Secret talk','玉帘之后')+(w.secret?' ✓':w.court&&w.meet?' •':''),'secret61()')+'</section>'
}
function tales61(){
 const t=tr48
 return [
 [t('โคมดวงสุดท้าย','The last lantern','最后一盏灯'),t('จักรพรรดิทรงส่งพู่กันให้ “หากคืนนี้เขียนคำขอได้เพียงข้อเดียว เจ้าจะขออะไร?”','The Emperor offers his brush. “One wish tonight. What would yours be?”','皇帝递来笔：“今夜只能许一个愿，你想许什么？”'),t('ขอให้เรามีค่ำคืนเช่นนี้อีก','Another evening together','愿再有这样的夜晚'),t('ขอให้ทุกบ้านมีแสงไฟ','Light in every home','愿万家灯火长明')],
 [t('เพลงพิณกลางฝน','Rain on the strings','雨中琴声'),t('“ข้าลืมท่อนสุดท้ายไปเสียแล้ว” พระองค์ยิ้มพลางขยับที่ให้ท่านนั่งข้างกาย','“I have forgotten the last verse.” He smiles and makes room beside him.','“朕忘了最后一段。”他微笑着让出身旁的位置。'),t('แต่งท่อนจบให้เราสองคน','Write a verse for two','为两人续曲'),t('เชิญนักดนตรีในวังมาร่วมบรรเลง','Invite the court musicians','请宫中乐师合奏')],
 [t('ถ้วยชาที่ว่างอยู่','The empty teacup','空茶杯'),t('จักรพรรดิทรงวางถ้วยชาใบที่สาม “วันนี้ไทเฮาไม่ได้เสด็จมา เราจะเก็บชานี้ไว้ให้ใครดี?”','He sets out a third cup. “Mother could not join us. Who gets this tea?”','皇帝放下第三只茶杯：“母后没来，这茶留给谁？”'),t('นำชาไปถวายด้วยกัน','Take it to her together','一起去给母后送茶'),t('แบ่งชาให้เหล่านางกำนัล','Share with the attendants','分给宫女们')],
 [t('หิมะแรกที่ประตูเหนือ','First snow at the north gate','北门初雪'),t('จักรพรรดิทรงซ่อนพระหัตถ์ไว้ในแขนเสื้อ “ข้าหนีออกมาชมหิมะ แต่ยามหน้าประตูกลับต้องยืนอยู่ตรงนี้ทั้งคืน”','He tucks his hands into his sleeves. “I came out to see the snow. The guards must stand here all night.”','皇帝把手拢进袖中：“朕出来赏雪，守卫却要在这里站一夜。”'),t('แบ่งเสื้อคลุมแล้วเดินตรวจเวรด้วยกัน','Share your cloak and walk the rounds together','共披一衣，一同巡夜'),t('จัดเวรผลัดสั้นและส่งน้ำขิงร้อน','Shorten shifts and send hot ginger tea','缩短轮值，送上姜汤')],
 [t('จดหมายไร้ตราประทับ','An unsealed letter','未封的信'),t('“ถ้าไม่ประทับตรามังกร ข้าจะเขียนถึงเจ้าเหมือนคนธรรมดาได้ไหม” ปลายพู่กันหยุดรอเหนือกระดาษ','“Without the dragon seal, may I write to you as an ordinary man?” His brush hovers over the paper.','“不用龙印，朕能像平常人一样给你写信吗？”笔尖停在纸上。'),t('เขียนชื่อตัวเองคู่กับพระนาม','Sign your name beside his','并肩写下两人的名字'),t('ชวนเขียนจดหมายขอบคุณครูหลวง','Write a letter of thanks to your tutor together','一起写信答谢太傅')]]
}
function meet61(){
 if(page!==9)return
 const day=today(),t=tr48
 if(s.date61?.day!==day){
  const previous=s.date61?.id
  const pool=tales61().map((_,i)=>i).filter(id=>id!==previous)
  s.date61={day,id:pool[Math.floor(Math.random()*pool.length)],reply:0}
  storeSlot()
 }
 const d=s.date61,a=tales61()[d.id]
 dlg.close()
 pop(a[0],a[1],'<section class="scene61">'+(d.reply?'<p>✓ '+a[d.reply+1]+'<br>'+t('พบกันใหม่วันถัดไปในเกม','Return next game day','游戏次日再会')+'</p>':'<small>'+t('วันละครั้งในเกม · ใช้เวลา 1 ช่วง','Once per game day · One period','每天一次 · 一个时段')+'</small>'+btn(a[2]+'<small>♥ +'+Math.min(4,100-s.love.h)+' · '+t('โปรดปราน +2','Favor +2','恩宠 +2')+'</small>','reply61('+day+',1)')+btn(a[3]+'<small>'+t('สงบ +3 · บารมี +2','Order +3 · Authority +2','治安 +3 · 威望 +2')+'</small>','reply61('+day+',2)'))+'</section>')
}
function reply61(day,i){
 const d=s.date61
 if(page!==9||day!==today()||d?.day!==day||d.reply||![1,2].includes(i))return
 d.reply=i;week61(true).meet++
 if(i===1){s.love.h=Math.min(100,s.love.h+4);s.love.f+=2}
 else{s.o+=3;s.r+=2}
 invite73(day);advance('love');dlg.close();draw();signalFX('jade','rose')
 pop(tales61()[d.id][0],tales61()[d.id][1+i]+'<br>'+tr48('คำเชิญสัปดาห์นี้ ','Invitations this week ','本周邀约 ')+week61().meet,link73()+btn(tr48('หลังม่านหยก','Secret talk','玉帘之后'),'secret61()'))
}
function secret61(){
 if(page!==9)return
 const w=week61(),t=tr48,title=t('หลังม่านหยก','Behind the jade curtain','玉帘之后')
 dlg.close()
 if(!w.meet||!w.court)return pop(title,t('ทำทั้งสองอย่างในสัปดาห์เดียวกัน','Complete both this week','本周完成以下两项'),guide62(true))
 const lines=t(['ไทเฮา “เจ้าจะยกกุญแจคลังให้นางจริงหรือ?”','จักรพรรดิ “ข้าอยากให้นางเลือกเองว่าจะถือกุญแจหรือเก็บตราประทับ”','รับกุญแจดูแลคลัง','ถือตราร่วมกับไทเฮา'],['Dowager “Will you really give her the treasury key?”','Emperor “Let her choose between the key and the seal.”','Guard the treasury','Share the seal'],['太后：“真要把库房钥匙交给她？”','皇帝：“请她自己选钥匙或印章。”','掌管库房','与太后共掌印章'])
 pop(title,lines[0]+'<br><br>'+lines[1],w.secret?'<p>✓ '+lines[1+w.secret]+'</p>'+letterLink63():btn(lines[2]+' · '+t('ทอง +15','Gold +15','黄金 +15'),'seal61('+w.key+',1)')+btn(lines[3]+' · '+t('ไว้วางใจ +','Trust +','信任 +')+Math.min(6,100-state58().trust),'seal61('+w.key+',2)'))
}
function seal61(key,i){
 const w=week61()
 if(page!==9||key!==w.key||!w.court||!w.meet||w.secret||![1,2].includes(i))return
 w.secret=i
 ;(s.letters63??=[]).push([key,today(),i])
 if(i===1)s.g+=15
 else{const d=s.court58=state58();d.trust=Math.min(100,d.trust+6);state59().best=Math.max(state59().best||0,d.trust)}
 draw();secret61()
}
function guide62(dialog){
 const w=week61(),t=tr48,day=today()
 const steps=[[w.meet,s.date61?.day===day&&s.date61.reply,25],[w.court,state58().last>=day,26]]
 const names=tasks61(),n=steps.filter(a=>a[0]).length
 let h='<section class="guide62"><b>❖ '+names[2][0]+' · '+n+'/2</b>'
 for(const [done,wait,id] of steps){
  const name=names[id-25][6]
  h+=done?'<span>✓ '+name+'</span>':wait?'<small>'+name+' · '+t('รอวันถัดไปในเกม','Next game day','游戏次日')+'</small>':btn(name+' ›','open61('+id+')')
 }
 if(n===2)h+=w.secret?'<span>✓ '+names[2][6]+'</span>':btn(names[2][6]+' ›','open61(27)')
 if(!dialog)h+=letterLink63()
 if(dialog)h+=btn(t('ดูภารกิจสัปดาห์','Weekly quests','每周任务'),'dlg.close();show53(6)')
 else h+='<small>'+t('รับรางวัลแล้ว ','Rewards claimed ','已领奖 ')+w.paid.length+'/3'+(w.paid.length===3?' · ✓ +30':'')+'</small>'
 return h+'</section>'
}
function letter63(){
 if(!s.letters63&&!s.last63&&week61().secret)s.letters63=[[week61().key,Math.max(1,today()-1),week61().secret]]
 return content64(s.letters63?.[0]||s.last63)
}
function content64(a,t=tr48){
 if(!a)return null
 const [key,day,route,choice]=a
 const data=route===1?
 [t('กุญแจยุ้งหลวง','The granary key','粮仓之钥'),
 t('ฝนซัดสะพานขาด ข้าวหลวงจะไปถึงหมู่บ้านช้าไปสามวัน นายคลังยื่นบัญชีให้ท่าน “กุญแจอยู่ในมือพระองค์แล้ว จะให้เปิดยุ้งใดก่อน?”','Floods have cut the bridge. Grain will arrive three days late. The keeper asks, “You hold the key. Which store shall we open?”','洪水冲断了桥，粮车要晚三天。库官问：“钥匙在您手中，先开哪座仓？”'),
 t('เปิดยุ้งริมน้ำแจกข้าว','Distribute grain by the river','开河仓赈济'),
 t('ขายผ้าไหมสำรองเพื่อจ้างเรือ','Sell spare silk to hire boats','卖绢雇船'),
 t('ชาวบ้านส่งข้าวต้มถ้วยแรกให้คนซ่อมสะพาน','The villagers share the first bowl with the bridge crew.','村民把第一碗粥送给修桥的工人。'),
 t('เรือข้าวเทียบท่าก่อนค่ำ เงินที่เหลือกลับเข้าคลัง','The boats dock by dusk. The surplus returns to the treasury.','粮船在日落前靠岸，余款归库。')]:
 [t('ตราคู่บนฎีกา','Two seals, one petition','一折双印'),
 t('ไทเฮาวางฎีกาขอยกเว้นเวรให้นางกำนัลที่ต้องดูแลมารดา “ข้าประทับตราแล้ว อีกดวงเป็นของเจ้า”','The Dowager has signed a request for leave to care for a sick mother. “The second seal is yours.”','宫女请假照顾病母。太后说：“哀家已落印，第二枚由你来盖。”'),
 t('อนุญาตและจัดคนแทน','Grant leave and find cover','准假并安排替班'),
 t('ตั้งเวรสำรองให้ทุกตำหนัก','Create a palace relief roster','为各宫设立替班名册'),
 t('ไทเฮาฝากยาห่อเล็กให้นางนำกลับบ้านด้วย','The Dowager sends a packet of medicine home with her.','太后托她带一包药回家。'),
 t('ถึงเช้าวันใหม่ ทุกตำหนักส่งรายชื่ออาสามาครบ','By dawn every residence has sent volunteers.','天亮时各宫已送来志愿者名册。')]
 const rewards=[t('สงบ +5','Order +5','安定 +5'),route===1?t('ทอง +20','Gold +20','黄金 +20'):t('บารมี +5','Prestige +5','威望 +5')]
 return {key,day,route,choice,data,rewards}
}
function letterLink63(){
 const m=letter63(),t=tr48
 if(!m)return ''
 const label=m.choice?t('อ่านผลอีกครั้ง','Read again','重读'):today()<=m.day?t('เปิดได้วันที่ ','Opens on game day ','游戏日 ')+(m.day+1):t('เปิดจดหมาย','Open letter','拆信')
 return '<section class="scene61">'+btn('✉ '+m.data[0]+' · '+label,'read63()',!m.choice&&today()<=m.day)+bookButton64()+'</section>'
}
function read63(){
 const m=letter63()
 if(!m||(!m.choice&&today()<=m.day))return
 dlg.close()
 const {data:a,choice:i,rewards:r}=m
 pop(a[0],a[1],'<section class="scene61">'+(i?'<p>✓ '+a[i+1]+' · '+r[i-1]+'<br>'+a[i+3]+'</p>'+bookButton64():[1,2].map(j=>btn(a[j+1]+' · '+r[j-1],'answer63('+m.key+','+j+')')).join(''))+'</section>')
}
function answer63(key,i){
 const m=letter63()
 if(!m||m.choice||m.key!==key||today()<=m.day||![1,2].includes(i))return
 if(s.last63)(s.prior64??=[]).unshift(s.last63)
 s.last63=[...s.letters63.shift(),i]
 if(i===1)s.o+=5
 else if(m.route===1)s.g+=20
 else s.r+=5
 dlg.close();draw();signalFX('jade','gold')
 pop(m.data[0],m.data[i+3]+'<br>'+m.rewards[i-1],letterLink63())
}
function past64(){
 return s.last63?[s.last63,...(s.prior64||[])]:[]
}
function bookButton64(){
 return btn('❖ '+tr48('สมุดจดหมาย','Letter journal','书信簿')+' · '+past64().length,'search66(0)')
}
let query66=''
function search66(f,value=''){
 query66=value.trim().slice(0,100)
 book64(0,f)
}
function norm66(value){
 return value.normalize('NFKC').toLowerCase().replace(/\s+/gu,' ')
}
function match66(a,words){
 const fields=[String(a[1])]
 for(let lang=0;lang<3;lang++){
  const {data:d,choice:c,rewards:r}=content64(a,(...v)=>v[lang])
  fields.push(d[0],d[1],d[c+1],d[c+3],r[c-1])
 }
 const text=norm66(fields.join(' '))
 return words.every(w=>text.includes(w))
}
function list65(f){
 const words=norm66(query66).split(' ')
 return past64().filter(a=>(!f||(f===3?a[4]===1:a[2]===f))&&(!query66||match66(a,words)))
}
function book64(n=0,f=0){
 const t=tr48,rows=list65(f),pending=f||query66?[]:s.letters63||[],pages=Math.max(1,Math.ceil(rows.length/4))
 n=Math.max(0,Math.min(n,pages-1))
 let h='<section class="scene61 mail64">'
 const suffix=f?','+f:''
 const labels=t(['ทั้งหมด','กุญแจ','ตราคู่','★ โปรด'],['All','Key','Seals','★ Saved'],['全部','钥匙','双印','★ 收藏'])
 h+='<div class="filter65">'+labels.map((l,k)=>'<button aria-pressed="'+(k===f)+'" onclick="book64(0,'+k+')">'+l+'</button>').join('')+'</div>'
 const hint=t('ค้นจดหมายที่ตอบแล้ว','Search answered letters','搜索已回复信件')
 h+='<form class="find66" role="search" onsubmit="event.preventDefault();search66('+f+',this.elements.term.value)"><input type="search" name="term" maxlength="100" autocomplete="off" placeholder="'+hint+'" aria-label="'+hint+'"><button type="submit">'+t('ค้นหา','Search','搜索')+'</button>'+(query66?'<button type="button" onclick="search66('+f+')">'+t('ล้าง','Clear','清除')+'</button>':'')+'</form>'
 if(!rows.length&&query66)h+='<small role="status">'+t('ไม่พบจดหมาย ลองเปลี่ยนคำค้นหรือหมวด','No matches. Try another term or category.','未找到信件，请更换关键词或分类。')+'</small>'
 else if(!rows.length&&f)h+='<small>'+ (f===3?t('เปิดจดหมายที่ตอบแล้ว เลือก ☆ คั่นหน้า','Open an answered letter and tap ☆ Bookmark','打开已回复的信，点击 ☆ 收藏'):t('ยังไม่มีจดหมายที่ตอบแล้วในหมวดนี้','No replies in this category yet','此分类暂无已回复信件'))+'</small>'
 if(pending.length){
  h+='<b>'+t('รอตอบ','Pending','待回复')+' · '+pending.length+'</b>'
  pending.forEach((a,j)=>{
   const m=content64(a),wait=today()<=m.day
   h+=btn(m.data[0]+'<small>'+(wait?t('เปิดวันที่ ','Opens on day ','第 ')+(m.day+1):j?t('ตอบฉบับก่อนหน้าก่อน','Reply to the first letter first','请按顺序回复'):t('เปิดจดหมาย ›','Open ›','打开 ›'))+'</small>','read63()',wait||j>0)
  })
 }
 h+='<b>'+t('ตอบแล้ว','Answered','已回复')+' · '+rows.length+'</b>'
 rows.slice(n*4,n*4+4).forEach((a,j)=>{
  const m=content64(a)
  h+=btn((a[4]?'★ ':'')+t('วันที่ ','Day ','第 ')+m.day+' · '+m.data[0]+'<small>'+m.data[m.choice+1]+' · '+m.rewards[m.choice-1]+'</small>','review64('+(n*4+j)+suffix+')')
 })
 if(pages>1)h+='<div class="turn64">'+btn('‹ '+t('ก่อนหน้า','Back','上一页'),'book64('+(n-1)+suffix+')',!n)+'<span>'+(n+1)+'/'+pages+'</span>'+btn(t('ถัดไป','Next','下一页')+' ›','book64('+(n+1)+suffix+')',n+1>=pages)+'</div>'
 dlg.close()
 pop(t('สมุดจดหมาย','Letter journal','书信簿'),t('ค้นจากชื่อเรื่อง คำตอบ ผลลัพธ์ หรือรางวัล','Search by title, reply, outcome or reward','按标题、回复、结果或奖励搜索'),h+'</section>')
 const input=dlg.querySelector?.('.find66 input')
 if(input)input.value=query66
}
function review64(i,f=0,entry=list65(f)[i]){
 const m=content64(entry)
 if(!m?.choice)return
 const {data:a,choice:c,rewards:r}=m
 const pos=past64().indexOf(entry)
 const label=entry[4]?tr48('★ ถอนที่คั่น','★ Remove bookmark','★ 取消收藏'):tr48('☆ คั่นหน้า','☆ Bookmark','☆ 收藏')
 dlg.close()
 pop(a[0],a[1],'<section class="scene61"><p>✓ '+a[c+1]+' · '+r[c-1]+'</p><p>'+a[c+3]+'</p>'+btn(label,'star65('+pos+','+i+','+f+')')+btn(tr48('กลับสมุดจดหมาย','Back to journal','返回书信簿'),'book64('+Math.floor(i/4)+(f?','+f:'')+')')+'</section>')
}
function star65(pos,i,f){
 const entry=past64()[pos]
 if(!entry)return
 if(entry[4])entry.pop()
 else entry.push(1)
 storeSlot()
 review64(i,f,entry)
}
