function thai87(){return ['หงส์คืนฟ้า','คำสัตย์ใต้ดอกเหมย','บัลลังก์เหล็ก','เงาในสายน้ำ','ระฆังของประชาชน','ศาลใต้แสงอรุณ']}
function text87(x,path){return ['หลักฐานมัดตัวผู้ดูแลประตูน้ำและพระมาตุจฉา เงินคืนสู่ชาวบ้านพร้อมชื่อที่หายไปจากทะเบียน','พันธมิตรช่วยกันรับรองตัวคนงานจนทุกคนได้ชื่อคืน แต่พระมาตุจฉาขอลี้ภัยไปชายแดน','ขุนนางยอมทำตามคำสั่งของพระองค์ ประตูน้ำถูกปิดตาย ในหมู่บ้านยังมีคนรอค่าจ้าง','พยานถอนตัวทีละคน เมื่อถึงคืนฝนตก ระฆังที่ไม่มีใครแตะต้องกลับดังขึ้นอีกครั้ง','คนงานที่รอดจากไฟหล่อระฆังใหม่ หลินเยว่รับกุญแจดอกที่สอง นับแต่นั้นต้องมีทั้งตราหงส์และเสียงระฆังจึงเปิดน้ำได้','อาลักษณ์ซ่งอ่านคำรับสารภาพของพระมาตุจฉากลางจัตุรัส ศาลเปิดบัญชีให้ทุกคนตรวจได้เป็นครั้งแรก'][x]+['<br>ซ่งเก็บสมุดเวรต้นฉบับไว้ให้คนรุ่นหลัง','<br>หลินเยว่แขวนป้ายชื่อที่เก็บจากคลองไว้ริมท่าน้ำ','<br>ซูทอชื่อคนงานทุกคนลงบนผืนผ้าส่งเข้าวัง'][path]}
function remember87(){
 if(s.n!==20)return
 const id=thai87().indexOf(s.end)
 if(id<0||![0,1,2].includes(s.path))return
 const b=s.ends87??={routes:[0,0,0,0,0,0],paid:0}
 b.routes[id]|=1<<s.path
}
function count87(){return s.ends87?.routes.filter(Boolean).length||0}
function ready87(i){return [1,3,6][i]<=count87()&&!(s.ends87.paid&(1<<i))}
function title87(){return tr48('สมุดสะสมตอนจบ','Ending gallery','结局图鉴')}
function link87(){return btn('❖ '+title87()+' · '+(count87()+total88())+'/20'+([0,1,2].some(ready87)||pending92()?' •':'')+' ›','gallery87()')}
function route87(k){return tr48(['หอจดหมายเหตุ','คลอง','โรงทอ'],['Archives','Canal','Silk mill'],['档案阁','运河','织坊'])[k]}
function art87(i){return art80(...[['events55',0],['heart',1],['chapter',3],['events55',1],['chapter',0],['chapter',1]][i])}
function gallery87(){
 const t=tr48,n=count87(),b=s.ends87
 let h=meter91()+link92()+btn(t('▶ ดูตอนจบที่สะสมไว้','▶ Replay collected endings','▶ 回顾已收集结局'),'replay91()',!(n+total88()))+link88()+'<h4>'+t('ฉาก 20 · ','Scene 20 · ','第20幕 · ')+n+'/6</h4><section class="rewards87">'+[1,3,6].map((v,i)=>{
 const paid=b?.paid&(1<<i)
 return btn(v+'/6<small>'+(paid?t('✓ รับแล้ว','✓ Claimed','✓ 已领取'):(ready87(i)?t('รับ ','Claim ','领取 '):'◇ ')+[25,60,150][i]+t(' ทอง',' gold','金'))+'</small>','claim87('+i+')',!ready87(i))
 }).join('')+'</section><section class="shelf80">'
 h+=names84().map((name,i)=>{
  const r=b?.routes[i]||0
  return btn('<span style="'+art87(i)+'" class="'+(r?'':'veil87')+'"></span>'+(r?'✓ ':'◇ ')+name+'<small>'+(r?[1,2,4].filter(bit=>r&bit).length+'/3':t('ดูเงื่อนไข','Requirements','条件'))+'</small>',r?'read87('+i+')':'rules87()')
 }).join('')+'</section>'+btn(t('ลำดับเงื่อนไขทั้ง 6 แบบ','All six rules in order','六种结局条件顺序'),'rules87()')
 dlg.close();pop(title87()+' · '+(n+total88())+'/20',t('รางวัลทองนับเฉพาะฉาก 20 · เริ่มรัชกาลใหม่ในช่องเดิมเพื่อเก็บเพิ่ม แต่ละตอนจบมีบันทึกย่อยตามทางเลือกฉาก 7','Gold rewards count scene 20 only. Start another reign in this slot to collect more. Scene 7 sets each ending’s variant.','金币奖励只计第20幕。同一存档开启新朝可继续收集。第7幕决定分支。'),h)
}
function rules87(){
 paths84()
 dlg.insertAdjacentHTML('beforeend',btn(title87(),'gallery87()'))
}
function claim87(i){
 if(![0,28,29].includes(page)||![0,1,2].includes(i)||!ready87(i))return
 s.ends87.paid|=1<<i
 s.g+=[25,60,150][i]
 dlg.close();draw();signalFX('jade','gold');gallery87()
}
function read87(i,k){
 const bits=s.ends87?.routes[i]
 if(!bits)return
 if(k==null)k=[0,1,2].find(j=>bits&(1<<j))
 if(![0,1,2].includes(k)||!(bits&(1<<k)))return
 const t=tr48
 const line=t(text87(i,k),[
 'The records expose the gatekeeper and the imperial aunt. The villagers recover their money and their names.',
 'Your allies vouch for the workers. Their names return to the roll, but the imperial aunt takes refuge at the border.',
 'The ministers obey. The gate is sealed forever. In the village, workers still wait for wages.',
 'One by one the witnesses withdraw. On a rainy night the untouched bell rings again.',
 'Survivors cast a new bell. Lin Yue holds the second key. Opening the gate now requires the seal and the bell.',
 'Song reads the imperial aunt’s confession in the square. For the first time everyone can inspect the accounts.'
 ][i]+'<br>'+['Song keeps the original watch register.','Lin Yue hangs the recovered name tags at the pier.','Su weaves the workers’ names into silk for the palace.'][k],
 ['证据指向闸官与皇姨，百姓取回银钱，也找回了姓名。','盟友为工人担保，众人恢复户籍，皇姨却逃往边关。','群臣服从，水闸永闭。村中仍有人等待工钱。','证人相继退出，雨夜无人触碰的钟再次鸣响。','幸存者铸新钟，林月接过第二把钥匙。此后开闸须有凤印与钟声。','宋在广场宣读皇姨的供词，百姓首次获准查账。'][i]+'<br>'+['宋保存了值班簿原件。','林月把寻回的名牌挂在码头。','苏把工人的名字织入上贡的绸缎。'][k])
 dlg.close();pop(names84()[i],scene91(i)+line,'<section class="rewards87">'+[0,1,2].map(j=>btn((k===j?'✓ ':'')+route87(j),'read87('+i+','+j+')',!(bits&(1<<j)))).join('')+'</section>'+btn(title87(),'gallery87()'))
 controls91()
}
