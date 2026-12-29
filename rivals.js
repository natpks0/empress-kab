const houses=[
['ซูเหวิน','Suwen','สุขุม · เปิดหอคัมภีร์','Calm · Open an archive'],
['หงอิง','Hongying','เด็ดขาด · ขอทัพคุ้มกันชายแดน','Bold · Secure the frontier'],
['หลันซิน','Lanxin','เป็นมิตร · ฟื้นสวนกล้วยไม้','Warm · Restore the orchid garden'],
['ซิงเยว่','Xingyue','ช่างสังเกต · ดูแลปฏิทินหลวง','Observant · Lead the observatory'],
['จินฮวา','Jinhua','ทะเยอทะยาน · คุมคลังหลวง','Ambitious · Control the treasury'],
['อวี้ตี๋','Yudi','ร่าเริง · ตั้งวงดนตรีหญิง','Playful · Form a women’s orchestra'],
['จื่อหลัว','Ziluo','เก็บตัว · ตีพิมพ์บทกวีสตรี','Reserved · Publish women poets'],
['ชุ่ยหลิง','Cuiling','หยิ่งทะนง · ครองตราพิธีการ','Proud · Claim the ceremonial seal'],
['ไห่หนิง','Haining','รอบคอบ · ตรวจบัญชีบรรณาการ','Prudent · Audit tribute'],
['ม่านจู','Manzhu','เคร่งครัด · คืนสิทธิ์ตระกูลเดิม','Strict · Restore her clan'],
['เยี่ยนอู่','Yanwu','ซื่อตรง · ตั้งหน่วยองครักษ์หญิง','Honest · Train women guards'],
['ชิงเหยา','Qingyao','เมตตา · เปิดโรงหมอฟรี','Kind · Open a free clinic']
]
function houseName(i){return say(...houses[i])}
function camp(i){return say(['สำนักบัณฑิต','ฝ่ายขุนนาง','ฝ่ายใน'][i%3],['Scholars','Ministers','Inner Court'][i%3])}
function orderH(){return houses.map((_,i)=>i).sort((a,b)=>s.season.scores[b]-s.season.scores[a]||a-b)}
function faceH(i,w){return '<span style="display:block;margin:auto;width:'+w+';aspect-ratio:1;border-radius:50%;border:1px solid #ffd788;background:url(ladies.webp) '+i%4*100/3+'% '+Math.floor(i/4)*50+'% /400% 300%"></span>'}
function seasonUI(){
let q=s.season,n=q.moves.length,k=orderH()[0]
return '<h3>♛ '+say('ศึกสิบสองตำหนัก','Twelve Houses')+' · '+n+'/6</h3>'+btn(say('♛ แต่งตั้งและจัดตำหนัก','♛ Titles and residences')+' · '+Object.keys(s.patent.seats).length+'/3 ›','residences()')+btn(say('✧ สำนักข่าวลับ','✧ Spy bureau')+' · '+Object.keys(s.intel).length+'/12 ›','bureau()')+box((n===6?say('ผู้ชนะ','Winner'):say('ผู้นำ','Leader'))+' · '+houseName(k)+' ✦ '+q.scores[k],n===6?verdictH():say('แตะภาพเพื่อวางแผน สนับสนุนผู้ชนะอย่างน้อยหนึ่งครั้งเพื่อรับบารมี 10','Tap a portrait. Back the winner at least once for 10 prestige.'))+
'<section style="display:grid;grid-template-columns:repeat(3,1fr);gap:5px">'+orderH().map((i,j)=>'<button style="padding:5px 1px;margin:0;width:100%;height:auto;font-size:13px;line-height:1.5" onclick="inspectH('+i+')">'+faceH(i,'70%')+(j+1)+'. '+houseName(i)+(q.moves.some(m=>m[0]===i&&!m[1])?' ♥':'')+'<br>'+camp(i)+' · '+q.scores[i]+'</button>').join('')+'</section>'+btn(say('กลับสู่สายสัมพันธ์','Back to bonds'),'go(1)')+q.moves.map(([i,a],j)=>'<small>'+(j+1)+' · '+houseName(i)+' · '+actionH(a)+'</small>').reverse().join('')
}
function verdictH(){return s.season.moves.some(([i,a])=>i===orderH()[0]&&!a)?say('พันธมิตรครองตำแหน่ง · บารมี +10','Ally crowned · Prestige +10'):say('คู่แข่งครองตำแหน่ง · ความสงบ −3','Rival crowned · Order −3')}
function actionH(a){return say(['สนับสนุน','เจรจา','สกัด'][a],['Back','Negotiate','Block'][a])}
function inspectH(i){
let n=s.season.moves.length
pop(houseName(i)+' · '+camp(i),faceH(i,'125px')+say(...houses[i].slice(2))+'<br>'+say('คะแนน','Score')+' '+s.season.scores[i],btn(titleOf(i)+' ›','suiteH('+i+')')+spyLink(i)+(n===6?'':box(say('ใช้เวลา 1 ช่วง','Costs 1 period'),say('ทุกคนได้เพิ่ม 1–4 คะแนนต่อรอบ คะแนนเท่ากันเรียงตามลำดับเดิม','All gain 1–4 per round. Ties follow roster order.'))+[say('+9 · ทอง −20','+9 · Gold −20'),say('+3 · บารมี +1','+3 · Prestige +1'),say('−7 · ความสงบ −1','−7 · Order −1')].map((v,a)=>btn(actionH(a)+' '+v,'playH('+[i,a,n]+')',!a&&s.g<20)).join('')))
}
function playH(i,a,n){
let q=s.season
if(page!==14||n!==q.moves.length||n>=6||!houses[i]||![0,1,2].includes(a)||(!a&&s.g<20))return
if(!a)s.g-=20
if(a===1)s.r++
if(a===2)s.o=Math.max(0,s.o-1)
q.moves.push([i,a])
q.scores=q.scores.map((v,j)=>Math.max(0,v+(i===j?[9,3,-7][a]:0)+1+(j*3+n)%4))
let k=orderH()[0],bonus=''
if(n===5){if(q.moves.some(([x,y])=>x===k&&!y))s.r+=10;else s.o=Math.max(0,s.o-3);bonus=verdictH()}
if(!s.end&&s.n<20){
let ally=q.moves.some(([x,y])=>x===k&&!y)
s.love[ally?'f':'m']+=2
bonus+='<br>'+say('ความโปรดปราน · ','Favor · ')+(ally?say('ฮองเฮา','Empress'):say('เมย','Mei'))+' +2'
}
dlg.close();advance('court');draw();pop(say('อันดับหนึ่ง · ','Leader · ')+houseName(k),actionH(a)+' · '+houseName(i)+' → '+q.scores[i]+'<br>'+bonus)
}
const rumors=[
['ขโมยตำราต้องห้าม','Stole a banned scroll','ใบยืมมีตราราชครู','The tutor signed the loan.',0,0],
['ขายเสบียงทหาร','Sold army grain','พ่อค้าจำลายตราของนางได้','A merchant identified her seal.',1,1],
['วางยาชาในสวน','Poisoned the garden tea','คนชงยืนยันว่าเป็นเกสรบัว','The brewer identified lotus pollen.',1,0],
['แก้วันมงคลให้ตระกูลตน','Altered an auspicious date','ปฏิทินเดิมถูกขูดตัวเลขออก','The original dates were scraped off.',0,1],
['ยักยอกทองหลวง','Diverted royal gold','บัญชีลับระบุชื่อร้านของพี่ชาย','A ledger names her brother’s shop.',0,1],
['ส่งรหัสลับผ่านเพลง','Sent coded melodies','ครูดนตรียืนยันว่าเป็นเพลงกล่อมเด็ก','Her tutor recognized a lullaby.',1,0],
['ลอกบทกวี','Copied a poem','ต้นฉบับของนางเก่ากว่าฉบับตีพิมพ์','Her draft predates publication.',0,0],
['ซื้อเสียงในพิธี','Bribed ceremonial officials','นางกำนัลเห็นถุงเงินใต้พาน','A maid saw silver beneath the tray.',1,1],
['ปลอมบัญชีบรรณาการ','Falsified tribute accounts','สำเนาทั้งสองฉบับตรงกัน','Both copies match.',0,0],
['ปลอมลำดับสกุล','Forged a genealogy','ทะเบียนบรรพชนมีหน้าที่เย็บเพิ่ม','A page was sewn into the family register.',0,1],
['ปล่อยคนผ่านประตูต้องห้าม','Allowed an intruder inside','ทหารยามรับว่าได้สินบนจากนาง','The sentry admits she paid him.',1,1],
['ลักยาจากคลัง','Stole medicine','หมอหลวงสั่งให้นำยาไปช่วยคนป่วย','The chief physician ordered the delivery.',1,0]]
function spyStatus(i){
return [say('ข่าวลือ','Rumor'),say('มีหลักฐาน','Verified'),say('เปิดโปงแล้ว','Exposed'),say('แก้ต่างแล้ว','Cleared'),say('ปิดผนึก','Sealed')][s.intel[i]||0]}
function spyLink(i){return btn('✧ '+spyStatus(i)+' ›','spyFile('+i+')')}
function bureau(){
dlg.close()
pop(say('สำนักข่าวลับ','Spy bureau'),say('เลือกสืบข่าวก่อนตัดสิน เปิดโปงได้ก่อนจบศึกเท่านั้น','Investigate before ruling. Rankings lock after round six.'),orderH().map(i=>btn(houseName(i)+' · '+spyStatus(i),'spyFile('+i+')')).join(''))}
function spyFile(i){
dlg.close()
let [t,e,x,y,path,guilty]=rumors[i],v=s.intel[i],open=s.season.moves.length<6
let info=faceH(i,'84px')+say(t,e),buttons=''
if(!v){
 info+='<br>'+say('เลือกสายลับให้ตรงเบาะแสเพื่อรับบารมี +2 ใช้เวลา 1 ช่วง ไม่เสียรอบศึก','Match the clue for +2 prestige. Costs one period, no contest round.')+'<br>✧ '+(path?say('มีคนเห็นเหตุการณ์','An eyewitness saw it'):say('มีร่องรอยหมึก','There are ink stains'))
 buttons=[say('ส่งเสมียนตรวจเอกสาร','Send a clerk'),say('ส่งนางกำนัลถามพยาน','Send a maid')].map((z,j)=>btn(z,'investigate('+i+','+j+')')).join('')
}else{
 info+='<br>❖ '+say(x,y)+'<br>'+ (guilty?say('ข่าวจริง','Confirmed'):say('ข่าวเท็จ','False'))
 if(v===1)buttons=btn(guilty?say('เปิดโปง · คะแนน −10','Expose · Score −10'):say('แก้ต่าง · คะแนน +6','Clear · Score +6'),'ruleSpy('+i+',1)',!open)+btn(say('เก็บเป็นความลับ · ความสงบ +2','Seal · Order +2'),'ruleSpy('+i+',0)')
 if(!open)info+='<br>'+say('ศึกสิ้นสุดแล้ว อันดับคงเดิม','Contest closed. Rankings locked.')
}
pop(houseName(i)+' · '+spyStatus(i),info,buttons+btn(say('รายชื่อข่าวลือ','All rumors'),'bureau()'))}
function investigate(i,j){
 if(page!==14||!rumors[i]||s.intel[i])return
 s.intel[i]=1
 signalFX("scroll","ink")
 let hit=j===rumors[i][4]
 if(hit)s.r+=2
 advance('spy')
 timeNote+=' '+(hit?say('พบต้นตอ · บารมี +2','Source found · Prestige +2'):say('ได้คำยืนยันจากสายรอง','A second source confirmed the facts.'))
 draw();spyFile(i)}
function ruleSpy(i,reveal){
 if(page!==14||s.intel[i]!==1||reveal&&s.season.moves.length>=6)return
 let guilty=rumors[i][5],q=s.season,old=q.scores[i]
 s.intel[i]=reveal?(guilty?2:3):4
 signalFX("scroll","ink")
 if(reveal)q.scores[i]=Math.max(0,old+(guilty?-10:6))
 else s.o+=2
 dlg.close();draw();pop(houseName(i)+' · '+spyStatus(i),reveal?old+' → '+q.scores[i]+' · '+say('อันดับ','Rank')+' '+(orderH().indexOf(i)+1):say('ความสงบ +2','Order +2'),btn(say('สำนักข่าวลับ','Spy bureau'),'bureau()'))}

function titleOf(i){
 const r=s.patent.seats[i]?.rank||0
 return say(['ยังไม่แต่งตั้ง','กุ้ยเหริน','เฟย','กุ้ยเฟย'][r],['Unappointed','Noble Lady','Consort','Noble Consort'][r])
}
function palaceName(k){
 return say(['ตำหนักหยกแดง','สวนท้อ','หอทอง','เรือนไผ่','ตำหนักม่วง','ศาลาจันทร์'][k],['Ruby Hall','Peach Garden','Golden Hall','Bamboo Court','Violet Hall','Moon Pavilion'][k])
}
function palaceView(k){
 return 'background:url(estate.webp) '+(k%2*100)+'% '+Math.floor(k/2)*50+'% /200% 300%;'
}
function residences(){
 dlg.close()
 const seats=s.patent.seats
 pop(say('ทำเนียบฝ่ายใน','Court register')+' · '+Object.keys(seats).length+'/3',say('เลือก 3 คนเข้าประทับ เลื่อนเป็นเฟยเมื่อได้ 25 คะแนน กุ้ยเฟยมีได้เพียงองค์เดียวจากสามอันดับแรกเมื่อจบศึก','Appoint up to three. Consort requires 25 points. One Noble Consort may be chosen from the final top three.'),
 '<section class="innerCourt">'+orderH().sort((a,b)=>(seats[b]?.rank||0)-(seats[a]?.rank||0)).map(i=>'<button onclick="suiteH('+i+')">'+faceH(i,'54px')+houseName(i)+' · '+s.season.scores[i]+'<br>'+titleOf(i)+(seats[i]?'<small>'+palaceName(seats[i].room)+'</small>':'')+'</button>').join('')+'</section>')
}
function titleBlock(i){
 const all=Object.values(s.patent.seats),r=s.patent.seats[i]?.rank||0
 if(r===3)return say('ยศสูงสุด','Highest title')
 if(s.intel[i]===2)return say('ถูกเปิดโปง จึงแต่งตั้งหรือเลื่อนขั้นไม่ได้','Exposed. Appointment and promotion blocked.')
 if(!r&&all.length>=3)return say('ตำแหน่งเต็ม','All seats occupied')
 if(r===1&&s.season.scores[i]<25)return say('ต้องมี 25 คะแนน','Requires 25 points')
 if(r===2){
 if(all.some(z=>z.rank===3))return say('มีกุ้ยเฟยแล้ว','Noble Consort already appointed')
 if(s.season.moves.length!==6||!orderH().slice(0,3).includes(i))return say('ต้องจบศึกในสามอันดับแรก','Finish in the top three first')
 }
 if(s.g<[10,20,30][r])return say('ทองไม่พอ','Insufficient gold')
 return ''
}
function suiteH(i){
 dlg.close()
 const x=s.patent.seats[i],r=x?.rank||0,lock=titleBlock(i)
 let h=lock?'<small>'+lock+'</small>':''
 if(!x)h+='<section class="innerCourt">'+Array.from({length:6},(_,k)=>{
 let used=Object.values(s.patent.seats).some(z=>z.room===k)
 return btn('<span style="display:block;aspect-ratio:2;'+palaceView(k)+'"></span>'+palaceName(k)+(used?' ✓':''),'grantH('+[i,0,k]+')',!!lock||used)
 }).join('')+'</section>'
 else{
 if(r<3)h+=btn(say('เลื่อนเป็น','Promote to ')+(r===1?say('เฟย','Consort'):say('กุ้ยเฟย','Noble Consort'))+' · '+(r+1)*10+say(' ทอง',' gold'),'grantH('+[i,r,x.room]+')',!!lock)
 const paid=s.patent.paid[i]||0
 h+=btn(paid>=r?say('เยี่ยมขั้นนี้แล้ว','Visited at this rank'):say('เยี่ยม 1 ช่วง · ','Visit for 1 period · ')+say(['บารมี','ความสงบ','ทอง'][i%3],['Prestige','Order','Gold'][i%3])+' +'+r*[3,4,8][i%3],'audienceH('+[i,r]+')',paid>=r)
 h+=btn(say('ปลดตำแหน่ง','Dismiss'),'dismissH('+i+',false)')
 }
 pop(houseName(i)+' · '+titleOf(i),(x?'<span style="display:block;aspect-ratio:2;border-radius:10px;'+palaceView(x.room)+'"></span>'+palaceName(x.room):say('เลือกตำหนักเพื่อแต่งตั้งกุ้ยเหริน · 10 ทอง','Choose a residence to appoint a Noble Lady · 10 gold'))+'<br>'+camp(i)+' · '+s.season.scores[i],h+btn(say('ทำเนียบฝ่ายใน','Court register'),'residences()'))
}
function grantH(i,r,k){
 const seats=s.patent.seats
 if(page!==14||!houses[i]||r!==(seats[i]?.rank||0)||titleBlock(i)||!Number.isInteger(k)||k<0||k>5||Object.values(seats).some(z=>z.room===k&&z!==seats[i]))return
 s.g-=10*(r+1)
 seats[i]={rank:r+1,room:k}
 signalFX("jade","gold")
 draw();suiteH(i)
}
function audienceH(i,r){
 if(page!==14||s.patent.seats[i]?.rank!==r||(s.patent.paid[i]||0)>=r)return
 s.patent.paid[i]=r
 signalFX("jade","gold")
 s[['r','o','g'][i%3]]+=r*[3,4,8][i%3]
 advance('palace');draw();suiteH(i)
}
function dismissH(i,yes){
 if(page!==14||!s.patent.seats[i])return
 dlg.close()
 if(!yes)return pop(houseName(i),say('คืนตำหนักและล้างยศทั้งหมด ไม่คืนทอง รางวัลที่รับแล้วจะไม่รีเซ็ต','Release the residence and remove all titles. No refund. Claimed rewards stay claimed.'),btn(say('ยืนยันปลด','Confirm dismissal'),'dismissH('+i+',true)')+btn(say('ยกเลิก','Cancel'),'suiteH('+i+')'))
 delete s.patent.seats[i];draw();residences()
}
