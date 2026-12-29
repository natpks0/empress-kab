petWords.push(['จิ้งจอกขาว','Snow fox'],['แพนด้าแดง','Red panda'],['กระเรียน','Crane'])
const treasures=[['กระถางธูปหงส์','Phoenix censer','บารมี +5','Prestige +5'],['ฉากหยก','Jade screen','สงบ +6','Order +6'],['พิณแดง','Vermilion zither','ทอง +12','Gold +12']]
function atlas36(i){return '<span class="gardenPic" style="background-image:url(bazaar.webp);background-size:300% 300%;background-position:'+([50,0,100,0,50,100][i])+'% '+(i<3?41:95)+'%"></span>'}
function petArt(i){return i<3?gardenArt(i):atlas36(i-3)}
function expandLabel(k){return k?say('หอสมบัติ','Treasure hall'):say('สวนตะวันออก','East garden')}
function upgrade36(k){
 return btn('✧ '+expandLabel(k)+say(' · ขยาย 60 ทอง',' · Expand 60 gold'),'extendWing('+k+',false)')
}
function extendWing(k,yes){
 if(![0,1].includes(k)||s.home['wing'+k]||![10,16,17].includes(page))return
 if(!yes)return pop(expandLabel(k),k?say('เปิดหอจัดแสดงเครื่องเรือนหายาก เลือกวางหนึ่งชิ้นเพื่อรับโบนัสเมื่อจิบชา เครื่องเรือนขายแยกชิ้นละ 30 ทอง','Display a rare furnishing to earn a tea bonus. Pieces cost 30 gold each.'):say('เพิ่มแปลงปลูกอีก 3 แปลง พร้อมจิ้งจอกขาว แพนด้าแดง และกระเรียน','Adds three flower beds, a snow fox, a red panda and a crane.'),btn(say('ยืนยัน · 60 ทอง','Confirm · 60 gold'),'extendWing('+k+',true)',s.g<60))
 if(s.g<60)return
 s.g-=60;s.home['wing'+k]=true
 if(!k){gardenStart();s.garden.bond.push(0,0,0);s.garden.plots.push(0,0,0)}
 else s.home.rare=[]
 dlg.close();go(k?10:16);signalFX('jade','gold')
}
function treasureRoom(){
 const h=s.home
 if(!h.wing1)return upgrade36(1)
 return '<section class="garden"><h3>✧ '+expandLabel(1)+'</h3><small>'+say('เลือกจัดแสดง 1 ชิ้น · รับโบนัสเมื่อจิบชา','Display one item · Bonus at tea')+'</small><section class="beds">'+treasures.map(([th,en,b,e],i)=>'<button aria-pressed="'+(h.display===i)+'" onclick="placeRare('+i+',false)">'+atlas36(i+3)+say(th,en)+'<small>'+say(b,e)+'</small>'+(h.display===i?'✓':h.rare.includes(i)?say('จัดวาง','Display'):say('30 ทอง','30 gold'))+'</button>').join('')+'</section></section>'
}
function placeRare(i,yes){
 let h=s.home
 if(page!==10||!h.wing1||!treasures[i]||h.display===i)return
 if(!h.rare.includes(i)){
 if(!yes)return pop(say(...treasures[i]),atlas36(i+3)+say(...treasures[i].slice(2)),btn(say('ซื้อและวาง · 30 ทอง','Buy & display · 30 gold'),'placeRare('+i+',true)',s.g<30))
 if(s.g<30)return
 s.g-=30;h.rare.push(i)
 }
 h.display=i;dlg.close();draw();signalFX('jade','gold')
}
function teaRare(){
 const i=s.home.display
 if(!s.home.wing1||!treasures[i])return ''
 s[['r','o','g'][i]]+=[5,6,12][i]
 return '<br>✧ '+say(...treasures[i])+' · '+say(...treasures[i].slice(2))
}
function bazaar(){
 return '<section class="bazaar" aria-hidden="true"><span>✧</span><span>✧</span><span>✧</span></section>'+(s.home.wing0?'':upgrade36(0))+(s.home.wing1?'':upgrade36(1))
}
