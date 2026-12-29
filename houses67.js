function houses67(){return s.houses67||{last:0,votes:[],wins:0,losses:0}}
function title67(){return tr48('ศึกสามตำหนัก','Three houses','三宫争权')}
function link67(){
 const d=houses67(),t=tr48
 return '<section class="link58">'+btn('◆ '+title67()+'<small>'+t('พระสนมซูหลาน','Consort Sulan','苏兰妃')+' · '+(d.last===today()?t('ดูผลวันนี้','Today’s vote','今日结果'):t('ชิงเสียงที่ ','Vote ','争取第 ')+(d.votes.length%3+1)+'/3')+' ›</small>','hall67()')+'</section>'
}
function event67(){
 const d=houses67(),t=tr48,done=d.last===today(),i=done?d.votes.length-1:d.votes.length%3
 const ally=t(['เหลียน','เหมย','ชิง'],['Lian','Mei','Qing'],['莲','梅','清'])[i]
 const scenes=[
 t('ซูหลานเสนอให้เหลียนมอบกุญแจยุ้งฉางแก่ตำหนักบูรพา แลกกับข้าวสำหรับฤดูหนาว','Sulan offers winter grain if Lian hands the granary keys to the Eastern Palace.','苏兰以冬粮为饵，要莲交出粮仓钥匙。'),
 t('ก่อนงานเลี้ยง ซูหลานส่งปิ่นทองให้เหมย พร้อมรายชื่อแขกที่นางต้องการให้นั่งข้างบัลลังก์','Before the feast Sulan sends Mei a gold pin and a list of guests to seat by the throne.','宴前苏兰送梅金簪，附上御座旁的宾客名单。'),
 t('ชิงพบว่าซูหลานสั่งให้ช่างปักเย็บตราตำหนักบูรพาทับตราหลวงบนผ้าแจกทหาร','Qing finds Sulan’s embroiderers covering the imperial seal on soldiers’ cloth with the Eastern crest.','清发现苏兰命绣娘用东宫纹章盖住军衣上的御印。')]
 const power=s.a[i]-s.p.j[i]+5*state58().ranks[i],target=15+i*5
 const moves=[
 [t('ขอแรงพันธมิตร','Call on your ally','请盟友相助'),power>=target,0,4,0],
 [t(['ซื้อข้าวเข้ายุ้ง','จัดงานเลี้ยงกลาง','จ้างช่างปักตราใหม่'],['Buy grain','Host a neutral feast','Restore the seals'],['购粮','另设公宴','重绣御印'])[i],true,15,0,6],
 [t('ยอมให้ซูหลานชนะใจตำหนักนี้','Concede this house to Sulan','让苏兰赢得此宫'),false,0,8,-10]]
 const chapter=chapter69(d,done,i),need=55+i*5
 if(chapter.arc){
  moves[1][0]=chapter.paid
  moves.push([t('ขอไทเฮาออกพระเสาวนีย์','Request a Dowager decree','请太后下旨'),true,0,0,0])
 }
 const pact=active70(chapter.round),bonus=(pact?(pact.result===2?-10:pact.who===i?15:10):0)+(intel72(chapter.round)?.plan===2&&s.spy72.trueLead?8:0)
 moves[0][1]=power+bonus>=target
 return {done,i,ally,bonus,scene:chapter.scene||scenes[i],power,target,moves,chapter,need}
}
function hall67(){
 if(page!==2)return
 const d=houses67(),t=tr48,e=event67(),v=d.votes.length===3&&!e.done?[]:d.votes
 const yes=v.filter(Boolean).length
 const side=k=>k?t('ท่าน','You','您'):t('ซูหลาน','Sulan','苏兰')
 const score=side(1)+' '+yes+'　◆　'+side(0)+' '+(v.length-yes)
 let h='<section class="scene61"><div class="guide62"><b>'+score+'</b>'+track68(v)+'<small>'+t('ครบ 3 วัน ชนะอย่างน้อย 2 เสียง รับ 30 ทองและบารมี 5','Win 2 of 3 votes for 30 gold and 5 prestige','三票得二，获30金及5威望')+'</small><span>'+t('ชนะ / แพ้','Wins / losses','胜 / 负')+'　'+d.wins+' / '+d.losses+'</span></div>'
 h+=pactUI70(e)+spyLink72(e)
 if(e.done){
  h+='<p>'+e.ally+' → '+side(v[e.i])+'</p>'
  if(v.length===3)h+='<b>'+(yes>=2?t('ครองเสียงข้างมาก · ทอง +30 บารมี +5','Majority · Gold +30, prestige +5','胜出 · 黄金 +30 威望 +5'):t('ซูหลานครองเสียงข้างมาก','Sulan holds the majority','苏兰胜出'))+'</b>'
  h+='<p>'+t('กลับมาในวันถัดไปของเกม','Return next game day','游戏次日再来')+'</p>'
 }else if(!pending70(e)){
  h+='<p>'+t('รัก − ริษยา + แต้มยศ','Affection − envy + rank bonus','好感 − 嫉妒 + 位份加成')+(e.bonus?(e.bonus>0?' +'+e.bonus:' '+e.bonus):'')+' = '+(e.power+e.bonus)+' · '+t('ต้องการ ','Need ','需要 ')+e.target+'<br>'+t('ใช้ 1 ช่วงเวลา · วันละ 1 เสียง','One period · One vote per game day','消耗一个时段 · 每日一票')+'</p>'
  e.moves.forEach(([name,win,cost,love,envy],k)=>{
   const trust=k===3?' · '+t('ไว้วางใจ','Trust','信任')+' '+state58().trust+'/'+e.need+' (−5)':''
   h+=btn((e.i===0&&active70(e.chapter.round)?.who===k?'◆ '+t('คำขอ','Request','心愿')+' · ':'')+name+'<small>'+t('เสียงให้ ','Vote for ','投给 ')+side(win)+trust+(cost?' · '+t('ทอง −15','Gold −15','黄金 −15'):'')+(love?' · ♥ +'+love:'')+(envy?' · '+t('ริษยา ','Envy ','嫉妒 ')+(envy>0?'+':'')+envy:'')+'</small>','vote67('+today()+','+k+')',(cost>0&&s.g<cost)||(k===3&&state58().trust<e.need))
  })
 }
 dlg.close();pop(title67()+' · '+e.ally,'<b>'+e.chapter.title+'</b><br>'+e.scene,h+journal68()+'</section>')
}
function vote67(day,k){
 if(page!==2||day!==today()||!Number.isInteger(k))return
 const e=event67()
 if(!e.moves[k]||pending70(e))return
 const [,win,cost,love,envy]=e.moves[k]
 if(e.done||(cost>0&&s.g<cost)||(k===3&&state58().trust<e.need))return
 if(k===3){const court=s.court58=state58();court.trust-=5}
 const pact=active70(e.chapter.round)
 if(e.i===0&&pact){
  pact.first=k
  if(k===pact.who&&!(s.confide71||[]).includes(k))(s.confide71??=[]).push(k)
 }
 const d=s.houses67=houses67()
 if(d.votes.length===3)d.votes=[]
 d.last=day;d.votes.push(Number(win));s.g-=cost
 s.a[e.i]=Math.min(100,s.a[e.i]+love)
 s.p.j[e.i]=Math.max(0,Math.min(100,s.p.j[e.i]+envy))
 if(d.votes.length===3){
  if(d.votes.filter(Boolean).length>=2){d.wins++;s.g+=30;s.r+=5}
  else d.losses++
 }
 advance('houses');dlg.close();draw();signalFX('jade','gold')
 if(day===today())hall67()
 else pop(title67(),e.ally+' → '+(win?tr48('ท่าน','You','您'):tr48('ซูหลาน','Sulan','苏兰'))+(d.votes.length===3?(d.votes.filter(Boolean).length>=2?tr48(' · ทอง +30 บารมี +5',' · Gold +30, prestige +5',' · 黄金 +30 威望 +5'):tr48(' · ซูหลานชนะ',' · Sulan wins',' · 苏兰胜出')):''),link67()+journal68())
}
function tasks68(){
 const t=tr48,d=houses67(),paid=s.paid68||[]
 return [
 [t('ก้าวแรกในศึกสามตำหนัก','First move','三宫初战'),+!!d.last,1,10,2,paid.includes(28),t('ตัดสินใจครั้งแรก','Make your first move','首次决策')],
 [t('ครบสามเสียง','All three votes','三票落定'),d.wins+d.losses,1,15,2,paid.includes(29),t('จบศึกสามตำหนักหนึ่งรอบ','Finish one contest','完成一轮三宫争权')],
 [t('เหนือซูหลาน','Outmaneuver Sulan','胜过苏兰'),d.wins,3,45,2,paid.includes(30),t('ชนะศึกสามตำหนักสะสม','Win three contests','累计获胜三轮')]]
}
function open68(){go(2);hall67()}
function reward68(q){
 if(!q.ready||s.paid68?.includes(q.id))return
 ;(s.paid68??=[]).push(q.id)
 s.g+=q.g
 draw();signalFX('jade','gold')
 pop(q.name,tr48('ทอง +','Gold +','黄金 +')+q.g)
}
function journal68(){
 const t=tr48,ready=tasks68().filter(a=>!a[5]&&a[1]>=a[2]).length
 return btn(ready?t('รับรางวัล','Claim rewards','领取奖励')+' · '+ready+' ›':t('ภารกิจวังหลัง ›','Palace quests ›','后宫任务 ›'),'dlg.close();show53(5)')
}
function track68(v){
 const t=tr48,labels=t(['เหลียน','เหมย','ชิง'],['Lian','Mei','Qing'],['莲','梅','清'])
 return '<div class="votes68">'+labels.map((name,i)=>'<div class="'+(i<v.length?v[i]?'ally68':'rival68':i===v.length?'next68':'')+'">'+name+'<br><strong>'+(i<v.length?v[i]?t('ท่าน','You','您'):t('ซูหลาน','Sulan','苏兰'):i===v.length?t('ถัดไป','Next','下一位'):'—')+'</strong></div>').join('')+'</div>'
}
function chapter69(d,done,i){
 const t=tr48
 const round=d.wins+d.losses+1-Number(done&&d.votes.length===3)
 const arc=(round-1)%3
 const title=t(['ตราแห่งบูรพา','คืนโคมดับ','สายน้ำเปลี่ยนทาง'],['Eastern seal','Lanterns out','Shifting tides'],['东宫印','灯灭之夜','水路之争'])[arc]
 const stories=arc===1?[
  t('ก่อนเปิดงานเทศกาล โคมหน้าตำหนักเหลียนดับทั้งแถว ซูหลานจะให้น้ำมันก็ต่อเมื่อเหลียนยอมแขวนป้ายชื่อผู้บริจาคไว้เหนือประตู','Lian’s lanterns go dark. Sulan offers oil if her name hangs above the gate.','莲宫灯火尽灭，苏兰要在门首挂名才肯送油。'),
  t('เหมยได้บทละครฉบับใหม่ก่อนขึ้นเวทีเพียงครู่เดียว ชื่อผู้จัดงานถูกเปลี่ยนเป็นซูหลาน นักแสดงรอคำสั่งอยู่หลังม่าน','Mei finds Sulan credited as host in the new script. The troupe waits behind the curtain.','开戏前梅发现新戏本把主办人改成了苏兰，戏班正在幕后等候。'),
  t('ชิงถือโคมใบสุดท้ายไว้แน่น ซูหลานสั่งให้ปิดประตูสวนทั้งที่ครอบครัวทหารยังต่อแถวรอเข้าชม','Qing holds the last lantern. Sulan orders the garden gates shut while soldiers’ families still wait outside.','清提着最后一盏灯，苏兰却要关园门，军属还在门外等候。')
 ]:arc===2?[
  t('เรือข้าวของเหลียนติดสันดอน ซูหลานเสนอท่าเรือของตน แลกกับสิทธิ์เก็บค่าผ่านทางตลอดฤดู','Lian’s grain barges run aground. Sulan offers her pier in exchange for a season of tolls.','莲的粮船搁浅，苏兰要收一季过路钱才肯借码头。'),
  t('เหมยคลี่แผนที่คลองสายใหม่ เส้นหมึกแดงพาน้ำผ่านสวนซูหลานก่อนถึงนาข้าวของชาวบ้าน','Mei unfolds the canal plan. The red line waters Sulan’s garden before the rice fields.','梅展开水渠图，红线先过苏兰的花园才到稻田。'),
  t('ชิงรอเรือส่งยาที่ท่าน้ำ ซูหลานเรียกฝีพายไปซ้อมขบวนเสด็จทั้งหมด คนไข้ที่อีกฝั่งรอไม่ได้แล้ว','Qing waits with medicine. Sulan has summoned every oarsman for a rehearsal. Patients across the river cannot wait.','清等船送药，船夫却都被苏兰调去演练，对岸病人等不得了。')
 ]:[]
 const paid=arc===1?t(['ซื้อน้ำมันโคม','พิมพ์บทเดิมแจกคณะละคร','เปิดสวนเพิ่มอีกหนึ่งยาม'],['Buy lamp oil','Reprint the original script','Extend garden hours'],['购灯油','重印原戏本','延长游园时间']):t(['จ้างเรือเล็กขนข้าว','ขุดคลองแยกสู่นา','จ้างเรือประมงส่งยา'],['Hire grain skiffs','Dig a farm channel','Hire a fishing boat'],['雇小船运粮','开渠引水入田','雇渔船送药'])
 return {arc,round,scene:stories[i],paid:paid[i],title:t('รอบ ','Round ','第 ')+round+' · '+title}
}
