const seasons=[
 ['เปิดคลังข้าว','Granary Day','ข้าวจากหัวเมืองมาถึงแล้ว จะจัดสรรให้ใคร','The grain convoy has arrived. Where should the rice go?','แจกข้าวแก่ชาวบ้าน','Feed the village','ขายให้พ่อค้า','Sell to merchants'],
 ['ตลาดผ้าไหม','Silk Market','ช่างทอนำผ้าผืนแรกของฤดูมาถวาย','The weavers bring the first silk of the season.','มอบให้โรงหมอ','Donate it to the clinic','ประมูลผ้าไหม','Auction the silk'],
 ['งานโคมบัว','Lotus Lanterns','ชาวเมืองขอให้เปิดสวนในคืนลอยโคม','The city asks to use the garden for lantern night.','เปิดสวนให้ทุกคน','Open the garden to all','ตั้งแผงขายโคม','Sell lanterns'],
 ['วันรับฎีกา','Petition Day','คนเรือสองฝั่งเถียงกันเรื่องค่าผ่านท่า','The ferrymen disagree over the landing fees.','ยกเว้นค่าท่า','Waive the fee','เก็บค่าท่าตามเดิม','Keep the fee'],
 ['เทศกาลน้ำชา','Tea Festival','ใบชาชั้นดีเหลือเพียงหนึ่งหีบ','Only one chest of fine tea remains.','แบ่งให้ทุกตำหนัก','Share it with the court','ขายให้คณะทูต','Sell it to the envoys'],
 ['งานดนตรี','Music Fair','คณะนักดนตรีมาขอใช้ลานหลวง','A troupe asks to perform in the square.','เปิดให้ชมฟรี','Offer a free concert','เก็บค่าเข้าชม','Sell tickets'],
 ['วันคืนสู่เหย้า','Homecoming','เรือหลวงลำสุดท้ายยังมีที่ว่าง','The last royal boat has room to spare.','รับครอบครัวคนงาน','Take workers’ families','รับสินค้าฝากส่ง','Carry paid cargo']
]
function today(){return 1+Math.floor(s.time.tick/4)}
function period(){return s.time.tick%4}
function phaseText(i){return say(['เช้า','บ่าย','เย็น','กลางคืน'],['Morning','Afternoon','Evening','Night'])[i]}
function dayText(){return say('วันที่ ','Day ')+today()+' · '+phaseText(period())}
function notice(d){return seasons[(d-1)%7]}
function bonusHint(){return say(['ออกคำสั่งรับบารมี +2','เดินทางหรือเยี่ยมรับทอง +5','ร่วมงานเลี้ยงรับความสงบ +2','เข้าเฝ้าหรือวางแผนลดริษยา 4'],['Decree • Prestige +2','Travel or visit • Gold +5','Banquet • Order +2','Audience or plot • Envy −4'])[period()]}
let timeNote=''
function advance(kind){
 const t=period()
 let result=''
 if(t===0&&kind==='court'){s.r+=2;result=say('บารมี +2','Prestige +2')}
 if(t===1&&['trip','visit'].includes(kind)){s.g+=5;result=say('ทอง +5','Gold +5')}
 if(t===2&&kind==='feast'){s.o+=2;result=say('ความสงบ +2','Order +2')}
 if(t===3&&['plot','love'].includes(kind)){s.p.j=s.p.j.map(v=>Math.max(0,v-4));result=say('ลดริษยาทุกคน 4','All envy −4')}
 s.time.tick++
 if(s.biz&&period()===0)settleBiz()
 if(s.market&&s.market.day!==today())openMarket()
 const ap=s.social.date
 if(ap&&ap.t<s.time.tick){s.social.last={who:ap.who,ok:false};s.social.date=null}
 timeNote=(result?phaseText(t)+' · '+result+'<br>':'')+'☷ '+dayText()+(ap&&ap.t===s.time.tick?'<br>'+say('ถึงเวลานัด • เดินทาง','Meeting due • Journey'):'')
}
function paintClock(){
 const b=$('#clock')
 if(!b)return
 b.hidden=page===8
 if(b.hidden)return
 b.dataset.phase=period()
 b.innerHTML='<b>'+['☀','☼','☲','☾'][period()]+' '+dayText()+'</b><span>'+'❀ '+festText()+(s.fair?.last===seasonNo()?' ✓':' •')+'</span><b>'+say('ปฏิทิน','Calendar')+' ›</b>'
}
function calendar(day=today()){
 const current=today(),p=period(),d=notice(day),i=english?1:0,done=s.time.done===day,now=day===current
 const tabs=Array.from({length:7},(_,j)=>'<button class="'+(day===current+j?'active':'')+'" onclick="calendar('+(current+j)+')">'+(current+j)+'</button>').join('')
 const action=[2,3,4,9][p]
 const label=say(['ราชกิจ','เสด็จประพาส','ร่วมงานเลี้ยง','เข้าเฝ้าจักรพรรดิ'],['Court','Travel','Attend banquet','Meet the Emperor'])[p]
 dlg.innerHTML='<section class="agenda"><h3>'+dayText()+'</h3>'+festivalLink()+ballLink()+'<section class="week">'+tabs+'</section><section class="hours">'+[0,1,2,3].map(x=>'<span class="'+(x===p?'lit':'')+'">'+phaseText(x)+'</span>').join('')+'</section><p>'+bonusHint()+'</p>'+btn(label,p===2?'go(22)':'go('+action+')')+(p===3?btn(say('แผนลับ','Plots'),'go(6)'):p===1?btn(say('เข้าเยี่ยม','Visit'),'go(1)'):'')+
 '<section class="daycard"><b>'+say('วันที่ ','Day ')+day+' · '+d[i]+'</b><p>'+d[i+2]+'</p>'+
 (done?say('รับรางวัลวันนี้แล้ว','Completed today'):now?btn(d[i+4]+say(' · สงบ +3',' · Order +3'),'daily('+day+',0)')+btn(d[i+6]+say(' · ทอง +10',' · Gold +10'),'daily('+day+',1)'):say('กิจกรรมล่วงหน้า','Upcoming event'))+
 '</section><small>'+say('เลือกกิจกรรมได้วันละครั้ง การตัดสินใจและกิจกรรมใช้เวลา 1 ช่วง เปิดเมนูไม่เสียเวลา','One event per day. Decisions and activities advance one period. Browsing menus takes no time.')+'</small>'+btn(say('ปิด','Close'),'dlg.close()')+'</section>'
 if(!dlg.open)dlg.showModal()
}
function daily(day,choice){
 if(day!==today()||s.time.done===day)return
 s.time.done=day
 if(choice)s.g+=10;else s.o+=3
 dlg.close();advance('event');draw()
 pop(notice(day)[english?1:0],choice?say('ทอง +10','Gold +10'):say('ความสงบ +3','Order +3'))
}
function feast(tick){
 if(period()!==2||tick!==s.time.tick)return
 dlg.close();advance('feast');draw()
 pop(say('งานเลี้ยงยามเย็น','Evening banquet'),say('เสียงพิณดังคลอขณะเหล่าขุนนางยกจอกอวยพร','Soft strings accompany a toast from the council.'))
}
