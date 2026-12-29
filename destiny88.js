function total88(){return (s.collection88||0).toString(2).split('1').length-1}
function link88(){return btn('❖ '+tr48('ปลายทางฉาก 60','Scene 60 endings','第60幕结局')+' · '+total88()+'/14 ›','shelf88()')}
function titles88(){
 return tr48(['หนึ่งเดียวในพระทัย','รักต้องห้ามในวังหลวง','สละบัลลังก์เพื่อรัก','จักรพรรดินีเหนือแผ่นดิน','ไทเฮาผู้กุมชะตา','หงส์เหนือมังกร'],['One heart','Forbidden love','A throne for love','Empress of the realm','The Dowager’s hand','Phoenix above the dragon'],['一心一人','深宫禁恋','为爱辞位','天下女皇','太后掌局','凤临龙上']).concat(paths89().map(x=>x[0]))
}
function data88(i){
 if(i>=6)return paths89()[i-6].slice(1)
 const t=tr48
 return t([
 ['เก็บจดหมายฉบับสุดท้ายไว้ให้หย่งเฉิน','หย่งเฉินวางพู่กันลงบนฎีกาฉบับสุดท้ายของคืน แล้วดึงเก้าอี้อีกตัวมาชิดโต๊ะ “คราวนี้เจ้าเขียนบ้าง” ท่านเขียนเพียงว่า พรุ่งนี้มาดื่มชาที่เดิม ทุกเช้าหลังจากนั้น ถ้วยชาของพระองค์ก็วางรออยู่ข้างถ้วยของท่าน'],
 ['เก็บคำสัตย์กับซูหลานไว้เป็นความลับ','ซูหลานคืนปิ่นที่ท่านทำหล่นในคืนชิงเสียง ใต้กลีบหยกมีอักษรเล็กจิ๋วว่า คิดถึง ท่านพลิกปิ่นสลักคำเดียวกันไว้ด้านหลัง ต่อหน้าราชสำนักทั้งคู่ยังโต้เถียงกันทุกเช้า แต่ยามดอกเหมยบาน ประตูสวนจะเปิดรอคนสองคน'],
 ['ออกจากวังพร้อมหย่งเฉิน','เมื่อส่งตราให้รัชทายาท หย่งเฉินถามว่าท่านอยากไปไหน ท่านชี้ร้านน้ำชานอกกำแพงที่มองเห็นจากหอสูงมาหลายปี ครั้งแรกที่เจ้าของร้านถามชื่อ ท่านทั้งสองหัวเราะ เพราะไม่มีใครต้องขานพระนามอีกแล้ว'],
 ['รับราชลัญจกรต่อหน้าประชาชน','ประตูวังเปิดตั้งแต่ฟ้ายังไม่สาง ตัวแทนทุกหัวเมืองเข้ามาวางรายชื่อผู้รับรองท่านบนบันไดหยก วันขึ้นครองราชย์ ท่านย้ายโต๊ะรับฎีกาออกไปตั้งหน้าประตู เพื่อให้คนที่เดินทางมาไกลไม่ต้องรอข้างนอกอีก'],
 ['มอบบัลลังก์ให้ทายาทและอยู่เป็นที่ปรึกษา','หลังพิธี @ นำฎีกาฉบับแรกมาถามว่าควรลงตราตรงไหน ท่านเลื่อนถ้วยชาออกแล้วชี้บรรทัดที่ไม่มีใครกล้าอ่าน ฤดูหนาวนั้นเงินซ่อมเขื่อนถึงหมู่บ้านครบทุกเหรียญ ผู้คนจดจำพระนามไทเฮาจากสะพานที่ไม่เคยพังอีกเลย'],
 ['ประกาศพระราชอำนาจเหนือสภา','ท่านเปิดบัญชีลับทีละหน้า เสียงคัดค้านเงียบลงทุกครั้งที่ขานชื่อผู้เบิกเงินทหาร หย่งเฉินวางตรามังกรข้างตราหงส์ นับจากวันนั้น แม้แต่คำสั่งจากท้องพระโรงก็ต้องผ่านโต๊ะทรงอักษรของท่านก่อน']
 ],[
 ['Leave Yongchen one last letter','Yongchen draws a chair beside his desk. “Your turn.” You write just one line. Tea tomorrow, same place. Each morning thereafter his cup waits beside yours.'],
 ['Keep your vow to Sulan secret','Sulan returns your lost pin. Inside the jade petal she carved “I miss you.” You carve the same words on the back. Each morning you still argue in court. When the plums bloom, the garden opens for two.'],
 ['Leave the palace with Yongchen','After yielding the seal to the heir, Yongchen asks where to go. You point to the tea shop you watched for years from the tower. When the owner asks your names, you both laugh. No herald will answer for you now.'],
 ['Accept the seal before the people','Delegates lay their signatures on the jade steps before dawn. On your coronation day you move the petition desk outside the gates, so no traveler has to wait beyond the walls.'],
 ['Advise your heir as Dowager','After the ceremony @ asks where to stamp the first petition. You point to the line no one dared read. Every coin reaches the dam that winter. Villagers remember you by the bridge that never fell again.'],
 ['Claim final authority over the council','You read the missing army payments aloud. One by one the ministers fall silent. Yongchen sets his dragon seal beside your phoenix. Every decree now crosses your desk first.']
 ],[
 ['留信给永辰','永辰拉来椅子：“换你写了。”你只写下明日老地方喝茶。从此每天清晨，他的茶杯都在你的旁边。'],
 ['守住与苏兰的秘密','苏兰归还遗落的玉簪，花瓣内刻着“想你”。你在背面刻下相同的字。朝堂上你们依然争辩，梅花开时花园只为两人开门。'],
 ['与永辰离宫','交印给储君后，你指向塔上望了多年的茶馆。店家问起姓名，你们相视而笑，再也不需要人通报。'],
 ['当众接印','各地代表把联署书放在玉阶上。登基当天，你把接诉桌移到宫门外，让远道而来的人不必再等。'],
 ['成为辅政太后','典礼后，@问第一道奏折在哪里盖印。你指出无人敢读的一行。那年冬天修堤款分文不少，百姓从此记得那座没有再倒的桥。'],
 ['执掌朝议','你逐笔读出失踪的军饷。群臣渐渐沉默。永辰将龙印放在凤印旁，从此所有诏令先经你手。']
 ])[i]
}
function req88(i){
 const t=tr48,l=s.love,[d,p]=tally85(),c=s.lineage.crown
 const heart=n=>[t('ความรัก','Love','真心')+' '+l.h+'/'+n,l.h>=n,9]
 const crown=[t('สถาปนารัชทายาท','Crown an heir','册立储君'),c!=null,15]
 if(i>=12)return final90(i,d,p)
 if(i>=6)return extra89(i,d,p,crown)
 return [
 [heart(80),[t('โปรดปรานเหนือเหมย','Outrank Mei','宠爱超过梅')+' '+l.f+' > '+l.m,l.f>l.m,9]],
 [[t('ชนะซูหลาน','Defeat Sulan','战胜苏兰')+' '+houses67().wins+'/1',houses67().wins>=1,2],[t('ตอบสารพันธมิตร','Resolve the pact letter','处理盟约密函'),!!s.pact70?.result,2]],
 [heart(60),crown],
 [[t('แรงสนับสนุน','Support','支持')+' '+p+'/12',p>=12,0]],
 [crown,[t('จบราชกิจแรก','Finish first royal duty','完成初政'),!!s.lineage.duty74,15]],
 [[t('เอกสาร','Records','文书')+' '+d+'/12',d>=12,0]]
 ][i]
}
function can88(i){return count85()===20&&s.fate88==null&&req88(i).every(x=>x[1])}
function shelf88(){
 const t=tr48
 let h=btn(t('▶ ดูตอนจบที่สะสมไว้','▶ Replay collected endings','▶ 回顾已收集结局'),'replay91()',!(count87()+total88()))+'<section class="shelf80">'
 titles88().forEach((name,i)=>{
 const got=(s.collection88||0)&(1<<i)
 h+=btn('<span class="'+(got||can88(i)?'':'veil87')+'" style="'+frame91(i+6)+'"></span>'+(got?'✓ ':'')+name+'<small>'+(s.fate88===i?t('รัชกาลนี้','This reign','本朝'):can88(i)?t('เลือกได้','Available','可选择'):t('เงื่อนไข','Requirements','条件'))+'</small>','offer88('+i+')')
 })
 dlg.close();pop(tr48('ปลายทางฉาก 60','Scene 60 endings','第60幕结局')+' · '+total88()+'/14',t('เลือกได้หนึ่งครั้งต่อรัชกาลหลังจบฉาก 60 · เล่นกิจกรรมต่อได้','Choose once per reign after scene 60. Activities remain open.','完成第60幕后每朝可选一次，仍可继续活动。'),h+'</section>'+btn(title87(),'gallery87()'))
}
function offer88(i){
 const t=tr48,got=(s.collection88||0)&(1<<i),rows=req88(i)
 let h='<section class="scene61">'
 if(got)h+=btn(t('อ่านย้อนหลัง','Read again','回顾'),'read88('+i+')')
 if(can88(i))h+=btn(t('ยืนยันตอนจบนี้','Confirm this ending','确认结局'),'choose88('+i+')')
 else if(s.fate88==null){
 const miss=rows.find(x=>!x[1])
 if(miss?.[2]===-1)h+=btn(t('ดูตอนจบลับ · ต้องเริ่มรัชกาลถัดไปหลังปลดล็อก','Secret ending · start another reign after unlocking','查看隐藏结局 · 解锁后开启新朝'),'offer88(12)')
 else if(miss&&miss[2])h+=btn(t('ไปทำเงื่อนไข','Go to activity','前往')+' ›','go('+miss[2]+')'+(miss[2]===2?';hall67()':''))
 else if(count85()<20)h+=btn(t('เล่นเนื้อเรื่องต่อ','Continue story','继续剧情'),'go(0)')
 else if(miss)h+='<small>'+t('คะแนนบทนี้ล็อกแล้ว ลองเส้นทางนี้ในรัชกาลถัดไป','Scores locked. Try this path next reign.','分数已锁定，下朝再试。')+'</small>'
 }
 dlg.close();pop(titles88()[i],data88(i)[0]+'<br>'+rows.map(([name,ok])=>(ok?'✓ ':'◇ ')+name).join('<br>')+'<br>'+t('เลือกได้ครั้งเดียวหลังฉาก 60','One choice after scene 60','第60幕后仅选一次'),h+btn(t('กลับ','Back','返回'),'shelf88()')+'</section>')
}
function choose88(i){
 if(!Number.isInteger(i)||i<0||i>13||!can88(i))return
 s.fate88=i;s.collection88=(s.collection88||0)|(1<<i)
 if(i===8)s.heir89=s.lineage.crown
 if(i===4)s.dowager88=s.lineage.crown
 dlg.close();draw();read88(i)
}
function read88(i){
 if(!(s.collection88&(1<<i)))return
 dlg.close();pop(titles88()[i],scene91(i+6)+data88(i)[1].replace('@',prince74((i===8?s.heir89:s.dowager88)??0)),btn(title87(),'shelf88()'))
 controls91()
}
function paths89(){return base89().concat(epilogue90())}
function base89(){return tr48([
 ['สงครามสามตำหนัก','แบ่งตราทัพให้สามตำหนัก','ท่านหักตราทัพเป็นสามส่วน หวังให้ทุกฝ่ายต้องปรึกษากันก่อนเคลื่อนพล รุ่งเช้า ธงสามสีขึ้นเหนือประตูเมือง แต่ละตำหนักหล่อตราส่วนที่ขาดขึ้นใหม่ คืนแรกของสงครามเริ่มด้วยเสียงเคาะประตูห้องหลอมทอง'],
 ['พันธมิตรแห่งวังหลัง','เปิดสภาสตรี','ซูหลานวางกุญแจคลังลงกลางโต๊ะ ท่านวางตราหงส์ข้างกัน เมื่อถึงคราวลงชื่อ นางกำนัลผู้จดรายงานกลับได้ลงชื่อเป็นคนแรก เพราะข้อเสนอให้จ่ายเบี้ยหวัดตรงถึงมือคนครัวเป็นของนาง'],
 ['ทายาทแห่งราชวงศ์','ส่งมอบตราหงส์','ในวันรับตรา @ ขอให้ท่านนั่งฟังคำร้องสุดท้ายของรัชกาล หญิงชราขอให้เลื่อนวันเก็บภาษีไปหลังฤดูเกี่ยวข้าว ท่านยังไม่ทันเอ่ยปาก ตราก็ประทับลงบนคำอนุมัติแล้ว'],
 ['บัลลังก์เปื้อนเลือด','เปิดบัญชีกบฏกลางท้องพระโรง','ท่านอ่านรายชื่อจนถึงบรรทัดสุดท้าย ลายมือของอาจารย์ผู้สอนท่านเขียนอักษรยังคุ้นตา พอสิ้นเสียงกลองประหาร ท่านสั่งเก็บพู่กันของเขาไว้ ทุกปีในวันนั้นราชโองการทุกฉบับเขียนด้วยลายพระหัตถ์ที่เขาสอน'],
 ['ตำหนักเย็น','รับผิดแทนข้าหลวง','ท่านยอมรับว่าตนเป็นผู้เปิดยุ้งหลวง ประตูตำหนักเย็นปิดลงในวันหิมะแรก พอถึงฤดูใบไม้ผลิ มีต้นกล้าข้าววางเรียงนอกกำแพง หนึ่งกระถางจากทุกหมู่บ้านที่ผ่านฤดูหนาวมาได้'],
 ['คืนสุดท้ายของฮองเฮา','คืนตราก่อนฟ้าสาง','ท่านปลดปิ่นทีละชิ้นจนได้ยินเสียงฝนบนกระเบื้อง ซูหลานรออยู่ที่ประตูพร้อมร่มคันเดียว “จะให้ข้าเรียกท่านว่าอะไร” ท่านกระซิบชื่อที่ไม่มีใครในวังเรียกมาสิบปี']
],[
 ['War of Three Palaces','Divide the command seal','You split the seal in three so no house can march alone. At dawn three banners rise. Each house has cast the missing pieces. The war begins with a knock at the foundry door.'],
 ['Alliance of the Inner Court','Open a women’s council','Sulan sets down the treasury key beside your seal. The maid taking minutes signs first. Paying the kitchen hands directly was her idea.'],
 ['Heir to the Dynasty','Pass on the phoenix seal','@ invites you to hear one last petition. An old woman asks to defer tax until harvest. Before you can speak, the new seal approves her plea.'],
 ['Blood on the Throne','Read the list of rebels','The last signature belongs to your writing tutor. When the execution drums fall silent, you keep his brush. Each anniversary you write every decree in the hand he taught you.'],
 ['The Cold Palace','Take the blame','You admit opening the granaries. The doors close at first snow. In spring, rice seedlings line the wall, one pot from every village that survived the winter.'],
 ['Last Night as Empress','Return the seal before dawn','You remove your pins until you can hear rain on tile. Sulan waits with one umbrella. “What shall I call you?” You whisper a name unheard here for ten years.']
],[
 ['三宫之战','三分兵符','为使三宫共同决策，你将兵符一分为三。天亮时三面战旗升起，各宫都铸齐了缺失的部分。战火始于铸坊的敲门声。'],
 ['后宫同盟','开设女子议事堂','苏兰把库房钥匙放在凤印旁。记录议事的宫女第一个署名，直接给厨工发月钱正是她的提议。'],
 ['皇朝继承人','传下凤印','@请你听最后一份奏请。老妇请求秋收后再纳税。你尚未开口，新印已准。'],
 ['血染皇座','宣读逆党名册','最后一行是恩师的笔迹。行刑鼓停后，你留下他的笔。每逢此日，你都用他教的字体亲书诏令。'],
 ['冷宫','替宫人领罪','你承认开仓放粮。初雪时宫门紧闭。春日墙外摆满秧苗，每盆来自一个熬过寒冬的村庄。'],
 ['皇后的最后一夜','黎明前归还凤印','卸下最后一支簪，你听见雨落屋瓦。苏兰撑伞问：“以后怎么称呼你？”你说出十年无人唤过的名字。']
])}
function extra89(i,d,p,crown){
 const record=n=>[tr48('เอกสาร','Records','文书')+' '+d+'/'+n,d>=n,0]
 const support=n=>[tr48('แรงสนับสนุน','Support','支持')+' '+p+'/'+n,p>=n,0]
 return [[record(12),support(12)],[support(16)],[crown,record(6),support(6)],[record(18)],[support(20)],[record(8),support(8)]][i-6]
}
function final90(i,d,p){
 const t=tr48,a=s.arc85?.log||[]
 const mark=j=>a[j]==null?'…':t(['เอกสาร','แรงสนับสนุน'],['Records','Support'],['文书','支持'])[a[j]]
 if(i===12)return [[t('ฉาก 45 และ 55 เลือกคนละแนวทาง','Take opposite paths in scenes 45 and 55','第45、55幕选择不同路线')+' · 45 '+mark(4)+' / 55 '+mark(14),a.length>=15&&a[4]!==a[14],0]]
 return [[t('เก็บตอนจบลับในช่องนี้ก่อน','Collect the secret ending in this slot','在本存档收集隐藏结局'),!!(s.collection88&4096),-1],
 [t('เอกสารและแรงสนับสนุนอย่างละ 12','Earn 12 Records and 12 Support','文书与支持各12分')+' · '+d+' / '+p,d===12&&p===12,0]]
}
function epilogue90(){return tr48([
 ['หงส์ไร้พันธนาการ','ตอนจบลับ · ส่งคืนกุญแจประตูทิศตะวันตก','ท่านแนบฎีกาสองฉบับเข้าด้วยกัน ฉบับหนึ่งมีตราประทับ อีกฉบับมีเพียงรอยนิ้วมือของคนแจวเรือ เมื่อนำกระดาษส่องกับโคมไฟ ลำน้ำสองครึ่งก็เชื่อมเป็นทางออกจากวังพอดี<br><br>“จะให้ข้าตามไปส่งถึงไหน” ซูหลานถาม ท่านวางกุญแจลงบนฝ่ามือนาง “ถึงตรงนี้ก็พอ”<br><br>เช้าวันถัดมา คนแจวเรือจ้างท่านเขียนจดหมายถึงลูกสาว ค่าแรงวันแรกของท่านคือส้มสองผล'],
 ['ตำนานหงส์นิรันดร์','ตอนจบแท้จริง · เปิดประตูรับฎีกาจากสองฝั่งน้ำ','เรือลำเดิมกลับมาพร้อมหญิงสาวผู้ถือจดหมายเก่า นางจำลายมือของท่านได้ “คราวนี้ข้าจะเขียนให้พ่ออ่านเอง”<br><br>ท่านให้นางอ่านบัญชีหลวงทีละบรรทัด ชาวบ้านขานยอดข้าวที่รับจริง เมื่อสองยอดตรงกัน ท่านจึงลงตรา ซูหลานยกเก้าอี้ของท่านออกจากหลังม่านมาวางข้างคนแจวเรือ<br><br>อีกหลายปีต่อมา เด็กนักเรียนยังวาดหงส์ไว้ท้ายสมุดบัญชี ปีกหนึ่งคือสิ่งที่วังบันทึก อีกปีกคือสิ่งที่ผู้คนได้รับ']
],[
 ['Phoenix Unbound','Secret ending · Return the west gate key','Hold the sealed petition against the ferryman’s thumbprint in the lantern light. Two halves of a river meet, tracing a way out.<br><br>“How far shall I walk with you?” Sulan asks. You leave the key in her palm. “This far.”<br><br>At dawn the ferryman hires you to write to his daughter. Your first wages are two oranges.'],
 ['The Eternal Phoenix','True ending · Hear both banks of the river','The ferry returns with a young woman carrying an old letter. She knows your handwriting. “This time I will write to Father myself.”<br><br>She reads the palace accounts aloud. Villagers call out the grain they received. Only when the figures agree do you seal the page. Sulan carries your chair out from behind the curtain and sets it beside the ferryman.<br><br>Years later pupils still sketch a phoenix in their ledgers. One wing records what the palace sent, the other what reached the people.']
],[
 ['无羁之凤','隐藏结局 · 归还西门钥匙','灯下，两封奏疏叠在一起。一封盖着官印，一封只有船夫的指印。两段河道相接，竟是一条出宫的路。<br><br>“送你到哪里？”苏兰问。你把钥匙放在她掌心。“就到这里。”<br><br>清晨，船夫雇你给女儿写信。第一份工钱是两颗橘子。'],
 ['永世凤传','真结局 · 聆听两岸民声','旧船载来一位姑娘。她拿着旧信，认出了你的笔迹。“这回我要亲自给爹写信。”<br><br>她逐行念出官账，百姓报出实收的粮数。两数相合，你才盖印。苏兰把你的椅子从帘后搬到船夫身旁。<br><br>多年后，学童仍在账本末页画凤凰。一翼记宫中所发，一翼记百姓所得。']
])}
