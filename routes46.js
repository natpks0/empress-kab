function routeLink(){return btn('✧ '+say('เส้นทางเรื่องและภารกิจ','Story map & quests')+' · '+label75()+' ›','go(28)')}
function mode46(){return btn(say('ความยาก · ','Difficulty · ')+(s.guide46?say('ผ่อนคลาย','Relaxed'):say('ปกติ','Standard')),'difficulty46()')}
function difficulty46(){
 pop(say('ปรับความยาก','Difficulty'),say('โหมดผ่อนคลายลดโทษเมื่อถูกฝ่ายตรงข้ามโจมตีจาก 4 เหลือ 2 ความสงบ และช่วยเติมทองเมื่อเหลือต่ำกว่า 25 หนึ่งครั้งต่อช่วงเรื่อง','Relaxed mode reduces plot losses from 4 to 2 order and offers a top-up below 25 gold once per act.'),btn(s.guide46?say('ใช้โหมดปกติ','Use standard'):say('ใช้โหมดผ่อนคลาย','Use relaxed'),'s.guide46=!s.guide46;dlg.close();draw()'))
}
function act46(){return s.n<6?0:s.n<14?1:2}
function relief46(i){
 if(!s.guide46||s.n>=20||i!==act46()||s.g>=25||s.aid46?.includes(i))return
 ;(s.aid46??=[]).push(i);s.g=25;draw();signalFX('jade','gold')
}
function goals46(){
 return [
 [say('สืบคดีบรรณาการ','Trace the tribute'),s.n,6,20,0],
 [say('ตามรอยก่อนเพลิงไหม้','Investigate the fire'),s.n,14,25,0],
 [say('ตัดสินคดีประตูน้ำ','Resolve the floodgate case'),s.n,20,35,0],
 [say('ไขความลับวังชั้นใน','Inner palace secrets'),s.inner?.found.length||0,3,18,24],
 [say('ช่วยชาวบ้าน','Help the townsfolk'),s.outside?.helped.length||0,4,20,25],
 [say('จดหมายใต้เงาจันทร์','The Moonlit Letter'),s.moon?.path.length||0,5,20,23],
 [say('สงครามตระกูล','Clan rivalry'),s.clans?.log.length||0,6,20,21],
 [say('เปิดกิจการแห่งแรก','Start a business'),s.biz?.owns.some(k=>k>=3)?1:0,1,15,27]]
}
function goalReady46(){return goals46().filter((x,i)=>x[1]>=x[2]&&!s.payout46?.includes(i)).length}
function collect46(i){
 const q=goals46()[i]
 if((page!==28&&page!==11)||!q||q[1]<q[2]||s.payout46?.includes(i))return
 if(s.pin53===i)delete s.pin53
 ;(s.payout46??=[]).push(i);s.g+=q[3];draw();signalFX('jade','gold')
}
function routes46(){
 const n=s.n,act=act46()
 let h='<section class="route46"><h3>❖ '+say('เส้นทางตราหงส์','Phoenix Seal')+' · '+label75()+'</h3>'
 const rows=(list,selected)=>'<section class="fork46">'+list.map((v,i)=>'<span class="'+(selected===i?'taken':'')+'">'+(selected===i?'✓ ':'')+v+'</span>').join('')+'</section>'
 h+='<b>01–06 · '+(s.first?.[0]||say('คดีบรรณาการ','Tribute case'))+'</b><small>↓ 07</small>'+rows(say(paths,['Archives','Canal','Silk mill']),s.path)+'<small>↓ 08–14 ↓</small><b>15 · '+say('เพลิงในโรงทอ','The mill fire')+'</b>'+rows(say(['ช่วยคน','เก็บบัญชี','แบ่งกำลัง'],['Rescue','Ledger','Split forces']),s.fire)+'<small>↓ 16–20</small><b>♛ '+(n===20?s.end:say('บทสรุป 6 แบบ','6 possible endings'))+'</b>'
 h+=link84()+link87()
 h+='<b>21–40 · '+title75()+' · '+count75()+'/20</b>'
 h+=branches84()+map85()
 h+=btn(s.arc85?title85():s.seal75?title75():n===20?say('อ่านบทส่งท้าย','Read ending'):say('เล่นต่อ · ','Continue · ')+scene(n)[0],'go(0)')+mode46()
 if(s.guide46&&n<20&&s.g<25&&!s.aid46?.includes(act))h+=btn(say('ขอเสบียง · เติมทองให้ครบ 25','Request aid · Restore gold to 25'),'relief46('+act+')')
 return h+goals46().map(([name,v,t,g,p],i)=>{
 const done=s.payout46?.includes(i),ready=v>=t
 return (i===0||i===3?'<h3>'+say(i?'ภารกิจรอง':'ภารกิจหลัก',i?'Side quests':'Main quests')+'</h3>':'')+'<section class="goal46"><span>'+name+'<small>'+Math.min(v,t)+'/'+t+' · ✦ '+g+'</small></span>'+btn(done?'✓':ready?say('รับทอง','Claim'):say('ไปทำ','Go'),ready?'collect46('+i+')':'go('+p+')',done)+'</section>'
 }).join('')+btn(say('สมุดราชสำนัก','Journal'),'go(11)')+'</section>'
}
