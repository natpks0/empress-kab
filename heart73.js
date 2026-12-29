function invite73(day){
 if(s.heart73&&(!s.heart73.reply||s.heart73.day===day))return
 const l=s.love
 s.heart73={day,scene:s.p.j[1]>=60?2:l.h>=55&&l.f>l.m?1:0,reply:0}
}
function title73(i){
 return tr48(['ชาถ้วยสุดท้าย','เงาจันทร์ในสระ','รอยเท้าคู่ในหิมะ'],['The last cup','Moon on the pond','Tracks in the snow'],['最后一杯茶','池中月','雪中足迹'])[i]
}
function link73(){
 const d=s.heart73,t=tr48
 return '<section class="scene61 heartLink73">'+btn('♥ '+(d?title73(d.scene)+(d.reply?' ✓':' ›'):t('นัดพิเศษ · ตอบคำเชิญก่อน','Special date · Answer an invitation','特别相约 · 先回应邀约')),d?'date73()':'meet61()')+'</section>'
}
function script73(i){
 const t=tr48
 return [
 t(['ใต้ต้นท้อ หย่งเฉินรินชาถ้วยสุดท้ายให้ท่าน เหมยเพิ่งเดินมาถึงพร้อมกล่องขนม','แบ่งถ้วยชากับหย่งเฉิน','เลื่อนถ้วยชาให้เหมย','“ชาหวานขึ้นนะ” พระองค์กระซิบ เหมยวางขนมแล้วกลับไปเงียบ ๆ','เหมยเปิดกล่อง เผยขนมรูปดอกท้อสามชิ้น “ข้าตั้งใจทำมาให้เราทุกคน”'],['Yongchen pours you the last cup beneath the peach tree. Mei arrives with a box of sweets.','Share the cup with Yongchen','Offer Mei the cup','“Sweeter now,” he whispers. Mei leaves the box and slips away.','Mei reveals three peach cakes. “I made one for each of us.”'],['桃树下，永辰倒了最后一杯茶。梅正提着食盒走来。','与永辰共饮','把茶递给梅','“更甜了。”他低语。梅放下食盒，悄然离开。','梅拿出三块桃花糕：“一人一块。”']),
 t(['“คืนนี้ข้าอยากเป็นแค่หย่งเฉิน” พระองค์ยื่นมือให้ท่านลงเรือ เหมยรอส่งโคมอยู่อีกฝั่ง','พายเรือไปด้วยกันสองคน','แวะรับโคมจากเหมย','พระองค์วางพายแล้วจับมือท่านไว้ เรือค่อย ๆ ลอยผ่านเงาจันทร์','เหมยผูกโคมที่หัวเรือ “คืนนี้จะได้หาทางกลับถูก” พระองค์ทรงขอบใจนาง'],['“Tonight, just call me Yongchen.” He offers his hand from the boat. Mei waits across the pond with a lantern.','Row away together','Stop for Mei’s lantern','He puts down the oars and takes your hand as the boat drifts through moonlight.','Mei ties the lantern to the bow. “So you can find your way home.” He thanks her.'],['“今晚只叫我永辰。”他伸手扶你上船，梅在对岸提灯等候。','二人泛舟','去取梅的灯','他放下桨，握住你的手，小舟缓缓漂过月影。','梅将灯系在船头：“别迷路了。”他向她道谢。']),
 t(['เหมยเห็นรอยเท้าสองคู่ใต้ต้นเหมย “พระองค์ทรงลืมนัดกับข้าแล้วหรือ” หย่งเฉินหันมารอคำตอบจากท่าน','ขอเวลาอีกสักครู่','เตือนพระองค์เรื่องนัดของเหมย','หย่งเฉินห่มเสื้อคลุมให้ท่าน เหมยหันหลังกลับก่อนหิมะจะกลบรอยเท้า','“ข้ายังจำได้” พระองค์ตรัส เหมยคลายมือที่กำจดหมายไว้แน่น'],['Mei sees two sets of tracks beneath the plum tree. “Has he forgotten our appointment?” Yongchen looks to you.','Ask for another moment','Remind him of his promise','Yongchen wraps you in his cloak. Mei leaves before the snow covers your tracks.','“I remember,” he says. Mei loosens her grip on the letter.'],['梅看着树下两行脚印：“陛下忘了与我的约定吗？”永辰望向你。','再留片刻','提醒他与梅的约定','永辰给你披上斗篷。积雪还没盖住脚印，梅已离去。','“我记得。”梅终于松开了攥着信的手。'])
 ][i]
}
function effects73(i,k){
 const l=s.love,j=s.p.j[1]
 return k===1?[Math.min(100-l.h,[4,7,5][i]),[5,8,6][i],0,Math.min(100-j,[6,8,12][i])]:[Math.min(100-l.h,2),0,[3,4,5][i],-Math.min(j,[10,12,18][i])]
}
function date73(){
 const d=s.heart73,t=tr48
 if(page!==9||!d)return
 const i=d.scene,a=script73(i),l=s.love
 let h='<section class="scene61"><div class="datepic art73" style="background-position:'+(i+1)%2*100+'% '+Math.floor((i+1)/2)*100+'%"></div><p>'+a[0]+'</p>'
 h+='<div class="guide62">'+t('โปรดปราน · ท่าน ','Favor · You ','宠爱 · 您 ')+l.f+' / '+t('เหมย ','Mei ','梅 ')+l.m+' · '+t('ริษยา ','Envy ','嫉妒 ')+s.p.j[1]+'</div>'
 if(d.reply)h+='<p>✓ '+a[d.reply]+'<br>'+a[d.reply+2]+'</p><small>'+t('ตอบคำเชิญครั้งถัดไปเพื่อเปิดนัดใหม่','Answer another invitation for a new date','下次回应邀约可开启新剧情')+'</small>'
 else{
  h+='<small>'+t('ใช้ 1 ช่วงเวลา','Costs one period','消耗一个时段')+'</small>'
  for(const k of [1,2]){
   const [heart,f,m,j]=effects73(i,k)
   h+=btn(a[k]+'<small>♥ +'+heart+' · '+(f?t('โปรดปราน +','Favor +','宠爱 +')+f:t('เหมย +','Mei +','梅 +')+m)+' · '+t('ริษยา ','Envy ','嫉妒 ')+(j>0?'+':'')+j+'</small>','choose73('+d.day+','+k+')')
  }
 }
 dlg.close();pop(title73(i),'',h+'</section>')
}
function choose73(day,k){
 const d=s.heart73
 if(page!==9||!d||day!==d.day||d.reply||![1,2].includes(k))return
 const [heart,f,m,j]=effects73(d.scene,k)
 d.reply=k;s.love.h+=heart;s.love.f+=f;s.love.m+=m;s.p.j[1]+=j
 advance('date73');dlg.close();draw();signalFX('jade','rose');date73()
}
