function prince74(i){return tr48(['องค์ชายเหิง','องค์ชายรุ่ย','องค์ชายอัน'],['Prince Heng','Prince Rui','Prince An'],['恒皇子','睿皇子','安皇子'])[i]}
function careData74(i){
 const t=tr48
 return [
 t(['“เด็กส่งฎีกาอ่านหนังสือไม่ออก ทหารจึงไม่ยอมให้เข้า ข้าควรทำอย่างไร”','นั่งฟังและจดคำร้องด้วยกัน','จัดเวรรับคำร้องหน้าประตู','เหิงวางพู่กันแล้วอ่านทุกคำให้เด็กฟังอีกครั้ง','เช้าวันถัดมา มีโต๊ะรับฎีกาอยู่ข้างประตูทั้งสองฝั่ง'],['“The guards turned away a boy who cannot write his petition. What shall I do?”','Write down his story together','Organize a gate watch','Heng reads every word back to the boy.','By dawn both gates have petition desks.'],['“门卫不让不会写状子的孩子进来，怎么办？”','陪他记录诉求','安排门前轮值','恒逐字念给孩子听。','次日两门都设了接诉台。']),
 t(['“ทหารใหม่กลัวการซ้อมกลางคืน ข้าเองก็กลัว แต่ไม่กล้าบอกใคร”','ลองเดินเส้นทางด้วยกัน','ชวนเขาวางงบซื้อโคม','รุ่ยนำทางกลับโดยไม่ปล่อยมือท่าน','รุ่ยนับโคมอีกครั้ง จนครบทุกหน่วยลาดตระเวน'],['“The recruits fear night drills. So do I. I could never tell them.”','Walk the route together','Budget for lanterns','Rui leads you home without letting go of your hand.','Rui counts enough lanterns for every patrol.'],['“新兵怕夜训，我也怕，却不敢告诉他们。”','陪他走一遍','核算灯笼费用','睿牵着你的手带路回家。','睿数好每队所需的灯笼。']),
 t(['“บัญชีว่าข้าวพอ แต่ชาวบ้านยังหิว ข้าคำนวณผิดตรงไหนหรือ”','ชั่งข้าวจริงเทียบกับบัญชี','พาเขาไปฟังชาวบ้าน','อันพบว่าคนส่งข้าวใช้ถังตวงเล็กกว่าที่กำหนด','อันขีดเส้นใต้ชื่อหมู่บ้านที่ไม่มีทางเกวียนเข้าถึง'],['“The books say there is enough rice. Why are people hungry?”','Weigh the rice together','Listen to the villagers','An discovers the carriers used smaller measures.','An underlines villages beyond the reach of carts.'],['“账上粮食足够，为何百姓还挨饿？”','一起称粮对账','走访村民','安发现运粮人用了小斗。','安标出粮车进不去的村庄。'])
 ][i]
}
function careLink74(){
 const t=tr48,l=s.lineage
 if(l.crown!==null)return btn('✦ '+t('ราชกิจแรกของรัชทายาท','First royal duty','储君初政')+(l.duty74?' ✓':' ›'),'duty74()')
 const count=(l.care74||[]).filter(Boolean).length
 if(l.log.length===6&&!count)return ''
 return btn('♥ '+t('เวลาส่วนตัว','Family time','亲子时光')+' · '+count+'/3 ›','family74()')
}
function family74(){
 if(page!==15)return
 const t=tr48,l=s.lineage,locked=l.log.length>=6
 dlg.close()
 pop(t('เวลาส่วนตัว','Family time','亲子时光'),locked?t('ปิดคะแนนแล้ว','Scores locked','成绩已定'):t('คุยได้องค์ละหนึ่งครั้งก่อนจบบทเรียนที่ 6 ใช้เวลา 1 ช่วงต่อครั้ง ไม่นับเป็นบทเรียน','Once per prince before lesson six ends. Costs one period, no lesson slot.','第六课结束前每人一次，耗一个时段，不占课次。'),'<section class="scene61">'+heirs.map((_,i)=>btn(prince74(i)+(l.care74?.[i]?' ✓':' ›'),'talk74('+i+')',locked&&!l.care74?.[i])).join('')+'</section>')
}
function talk74(i){
 if(page!==15||![0,1,2].includes(i))return
 const t=tr48,l=s.lineage,a=careData74(i),c=l.care74?.[i]
 if(!c&&l.log.length>=6)return
 const skills=t(['ราชศาสตร์','พิชัยสงคราม','การคลัง'],['Statecraft','Strategy','Finance'],['治国','兵法','理财'])
 dlg.close()
 pop(prince74(i),cameo(i)+'<br>'+a[0],'<section class="scene61">'+(c?'<p>'+a[c]+'<br>'+a[c+2]+'</p>':[1,2].map(k=>{
 const j=(i+k-1)%3,points=k===1?4:2,row=l.skills[i],next=row.slice()
 next[j]+=points
 const gain=points+2*(Math.min(...next)-Math.min(...row))
 return btn(a[k]+'<small>'+skills[j]+' +'+points+' · '+t('คะแนนรวม','Score','总分')+' +'+gain+'</small>','care74('+i+','+k+')')
 }).join(''))+btn(t('กลับ','Back','返回'),'family74()')+'</section>')
}
function care74(i,k){
 const l=s.lineage
 if(page!==15||![0,1,2].includes(i)||![1,2].includes(k)||l.log.length>=6||l.crown!==null||l.care74?.[i])return
 ;(l.care74??=[0,0,0])[i]=k
 l.skills[i][(i+k-1)%3]+=k===1?4:2
 advance('study');dlg.close();draw();talk74(i)
}
function duty74(k=0){
 const l=s.lineage,i=l.crown,t=tr48
 if(page!==15||![0,1,2].includes(i)||![0,1,2].includes(k))return
 const a=t(['เหิงขอเปิดรับฎีกาตามหัวเมือง','รุ่ยขอส่งทหารไปซ่อมสะพาน','อันขอเปิดยุ้งสำรองให้หมู่บ้าน'],['Heng proposes provincial hearings.','Rui offers troops to rebuild bridges.','An asks to open village reserves.'],['恒请巡回听诉。','睿请派兵修桥。','安请开仓济民。'])[i]
 const opts=[t('มอบหมายให้ดูแลเอง','Let him lead','交由他主持')+' · '+t(['บารมี +6','ความสงบ +6','ทอง +40'],['Prestige +6','Order +6','Gold +40'],['威望 +6','安定 +6','黄金 +40'])[i],t('ร่วมออกตรวจ · บารมี +3 ความสงบ +3','Visit together · Prestige +3, order +3','一同巡视 · 威望 +3 安定 +3')]
 if(k&&!l.duty74){
  l.duty74=k
  if(k===1)s[['r','o','g'][i]]+=[6,6,40][i]
  else{s.r+=3;s.o+=3}
  dlg.close();draw();signalFX('jade','gold')
 }
 dlg.close();pop(prince74(i),cameo(i)+'<br>'+a,'<section class="scene61">'+(l.duty74?'✓ '+opts[l.duty74-1]:opts.map((x,j)=>btn(x,'duty74('+(j+1)+')')).join(''))+(l.care74?btn(t('ย้อนอ่านเวลาส่วนตัว','Family memories','亲子回忆'),'family74()'):'')+'</section>')
}
