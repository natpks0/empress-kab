function story83(i){
 const t=tr48
 return [
 t(['ข้าวสารสามเกวียน','เหลียนแกะด้ายแดงออกจากถุงข้าว “ข้าเก็บไว้เผื่อคนงานอด แต่ถ้าบัญชีขาด พ่อข้าจะต้องรับโทษ”','นั่งลงแก้บัญชีกับเหลียน','ให้คนงานร่วมเป็นพยาน','เหลียนเซ็นชื่อจริงลงในสมุดเป็นครั้งแรก แล้วส่งพู่กันให้ท่านลงชื่อข้างกัน','คนงานนำข้าวมาคืนคนละกำมือ เหลียนยอมเปิดยุ้งโดยไม่ต้องซ่อนกุญแจอีก'],['Three carts of rice','Lian unties a red thread. “I hid rice for the workers. If the books fall short, Father pays.”','Balance the books together','Invite the workers to testify','For the first time Lian signs her real name. She passes you the brush.','Each worker returns a handful. Lian no longer hides the key.'],['三车米','莲解开红线：“我为工人留了米。账若不平，父亲就要受罚。”','陪她核账','请工人作证','莲第一次签上真名，递笔请你并署。','工人每人还一把米，莲不再藏钥匙。']),
 t(['ปิ่นที่ต้องคืน','เหมยถอดปิ่นทองก่อนเสียงกลอง “คืนนี้เจ้าของจะมาทวงต่อหน้าทุกคน ข้าจะขึ้นเวทีอย่างไร”','ปักดอกเหมยให้นางด้วยตัวเอง','เชิญทุกคนวางเครื่องทองก่อนขึ้นเวที','นางมองกระจกแล้วหัวเราะ “ดอกไม้ของท่านเบากว่าทองมากนัก”','ค่ำคืนนั้นทั้งวังสวมดอกไม้ ไม่มีใครถามถึงปิ่นที่หายไป'],['The borrowed pin','Mei removes her pin. “Its owner will demand it back on stage tonight. How can I face them?”','Pin a blossom in her hair','Ask everyone to set aside their gold','She laughs at her reflection. “Your blossom weighs less than gold.”','Everyone wears flowers. No one asks about the pin.'],['借来的簪','梅摘下金簪：“主人今晚要当众索回，我还怎么登台？”','亲手为她簪花','请众人卸下金饰','梅对镜笑道：“你的花比金子轻多了。”','满宫戴花，无人再问金簪。']),
 t(['จดหมายจากด่านเหนือ','ชิงวางจดหมายเปื้อนฝน “น้องข้าอยากออกจากกองทหารซูหลาน แต่เขากลัวเพื่อนที่ยังอยู่จะถูกลงโทษ”','ช่วยชิงเขียนคำร้องย้ายกอง','ขอเปิดรับคำร้องจากทหารทุกคน','ชิงอ่านคำว่า “กลับบ้าน” ซ้ำสองรอบ แล้วพับกระดาษแนบอก','ถึงรุ่งเช้ามีคำร้องสิบเจ็ดฉบับ น้องของชิงไม่ได้ยืนอยู่คนเดียวอีกแล้ว'],['Letter from the north','Qing unfolds a rain-stained letter. “My brother wants to leave Sulan’s guard. He fears reprisals against his friends.”','Help Qing write a transfer request','Hear petitions from every soldier','Qing reads “come home” twice and holds the paper to her heart.','Seventeen petitions arrive by dawn. Her brother no longer stands alone.'],['北关来信','清展开被雨打湿的信：“弟弟想离开苏兰的卫队，又怕连累同伴。”','陪清写调令申请','听取全军请愿','清把“回家”读了两遍，将信捂在心口。','天亮时已有十七封请愿书。弟弟不再孤单。'])
 ][i]
}
function records83(){return s.bond83||[0,0,0]}
function count83(){return records83().filter(Boolean).length}
function ready83(i){return !!records83()[i]||s.a[i]>=60||!!s.confide71?.includes(i)}
function name83(i){return tr48(['เหลียน','เหมย','ชิง'],['Lian','Mei','Qing'],['莲','梅','清'])[i]}
function title83(){return tr48('ใต้ชายคาเดียวกัน','Under one roof','同檐之下')}
function link83(){return btn('❀ '+title83()+' · '+count83()+'/3'+([0,1,2].some(i=>ready83(i)&&!records83()[i])?' •':'')+' ›','journal83()')}
function journal83(){
 if(page!==1)return
 const t=tr48
 let h='<section class="scene61">'
 for(let i=0;i<3;i++){
  const mark=records83()[i]?'✓ ':ready83(i)?'✦ ':'◇ '
  h+=btn('<span class="head83" style="'+faceStyle(i)+'"></span>'+mark+name83(i)+' · '+story83(i)[0]+'<small>♥ '+s.a[i]+(ready83(i)?' ›':' / 60')+'</small>','open83('+i+')',!ready83(i))
 }
 h+=btn('❖ '+t('นัดลับยามสาม','Midnight meeting','三更密会')+' · '+count83()+'/3','midnight83()',count83()<3)
 if(count83()<3)h+=btn(t('ไปมอบของขวัญ','Give gifts','赠礼'),'go(4)')
 dlg.close();pop(title83(),t('เปิดเมื่อ ♥ ถึง 60 หรือรู้ความลับจากศึกสามตำหนัก','Reach 60 affection or learn her secret in Three Houses.','好感达60或在三宫争权中得知她的秘密。'),h+'</section>')
}
function open83(i){
 if(page!==1||![0,1,2].includes(i)||!ready83(i))return
 const t=tr48,a=story83(i),c=records83()[i]
 let h='<section class="scene61">'
 if(c)h+='<p>✓ '+a[c+1]+'<br>'+a[c+3]+'</p>'
 else h+='<small>'+t('เลือกครั้งเดียว · ใช้ 1 ช่วงเวลา','Choose once · One period','仅选一次 · 一个时段')+'</small>'+btn(a[2]+'<small>♥ +'+Math.min(10,100-s.a[i])+' · '+t('บารมี +3','Prestige +3','威望 +3')+'</small>','decide83('+i+',1)')+btn(a[3]+'<small>'+t('ริษยา −','Envy −','嫉妒 −')+Math.min(15,s.p.j[i])+' · '+t('ความสงบ +4','Order +4','安定 +4')+'</small>','decide83('+i+',2)')
 if(count83()===3)h+=btn(t('นัดลับยามสาม ›','Midnight meeting ›','三更密会 ›'),'midnight83()')
 dlg.close();pop(a[0],'<span class="head83" style="'+faceStyle(i)+'"></span>'+a[1],h+btn(title83(),'journal83()')+'</section>')
}
function decide83(i,k){
 if(page!==1||![0,1,2].includes(i)||![1,2].includes(k)||!ready83(i)||records83()[i])return
 ;(s.bond83??=[0,0,0])[i]=k
 if(k===1){s.a[i]=Math.min(100,s.a[i]+10);s.r+=3}
 else{s.p.j[i]=Math.max(0,s.p.j[i]-15);s.o+=4}
 advance('bond83');dlg.close();draw();signalFX('jade','rose');open83(i)
}
function midnight83(){
 if(page!==1||count83()!==3)return
 const close=records83().filter(x=>x===1).length>=2,t=tr48
 const scene=close?t('สัญญาใต้ต้นเหมย','The plum oath','梅下之约'):t('ศาลารับฟัง','The open pavilion','听言亭')
 const line=close?t('เหลียนผูกด้ายแดงกับกิ่งเหมย ชิงสอดจดหมายไว้ใต้ปม เหมยยื่นปลายด้ายให้ท่าน “ถ้าวันใดท่านพูดกับคนทั้งวังไม่ได้ จงมาหาพวกเราที่นี่”','Lian ties a red thread to the plum tree. Qing slips a letter under the knot. Mei offers you the loose end. “When the whole court cannot hear you, meet us here.”','莲系上红线，清把信压在结下。梅递来线头：“若满宫无人可诉，就来这里找我们。”'):t('ชิงนำกล่องเปล่ามาวาง เหมยถอดปิ่นเจาะช่องบนฝา เหลียนหย่อนคำร้องใบแรกลงไป “พรุ่งนี้ขอเปิดศาลานี้ให้คนที่ไม่มีใครฟัง”','Qing brings a box. Mei cuts a slot with her pin. Lian slips in the first petition. “Tomorrow let us open this pavilion to those no one hears.”','清搬来木箱，梅用簪子在盖上开口，莲投下第一封信：“明日为无人倾听的人开亭吧。”')
 dlg.close();pop(scene,'<span class="trio83">'+[0,1,2].map(i=>'<span class="head83" style="'+faceStyle(i)+'"></span>').join('')+'</span>'+line,btn(title83(),'journal83()'))
}

function title97(){return tr48('แผนผังสายสัมพันธ์','Court network','宫廷关系图')}
function link97(){return btn('❖ '+title97()+' ›','map97()')}
function role97(i){return ['พันธมิตร','เป็นกลาง','คู่แข่ง'].indexOf(side(i))}
function map97(focus=-1){
 if(page!==1||!Number.isInteger(focus)||focus< -1||focus>5)return
 const t=tr48,c=s.clans
 const role=t(['พันธมิตร','เป็นกลาง','คู่แข่ง'],['Ally','Neutral','Rival'],['盟友','中立','对手'])
 const person=t(names,['Consort Lian','Consort Mei','Consort Qing','Maid Qing','Prince Heng','Minister Zhao'],['莲妃','梅妃','清妃','侍女清','恒王子','赵大臣'])
 const houses=t(nobleHouses.map(h=>h[0]),nobleHouses.map(h=>h[1]),['林氏','月氏','魏氏'])
 const pos=[[25,16],[75,16],[84,50],[16,50],[25,84],[75,84]]
 const line=pos.map(([x,y],i)=>'<line class="tone97'+role97(i)+'" x1="50" y1="50" x2="'+x+'" y2="'+y+'" stroke="currentColor" stroke-width="'+(focus===i?1.4:.7)+'" '+(role97(i)===2?'stroke-dasharray="2 1"':'')+'/>').join('')
 let h='<section class="web97"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">'+line+'</svg><span class="self97"><i style="'+lookStyle(s.profile,s.w)+'"></i>'+t('ฮองเฮา','Empress','皇后')+'</span>'
 pos.forEach(([x,y],i)=>{
 h+='<button class="node97 tone97'+role97(i)+'" style="left:'+x+'%;top:'+y+'%" onclick="map97('+i+')" aria-pressed="'+(focus===i)+'"><i style="'+faceStyle(i)+'"></i><b>'+person[i]+'</b>'+role[role97(i)]+'</button>'
 })
 h+='</section>'
 if(focus>=0){
 const i=focus,a=s.a[i],j=s.p.j[i]
 h+='<section class="detail97"><b>'+person[i]+' · '+houses[group[i]]+' · '+role[role97(i)]+'</b><div>♥ '+a+'/100　'+t('ริษยา','Envy','嫉妒')+' '+j+'/100</div>'
 h+='<small>'+(role97(i)===0?t('รักษาใจอย่างน้อย 60 และริษยาต่ำกว่า 60','Keep ♥ at 60+ and envy below 60','好感保持60以上，嫉妒低于60'):t('สู่พันธมิตร','To ally','结盟还需')+' · '+[a<60?'♥ +'+(60-a):'',j>=60?t('ริษยา','Envy','嫉妒')+' −'+(j-59):''].filter(Boolean).join(' · '))+'</small>'
 const recent=s.history96?.map((r,n)=>r&&(r[i]||r[6+i])?n+1:0).filter(Boolean).pop()
 if(recent){
 const r=s.history96[recent-1],sign=x=>x>0?'+'+x:x
 h+='<small>'+t('เปลี่ยนล่าสุดในฉาก ','Last story change · ','最近变动 · ')+recent+' · ♥ '+sign(r[i])+' · '+t('ริษยา','Envy','嫉妒')+' '+sign(r[6+i])+'</small>'
 }
 h+='<section class="actions97">'+btn(s.v.includes(i)?t('เยี่ยมแล้ว','Visited','已拜访'):t('เยี่ยม · 1 ช่วงเวลา','Visit · 1 period','拜访 · 1时段'),'visit97('+i+')',s.v.includes(i)||a>=100)+btn(t('ไปหน้าของขวัญ','Gifts','赠礼'),'go(4)')+'</section></section>'
 }
 h+='<section class="houses97"><b>'+t('ตระกูล','House','家族')+'</b><b>'+t('สนับสนุน','Support','支持')+'</b><b>'+t('อิทธิพล','Influence','势力')+'</b>'
 for(const x of c?clanRanks(c):[0,1,2]){
 const v=clanSupport(x)
 h+='<span class="'+(group[focus]===x?'focus97':'')+'">'+(c?.id===x?'✦ ':'')+houses[x]+'</span><span><progress max="100" value="'+v+'"></progress> '+v+'</span><span>'+(c?c.points[x]:'—')+'</span>'
 }
 h+='</section><small>'+(c?t('✦ ตระกูลที่เลือก','✦ Your house','✦ 所选家族'):t('เริ่มศึกตระกูลเพื่อดูคะแนนอิทธิพล','Influence appears once clan rivalry begins.','开启家族之争后显示势力。'))+'</small>'+link98()+clanLink()
 dlg.close();pop(title97(),t('แตะภาพเพื่อดูรายละเอียด','Tap a portrait for details','点击头像查看详情'),h)
 dlg.scrollTop=0
}
function visit97(i){
 if(page!==1||!Number.isInteger(i)||i<0||i>5||s.v.includes(i)||s.a[i]>=100)return
 dlg.close();bond(i)
 dlg.insertAdjacentHTML('beforeend',btn(title97(),'map97('+i+')'))
}

function title98(){return tr48('พันธสัญญาใต้ตราหงส์','The Phoenix Pact','凤印之盟')}
function phase98(){return [0,-1,1,-1,2,3][s.pact98?.length||0]}
function link98(){return btn('✦ '+title98()+' · '+phase98()+'/3 ›','court98()')}
function names98(){return tr48(names,['Consort Lian','Consort Mei','Consort Qing','Maid Qing','Prince Heng','Minister Zhao'],['莲妃','梅妃','清妃','侍女清','恒王子','赵大臣'])}
function audit99(){
 return phase98()===1&&!names.some((_,i)=>group[i]!==group[s.pact98[0]]&&role97(i)===2)
}
function candidates98(){
 const p=phase98(),a=s.pact98||[]
 if(p===2)return [a[0]]
 if(p===3)return []
 if(audit99())return names.map((_,i)=>i).filter(i=>group[i]!==group[a[0]])
 return names.map((_,i)=>i).filter(i=>p?role97(i)===2&&group[i]!==group[a[0]]:role97(i)===0)
}
function lines98(){
 const lines=tr48([
 ['คำสัตย์ในหออักษร','@ นำบัญชีเบี้ยหวัดที่ถูกหักมาวางตรงหน้า “หากข้าลงชื่อเป็นพยาน พระองค์จะทรงปกป้องข้าอย่างไร”','ประกาศรับเป็นพันธมิตร','เก็บชื่อพยานไว้ใต้ตราหงส์','ชื่อของ @ ปรากฏข้างตราหงส์','@ ใช้นามแฝงในบัญชีลับ'],
 ['รอยพับบนสำเนา','% ส่งสำเนาบัญชีให้ฝ่ายตรงข้าม รอยพับบนกระดาษตรงกับฉบับที่ฝากไว้กับคนเฝ้าคลัง','เปิดโปงผู้ทรยศต่อสภา','ให้โอกาสนำสำเนากลับคืน','% ถูกถอดจากเวรเฝ้าคลัง','% นำสำเนามาคืนก่อนรุ่งสาง'],
 ['กุญแจคลังหลวง','@ ขอถือกุญแจคลังแต่เพียงผู้เดียว ส่วน % เรียกร้องให้สองตระกูลตรวจบัญชีร่วมกัน ใครจะเป็นผู้ควบคุมเงินเดือนข้าหลวง','มอบกุญแจให้พันธมิตร','แบ่งอำนาจตรวจบัญชี','@ เปิดคลังจ่ายเบี้ยหวัดต่อหน้าสภา แต่ฝ่ายของ % ถอนตัว','@ และ % ต้องลงนามคู่กัน เงินเดือนงวดแรกถึงมือข้าหลวงครบถ้วน']
 ],[
 ['A vow in the archives','@ brings a ledger of missing wages. “If I sign as witness, how will you protect me?”','Declare an alliance','Seal the witness’s name','@ signs beside the phoenix seal.','@ signs under an alias.'],
 ['A telltale crease','% sent a copy to the opposition. Its fold matches the ledger left with the vault guard.','Expose the betrayal','Offer a chance to return the copy','% loses the vault post.','% returns the copy before dawn.'],
 ['Keys to the treasury','@ asks for sole custody of the keys. % demands a joint audit. Who will control palace wages?','Entrust the keys to your ally','Share oversight','@ pays the staff in open court. The faction of % withdraws.','@ and % sign together. Every attendant receives full pay.']
 ],[
 ['书阁盟誓','@呈上被扣俸银的账本。“若我作证，您如何护我？”','公开结盟','密封证人姓名','@在凤印旁签名。','@以化名作证。'],
 ['副本折痕','%把副本送给对手，折痕与库门守卫保管的账本吻合。','当众揭发','准其交回副本','%被撤去守库之职。','%在天亮前交回副本。'],
 ['国库之钥','@请求独掌库钥，%要求两家共查账册。谁来掌管俸银？','交给盟友','两家共管','@当众发饷，%一派退出。','@与%共同签字，所有宫人领足俸银。']
 ])
 if(s.audit99||audit99())lines[1]=tr48(
 ['ตรวจบัญชีร่วมกัน','ไม่มีคู่แข่งต่างตระกูล % พบยอดเงินหายระหว่างตรวจบัญชี จะเก็บหลักฐานไว้ที่ใคร','ส่งหลักฐานให้สภา','ตั้งผู้ตรวจร่วม','% ส่งบัญชีให้สภาตรวจต่อหน้าขุนนาง','% ตรวจบัญชีร่วมกับ @ และพบใบเบิกซ้ำ'],
 ['Joint audit','With no rival house opposing you, % finds a shortfall. Who should hold the evidence?','Send the ledger to council','Appoint a joint auditor','% submits the ledger in open court.','% and @ identify a duplicate payment.'],
 ['联合查账','外族无人敌对，%发现账目亏空。证据交给谁？','交给朝廷','共同查账','%当庭呈交账本。','%与@查出重复支出。'])
 return lines
}
function effects98(p,i,k){
 const a=s.pact98||[],x=p?a[0]:i,y=p===1?i:a[2],t=tr48
 const plans=[
 [[[x,10,0],[-1,4,0]],[[x,4,-15],[-1,0,4]]],
 [[[y,-5,10],[-1,8,0]],[[y,12,-20],[-1,0,3]]],
 [[[x,8,0],[y,0,12],[-1,6,0]],[[x,-4,0],[y,10,-10],[-1,0,7]]]
 ]
 if(p===1&&audit99())plans[1]=[[[y,0,5],[-1,6,0]],[[y,6,-10],[-1,0,3]]]
 const changes=[]
 function add(obj,key,by,name,cap=Infinity){
  const v=Math.min(cap,Math.max(key==="r"?-Infinity:0,obj[key]+by)),d=v-obj[key]
  if(by&&d)changes.push([obj,key,v,name+' '+(d>0?'+':'')+d])
 }
 for(const [j,b,e] of plans[p][k]){
  if(j<0){add(s,'r',b,t('บารมี','Prestige','威望'));add(s,'o',e,t('ความสงบ','Order','治安'))}
  else{add(s.a,j,b,names98()[j]+' ♥',100);add(s.p.j,j,e,names98()[j]+t(' ริษยา',' Envy',' 嫉妒'),100)}
 }
 if(p===2&&s.clans&&s.clans.log.length<6){
  for(const j of k?[x,y]:[x])add(s.clans.points,group[j],k?2:5,houseTitle(group[j])+' ✦')
 }
 return changes
}
function court98(i=-1){
 if(page!==1)return
 const p=phase98(),a=s.pact98||[],t=tr48,list=candidates98(),lines=lines98(),n=names98()
 if(list.length===1)i=list[0]
 const fill=v=>v.replaceAll('@',n[a[0]??i]).replaceAll('%',n[a[2]??i])
 let h='<section class="scene61 pact99"><section class="banner99" style="'+art80('chapter',p)+'"><b>'+[0,1,2].map(j=>j<p?'✓':j===p?'◆':'◇').join('　')+'</b></section>'
 if(p<3){
  h+='<b>'+lines[p][0]+'</b>'
  if(!list.length)h+='<p>'+t(p?'ต้องมีคู่แข่งต่างตระกูลกับพันธมิตร (♥ ต่ำกว่า 30 หรือริษยาอย่างน้อย 60)':'ต้องมีพันธมิตร (♥ อย่างน้อย 60 และริษยาต่ำกว่า 60)',p?'Find a rival from another house (♥ below 30 or envy at least 60).':'Find an ally (♥ at least 60 and envy below 60).',p?'需要异族对手（好感低于30或嫉妒至少60）':'需要盟友（好感至少60且嫉妒低于60）')+'</p>'
  if(list.length>1)h+='<small>'+t(p?(audit99()?'เลือกผู้ตรวจบัญชี':'เลือกคู่แข่ง'):'เลือกพันธมิตร',p?(audit99()?'Choose an auditor':'Choose a rival'):'Choose an ally',p?(audit99()?'选择审计人':'选择对手'):'选择盟友')+'</small><section class="people99">'+list.map(j=>btn('<span class="head83" style="'+faceStyle(j)+'"></span>'+(i===j?'✓ ':'')+n[j]+'<small>♥ '+s.a[j]+' · '+t('ริษยา','Envy','嫉妒')+' '+s.p.j[j]+'</small>','court98('+j+')')).join('')+'</section>'
  if(list.includes(i)){
   h+='<p><span class="head83" style="'+faceStyle(p===2?a[0]:i)+'"></span>'+fill(lines[p][1])+'</p><small>'+t('เลือกครั้งเดียว · 1 ช่วงเวลา','One choice · 1 period','仅选一次 · 一个时段')+'</small>'
   h+=[0,1].map(k=>btn(lines[p][2+k]+'<small>'+effects98(p,i,k).map(z=>z[3]).join(' · ')+'</small>','decide98('+[p,i,k]+')')).join('')
  }
 }
 for(let j=p-1;j>=0;j--)h+='<article class="note98"><b>✓ '+lines[j][0]+' · '+lines[j][2+a[[1,3,4][j]]]+'</b><br>'+fill(lines[j][4+a[[1,3,4][j]]])+'</article>'
 dlg.close();pop(title98()+' · '+p+'/3',t('เหตุการณ์เสริมในรัชกาลนี้','Side story this reign','本朝支线'),h+link97()+'</section>');dlg.scrollTop=0
}
function decide98(p,i,k){
 if(page!==1||phase98()!==p||!candidates98().includes(i)||![0,1].includes(k))return
 for(const [obj,key,value] of effects98(p,i,k))obj[key]=value
 if(p===0)s.pact98=[i,k]
 else if(p===1){if(audit99())s.audit99=1;s.pact98.push(i,k)}
 else s.pact98.push(k)
 dlg.close();advance('pact98');draw();signalFX(p===1?'scroll':'jade',['rose','ink','gold'][p]);court98()
}
