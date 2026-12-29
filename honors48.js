const tr48=(th,en,cn)=>chinese?cn:say(th,en)
function langs48(){
 pop('ภาษา · Language · 语言','简体中文 Beta · 部分内容使用英文', ['ไทย','English','简体中文 Beta'].map((x,i)=>btn(x,'set48('+i+')')).join(''))
}
function set48(i){
 chinese=i===2;english=i!==0
 try{localStorage.setItem('empress.lang',['th','en','zh'][i])}catch{}
 dlg.close();draw()
}
const cn48=[
 ['未封的信','永辰递来一封信。“信上说母亲还活着，可我已经认不出她的笔迹了。”','握住他的手，一起读信','查看信纸的水印'],
 ['摇篮曲','信末写着“白鹤归巢”。他哼起旧曲，却在最后一个音停住了。','请他讲讲母亲','去藏书阁查找曲谱'],
 ['屏风后的身影','渡口的老妇人唤出他的小名。“我是您的乳母。您母亲留下了这只匣子。”','让他们独处片刻','追问信是谁寄的'],
 ['两把钥匙','匣中有一本流放名册和半支发簪。他从衣襟里取出了另一半。','拼好发簪还给他','与官府户籍核对'],
 ['宫门开启之前','乳母承认写信是为了让他听见百姓的诉求。“您母亲已不在人世，但她答应帮助的人还在等。”','一起听取百姓的诉求','将名册交给朝廷'],
 ['河畔之约','他将发簪放在你手心。“明天还愿意陪我来吗？”此后每个清晨，你们都在渡口听取民情。'],
 ['晨曦之印','水印与户籍证实流放令遭到篡改。朝廷为所有人平反，永辰把审阅奏章的印信交给了你。'],
 ['两人署名','你念完所有人的名字，他在你身旁签下姓名。天亮前，第一道由两人署名的归乡令送出了宫门。']
]
const dicta48=new Map()
;[...moonTale,...moonEnds].forEach((r,i)=>cn48[i].forEach((x,j)=>dicta48.set(r[j*2+1],x)))
for(const [k,v] of Object.entries({'The Moonlit Letter':'月下书信','Chapter clues ':'本章线索 ','Clue +1':'线索 +1','One period per scene · Once per save':'每幕消耗一个时段 · 每个存档限一次','Main story':'主线故事','Read your choices':'回顾选择','Moonlit journal':'月下手记','The watermark shows two cranes.':'水印是一对白鹤。','His hand steadies.':'他的手不再颤抖。','The nurse turns away from the envelope.':'乳母避开了信封。','He calls her Granny as he once did.':'他像从前那样叫她阿婆。','Favor +12':'宠爱 +12','Evidence +2 · Prestige +6':'证据 +2 · 威望 +6','Order +8 · Favor +6':'治安 +8 · 宠爱 +6','Palace directory':'宫廷导航','Guide':'指南','Audio & motion':'音效与动画','Close':'关闭'}))dicta48.set(k,v)
const rewardGold=[5,6,7,8,9,10,20]
function day48(d=new Date()){return d.getFullYear()*10000+(d.getMonth()+1)*100+d.getDate()}
function honorList(){
 return [
 [tr48('นักสืบตราหงส์','Seal detective','凤印神探'),s.e,5,0],
 [tr48('ผู้รู้ทั่วนคร','City explorer','京城通'),s.m.length,6,3],
 [tr48('ขวัญประชา','People’s champion','民心所向'),s.outside?.fame||0,100,25],
 [tr48('คนโปรดแห่งวัง','Palace favorite','宫中知己'),s.love.visits.length,6,9],
 [tr48('ผู้พิทักษ์จันทรา','Moon guardian','守月人'),s.moon?.path.length||0,5,23],
 [tr48('นายหญิงการค้า','Merchant queen','商道女杰'),s.biz?.total||0,100,27],
 [tr48('นักสะสมหลวง','Royal collector','御藏家'),Object.keys(s.vault?.items||{}).length,9,20],
 [tr48('หงส์เหนือบัลลังก์','Crowned phoenix','凤临天下'),s.n,20,0],...tiers92.map(([target],i)=>[titles92()[i],count87()+total88(),target,0])]
}
function badges48(){
 const list=honorList()
 list.forEach(([,v,t],i)=>{if(v>=t){s.honors??=[];if(!s.honors.includes(i))s.honors.push(i)}})
}
function dailyLink(){
 return btn('❀ '+tr48('เช็กอินและฉายา','Check-in & titles','签到与称号')+(day48()>(s.checkin?.last||0)?' •':' ✓'),'go(29)')
}
function check48(){
 const d=day48()
 if((page!==29&&page!==11)||!hasSave||d<=(s.checkin?.last||0))return
 const c=s.checkin??={last:0,count:0},v=rewardGold[c.count%7]
 c.last=d;c.count++;s.g+=v;draw();signalFX('jade','gold')
 pop(tr48('รับรางวัลแล้ว','Claimed','领取成功'),tr48('ทอง +','Gold +','黄金 +')+v)
}
function title48(i){
 if(page!==29||!s.honors?.includes(i))return
 if(s.badge===i)delete s.badge;else s.badge=i
 draw()
}
function awards48(){
 const c=s.checkin||{last:0,count:0},done=day48()<=c.last,slot48=(c.count-(done?1:0))%7
 return '<section class="route46"><h3>❀ '+tr48('เช็กอิน 7 วัน','Seven-day check-in','七日签到')+'</h3><section class="week48">'+rewardGold.map((g,i)=>'<span class="'+(i===slot48?'focus48':'')+'">'+(i<slot48||i===slot48&&done?'✓':i+1)+'<small>+'+g+'</small></span>').join('')+'</section>'+btn(done?tr48('รับแล้ววันนี้','Collected today','今日已领取'):tr48('รับทองวันนี้','Claim today','今日签到'),'check48()',done)+'<small>'+tr48('ตามวันที่บนอุปกรณ์ · ขาดวันไม่รีเซ็ต · ครบ 7 ครั้งเริ่มรอบใหม่','Device date · Missed days keep progress · Repeats every 7 claims','按设备日期 · 断签保留进度 · 七次后循环')+'</small>'+link92()+'<h3>'+tr48('ฉายา','Titles','称号')+' · '+(s.honors?.length||0)+'/13</h3>'+honorList().map(([name,v,t,p],i)=>{
 let ok=s.honors?.includes(i)
 return '<section class="goal46"><span>'+name+'<small>'+(i>=8?tr48('ตอนจบ','Endings','结局'):tr48(['หลักฐาน','สำรวจ','ชื่อเสียง','เข้าเฝ้า','บทจันทร์','กำไร','สมบัติ','ฉาก'],['Evidence','Places','Renown','Visits','Moon scenes','Profit','Relics','Scenes'],['证据','地点','声望','觐见','月下书信','利润','宝物','剧情'])[i])+' '+(ok?'✓':Math.min(v,t)+'/'+t)+'</small></span>'+btn(ok?s.badge===i?tr48('ถอด','Remove','卸下'):tr48('ใช้','Equip','佩戴'):tr48('ไปทำ','Go','前往'),ok?'title48('+i+')':i>=8?'gallery87()':'go('+p+')')+'</section>'
 }).join('')+btn(tr48('หน้าหลัก','Home','首页'),'go(8)')+'</section>'
}

const tiers92=[[1,20],[5,50],[10,100],[15,150],[20,250]]
function titles92(){
 return tr48(['ผู้เปิดม่าน','อาลักษณ์บุปผา','ผู้ถักทอชะตา','ผู้ครองสิบห้าลิขิต','หงส์เหนือกาลเวลา'],['Curtain Raiser','Blossom Scribe','Fate Weaver','Keeper of Fifteen Fates','Timeless Phoenix'],['启幕者','花间史官','织命人','十五命主','永世凤凰'])
}
function ready92(i){return Number.isInteger(i)&&i>=0&&i<tiers92.length&&count87()+total88()>=tiers92[i][0]&&!(s.paid92&(1<<i))}
function pending92(){return tiers92.filter((_,i)=>ready92(i)).length}
function link92(){
 const n=pending92()
 return btn('✧ '+tr48('รางวัลสะสมตอนจบ','Ending rewards','结局奖励')+(n?' • '+n:'')+' ›','rewards92()')
}
function rewards92(){
 const t=tr48,n=count87()+total88()
 const rows=tiers92.map(([target,gold],i)=>{
  const done=!!(s.paid92&(1<<i)),ok=n>=target
  const label=done?t('รับแล้ว','Claimed','已领取'):ok?t('รับทอง','Claim','领取'):n+'/'+target
  const equip=ok?btn(s.badge===8+i?t('ถอด','Remove','卸下'):t('ใช้ฉายา','Equip','佩戴'),'wear92('+i+')'):''
  return '<article class="award92"><strong>'+(ok?'✦ ':'◇ ')+titles92()[i]+'</strong><small>'+target+t(' ตอนจบ · ',target===1?' ending · ':' endings · ','个结局 · ')+gold+t(' ทอง',' gold','金')+'</small><div>'+btn(label,'claim92('+i+')',!ready92(i))+equip+'</div></article>'
 }).join('')
 dlg.close()
 pop(t('รางวัลสะสมตอนจบ','Ending rewards','结局奖励')+' · '+n+'/20',meter91()+t('นับตอนจบที่ไม่ซ้ำ รับทองได้ครั้งเดียวต่อช่อง ทองใช้ได้ในรัชกาลนี้ ฉายาใช้ได้ทุกรัชกาล','Distinct endings only. Claim once per slot. Gold lasts this reign. Titles carry over.','只计不同结局。每档限领一次，黄金限本朝，称号可继承。'),rows+btn(title87(),'gallery87()'))
 dlg.scrollTop=0
}
function claim92(i){
 if(!hasSave||![0,28,29].includes(page)||!ready92(i))return
 s.paid92=(s.paid92||0)|(1<<i)
 s.g+=tiers92[i][1]
 const y=dlg.scrollTop
 dlg.close();draw();rewards92();dlg.scrollTop=y;signalFX('jade','gold')
}
function wear92(i){
 if(!hasSave||![0,28,29].includes(page)||!Number.isInteger(i)||!tiers92[i]||!s.honors?.includes(8+i))return
 if(s.badge===8+i)delete s.badge
 else s.badge=8+i
 const y=dlg.scrollTop
 dlg.close();draw();rewards92();dlg.scrollTop=y
}
