const deeds=[['บ้านริมน้ำ','Riverside home',50],['ที่ดินตลาด','Market lot',45],['ที่ดินหมู่บ้าน','Village lot',45],['โรงชา','Tea house',35],['ร้านผ้าปัก','Silk shop',35]]
function bizLink(){return btn('❖ '+say('บ้านและกิจการ','Property & business'),'go(27)')}
function bizInit(){s.biz??={owns:[],crew:[-1,-1],day:today(),book:[],spent:0,total:0,rest:0}}
function deedName(i){return say(...deeds[i])}
function estimate44(){
 let b=s.biz,income=0,wages=0
 b.crew.forEach((k,i)=>{
 if(!b.owns.includes(i+3))return
 income+=8+Math.floor((s.outside?.fame||0)/25)
 if(k!==-1){income+=10+Math.floor(s.town.hearts[k]/10)+Math.min(5,s.town.jobs[k]);wages+=5}
 })
 return [income,wages]
}
function settleBiz(){
 const b=s.biz
 if(b.day>=today())return
 const [r,w]=estimate44()
 if(r){s.g+=r-w;b.total+=r-w;b.book.unshift([b.day,r,w]);b.book.length=Math.min(7,b.book.length)}
 b.day=today()
}
function purchase44(i,ok){
 let b=s.biz
 if(page!==27||!deeds[i]||b.owns.includes(i)||i>=3&&!b.owns.includes(i-2))return
 let price=deeds[i][2]
 if(s.g<price)return
 if(!ok)return pop(deedName(i),say('ทองหลังซื้อ ','Gold after purchase ')+(s.g-price),btn(say('ยืนยันซื้อ ','Confirm purchase ')+price,'purchase44('+i+',true)'))
 s.g-=price;b.spent+=price;b.owns.push(i);dlg.close();draw();signalFX('jade','gold')
}
function staff44(i,k){
 const b=s.biz
 if(page!==27||!b.owns.includes(3+i)||k!==-1&&(Math.floor(k/2)!==i||!locals43[k]||s.town.hearts[k]<10))return
 b.crew[i]=k;draw()
}
function restHome44(){
 const b=s.biz
 if(page!==27||!b.owns.includes(0)||b.rest===today()||due42())return
 b.rest=today();s.o+=3;advance('rest');draw();pop(deedName(0),say('สงบ +3','Order +3'))
}
function bizUI(){
 let b=s.biz,[r,w]=estimate44()
 const owned=i=>b.owns.includes(i)
 const buy=i=>owned(i)?'<b>✓ '+deedName(i)+'</b>':btn(deedName(i)+' · '+deeds[i][2]+say(' ทอง',' gold'),'purchase44('+i+',false)',s.g<deeds[i][2])
 let h='<section class="excursion"><h3>❖ '+say('บ้านและกิจการ','Property & business')+'</h3><section class="paper40">'+say('คาดการณ์วันพรุ่งนี้','Next dawn')+'<br>'+say('รายรับ ','Income ')+r+' − '+say('ค่าแรง ','Wages ')+w+' = <b>+'+(r-w)+'</b><br>'+say('กำไรสะสม ','Trading profit ')+b.total+' · '+say('ลงทุน ','Invested ')+b.spent+'</section><small>'+say('เงินเข้าทุกเช้าในเกม ผลตอบแทนเพิ่มตามชื่อเสียงและความสนิท','Paid at dawn in game. Renown and friendship increase earnings.')+'</small>'+buy(0)
 if(owned(0))h+=btn(say('พักที่บ้าน · สงบ +3 · 1 ช่วง','Rest at home · Order +3 · 1 period'),'restHome44()',b.rest===today())
 for(let i of [0,1]){
 h+='<section class="road43"><section class="townPic" style="background-position:center '+i*100+'%"></section>'+buy(i+1)+'<br>'+(owned(i+1)?buy(i+3):say('ซื้อที่ดินก่อนเปิด','Land required for ')+deedName(i+3))
 if(owned(i+3)){
 h+='<small>'+say('จ้างได้ 1 คน · ต้องมี ♥ 10 · ค่าแรงวันละ 5','One worker · Requires 10 hearts · 5 gold per day')+'</small>'
 for(let k of [2*i,2*i+1])h+=btn(localTitle(k)+' ♥ '+s.town.hearts[k]+' · '+(b.crew[i]===k?say('เลิกจ้าง','Dismiss'):say('จ้าง','Hire')),'staff44('+i+','+(b.crew[i]===k?-1:k)+')',s.town.hearts[k]<10)
 }
 h+='</section>'
 }
 return h+'<h3>'+say('บัญชี 7 วันล่าสุด','Last 7 trading days')+'</h3>'+b.book.map(([d,r,w])=>'<p>'+say('วันที่ ','Day ')+d+'　'+r+' − '+w+' = +'+(r-w)+'</p>').join('')+'<b>'+say('สุทธิหลังหักเงินลงทุน ','Net after investment ')+(b.total-b.spent)+'</b>'+btn(say('กลับเมือง','Back to town'),'go(25)')+'</section>'
}
