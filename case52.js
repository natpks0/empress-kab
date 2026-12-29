// Zero means an unrecorded reply from an earlier build.
function record52(i){
 if(!Array.isArray(s.log52)||s.log52.length!==s.n)s.log52=Array(s.n).fill(0)
 s.log52.push(i+1)
}
function answer52(n){
 if(n>=s.n)return -1
 if(n===6)return s.path
 if(n===14)return s.fire
 return [1,2,3].includes(s.log52?.[n])?s.log52[n]-1:-1
}
function icon52(k){
 const marks=[
 'M12 8h23l6 6v27H12z M18 17h15M18 23h10M18 29h6 M37 32a5 5 0 1 1-10 0a5 5 0 1 1 10 0',
 'M5 39Q18 38 24 23C42 1 47 31 24 23C2 31 6 1 24 23Q32 37 42 39M24 23V6',
 'M6 19h36v20H6zM6 19Q6 8 15 8H33Q42 8 42 19M6 25h36M21 22h6v8h-6z',
 'M4 29h40l-7 9H12zM24 28V6L39 24H24M20 11L9 24H20z',
 'M9 33Q14 31 14 20Q14 7 24 7Q34 7 34 20Q34 31 39 33zM20 37Q24 44 28 37',
 'M4 31Q25 41 44 31M24 34Q3 16 24 5Q44 17 24 34M24 34Q6 34 5 15L15 19M24 34Q42 34 43 15L33 19',
 'M31 20a10 10 0 1 1-1-1L8 40M12 36l5 5M17 31l5 5'
 ]
 return '<svg aria-hidden="true" viewBox="0 0 48 48"><path stroke="#ffdb94" stroke-width="2" stroke-linejoin="round" fill="none" d="'+marks[k]+'"/></svg>'
}
function case52(tab=0){
 const t=tr48,limit=Math.min(19,s.n),done=s.n===20
 const labels=[t('เบาะแส','Clues','线索'),t('บุคคล','People','人物'),t('เชื่อมโยง','Links','关联'),t('คำตอบ','Choices','决策')]
 const proof=s.e+(s.n>14?(s.fire===1?3:s.fire===2?1:0):0)
 const title=t('สมุดบันทึกคดี','Casebook','案件簿')
 const ribbon='<section class="tabs52">'+labels.map((l,j)=>'<button aria-pressed="'+(tab===j)+'" onclick="case52('+j+')">'+l+'</button>').join('')+'</section>'
 let h=''
 const row=(icon,title,detail)=>'<section class="entry52">'+icon+'<section><b>'+title+'</b><br>'+detail+'</section></section>'
 const no=n=>t('ฉาก ','Scene ','场景 ')+(n+1)
 if(tab===0){
 const kinds=[0,1,2,3,0,0,4,...[[0,5,5],[3,0,5],[1,1,5]][s.path??0],0,1,5,0,2,2,0,0,6,6]
 h=t('บันทึกคำให้การ ไม่ใช่คะแนนหลักฐาน','Statements and leads, separate from proof points.','证词与线索不等同于证据分数。')
 for(let n=limit;n>=0;n--){
 const a=scene(n)
 h+=row(icon52(kinds[n]),no(n)+' · '+a[0],a[1])
 }
 }else if(tab===1){
 const people=[
 [0,0,t('ผู้แจ้งเรื่องใบเบิก','Reported the warrant','报告领银文书')],[1,3,t('พยานที่ประตูคลัง','Treasury witness','库门证人')],
 [2,4,t('ผู้ขนหีบหลวง','Transported the chests','运送官箱')],[3,5,t('อดีตเจ้าของเรือ','Former boat owner','船只原主')],
 [5,-1,t('ผู้ต้องสงสัย · พบพร้อมแม่พิมพ์','Suspect found with the mould','嫌疑人持有印模'),t('นายคลัง','Treasurer','库官')],
 [6,-1,t('พยานเรื่องประตูน้ำ','Floodgate witness','水闸证人'),river],
 [10,1,t('ญาติของผู้มีชื่อในบัญชี','Relative on the register','名册当事人亲属')],
 [12,-1,t('ผู้ต้องสงสัย · ตรวจสอบบทบาทในโรงทอ','Person of interest at the mill','织坊相关嫌疑人'),aunt],
 [s.path===0?7:13,-1,t('พยานเอกสาร','Records witness','文书证人'),scribe]]
 if(s.path===2)people.push([7,-1,t('พยานโรงทอ','Mill witness','织坊证人'),'ช่างทอซู'])
 h=t('ผู้เกี่ยวข้องและผู้ต้องสงสัย ยังไม่ใช่คำตัดสิน','Witnesses and suspects. Roles do not establish guilt.','涉案人及嫌疑人，尚未定罪。')
 for(const [n,id,role,name] of people.filter(x=>x[0]<=limit).sort((a,b)=>a[0]-b[0]))h+=row(id<0?icon52(0):'<i style="'+faceStyle(id)+'"></i>',(name||names[id])+(id>=0?'　♥ '+s.a[id]:''),no(n)+' · '+role)
 }else if(tab===2){
 const edges=[[0,names[0],t('ใบเบิกประทับตรา','Sealed warrant','盖印文书'),t('ฮองเฮา','Empress','皇后')],[1,names[3],t('ปมด้ายแดง','Red knot','红绳结'),names[4]],[3,names[5],t('บัญชีซื้อขายเรือ','Boat ledger','船契'),names[0]],[5,t('นายคลัง','Treasurer','库官'),t('แม่พิมพ์','Mould','印模'),t('ตราหงส์','Seal','凤印')],[6,river,t('ระฆัง','Bell','铜铃'),t('ประตูน้ำ','Floodgate','水闸')],[9,[scribe,river,'ช่างทอซู'][s.path??0],t('รอยตราหรือธง','Mark or flag','印记或旗帜'),t('ดอกบัว','Lotus','莲花')],[12,aunt,t('ก่อตั้ง','Founded','创办'),t('โรงทอ','Mill','织坊')],[13,scribe,t('ลายเซ็น','Signature','签名'),t('ผู้ดูแลประตูน้ำ','Gatekeeper','水闸守卫')]]
 h=edges.filter(e=>e[0]<=limit).map(([n,a,b,c])=>'<section class="edge52"><b>'+a+'</b><small>◆ '+no(n)+'<br>'+b+'</small><b>'+c+'</b></section>').join('')
 }else{
 if(!s.n)h=t('ยังไม่ได้เลือกคำตอบ','No replies yet.','尚未选择。')
 for(let n=s.n-1;n>=0;n--){
 const i=answer52(n),a=scene(n)
 h+=row(icon52(0),no(n)+' · '+a[0],i<0?t('เซฟเดิมไม่ได้บันทึกคำตอบ','Not recorded in this older save.','旧存档未记录。'):['① ','② ','③ '][i]+a[i+2])
 }
 }
 const step=done?t('ปิดคดีแล้ว','Case closed','已结案'):t('ต่อไป · ','Next · ','下一步 · ')+no(s.n)+' · '+scene(s.n)[0]
 dlg.innerHTML='<section class="file52"><h3>'+title+'　'+s.n+'/20</h3><progress max="20" value="'+s.n+'"></progress><p>'+step+'<br>'+t('หลักฐานรวม ','Total proof ','总证据 ')+proof+'　·　'+t('ความสงบ ','Order ','治安 ')+s.o+'</p>'+ribbon+'<section class="pages52">'+h+'</section><section class="extras">'+(done?'':btn(t('ทำอะไรต่อ?','Next steps','下一步'),'dlg.close();steps50()'))+btn(t('ปิด','Close','关闭'),'dlg.close()')+'</section></section>'
 localize(dlg)
 if(!dlg.open)dlg.showModal()
 dlg.scrollTop=0
 dlg.querySelector?.('[aria-pressed="true"]')?.focus({preventScroll:true})
}
