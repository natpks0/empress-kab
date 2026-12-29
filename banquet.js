let danceRun=null
function ballLink(){return btn('♫ '+say('งานเลี้ยงราชสำนัก','Imperial banquet')+' ›','go(22)')}
function galaStyle(i){return 'background-image:url(gala.webp);background-size:200% 200%;background-position:'+i*100+'% 87%'}
function dressTitle(i){return say(['ราตรีคราม','กุหลาบทอง'],['Midnight silk','Rose gold'])[i]}
function putGala(i){
 if(page!==22||i!==-1&&!s.ball?.robes.includes(i))return
 if(i===-1)delete s.w.gala
 else s.w.gala=i
 draw()
}
function ballUI(){
 let b=s.ball,live=period()===2,t=s.time.tick
 return '<section class="gala"><section class="galaPic"></section>'+link81()+'<h3>♫ '+say('งานเลี้ยงราชสำนัก','Imperial banquet')+'</h3><p>'+say('เข้าร่วมช่วงเย็น ใช้ 1 ช่วงเวลา · ทุกทางเลือกเพิ่มความสงบ 2','Attend at dusk for one period · All choices grant 2 order')+'</p>'+
 btn(live?say('รำพัด · รับบารมีตามคะแนน','Fan dance · Earn prestige'):say('ซ้อมรำพัด · ไม่เสียเวลา','Practice dance · Free'),'danceStart()')+
 (live?btn(say('สืบความลับหลังม่าน','Investigate behind the curtain'),'curtain('+t+')')+btn(say('ร่วมโต๊ะตามปกติ','Attend dinner'),'feast('+t+')'):btn(say('รอถึงเย็น · ผ่านเวลา ','Wait until dusk · ')+((6-period())%4),'waitDusk('+t+',false)'))+
 '<small>'+say('สถิติรำพัด ','Dance record ')+(b?.best||0)+'/8</small><section class="galaShelf">'+[0,1].map(i=>'<button aria-pressed="'+(s.w.gala===i)+'" onclick="putGala('+i+')" '+(b?.robes.includes(i)?'':'disabled')+'><span style="'+galaStyle(i)+'"></span>'+dressTitle(i)+'<small>'+(b?.robes.includes(i)?s.w.gala===i?'✓':say('สวมชุด','Wear'):i?say('หยุดแผนลับ','Stop the plot'):say('รำในงานได้ 5/8','Score 5/8 at dinner'))+'</small></button>').join('')+'</section>'+
 (s.w.gala!=null?btn(say('กลับชุดเดิม','Restore outfit'),'putGala(-1)'):'')+btn(say('กลับตำหนัก','Residence'),'go(7)')+'</section>'
}
function waitDusk(t,ok){
 if(page!==22||t!==s.time.tick||period()===2)return
 if(!ok)return pop(say('รอถึงเย็น','Wait until dusk'),say('จะข้ามช่วงเวลาที่เหลือ หยุดก่อนหากมีนัด','Time advances until dusk or your next appointment.'),btn(say('ยืนยัน','Confirm'),'waitDusk('+t+',true)'))
 dlg.close()
 while(period()!==2&&s.social.date?.t!==s.time.tick)advance('wait')
 draw()
 if(s.social.date?.t===s.time.tick)pop(say('ถึงเวลานัด','Meeting due'),dayText(),btn(say('เดินทาง','Travel'),'go(3)'))
 else timeNote=''
}
function curtain(t){
 if(page!==22||period()!==2||s.time.tick!==t)return
 const left=today()%2
 pop(say('จดหมายใต้ถาดชา','The hidden letter'),say('มีคนสับเปลี่ยนรายชื่อแขก! ตามคนที่มีครั่งแดงติดแขนเสื้อ','Someone changed the guest list! Follow the sleeve stained with red wax.')+'<br>'+say('คราบครั่งอยู่ฝั่ง','The stain is on the ')+say(['ซ้าย','ขวา'],['left','right'])[left], [0,1].map(j=>btn(say(['ตามคนซ้าย','ตามคนขวา'],['Follow left','Follow right'])[j],'endBall('+t+',1,'+j+')')).join(''))
}
function endBall(t,plot,v){
 if(page!==22||t!==s.time.tick||period()!==2)return
 const b=s.ball??={robes:[],best:0},win=plot?v===today()%2:v>=5
 let msg=''
 if(plot){if(win){s.e++;msg=say('หยุดแผนสำเร็จ · หลักฐาน +1','Plot stopped · Evidence +1')}else msg=say('คนร้ายหนีไปแล้ว','The culprit escaped')}
 else{b.best=Math.max(b.best,v);s.r+=v;msg=v+'/8 · '+say('บารมี +','Prestige +')+v}
 if(win&&!b.robes.includes(plot)){b.robes.push(plot);msg+='<br>✧ '+dressTitle(plot)}
 dlg.close();advance('feast');draw();signalFX('jade','gold')
 pop(say('จบงานเลี้ยง','After the banquet'),msg,win?btn(say('สวมชุด','Wear'),'dlg.close();putGala('+plot+')'):'')
}
function haltDance(){if(danceRun)clearTimeout(danceRun.timer);danceRun=null}
function danceStart(){
 if(page!==22)return
 haltDance()
 dlg.innerHTML='<section class="galaPic"></section><p>'+say('แตะฝั่งที่สว่างตามเสียงหยก 8 จังหวะ','Tap the lit side on each of 8 jade beats')+'</p><b id="steps">0 / 8</b><section class="pads"><button onclick="tapBeat(0)">◀</button><button onclick="tapBeat(1)">▶</button></section>'+btn(say('ยกเลิก','Cancel'),'haltDance();dlg.close()')
 dlg.showModal()
 danceRun={t:s.time.tick,n:0,hits:0,locked:true,timer:setTimeout(nextBeat,1200)}
}
function nextBeat(){
 const r=danceRun
 if(!r||!dlg.open||page!==22||document.hidden){haltDance();dlg.close();return}
 if(r.n===8){
 haltDance();dlg.close()
 if(period()===2)endBall(r.t,0,r.hits)
 else pop(say('ผลซ้อมรำ','Practice score'),r.hits+'/8')
 return
 }
 r.side=(today()+[0,1,0,0,1,0,1,1][r.n])%2
 r.n++;r.locked=false
 document.querySelectorAll('.pads button').forEach((b,i)=>b.className=i===r.side?'beat':'')
 $('#steps').textContent=r.n+' / 8 · ✦ '+r.hits
 signalFX('tap')
 r.timer=setTimeout(nextBeat,60000/84)
}
function tapBeat(i){
 const r=danceRun
 if(!r||r.locked)return
 r.locked=true
 if(r.side===i)r.hits++
 $('#steps').textContent=r.n+' / 8 · '+(r.side===i?'✓':'×')+' '+r.hits
 document.querySelectorAll('.pads button').forEach(b=>b.className='')
}
document.querySelector('dialog').addEventListener?.('cancel',haltDance)
