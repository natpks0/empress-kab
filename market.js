function openMarket(){
 gardenStart()
 s.market??={treats:0,fed:0}
 const m=s.market
 if(m.day!==today())Object.assign(m,{day:today(),bought:[0,0,0,0],done:[false,false,false],claimed:[false,false,false]})
}
function marketTabs(){
 return '<section class="marketTabs">'+say(['สวน','ตลาดหลวง','กระเป๋า','งานวันนี้'],['Garden','Market','Bag','Daily']).map((x,i)=>'<button aria-pressed="'+(page===16+i)+'" onclick="go('+(16+i)+')">'+x+(i===3&&s.market.done.some((v,j)=>v&&!s.market.claimed[j])?' •':'')+'</button>').join('')+'</section>'
}
function petLevel(i){return Math.min(5,1+Math.floor(s.garden.bond[i]/20))}
function petYield(i,extra=0){return 1+Math.floor((s.garden.bond[i]+extra)/40)}
function costAt(i){return i===3?15:(today()-1)%3===i?6:10}
function goodsName(i){return i===3?say('ขนมสัตว์เลี้ยง','Pet treat'):say(...flora[i])}
function stock(i){return i===3?s.market.treats:s.garden.flowers[i]}
function trade(i,buy,d){
 if(page!==17||d!==today()||![0,1,2,3].includes(i))return
 let m=s.market,c=costAt(i)
 if(buy){
 if(s.g<c||m.bought[i]>=(i===3?1:3))return
 s.g-=c;m.bought[i]++
 if(i===3)m.treats++;else s.garden.flowers[i]++
 }else{
 if(i===3||stock(i)<1)return
 s.g+=4;s.garden.flowers[i]--
 }
 draw();signalFX('jade','gold')
}
function feedPet(i){
 let m=s.market,g=s.garden
 if(page!==18||i!==g.pet||!m.treats||m.fed===today()||petLevel(i)===5)return
 m.treats--;m.fed=today();g.bond[i]=Math.min(100,g.bond[i]+10)
 draw();signalFX('jade','rose')
 pop(say(...petWords[i]),petArt(i)+'♥ +10 · Lv.'+petLevel(i))
}
function dailyGold(i){return [8,12,18][i]}
function cashTask(i,d){
 let m=s.market
 if(page!==19||today()!==d||m.day!==d||!m.done[i]||m.claimed[i])return
 m.claimed[i]=true;s.g+=dailyGold(i);draw();signalFX('jade','gold')
}
function marketUI(){
 const m=s.market,g=s.garden,p=g.pet,d=today()
 let h=marketTabs()+'<section class="garden"><h3>❖ '+say(['ตลาดหลวง','กระเป๋าไอเทม','ภารกิจประจำวัน'],['Imperial market','Inventory','Daily tasks'])[page-17]+' ❖</h3>'
 if(page===17)h+=bazaar()+btn(say('♛ โรงประมูล · สมุดสมบัติ','♛ Auction · Collection'),'go(20)')+'<small>'+say('ดอกไม้ลดราคาวันนี้ · ','Today’s special · ')+goodsName((d-1)%3)+'</small>'+[0,1,2,3].map(i=>{
 let left=(i===3?1:3)-m.bought[i]
 return '<section class="stall">'+(i===3?petArt(p):gardenArt(i+3))+'<span>'+goodsName(i)+' ×'+stock(i)+'<small>'+say('ซื้อได้อีก ','Left today ')+left+'</small></span>'+btn(say('ซื้อ ','Buy ')+costAt(i),'trade('+[i,1,d]+')',!left||s.g<costAt(i))+(i===3?'':btn(say('ขาย 4','Sell 4'),'trade('+[i,0,d]+')',!stock(i)))+'</section>'
 }).join('')+'<small>'+say('ราคาต่อชิ้นเป็นทอง สินค้าเติมทุกเช้า','Prices in gold per item. Stock resets at dawn.')+'</small>'
 if(page===18)h+='<section class="beds">'+flora.map((f,i)=>'<span>'+gardenArt(i+3)+say(...f)+' ×'+stock(i)+'</span>').join('')+'</section>'+handmade.map((a,i)=>'<section class="craftRow"><span>'+say(...a)+' ×'+g.gifts[i]+'</span>'+btn(say('ทำ','Make'),'makeGift('+i+')',!canMake(i))+btn(say('มอบ','Give'),'pickGuest('+i+')',!g.gifts[i])+'</section>').join('')+petArt(p)+say(...petWords[p])+' · Lv.'+petLevel(p)+' · ♥ '+g.bond[p]+'<br>'+goodsName(3)+' ×'+m.treats+btn(m.fed===d?say('ให้ขนมแล้ว','Already fed'):petLevel(p)===5?say('ระดับสูงสุด','Max level'):say('ให้ขนม · ♥ +10','Feed · ♥ +10'),'feedPet('+p+')',!m.treats||m.fed===d||petLevel(p)===5)+'<small>'+say('เลือกสัตว์ในสวน ให้ขนมวันละครั้ง ระดับ 3 และ 5 เพิ่มดอกไม้จากการเล่น','Select your pet in the garden. Feed once daily. Levels 3 and 5 increase flower rewards.')+'</small>'
 if(page===19)h+='<small>'+say('รับทองก่อนเปลี่ยนวันในเกม','Claim before the next game day')+'</small>'+say(['เก็บเกี่ยวดอกไม้','ทำของขวัญ','มอบของทำมือ'],['Harvest flowers','Craft a gift','Give a handmade gift']).map((x,i)=>'<section class="stall task"><span>'+x+'<small>✦ '+dailyGold(i)+say(' ทอง',' gold')+'</small></span>'+btn(m.claimed[i]?'✓':m.done[i]?say('รับทอง','Claim'):say('ไปทำ','Go'),m.done[i]?'cashTask('+[i,d]+')':'go(16)',m.claimed[i])+'</section>').join('')
 return h+btn(say('กลับตำหนัก','Return to residence'),'go(7)')+'</section>'
}
