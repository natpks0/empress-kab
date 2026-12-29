const heirlooms=[
 ['แจกันคราม','Blue porcelain'],['กระต่ายหยก','Jade rabbit'],['กระจกสำริด','Bronze mirror'],
 ['พัดม่วง','Violet fan'],['เข็มกลัดบัว','Ruby lotus'],['ตรามังกร','Dragon seal'],
 ['มงกุฎหงส์','Phoenix crown'],['ไข่มุกราตรี','Moon pearl'],['มังกรทอง','Golden dragon']]
const gradeOf=i=>Math.floor(i/3)
const relicName=i=>say(...heirlooms[i])
const relicPrice=i=>[15,35,65][gradeOf(i)]
function auctionStart(){
 const c=s.vault??={items:{},prizes:[]},d=today()
 if(c.day===d)return
 const i=(d-1)*4%9
 Object.assign(c,{day:d,lot:i,merchant:(i+5)%9,offer:relicPrice(i),ceiling:relicPrice(i)+5*Math.floor(Math.random()*4),closed:false})
}
function relicPic(i){
 return '<span class="relicPic" style="background-position:'+i%3*50+'% '+Math.floor(i/3)*50+'%"></span>'
}
function lotCard(i){
 return '<span class="tier'+gradeOf(i)+'">'+relicPic(i)+relicName(i)+'<small>'+['Rare','Epic','Legendary'][gradeOf(i)]+'</small></span>'
}
function auctionUI(){
 const c=s.vault,i=c.lot,m=c.merchant,d=c.day,n=c.offer,price=relicPrice(m)+20
 const bid=v=>btn('✦ '+v,'buyLot('+[d,0,v,'false']+')',s.g<v)
 const own=k=>!!c.items[k]
 return '<section class="garden vault"><h3>♛ '+say('โรงประมูล','Auction house')+' · '+say('วันที่ ','Day ')+d+'</h3>'+
 '<section class="displayLots"><section>'+lotCard(i)+(own(i)?'✓':c.closed?say('ถอนตัวแล้ว','Withdrawn'):'<small>'+say('เสนอทอง','Bid gold')+'</small>'+bid(n)+bid(n+10)+btn(say('ถอนตัว','Withdraw'),'withdrawLot('+d+',false)'))+'</section>'+
 '<section>'+lotCard(m)+'<small>'+say('พ่อค้าลึกลับ','Mystery trader')+'</small>'+(own(m)?'✓':period()<2?say('มาช่วงเย็นและกลางคืน','Evening & night'):btn(say('ซื้อ ','Buy ')+price,'buyLot('+[d,1,price,'false']+')',s.g<price))+'</section></section>'+
 '<small>'+say('หักทองเฉพาะเมื่อชนะ หากมีคนสู้ราคา ยอดถัดไปเพิ่ม 5 ทอง เปลี่ยนสินค้าทุกเช้า','Pay only on winning. A rival counterbid raises the next offer by 5. New lots each morning.')+'</small>'+
 '<h3>'+say('สมุดสมบัติราชวงศ์','Royal collection')+' · '+Object.keys(c.items).length+'/9</h3>'+
 [0,1,2].map(k=>'<section class="beds">'+[0,1,2].map(x=>{let j=k*3+x;return '<button aria-pressed="'+own(j)+'" onclick="inspectLot('+j+')">'+lotCard(j)+(own(j)?'✓':'◇')+'</button>'}).join('')+'</section>'+btn((c.prizes.includes(k)?'✓ ':say('ครบชุด · ','Full set · '))+say('บารมี +','Prestige +')+(k+1)*5,'rewardSet('+k+')',c.prizes.includes(k)||!fullSet(k))).join('')+btn(say('กลับตลาดหลวง','Back to market'),'go(17)')+'</section>'
}
function inspectLot(i){
 const a=s.vault.items[i]
 pop(relicName(i),relicPic(i)+(a?say('วันที่ ','Day ')+a.day+' · '+(a.shop?say('พ่อค้าลึกลับ','Trader'):say('ประมูล','Auction'))+' · ✦ '+a.paid:say('ยังไม่มี · ราคาเริ่มต้น ','Missing · Opening price ')+relicPrice(i)))
}
function buyLot(d,shop,price,ok){
 const c=s.vault
 if(page!==20||c.day!==d||today()!==d)return
 const i=shop?c.merchant:c.lot
 if(c.items[i]||price>s.g||(shop?period()<2||price!==relicPrice(i)+20:c.closed||![c.offer,c.offer+10].includes(price)))return
 if(!ok)return pop(relicName(i),relicPic(i)+say('ทองคงเหลือหากซื้อสำเร็จ ','Gold left on purchase ')+(s.g-price),btn(say('ยืนยัน ','Confirm ')+price,'buyLot('+[d,shop,price,'true']+')'))
 dlg.close()
 if(!shop&&price<c.ceiling){
 c.offer=price+5;draw();signalFX('scroll','ink')
 return pop(say('ขุนนางสู้ราคา','A noble counters'),say('ยังไม่เสียทอง · ราคาถัดไป ','No gold spent · Next bid ')+c.offer)
 }
 s.g-=price;c.items[i]={day:d,shop,paid:price};draw();signalFX('jade','gold')
 pop(relicName(i),relicPic(i)+say('เพิ่มในสมุดสมบัติแล้ว','Added to your collection'))
}
function withdrawLot(d,ok){
 if(page!==20||today()!==d||s.vault.day!==d||s.vault.items[s.vault.lot])return
 if(!ok)return pop(say('ถอนตัวจากการประมูล','Withdraw'),say('จะเสนอราคาอีกครั้งได้พรุ่งนี้','You can bid again tomorrow.'),btn(say('ยืนยัน','Confirm'),'withdrawLot('+d+',true)'))
 s.vault.closed=true;dlg.close();draw()
}
function fullSet(k){return [0,1,2].every(x=>s.vault.items[k*3+x])}
function rewardSet(k){
 if(page!==20||![0,1,2].includes(k)||!fullSet(k)||s.vault.prizes.includes(k))return
 s.vault.prizes.push(k);s.r+=5*(k+1);draw();signalFX('jade','gold')
}
