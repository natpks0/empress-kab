const films80=[[0,'events55',0],[6,'events55',1],[14,'events55',2],[19,'events55',3],[21,'chapter',0],[27,'chapter',1],[36,'chapter',2],[40,'chapter',3],[41,'moon',0],[50,'inner',1],[55,'chapter',0],[60,'events55',3]]
function filmText80(i){
 if(i>=8)return verse86(i-8)
 return tr48([
 ['ตราหงส์','ก่อนเปิดคลังหนึ่งคืน','มีคนแตะต้องตราที่ไม่ควรมีใครแตะ'],
 ['เสียงระฆัง','เสียงระฆังลอดผ่านม่านหมอก','ใครบางคนกำลังรออยู่ริมน้ำ'],
 ['ไฟในโรงทอ','เปลวไฟลามถึงชั้นเก็บบัญชี','เสียงคนขอความช่วยเหลือดังอยู่หลังประตู'],
 ['ประตูน้ำ','น้ำเชี่ยวกลบเสียงขุนนาง','ถึงเวลาที่ทุกคนต้องฟังคำตัดสินของท่าน'],
 ['เรือเปล่า','ใต้แสงจันทร์ เรือส่งยาลำหนึ่งกลับเข้าฝั่ง','ไม่มีใครกล้าเปิดหีบที่มีเจ็ดตรา'],
 ['ห้องที่หายไป','อาลักษณ์คลี่ผังวังออกจนสุดโต๊ะ','ไม่มีห้องหมายเลขศูนย์ในแผ่นกระดาษนั้น'],
 ['แม่พิมพ์ในกองไฟ','ไฟลุกขึ้นที่โรงพิมพ์','ฉีหายเข้าไปในเงาหอระฆัง'],
 ['ก่อนอ่านคำพิพากษา','แสงแรกแตะยอดหลังคาท้องพระโรง','วันนี้ชื่อของใครจะกลับคืนสู่ทะเบียน']
 ],[
 ['Phoenix Seal','The night before the audit','Someone has touched the forbidden seal.'],
 ['Bell at night','A bell sounds through the mist.','Someone waits by the water.'],
 ['Mill fire','The flames reach the ledgers.','Behind the door, someone cries for help.'],
 ['Floodgate','The rushing water drowns out the ministers.','Now they must hear your verdict.'],
 ['Empty boat','A medicine boat returns in moonlight.','No one dares open the chest with seven seals.'],
 ['Missing ward','The scribe unfolds the palace plan.','There is no room zero.'],
 ['Burning press','The printing house catches fire.','Qi slips into the shadow of the bell tower.'],
 ['Before the verdict','Daybreak touches the court roof.','Whose names will return to the rolls?']
 ],[
 ['凤印','查库前夜','有人动了不该动的印。'],['夜钟','钟声穿过薄雾。','有人在水边等候。'],['织坊大火','火焰逼近账簿。','门后传来呼救声。'],['水闸','急流淹没群臣的声音。','他们该听你的判决了。'],['空船','月下药船归来。','无人敢开七印之箱。'],['消失的病房','书记展开宫图。','图中没有零号房。'],['印坊失火','印坊燃起大火。','齐消失在钟楼暗影里。'],['宣判之前','晨光照上殿顶。','谁的名字将重回户籍？']
 ])[i]
}
function unlocked80(i){
 const n=films80[i][0]
 if(n>40)return !!s.arc85&&41+count85()>=n
 return n<=20?s.n>=n:!!s.seal75&&number75()+1>=n
}
function link80(){
 return btn('▶ '+tr48('โรงภาพวังหลวง','Palace cinema','宫廷影厅')+' · '+films80.filter((_,i)=>unlocked80(i)).length+'/'+films80.length,'gallery80()')
}
function gallery80(){
 const t=tr48
 dlg.close()
 pop(t('โรงภาพวังหลวง','Palace cinema','宫廷影厅'),t('ปลดล็อกตามฉากเนื้อเรื่อง','Unlock by playing the story','随剧情解锁'),'<section class="shelf80">'+films80.map(([n,file,id],i)=>btn('<span style="'+art80(file,id)+'"></span>'+(unlocked80(i)?'▶ '+filmText80(i)[0]:'◇ '+t('ฉาก ','Scene ','场景 ')+(n<20?n+1:n)),'film80('+i+')',!unlocked80(i))).join('')+'</section>')
}
function art80(file,id){if(['moon','inner'].includes(file))return 'background:center/cover url('+file+'.webp)';return 'background-image:url('+file+'.webp);background-size:200% 200%;background-position:'+id%2*100+'% '+Math.floor(id/2)*100+'%'}
function auto80(n){
 const i=films80.findIndex(a=>a[0]===n)
 if(i>=0&&moving&&typeof document.createElement('dialog').showModal==='function'&&!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)film80(i)
}
function film80(i){
 if(!films80[i]||!unlocked80(i)||document.querySelector('dialog.film80'))return
 const [,file,id]=films80[i],a=filmText80(i),t=tr48
 const el=document.createElement('dialog'),still=!moving||window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
 el.className='film80 mode80'+id+(still?' quiet80':'')
 el.setAttribute('aria-label',a[0])
 const particles=Array.from({length:22},(_,j)=>'<i style="left:'+((j*37)%100)+'%;animation-delay:-'+j*.37+'s;animation-duration:'+(3+j%6)+'s;--s:'+(2+j%5)+'px"></i>').join('')
 el.innerHTML='<div class="stage80"><div class="shot80" style="'+art80(file,id)+'"></div><div class="glow80"></div><div class="dust80">'+particles+'</div>'+(i>=8?symbol86(i-8):'')+'<div class="wing80"></div><div class="wing80 right80"></div><div class="words80"><strong>❖ '+a[0]+' ❖</strong><div>'+a[1]+'</div><div>'+a[2]+'</div></div><button type="button">'+(still?t('ปิด','Close','关闭'):t('ข้าม','Skip','跳过'))+' ›</button><div class="line80"></div></div>'
 document.body.append(el)
 let timer
 el.addEventListener('close',()=>{clearTimeout(timer);el.remove()},{once:true})
 el.querySelector('button').onclick=()=>el.close()
 el.showModal()
 if(!still)timer=setTimeout(()=>el.close(),8000)
}
