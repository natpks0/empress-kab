let pin=0
const stops=[[21,57],[79,32],[27,27],[76,57],[23,88],[76,88]]
const residents=[[3,2,0,4,5,1],[0,4,2,5,1,3],[2,0,3,1,4,5],[1,3,5,2,0,4]]
const lines=[
 ['ข้าจำคนจากปมที่ผูกถุงชาได้ ใครรีบร้อนมักผูกปมเดียว','I know people by their tea knots. Those in a hurry tie only one.'],
 ['เสียงขลุ่ยที่ท่านได้ยินเป็นเพลงของพี่สาวข้า นางสอนข้าก่อนเข้าวัง','That flute tune was my sister’s. She taught it to me before I came to court.'],
 ['ข้าปลูกดอกไม้ไว้ให้คนที่คิดถึงบ้าน กลิ่นเดียวก็พาย้อนกลับไปได้','I plant flowers for those who miss home. One breath can take you back.'],
 ['หม่อมฉันเก็บที่นั่งริมหน้าต่างไว้ให้พระองค์ ตรงนั้นได้ยินเสียงระฆังชัดที่สุด','I saved you a window seat. You can hear the bells best from there.'],
 ['ตอนเด็กข้าเคยวาดแผนที่วังไว้บนพัด ลมแรงทีไรก็หลงทางทุกที','I drew my first palace map on a fan. Every gust sent me the wrong way.'],
 ['ในบัญชีมีแต่ตัวเลข ข้าต้องออกมาฟังเสียงคนที่อยู่เบื้องหลังมันบ้าง','Ledgers hold numbers. I come here to hear the people behind them.']
]
function occupant(place,phase=period()){return residents[phase][place]}
function reward(i){return say(['สงบ +5','บารมี +5','สงบ +5','ทอง +60','หลักฐาน +1','ทอง +60'],['Order +5','Prestige +5','Order +5','Gold +60','Evidence +1','Gold +60'])[i]}
function selectPlace(i){pin=i;draw()}
function grounds(){
 const g=s.grounds,here=pin===g.at,who=occupant(pin),next=occupant(pin,(period()+1)%4),first=!s.m.includes(pin)
 const met=g.met.includes(pin*6+who)
 const map=stops.map(([x,y],i)=>'<button aria-pressed="'+(pin===i)+'" style="left:'+x+'%;top:'+y+'%" onclick="selectPlace('+i+')">'+(g.at===i?'◆ ':s.m.includes(i)?'✓ ':'')+places[i]+'</button>').join('')
 const action=here?btn(met?say('อ่านบทสนทนาอีกครั้ง','Read again'):say('สนทนา · ♥ +4','Talk · ♥ +4'),'meetAt('+pin+','+who+')'):btn(say('เดินทาง · 1 ช่วงเวลา','Travel · 1 period'),'travel('+pin+')')
 return '<figure class="grounds" style="background-position:'+period()%2*100+'% '+Math.floor(period()/2)*100+'%">'+map+'</figure>'+
 '<section class="routeCard"><small>'+say('ที่อยู่ปัจจุบัน','Current location')+' · '+(g.at<0?innerLocation():places[g.at])+'</small><h3>✧ '+places[pin]+' ✧</h3>'+
 '<section class="people">'+'<i style="'+faceStyle(who)+'"></i>' +'<span>'+say('ตอนนี้','Now')+' · '+names[who]+' ♥ '+s.a[who]+'<small>'+tasks[pin][+english]+'</small><small>'+say('ช่วงถัดไป','Next')+' · '+names[next]+'</small></span></section>'+
 '<p>'+(first?say('มาครั้งแรก','First visit')+' · '+reward(pin):say('✓ สำรวจแล้ว','✓ Explored'))+(!here&&period()===1?say(' · ทอง +5',' · Gold +5'):'')+'</p>'+action+outerLink()+innerLink()+appointmentBar()+
 '<small>'+say('แตะชื่อสถานที่เพื่อดูก่อนเดินทาง ผู้ที่อยู่เมื่อไปถึงอาจเปลี่ยนไป','Tap a place to preview it. The next resident will be there when you arrive.')+'</small></section>'
}
function travel(i){
 if(!places[i]||s.grounds.at===i)return
 const freshPlace=!s.m.includes(i)
 signalFX(freshPlace?"jade":"scroll",freshPlace?"gold":null)
 if(freshPlace){
  s.m.push(i)
  if(i===4)s.e++;else if(i===1)s.r+=5;else if(i>2)s.g+=60;else s.o+=5
 }
 if(s.outside)s.outside.at=null; if(s.inner)s.inner.at=null; s.grounds.at=pin=i
 advance('trip');draw()
 const who=occupant(i)
 const outcome=['ชาวบ้านนำข้าวมาช่วยผู้ประสบภัย','บทกวีของพระองค์เลื่องลือทั่วเมือง','พระสงฆ์เปิดที่พักให้ผู้ลี้ภัย','พ่อค้าถวายเงินสมทบ','พบแม่แบบตราหงส์ฉบับจริง','ขายผ้าไหมการกุศลสำเร็จ'][i]
 pop(places[i],(freshPlace?outcome+'<br>'+reward(i)+'<br>':'')+say('พบ','You meet')+' '+names[who],btn(say('สนทนา','Talk'),'meetAt('+i+','+who+')'))
}
function meetAt(i,who){
 if(i!==s.grounds.at||i<0||who!==occupant(i))return
 const id=i*6+who,old=s.a[who]
 if(!s.grounds.met.includes(id)){
  s.grounds.met.push(id)
  s.a[who]=Math.min(100,old+4)
 }
 const message=encounter(i,who)
 dlg.close();draw()
 pop(names[who],message+'<br><br>♥ '+s.a[who]+(s.a[who]>old?' (+'+(s.a[who]-old)+')':''),s.social.event?btn(say('เหตุการณ์พิเศษ','Special event'),'resolveScene()'):'')
}

const tasks=[
 ['ตัดแต่งกิ่งท้อ','Tending peach trees'],['แต่งกลอนริมสระ','Writing verse'],['ถวายธูป','Offering incense'],['เตรียมสำรับ','Preparing a banquet'],['ตรวจฎีกา','Reading petitions'],['จัดซุ้มโคม','Hanging lanterns']
]
const surprises=[
 ['พิณสายขาด','A broken string','นักดนตรีทำสายพิณขาดก่อนขึ้นเวที','A musician snaps a string before the performance.','ช่วยขึงสายใหม่','Restring the instrument','ชวนคนดูร้องเพลง','Lead a singalong'],
 ['จดหมายเปียกฝน','A rain-soaked letter','หมึกบนซองเลือนจนอ่านชื่อไม่ได้','Rain has washed the name off a letter.','ช่วยตามหาเจ้าของ','Find the addressee','ให้สำนักอาลักษณ์ประกาศ','Post a public notice'],
 ['โคมหลงทาง','A drifting lantern','โคมของเด็กคนหนึ่งลอยไปติดกิ่งไม้','A child’s lantern is caught in a tree.','ช่วยกันปลดโคม','Free the lantern together','ให้ยามกั้นทาง','Have guards secure the path'],
 ['ชาถ้วยสุดท้าย','The last cup','น้ำชาที่เหลือรินได้เพียงถ้วยเดียว','Only one cup of tea remains.','แบ่งกันคนละครึ่ง','Share the cup','มอบให้ทหารยาม','Give it to the guards'],
 ['แมวหลวงหาย','The missing palace cat','ได้ยินเสียงร้องจากหลังฉากกั้น','A soft meow comes from behind a screen.','ล่อด้วยปลาแห้ง','Offer dried fish','ประกาศให้ทุกคนหยุดค้น','Call off the search'],
 ['ฝนแรก','First rain','ฝนตกกะทันหันตอนเก็บม้วนผ้า','Rain catches the silk merchants packing up.','ช่วยกันขนผ้า','Carry the silk inside','เปิดศาลาให้หลบฝน','Open the pavilion to everyone']
]
function when(t){return say('วันที่ ','Day ')+(1+Math.floor(t/4))+' · '+phaseText(t%4)}
function appointmentBar(){
 const {date,event,last}=s.social
 let h='<section class="meetbar">'+btn(say('ตารางชีวิต · นัดพบ','Schedule · Meet'),'planner('+occupant(pin)+')')
 if(event)h+=btn('✧ '+surprises[event.id][+english],'resolveScene()')
 if(date)h+='<small>'+names[date.who]+' · '+places[date.at]+' · '+when(date.t)+'</small>'+btn(date.t===s.time.tick?say('เข้าพบ','Meet now'):say('ไปตามนัด','Keep appointment'),'confirmTrip()')
 else if(last)h+='<small>'+say('นัดล่าสุด','Last meeting')+' · '+names[last.who]+' · '+(last.ok?say('พบแล้ว','Met'):say('พลาดนัด','Missed'))+'</small>'
 return h+'</section>'
}
function planner(who){
 const t=s.time.tick,{date,day}=s.social
 let tabs=names.map((name,i)=>'<button aria-pressed="'+(who===i)+'" onclick="planner('+i+')">'+name+'</button>').join('')
 let rows=[1,2,3,4].map(n=>{
  const at=residents[(t+n)%4].indexOf(who)
  return '<button onclick="bookMeet('+who+','+(t+n)+')" '+(date||day===today()?'disabled':'')+'>'+when(t+n)+' · '+places[at]+'<small>'+tasks[at][+english]+'</small></button>'
 }).join('')
 let note=date?names[date.who]+' · '+places[date.at]+' · '+when(date.t):day===today()?say('วันนี้เข้าพบแล้ว','Already met today'):say('เลือกเวลาเพื่อนัดพบ รับ ♥ +8 วันละครั้ง','Pick a time. Meet once per day for ♥ +8.')
 dlg.close()
 pop(say('ตารางชีวิต','Palace schedule'),note,'<section class="cast">'+tabs+'</section><section class="roster">'+rows+'</section>'+(date?btn(say('ไปตามนัด','Keep appointment'),'confirmTrip()')+btn(say('ยกเลิกนัด','Cancel meeting'),'cancelMeet()'):''))
}
function bookMeet(who,t){
 const a=s.social
 if(a.date||a.day===today()||t<=s.time.tick||t>s.time.tick+4||!names[who])return
 const at=residents[t%4].indexOf(who)
 a.date={who,t,at};pin=at;dlg.close();draw();confirmTrip()
}
function cancelMeet(){s.social.date=null;dlg.close();draw()}
function confirmTrip(){
 const d=s.social.date
 if(!d)return
 const wait=d.t-s.time.tick
 dlg.close()
 pop(names[d.who],places[d.at]+' · '+when(d.t)+'<br>'+say('ใช้เวลา ','Advance by ')+wait+say(' ช่วงเวลา',' periods')+(Math.floor(d.t/4)>Math.floor(s.time.tick/4)?'<br>'+say('ข้ามไปวันถัดไป','Moves to the next day'):''),
 btn(say('ไปตามนัด','Attend now'),'attend()')+btn(say('ไว้ภายหลัง','Later'),'dlg.close()'))
}
function attend(){
 const d=s.social.date
 if(!d||d.t<s.time.tick)return
 dlg.close()
 while(s.time.tick<d.t)advance('wait')
 pin=d.at
 if(!s.m.includes(pin)){
  s.m.push(pin)
  if(pin===4)s.e++;else if(pin===1)s.r+=5;else if(pin>2)s.g+=60;else s.o+=5
 }
 if(s.outside)s.outside.at=null; if(s.inner)s.inner.at=null; s.grounds.at=pin
 meetAt(pin,d.who)
}
function encounter(i,who){
 const a=s.social,d=a.date
 const onTime=d&&d.t===s.time.tick&&d.at===i&&d.who===who
 if(onTime){
  s.a[who]=Math.min(100,s.a[who]+8)
  a.last={who,ok:true};a.date=null;a.day=today()
 }
 if(!a.event&&a.roll!==today()){
  a.roll=today()
  a.event={id:Math.floor(Math.random()*surprises.length),who}
 }
 const greeting=onTime?say('ท่านมาตามนัด ข้าดีใจจริง ๆ','I’m glad you kept our appointment.'):s.p.j[who]>=60?say('วันนี้มีคนจับตาเราอยู่ ข้าคงคุยได้ไม่นาน','Eyes are on us. I cannot stay long.'):s.a[who]>=60?say('ข้ารอเล่าเรื่องนี้ให้ท่านฟังอยู่พอดี','I saved this story just for you.'):say('ข้ากำลัง','I was ')+tasks[i][+english].toLowerCase()
 return greeting+'<br>'+lines[who][+english]
}
function resolveScene(){
 const e=s.social.event
 if(!e)return
 const row=surprises[e.id],j=+english
 dlg.close();pop(row[j],names[e.who]+' · '+row[j+2],btn(row[j+4]+' · ♥ +5','answerScene(0)')+btn(row[j+6]+say(' · สงบ +2',' · Order +2'),'answerScene(1)'))
}
function answerScene(k){
 const e=s.social.event
 if(!e)return
 s.social.event=null
 if(k)s.o+=2;else s.a[e.who]=Math.min(100,s.a[e.who]+5)
 dlg.close();draw();pop(surprises[e.id][+english],k?say('ความสงบ +2','Order +2'):names[e.who]+' ♥ '+s.a[e.who])
}
