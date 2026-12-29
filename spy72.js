function intel72(round){return s.spy72?.round===round?s.spy72:null}
function can72(e){return e.i===0||(!e.done&&e.i===1&&!active70(e.chapter.round)?.result)}
function spyLink72(e){
 const t=tr48,m=intel72(e.chapter.round)
 if(!m&&!can72(e))return ''
 const label=!m?t('ตรวจข่าวลือ · 5 ทอง','Investigate · 5 gold','查探传闻 · 5金'):!m.plan&&can72(e)?t('เลือกแผนลับ','Choose a plan','选密策'):t('อ่านรายงาน','Read report','查看密报')
 return btn('✉ '+t('สายลับ','Spy','密探')+' · '+label+' ›','report72()')
}
function report72(){
 if(page!==2)return
 const e=event67(),r=e.chapter.round,m=intel72(r),t=tr48
 if(!m&&!can72(e))return
 const rumor=t(['มีคนใช้ตราซูหลานเบิกข้าวยามดึก','คนของซูหลานซ่อนสารในโคมแดง','เรือของซูหลานขนหีบเงินไปท่าน้ำ'],['Someone used Sulan’s seal to draw grain at night.','Sulan’s agents hid a note in a red lantern.','Sulan’s boat took a silver chest to the pier.'],['有人深夜持苏兰印取粮。','苏兰的人把信藏在红灯里。','苏兰的船运银箱到码头。'])[e.chapter.arc]
 let body=rumor,h='<section class="scene61">'
 const names=t(['เตือนพันธมิตร · ภักดี +12','เปิดเผยต่อที่ประชุม · แรงสนับสนุน +8'],['Warn ally · Loyalty +12','Brief council · Support +8'],['提醒盟友 · 忠诚 +12','公开密报 · 支持 +8'])
 if(!m){
  body+='<br>'+t('สืบได้ครั้งเดียวต่อรอบ เลือกแผนก่อนตอบสารซูหลานหรือลงเสียงที่สอง','Once per round. Choose a plan before answering Sulan or casting vote two.','每轮一次，回复苏兰或第二票前选定密策。')
  h+=btn(t('ส่งสายลับ · ทอง −5','Send spy · Gold −5','派密探 · 黄金 −5'),'send72('+r+')',s.g<5)
 }else{
  const truth=t(['บัญชีลับระบุว่าข้าวถูกส่งให้ผู้ลงเสียง','ในโคมมีรายชื่อผู้รับสินบน','พบถุงเงินติดชื่อผู้ลงเสียงในหีบ'],['A ledger links the grain to voters.','The note lists bribed voters.','The silver bags bear voters’ names.'],['账本显示粮食送给投票人。','灯里藏有受贿名单。','银袋写着投票人的名字。'])
  const fake=t(['ตราเป็นของปลอม ข้าวถูกส่งไปโรงทาน','กระดาษในโคมเป็นคำอธิษฐานของเด็ก','ในหีบมีเพียงหินถ่วงเรือ'],['A forged seal. The grain went to a shelter.','The note is a child’s prayer.','The chest holds only ballast stones.'],['印是假的，粮食去了粥棚。','纸上是孩子的心愿。','箱中只有压舱石。'])
  body+='<br><br>'+(m.trueLead?t('ข่าวจริง','Confirmed','属实'):t('ข่าวลวง','False rumor','谣言'))+' · '+(m.trueLead?truth:fake)[e.chapter.arc]
  if(!m.trueLead)names[1]=t('แก้ข่าว · ความสงบ +5','Correct the rumor · Order +5','辟谣 · 安定 +5')
  if(m.plan)h+='<p>✓ '+names[m.plan-1]+'</p>'
  else if(can72(e)){
   const p=active70(r)
   h+=btn(names[0],'plan72('+r+',1)',!p)+btn(names[1],'plan72('+r+',2)')
   if(!p)h+='<small>'+t('ต้องมีพันธมิตรจึงจะเตือนได้','A pact is required to warn an ally.','提醒前须结盟。')+'</small>'
  }else h+='<p>'+t('หมดเวลาเลือกแผน','Decision window closed','已过时限')+'</p>'
 }
 dlg.close();pop(t('รายงานสายลับ','Spy report','密报'),body,h+btn(t('กลับศึกสามตำหนัก','Back to contest','返回三宫'),'hall67()')+'</section>')
}
function send72(r){
 const e=event67()
 if(page!==2||e.chapter.round!==r||!can72(e)||intel72(r)||s.g<5)return
 s.g-=5;s.spy72={round:r,trueLead:Math.random()<0.5,plan:0}
 dlg.close();draw();report72()
}
function plan72(r,k){
 const e=event67(),m=intel72(r)
 if(page!==2||e.chapter.round!==r||!can72(e)||!m||m.plan||![1,2].includes(k)||k===1&&!active70(r))return
 m.plan=k
 if(k===2&&!m.trueLead)s.o+=5
 dlg.close();draw();report72()
}
