const moonTale=[
 ['ซองที่ไร้ตรา','An unsealed letter','หย่งเฉินยื่นจดหมายให้เจ้า “คนเขียนบอกว่าแม่ข้ายังมีชีวิตอยู่ แต่ข้าจำลายมือของนางไม่ได้แล้ว”','Yongchen hands you a letter. “It says my mother is alive. I no longer remember her handwriting.”','จับมือเขาแล้วอ่านด้วยกัน','Take his hand and read together','ตรวจลายน้ำบนกระดาษ','Check the watermark'],
 ['เพลงกล่อมเด็ก','A lullaby','ท้ายจดหมายมีคำว่า “นกกระเรียนกลับรัง” เขาฮัมทำนองเก่าแล้วหยุดตรงคำสุดท้าย','The letter ends with “the crane comes home.” He hums an old tune and falters on the last note.','ขอให้เขาเล่าเรื่องแม่','Ask him about her','ค้นบทเพลงในหอจดหมายเหตุ','Search the archive for the song'],
 ['เงาหลังฉาก','Behind the screen','หญิงชราที่ท่าเรือเรียกพระองค์ด้วยชื่อในวัยเด็ก “หม่อมฉันเป็นแม่นม พระมารดาทรงฝากกล่องนี้ไว้”','At the pier an old woman calls him by his childhood name. “I was your nurse. Your mother left this box.”','ให้ทั้งคู่พูดคุยตามลำพัง','Leave them a moment alone','ถามว่าใครส่งจดหมาย','Ask who sent the letter'],
 ['กุญแจสองดอก','Two keys','ในกล่องมีบัญชีรายชื่อครอบครัวที่เคยถูกเนรเทศ และปิ่นปักผมหักครึ่ง พระองค์หยิบอีกครึ่งจากอกเสื้อ','Inside lie a register of exiled families and half a hairpin. He draws the matching half from his robe.','ประกบปิ่นแล้วคืนให้เขา','Rejoin the hairpin for him','เทียบรายชื่อกับทะเบียนหลวง','Cross-check the register'],
 ['ก่อนประตูวังเปิด','Before the gates open','แม่นมยอมรับว่าเขียนจดหมายล่อให้พระองค์มาฟังคำร้อง “พระมารดาสิ้นแล้ว แต่คนที่นางสัญญาจะช่วยยังรออยู่”','The nurse admits she wrote the letter to secure a hearing. “Your mother is gone. The people she promised to help are still waiting.”','ขอให้เขารับฟังครอบครัวด้วยกัน','Hear the families together','ยื่นบัญชีต่อสภาขุนนาง','Present the register to the council']
]
const moonEnds=[
 ['สัญญาริมน้ำ','A promise by the river','เขาวางปิ่นลงในมือเจ้า “พรุ่งนี้เรากลับมาที่นี่กันสองคนได้ไหม” ทุกเช้าหลังจากนั้น ทั้งคู่เปิดท่าเรือรับฟังคำร้อง','He places the hairpin in your palm. “Will you come back with me tomorrow?” Each morning you hear petitions together at the pier.'],
 ['ตราประทับยามรุ่ง','The dawn seal','ลายน้ำและทะเบียนยืนยันว่าคำสั่งเนรเทศถูกแก้ไข สภาคืนสิทธิ์ให้ทุกครอบครัว หย่งเฉินมอบตราตรวจฎีกาให้เจ้า','The watermark and records prove the orders were altered. The council restores every family’s rights. Yongchen entrusts you with the seal of petitions.'],
 ['สองลายมือ','Two signatures','เจ้าอ่านรายชื่อทีละคน เขาฟังจนจบแล้วลงนามข้างชื่อเจ้า ราชโองการคืนถิ่นฉบับแรกที่มีสองลายมือถูกส่งออกไปก่อนรุ่งสาง','You read every name. He listens, then signs beside you. Before dawn the first decree of return bearing two signatures leaves the palace.']]
function taleLink(){
 return btn('☾ '+say('จดหมายใต้เงาจันทร์','The Moonlit Letter')+' · '+(s.moon?.path.length||0)+'/5 ›','go(23)')
}
function courtMenu(){
 const pages=[23,9,22,7,16,17,20,21,15,14,11,2]
 const labels=chinese?['月下书信','皇帝','宴会','寝宫','花园','集市','拍卖','家族','储君','十二宫','任务','太后']:say(['บทเงาจันทร์','จักรพรรดิ','งานเลี้ยง','ตำหนัก','สวนส่วนตัว','ตลาดหลวง','โรงประมูล','สงครามตระกูล','รัชทายาท','สิบสองตำหนัก','ภารกิจ','ไทเฮา'],['Moonlit Letter','Emperor','Banquet','Residence','Garden','Market','Auction','Clans','Succession','12 Houses','Quests','Dowager'])
 pop(say('ทางลัดในวัง','Palace directory'),dayText(),'<section class="short40">'+pages.map((p,i)=>btn(goldIcon([6,1,7,3,9,10,11,12,13,15,0,16][i])+labels[i],i===11?'go(2);audience58()':'go('+p+')')).join('')+'</section>')
}
function moonUI(){
 const m=s.moon||{path:[]},n=m.path.length,done=n===5,a=done?moonEnds[m.end]:moonTale[n]
 const echo=n===1?(m.path[0]?say('ลายน้ำเป็นรูปนกกระเรียนคู่','The watermark shows two cranes.'):say('มือของเขาหยุดสั่น','His hand steadies.')):n===3?(m.path[2]?say('แม่นมหลบตาเมื่อเห็นซอง','The nurse turns away from the envelope.'):say('เขาเรียกนางว่าแม่เฒ่าเหมือนเมื่อก่อน','He calls her Granny as he once did.')):''
 return '<section class="moon40"><section class="moonArt" style="background-position:center '+([1,3].includes(n)||m.end===1?100:0)+'%"></section><h3>☾ '+say('จดหมายใต้เงาจันทร์','The Moonlit Letter')+' · '+n+'/5</h3><section class="paper40"><b>'+say(...a)+'</b><p>'+echo+' '+say(a[2],a[3])+'</p></section><small>♥ '+s.love.h+'/100　·　'+say('หลักฐานในบท ','Chapter clues ')+m.path.filter(Boolean).length+'</small>'+
 (done?btn(say('อ่านบันทึกการตัดสินใจ','Read your choices'),'moonRecord()'):[0,1].map(k=>btn(say(a[4+k*2],a[5+k*2])+'<small>'+(k?say('เบาะแส +1','Clue +1'):'♥ +4')+'</small>','moonChoice('+n+','+k+')')).join('')+'<small>'+say('ใช้เวลา 1 ช่วงต่อฉาก · เล่นได้ครั้งเดียวต่อเซฟ','One period per scene · Once per save')+'</small>')+btn(say('กลับเนื้อเรื่องหลัก','Main story'),'go(0)')+'</section>'
}
function moonRecord(){
 pop(say('บันทึกใต้จันทร์','Moonlit journal'),s.moon.path.map((k,i)=>{const a=moonTale[i];return (i+1)+' · '+say(a[4+2*k],a[5+2*k])}).join('<br>'))
}
function moonChoice(n,k){
 if(page!==23||n>=5||![0,1].includes(k)||n!==(s.moon?.path.length||0))return
 const m=s.moon??={path:[]}
 m.path.push(k)
 if(!k)s.love.h=Math.min(100,s.love.h+4)
 let reward=''
 if(n===4){
 const proof=m.path.filter(Boolean).length
 m.end=proof<=1?0:proof>=4?1:2
 if(m.end===0){s.love.f+=12;reward=say('ความโปรดปราน +12','Favor +12')}
 if(m.end===1){s.e+=2;s.r+=6;reward=say('หลักฐาน +2 · บารมี +6','Evidence +2 · Prestige +6')}
 if(m.end===2){s.o+=8;s.love.f+=6;reward=say('ความสงบ +8 · ความโปรดปราน +6','Order +8 · Favor +6')}
 }
 advance('moon');draw();scrollTo(0,0);signalFX(k?'scroll':'jade',k?'ink':'rose')
 if(reward)pop(say(...moonEnds[m.end]),reward)
 else if(s.social.date?.t===s.time.tick)pop(say('ถึงเวลานัด','Meeting due'),dayText(),btn(say('เดินทาง','Travel'),'go(3)'))
 else timeNote=''
}
