function stats84(){
 return {proof:s.e+(s.fire===1?3:s.fire===2?1:0),allies:friends(),order:s.o,prestige:s.r,wins:s.p.wins,rescue:s.fire!==1}
}
function result84(k,v){
 if(k===2&&v.rescue&&v.allies>=3)return 4
 if(k===1&&v.proof>=10&&v.wins>=5)return 5
 if(v.proof>=8&&v.order>=60)return 0
 if(v.allies>=3)return 1
 return v.prestige>=120?2:3
}
function predict84(k){
 const v=stats84()
 if(s.p.used!==19&&danger()>=55)v.order-=s.guide46?2:4
 v.order=Math.max(0,v.order+[-3,2,5][k]+(s.w.r===1?2:0))
 v.prestige+=(k===0?7:0)+(s.w.r===0?2:0)
 if(k===1)v.proof++
 if(k===2&&s.p.j[3]<60&&s.a[3]<60&&s.a[3]+18>=60)v.allies++
 return result84(k,v)
}
function names84(){
 return tr48(['หงส์คืนฟ้า','คำสัตย์ใต้ดอกเหมย','บัลลังก์เหล็ก','เงาในสายน้ำ','ระฆังของประชาชน','ศาลใต้แสงอรุณ'],['Phoenix ascendant','Plum blossom oath','Iron throne','Shadows in the water','Bell of the people','Dawn tribunal'],['凤归九天','梅下之誓','铁王座','水中暗影','百姓之钟','黎明之庭'])
}
function link84(){
 return btn('♛ '+(s.n===19?tr48('ดูผลคาดการณ์ก่อนเลือก','Preview the verdict','预览结局'):tr48('เงื่อนไข 6 ตอนจบ','Six ending paths','六种结局条件'))+' ›','paths84()')
}
function paths84(){
 const t=tr48,v=stats84(),past=s.n===20,labels=names84()
 const meter=(label,x,y)=>label+' '+(past?'≥ '+y:x+'/'+y+(x>=y?' ✓':t(' · ขาด ',' · Need ',' · 差 ')+(y-x)))
 const allies=meter(t('พันธมิตร','Allies','盟友'),v.allies,3)
 const proof=n=>meter(t('หลักฐานรวม','Evidence','证据'),v.proof,n)
 const fire=t('ฉาก 15 เลือกช่วยคนหรือแบ่งกำลัง','Scene 15 · Rescue or split forces','第15幕救人或分兵')+(s.n<15?'':v.rescue?' ✓':' ✕')
 const rules=[
 [proof(8),meter(t('ความสงบ','Order','安定'),v.order,60)],
 [allies],
 [meter(t('บารมี','Prestige','威望'),v.prestige,120)],
 [t('เมื่อไม่เข้าเงื่อนไขข้อใดข้างต้น','When no earlier rule applies','未满足以上条件')],
 [fire,allies,t('ฉาก 20 เลือกข้อ 3','Scene 20 · Choice 3','第20幕选三')],
 [proof(10),meter(t('หยุดแผนลับสำเร็จ','Plots stopped','阻止阴谋'),v.wins,5),t('ฉาก 20 เลือกข้อ 2','Scene 20 · Choice 2','第20幕选二')]]
 let h='<section class="paths84">'
 if(s.n===19)h+='<div class="forecast84"><b>'+t('หากเลือกตอนนี้','If you decide now','此刻选择')+'</b>'+[0,1,2].map(i=>'<p>'+(i+1)+'. '+scene(19)[i+2]+'<br>↳ '+labels[predict84(i)]+'</p>').join('')+'</div>'
 if(past)h+='<b>♛ '+s.end+'</b>'
 h+=[4,5,0,1,2,3].map((id,j)=>'<article><b>'+(j+1)+' · '+labels[id]+'</b><br>'+rules[id].join('<br>')+'</article>').join('')
 h+='<small>'+t('พันธมิตรต้องมี ♥ 60 ขึ้นไปและริษยาต่ำกว่า 60 · ฉาก 15 เก็บบัญชีได้หลักฐานเพิ่ม 3 แบ่งกำลังได้ 1','Allies need 60 affection and envy below 60. Scene 15 adds 3 evidence for the ledger or 1 for splitting forces.','盟友需好感至少60且嫉妒低于60。第15幕保账加3证据，分兵加1。')+'</small></section>'
 dlg.close();pop(t('บทส่งท้ายฉาก 20','Scene 20 endings','第20幕结局'),t('เกมเลือกข้อแรกที่ผ่านครบหลังตอบฉาก 20','First matching rule after the final choice wins.','第20幕选择后按顺序取首个符合的结局。'),h)
}
function branches84(){
 const t=tr48,a=s.seal75||[],n=a.length
 const fork=t(['ท่าน้ำ','หลังเวที'],['Pier','Backstage'],['码头','后台'])
 const court=t(['เปิดบัญชี','ให้พยานขึ้นศาล'],['Open ledger','Call witnesses'],['公开账本','证人出庭'])
 const branch=(step,list)=>'<b>'+step+'</b><section class="fork46 duo84">'+list.map((name,i)=>'<span class="'+(a[step-21]===i?'taken':'')+'">'+(a[step-21]===i?'✓ ':'')+name+'</span>').join('')+'</section>'
 return '<section class="map84">'+branch(25,fork)+'<small>'+score75()+'</small>'+branch(40,court)+'<small>'+(n===20?close75():t('เลือกแนวทางที่สะสมได้ 10 ขึ้นไป รวมคำตอบสุดท้าย','Reach 10 in your chosen route including the last answer.','所选路线含最后一答须达10。'))+'</small>'+btn('❀ '+title83()+' · '+count83()+'/3 ›','go(1);journal83()')+'<small>'+t('ฉากลับ · จบเรื่องส่วนตัวทั้งสามเพื่อเปิดนัดลับยามสาม','Secret · Complete all three stories for Midnight Meeting','完成三段私事开启三更密会')+'</small>'+btn('❖ '+t('หลังม่านหยก','Behind the jade curtain','玉帘之后')+' ›','go(9);secret61()')+'</section>'
}
