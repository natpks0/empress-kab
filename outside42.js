let district=1
const petitions42=[
 ['ตราชั่งเอียง','The crooked scale','แม่ค้าข้าวพบว่าถุงหนึ่งหายไปสองขีด แต่คนเก็บค่าที่ไม่ยอมให้ตรวจตราชั่ง','A rice seller suspects short weights. The collector refuses to let her inspect his scale.','สั่งตรวจทุกแผง','Order a public inspection','ซื้อข้าวแล้วชั่งเทียบ','Weigh a test purchase'],
 ['โคมสุดท้าย','The last lantern','เด็กฝึกงานทำโคมดวงสุดท้ายแตก คืนนี้เขาจะเอาอะไรจ่ายค่าเช่า','An apprentice broke his last lantern. Rent is due tonight.','ว่าจ้างทำโคมหลวง','Commission palace lanterns','ช่วยซ่อมโครงไม้ไผ่','Repair the bamboo frame'],
 ['กังหันหยุดหมุน','The silent wheel','กังหันน้ำค้างอยู่สามวัน ต้นกล้ากำลังแห้ง ชาวนาได้ยินเสียงเหล็กใต้เพลา','The water wheel has stalled. Farmers hear metal scraping beneath the axle.','ส่งช่างหลวงมาซ่อม','Dispatch a royal engineer','ลงไปงัดตะปูที่ติดเพลา','Pry out a jammed nail'],
 ['จดหมายจากปลายนา','A letter from the fields','หญิงชราเขียนหนังสือไม่เป็น ลูกชายที่เฝ้าด่านจึงไม่ได้ข่าวจากบ้านมาหนึ่งปี','An elderly mother cannot write. Her son at the border has heard nothing from home for a year.','เปิดบริการส่งสารหลวง','Open a royal mail route','เขียนตามคำบอกของนาง','Write down her words']
]
function districtName(i){return say(['ตลาดกลางคืน','หมู่บ้านริมน้ำ'],['Night market','River village'])[i]}
function outerLink(){return btn('❀ '+say('ประพาสนอกวัง','Beyond the gates')+' · '+(s.outside?.helped.length||0)+'/4 ›','go(25)')}
function outsideState(){return s.outside??={at:null,plain:false,fame:0,helped:[]}}
function outOpen(i){return i===1?period()<2:period()>=2}
function outUI(){
 const o=s.outside||{at:null,plain:false,fame:0,helped:[]},i=district,t=s.time.tick,mode=+o.plain
 const q=[i*2,i*2+1].find(j=>!o.helped.includes(j)),a=petitions42[q]
 let h='<section class="excursion"><h3>❀ '+say('ประพาสนอกวัง','Beyond the gates')+'</h3><section class="extras">'+[0,1].map(j=>btn((i===j?'◆ ':'')+districtName(j),'district='+j+';draw()')).join('')+'</section><section class="village42" style="background-position:center '+i*100+'%">'+(o.plain?'':'<span class="royal42" style="'+lookStyle(s.profile,s.w)+'"></span>')+'</section>'+
 '<p>'+say('ชื่อเสียงนอกวัง ','Local renown ')+o.fame+' / 100　·　'+say('ช่วยเหลือ ','Helped ')+o.helped.length+'/4</p><progress max="100" value="'+o.fame+'"></progress>'+
 '<small>'+say('ตลาดเปิดเย็น–กลางคืน · หมู่บ้านเปิดเช้า–บ่าย','Market at dusk and night · Village in the morning and afternoon')+'</small>'+
 btn(o.plain?say('ชุดสามัญชน · กลับชุดหลวง','Incognito · Restore robes'):say('ชุดหลวง · ปลอมเป็นสามัญชน','Royal robes · Go incognito'),'togglePlain()')
 if(o.at!==i)h+=btn(say('เดินทาง 1 ช่วง · ถึงตอน','Travel one period · Arrive at ')+phaseText((period()+1)%4),'outerStep('+i+','+t+')')
 else if(!a)h+='<p>✓ '+say('ช่วยเหลือครบแล้วที่นี่','All petitions settled here')+'</p>'
 else if(!outOpen(i))h+=btn(say('รอ 1 ช่วง · ','Wait one period · ')+phaseText((period()+1)%4),'outerStep('+i+','+t+')')
 else h+='<section class="paper40"><b>'+say(...a)+'</b><p>'+say(a[2],a[3])+'</p></section>'+btn(say(a[4+mode*2],a[5+mode*2])+'<small>'+say('ใช้ 1 ช่วง · ชื่อเสียง +25 · ','One period · Renown +25 · ')+(mode?say('สงบ +3','Order +3'):say('บารมี +3','Prestige +3'))+'</small>','aid42('+[q,t,mode]+')')
 if(o.fame>=50)h+='<p>✓ '+say('มิตรชาวเมือง · ได้รับ 25 ทอง','Friend of the people · 25 gold received')+'</p>'
 if(o.fame===100)h+='<p>♛ '+say('ขวัญประชา · ได้รับบารมี 10','Beloved sovereign · 10 prestige received')+'</p>'
 h+=bizLink()
 if(o.at===i)h+=townLink(i)
 if(s.social.date)h+=btn(say('ไปตามนัด','Attend appointment'),'go(3);confirmTrip()')
 return h+btn(say('กลับแผนที่หลัก','Main map'),'go(3)')+'</section>'
}
function togglePlain(){
 if(page!==25)return
 const o=outsideState();o.plain=!o.plain;draw();signalFX('scroll','rose')
}
function due42(){
 if(s.social.date?.t!==s.time.tick)return false
 go(3);confirmTrip();return true
}
function outerStep(i,t){
 if(page!==25||district!==i||t!==s.time.tick||due42())return
 const o=outsideState(),wait=o.at===i
 if(wait&&outOpen(i))return
 o.at=i;if(s.inner)s.inner.at=null;s.grounds.at=-1
 advance(wait?'wait':'trip');if(!wait)roadRoll(i);draw();signalFX('scroll','ink')
 if(!due42()&&!wait&&t%4===1)pop(districtName(i),dayText())
 else timeNote=''
}
function aid42(q,t,mode){
 if(page!==25||s.time.tick!==t||s.outside?.at!==district||!outOpen(district)||Math.floor(q/2)!==district||due42())return
 const o=s.outside
 if(+o.plain!==mode||o.helped.includes(q))return
 o.helped.push(q);o.fame+=25
 if(mode)s.o+=3;else s.r+=3
 if(o.fame===50)s.g+=25
 if(o.fame===100)s.r+=10
 advance('aid');draw();signalFX('jade','gold')
 pop(say(...petitions42[q]),say('ชื่อเสียง +25','Renown +25')+(mode?say(' · สงบ +3',' · Order +3'):say(' · บารมี +3',' · Prestige +3'))+(o.fame===50?say('<br>ทอง +25','<br>Gold +25'):o.fame===100?say('<br>ขวัญประชา · บารมี +10','<br>Beloved sovereign · Prestige +10'):''))
}
