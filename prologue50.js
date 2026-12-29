function prologue50(i=0,slotIndex=-1){
 const newGame=slotIndex>=0
 const parts=[
 [tr48('คืนก่อนวันเปิดคลัง','The night before the audit','查库前夜'),
 tr48('ท่านคือฮองเฮา คืนนี้ท่านเก็บตราหงส์เข้ากล่องแล้วลงกลอนด้วยมือตนเอง ก่อนรุ่งสาง เสียงเคาะประตูตำหนักก็ดังขึ้น','You are the Empress. Tonight you locked the Phoenix Seal away yourself. Before dawn, a knock breaks the silence.','你是皇后。入夜时，你亲手将凤印锁入匣中。天还未亮，殿门便被敲响。')],
 [tr48('คำเตือนจากชิง','Qing’s warning','小青报信'),
 tr48('“พระนางเพคะ เงินบรรณาการหายไปสามหีบ” ชิงกระซิบ “บนใบเบิกมีตราหงส์ของพระองค์ แต่กล่องตรายังล็อกอยู่เลยเพคะ”','“Your Majesty, three chests of tribute are missing,” Qing whispers. “The warrant bears your seal. Yet the box is still locked.”','“娘娘，三箱贡银不见了。”小青低声道，“领银文书上盖着您的凤印，可印匣还锁着。”')],
 [tr48('เช้าวันไต่สวน','The first hearing','朝堂问案'),
 tr48('พระสนมเหลียนถือสมุดบัญชีรออยู่ต่อหน้าขุนนาง หากเปิดบัญชีตอนนี้ ใครจะเป็นคนแรกที่ถูกกล่าวหา?','Consort Lian stands before the court, ledger in hand. If she opens it now, who will be accused first?','莲妃手持账册，立于百官面前。此刻若翻开账册，谁会最先受到指控？')]]
 const finish=newGame?'nameForm('+slotIndex+',true)':'dlg.close()'
 const next=j=>'prologue50('+j+','+slotIndex+')'
 dlg.innerHTML='<section class="intro50"><div class="panel50 p'+i+'" aria-hidden="true"></div><small>'+tr48('บทนำ','Prologue','序章')+'　◆　'+(i+1)+' / 3</small><h3>'+parts[i][0]+'</h3><p>'+parts[i][1]+'</p>'+
 (i===2?'<p class="tip50">'+(newGame?tr48('ตั้งพระนามและเลือกชุด แล้วอ่านคำถามของเหลียน เลือกคำตอบหนึ่งข้อเพื่อเดินเรื่อง','Choose your name and robe. Read Lian’s question and pick one answer to advance.','取名更衣后，读完莲妃的问题，选择一个回答推进剧情。'):tr48('ดูเป้าหมายในหน้าเนื้อเรื่องได้ทุกฉาก','Open the guide in any story scene.','每幕剧情都可查看目标。'))+'</p>':'')+
 btn(i<2?tr48('ถัดไป ›','Next ›','下一页 ›'):newGame?tr48('ตั้งพระนาม ›','Choose a name ›','取名 ›'):tr48('กลับสู่เกม','Return','返回'),i<2?next(i+1):finish)+
 '<section class="extras">'+(i?btn(tr48('ย้อนกลับ','Back','上一步'),next(i-1)):'')+(i<2?btn(tr48('ข้ามบทนำ','Skip intro','跳过序章'),finish):'')+'</section></section>'
 if(!dlg.open)dlg.showModal()
 dlg.scrollTop=0
 dlg.querySelector?.('button')?.focus({preventScroll:true})
}
function objective50(){
 const goal=s.n<6?tr48('สืบที่มาของตราหงส์','Trace the seal','追查凤印'):s.n===6?tr48('เลือกเส้นทางสืบคดี','Choose a lead','选择线索'):s.n<14?tr48('ตามหาพยานและหลักฐาน','Find witnesses and proof','寻找人证物证'):s.n===14?tr48('ตัดสินใจเรื่องโรงทอ','Decide the weavers’ fate','决定织坊命运'):tr48('เตรียมหลักฐานปิดคดี','Prepare the final case','准备结案')
 return '<span class="goal50">'+btn('◇ '+goal+'　·　'+tr48('ทำอะไรต่อ?','Next steps','下一步')+' ›','steps50()')+'</span>'
}
function steps50(){
 const risk=s.p.used!==s.n&&danger()>=55
 const proof=s.e+(s.n>14?(s.fire===1?3:s.fire===2?1:0):0)
 const line=(label,n,max)=>'<div class="meter50">'+label+'　'+n+' / '+max+(n>=max?' ✓':'')+'<progress max="'+max+'" value="'+Math.min(n,max)+'"></progress></div>'
 pop(tr48('ทำอะไรต่อดี?','What next?','下一步')+'　'+(s.n+1)+'/60',
 tr48('อ่านบทสนทนาแล้วเลือกเพียงหนึ่งคำตอบ เกมจะบันทึกผลและเดินไปฉากถัดไป','Read the dialogue and choose one reply. The story advances and saves your decision.','阅读对话，选择一项回答。剧情将推进并保存选择。')+
 '<br><br>'+tr48('ผลพื้นฐานก่อนโบนัสชุดและผลจากแผนลับ','Base effects before robe bonuses and plots','服饰加成与阴谋影响前的基础效果')+
 '<br>① '+tr48('บารมี +7 • ความสงบ −3','Authority +7 • Order −3','威望 +7 • 治安 −3')+
 '<br>② '+tr48('หลักฐาน +1 • ความสงบ +2','Evidence +1 • Order +2','证据 +1 • 治安 +2')+
 '<br>③ '+tr48('ความสัมพันธ์สูงสุด +18 • ความสงบ +5','Bond up to +18 • Order +5','好感最多 +18 • 治安 +5'),
 '<section class="path50">'+tr48('เป้าหมายแนะนำเมื่อจบฉาก 20 เลือกเส้นทางอื่นได้','Suggested targets by scene 20. Other paths are possible.','第20幕结束时的建议目标，也可走其他路线。')+line(tr48('หลักฐานรวม','Total proof','总证据'),proof,8)+line(tr48('ความสงบ','Order','治安'),s.o,60)+'</section>'+
 (risk?btn(tr48('⚠ เปิดแผนลับก่อนตอบ เพื่อลดความเสี่ยง','⚠ Check the plot before replying','⚠ 回答前查看阴谋'),'go(6)'):'')+
 btn(tr48('สมุดบันทึกคดี','Casebook','案件簿'),'case52()')+btn(tr48('แนะนำเมนูทีละจุด','Show me around','菜单导览'),'tour51()')+btn(tr48('กลับไปเลือกคำตอบ','Return to choices','返回选择'),'dlg.close()')+btn(tr48('ดูบทนำอีกครั้ง','Replay intro','重看序章'),'prologue50()'))
}
