let innerPin=0
const innerPlaces=[
 ['หอดูดาว','Observatory',50,39,1,3,'ดาวดวงที่เจ็ด','The seventh star','เงาของทรงกลมดาราชี้ไปที่แผ่นทองใต้พื้น มีรอยตรากรมคลังอยู่ด้านหลัง','The armillary sphere casts a shadow over a gold plate. Its reverse bears the treasury seal.'],
 ['หอคัมภีร์','Library',24,81,3,0,'บันทึกใต้สันปก','A note in the binding','ขอบสมุดเผยรายชื่อครูที่สอนเด็กยากไร้โดยไม่รับเบี้ยหวัด','The binding hides the names of teachers who taught village children without pay.'],
 ['ศาลาริมน้ำ','Lake pavilion',76,81,5,2,'เรือไร้โคม','The unlit boat','ใต้ท่าน้ำมีถุงเงินที่คนพายเรือซ่อนไว้ พร้อมป้ายชื่อเจ้าของ','Under the pier you find a purse hidden by a boatman. A name tag is stitched inside.']
]
const keepers=[['เสมียนอวิ๋น','Clerk Yun'],['โหรหลวงหลัว','Astronomer Luo'],['คนเรือหลิว','Boatman Liu']]
function innerName(i){return say(...innerPlaces[i])}
function innerLocation(){return s.outside?.at!=null?districtName(s.outside.at):s.inner?.at!=null?innerName(s.inner.at):say('ตำหนัก','Palace')}
function innerLink(){return btn('✧ '+say('แผนที่เขตวังชั้นใน','Inner palace map')+' · '+(s.inner?.found.length||0)+'/3 ›','go(24)')}
function keeperAt(i,p){return (i+[0,1,2,1][p])%3}
function keeperName(i,p){return say(...keepers[keeperAt(i,p)])}
function innerUI(){
 const i=innerPin,a=innerPlaces[i],p=period(),here=s.inner?.at===i,unlocked=s.m.length>=a[4],done=s.inner?.found.includes(i),t=s.time.tick
 const pins=innerPlaces.map((v,k)=>'<button aria-pressed="'+(k===i)+'" style="left:'+v[2]+'%;top:'+v[3]+'%" onclick="innerPin='+k+';draw()">'+(s.m.length<v[4]?'◇ ':s.inner?.found.includes(k)?'✓ ':s.inner?.at===k?'◆ ':'')+innerName(k)+'</button>').join('')
 let h='<section class="grounds innerMap">'+pins+'</section><section class="routeCard"><h3>'+innerName(i)+'</h3><small>'+say('สำรวจแผนที่หลัก ','Main map ')+s.m.length+'/6 · '+say('ความลับ ','Secrets ')+(s.inner?.found.length||0)+'/3</small>'
 if(!unlocked)h+='<p>'+say('สำรวจสถานที่ในแผนที่หลักให้ครบ ','Explore this many main map locations to unlock · ')+a[4]+say(' แห่ง','')+'</p>'
 else{
 h+='<section class="watch41">'+[0,1,2,3].map(j=>'<span class="'+(j===p?'now':'')+'">'+phaseText(j)+(j===a[5]?' ✧':'')+'<small>'+keeperName(i,j)+'</small></span>').join('')+'</section>'
 h+='<p>'+say('พบเบาะแสช่วง','Clue at ')+phaseText(a[5])+' · '+keeperName(i,a[5])+'</p>'
 if(done)h+=btn('✓ '+say(a[6],a[7]),'readInner('+i+')')
 if(!here)h+=btn(say('เดินทาง 1 ช่วง · พบ ','Travel one period · Meet ')+keeperName(i,(p+1)%4),'innerStep('+i+','+t+')')
 else if(p===a[5]&&!done)h+=btn(say('ถามเรื่องเบาะแส','Ask about the clue'),'innerSecret('+i+','+t+')')
 else h+=btn(say('รอ 1 ช่วงเวลา','Wait one period'),'innerStep('+i+','+t+')')
 }
 if(s.social.date)h+=btn(say('ไปตามนัด · ','Attend appointment · ')+when(s.social.date.t),'go(3);confirmTrip()')
 return h+btn(say('กลับแผนที่หลัก','Main map'),'go(3)')+'</section>'
}
function innerStep(i,t){
 if(page!==24||innerPin!==i||t!==s.time.tick||s.m.length<innerPlaces[i][4])return
 if(s.social.date?.t===t){go(3);confirmTrip();return}
 const g=s.inner??={at:null,found:[]},waiting=g.at===i
 if(s.outside)s.outside.at=null;g.at=i;s.grounds.at=-1
 advance(waiting?'wait':'trip');draw();signalFX('scroll','ink')
 if(s.social.date?.t===s.time.tick)pop(say('ถึงเวลานัด','Meeting due'),dayText(),btn(say('ไปตามนัด','Attend'),'go(3);confirmTrip()'))
 else if(!waiting&&t%4===1)pop(innerName(i),keeperName(i,period()))
 else timeNote=''
}
function innerSecret(i,t){
 if(page!==24||innerPin!==i||s.inner?.at!==i||t!==s.time.tick||period()!==innerPlaces[i][5]||s.inner.found.includes(i))return
 s.inner.found.push(i)
 s[['e','r','g'][i]]+=[1,6,35][i]
 if(s.inner.found.length===3)s.o+=10
 draw();signalFX('jade','gold');readInner(i)
}
function readInner(i){
 if(!s.inner?.found.includes(i))return
 const a=innerPlaces[i]
 pop(say(a[6],a[7]),say(a[8],a[9])+'<br>✓ '+say(['หลักฐาน +1','บารมี +6','ทอง +35'],['Evidence +1','Prestige +6','Gold +35'])[i]+(s.inner.found[2]===i?say(' · ครบชุด สงบ +10',' · Set complete: Order +10'):''))
}
