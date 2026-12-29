const locals43=[
 ['เถ้าแก่เนี้ยหลิน','Madam Lin','ชงชารับแขก','Brew tea','ลูกค้าประจำชอบถ้วยที่มีรอยบิ่น เขาว่าจับถนัดมือ','My regular likes the chipped cup. It fits his hand.'],
 ['อาเฉิง','Cheng','ส่งอาหาร','Deliver supper','ข้าจำทางทุกตรอกได้จากกลิ่นอาหาร','I know every alley by the smell of supper.'],
 ['หมอซ่ง','Doctor Song','คัดสมุนไพร','Sort herbs','ดอกไม้ต้องเก็บก่อนแดดแรง กลิ่นจะอยู่ได้นาน','Pick flowers before noon to keep their fragrance.'],
 ['เสี่ยวอวี้','Xiaoyu','ปักผ้า','Embroider silk','ด้ายสีทองเส้นนี้แม่ข้าฝากไว้ให้ปักชุดแต่งงาน','Mother saved this thread for my wedding robe.']]
const roads43=[
 ['เกวียนขวางทาง','A stranded cart','ช่วยยกล้อ','Lift the wheel','ตามช่างซ่อม','Fetch a wheelwright'],
 ['ถุงเงินตกบนสะพาน','A purse on the bridge','คืนให้เจ้าของ','Return it','ฝากไว้กับนายด่าน','Leave it with the guard'],
 ['เด็กหลงขบวนโคม','Lost in the lantern parade','พาไปหาครอบครัว','Find the family','ขอให้ยามประกาศ','Ask the watch to call out']]
function townStart(){s.town??={hearts:[0,0,0,0],jobs:[0,0,0,0],chat:[0,0,0,0],shift:[0,0],sale:[0,0],roll:0,event:null}}
function roadRoll(i){
 townStart()
 const u=s.town
 if(u.roll===today()||u.event)return
 u.roll=today()
 if(Math.random()<.65)u.event={id:Math.floor(Math.random()*3),at:i,day:today()}
}
function localTitle(i){return say(...locals43[i])}
function innName(i){return say(['โรงเตี๊ยมโคมแดง','ร้านร้อยบุปผา'],['Red Lantern Inn','Hundred Blossoms'])[i]}
function townLink(i){return btn('✧ '+innName(i)+(s.town?.event?.at===i?' •':'')+' ›','go(26)')}
function pay43(k){return 12+Math.min(5,s.town.jobs[k])*2+(s.town.hearts[k]>=40?5:0)}
function townUI(){
 const u=s.town,i=s.outside.at,d=today(),t=s.time.tick,open=outOpen(i),e=u.event,price=i?12:8
 let h='<section class="excursion"><h3>'+innName(i)+'</h3><section class="townPic" style="background-position:center '+i*100+'%"></section>'
 if(e?.at===i){
 let a=roads43[e.id]
 h+='<section class="road43"><b>'+say(...a)+'</b>'+[0,1].map(j=>btn(say(a[2+j*2],a[3+j*2])+(j?say(' · สงบ +3',' · Order +3'):' · ♥ +5'),'roadChoice('+j+','+e.day+')')).join('')+'</section>'
 }
 h+='<small>'+say('คุยได้คนละ 1 ครั้งต่อวัน · รับงานได้แห่งละ 1 ครั้งต่อวัน ระหว่างปลอมตัว','Chat once per person daily. Work incognito once per district daily.')+'</small>'
 if(!open)h+='<p>'+say('ปิดร้าน · เปิดช่วง','Closed · Opens at ')+phaseText(i?0:2)+'</p>'
 if(!s.outside.plain)h+=btn(say('ปลอมตัวเพื่อรับงาน','Go incognito for work'),'s.outside.plain=true;draw()')
 for(let k of [2*i,2*i+1]){
 let a=locals43[k]
 h+='<section class="road43"><b>'+localTitle(k)+' · ♥ '+u.hearts[k]+'</b><small>'+say('ประสบการณ์ ','Experience ')+Math.min(5,u.jobs[k])+'/5 · '+say('สนิท 40 รับเพิ่ม 5 ทอง','40 hearts adds 5 gold')+'</small>'+btn(u.chat[k]===d?say('คุยแล้ว','Chatted'):say('พูดคุย · ♥ +10','Talk · ♥ +10'),'chat43('+k+','+d+')',!open||u.chat[k]===d)+btn(u.shift[i]===d?say('ทำงานแล้ว','Shift complete'):say(a[2],a[3])+' · +'+pay43(k)+say(' ทอง · 1 ช่วง',' gold · 1 period'),'work43('+k+','+t+')',!open||u.shift[i]===d||!s.outside.plain)+'</section>'
 }
 return h+bizLink()+btn(u.sale[i]===d?say('ซื้อแล้ววันนี้','Purchased today'):i?say('ซื้อดอกไม้ 3 ชนิด · 12 ทอง','Buy all 3 flowers · 12 gold'):say('ข้าวต้มร้อน · สงบ +5 · 8 ทอง','Hot porridge · Order +5 · 8 gold'),'buy43('+d+')',!open||u.sale[i]===d||s.g<price)+btn(say('พัก 1 ช่วงเวลา','Rest one period'),'rest43('+t+')')+btn(say('กลับถนน','Back to street'),'go(25)')+'</section>'
}
function present43(k){return page===26&&locals43[k]&&Math.floor(k/2)===s.outside.at&&outOpen(s.outside.at)}
function heart43(k,v){s.town.hearts[k]=Math.min(100,s.town.hearts[k]+v)}
function chat43(k,d){
 if(!present43(k)||d!==today()||s.town.chat[k]===d)return
 s.town.chat[k]=d;heart43(k,10);draw();signalFX('jade','rose')
 pop(localTitle(k),say(...locals43[k].slice(4)))
}
function work43(k,t){
 if(!present43(k)||t!==s.time.tick||!s.outside.plain||s.town.shift[s.outside.at]===today()||due42())return
 const pay=pay43(k);s.town.shift[s.outside.at]=today();s.g+=pay;s.town.jobs[k]++;heart43(k,5)
 advance('work');draw();signalFX('jade','gold');pop(localTitle(k),say('ค่าแรง +','Wages +')+pay+' · ♥ +5')
}
function rest43(t){
 if(page!==26||t!==s.time.tick||due42())return
 advance('rest');draw();if(!due42())timeNote=''
}
function buy43(d){
 if(page!==26||today()!==d)return
 const i=s.outside.at,cost=i?12:8
 if(!outOpen(i)||s.town.sale[i]===d||s.g<cost)return
 s.g-=cost;s.town.sale[i]=d
 if(i){gardenStart();s.garden.flowers=s.garden.flowers.map(x=>x+1)}else s.o+=5
 draw();signalFX('jade','gold');pop(innName(i),i?say('เพิ่มดอกไม้อย่างละ 1 ในกระเป๋า','One of each flower added to your bag'):say('ความสงบ +5','Order +5'))
}
function roadChoice(j,d){
 const e=s.town?.event
 if(page!==26||!e||e.at!==s.outside.at||d!==e.day||![0,1].includes(j))return
 if(j)s.o+=3;else{heart43(e.at*2,5);heart43(e.at*2+1,5)}
 s.town.event=null;draw();signalFX('jade','rose');pop(say(...roads43[e.id]),j?say('ความสงบ +3','Order +3'):say('ชาวเมืองทั้งสองคน ♥ +5','Both locals gain 5 hearts'))
}
