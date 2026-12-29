let awakened=false,musicOn=audible,pondOn=audible
try{
 musicOn=(localStorage.getItem('ek.music')??(audible?'on':'off'))==='on'
 pondOn=(localStorage.getItem('ek.pond')??(audible?'on':'off'))==='on'
}catch{}
const tracks={}
function playScene(){
 if(!awakened||typeof Audio!=='function')return
 const court=[2,6,14,15,22].includes(page)
 const wanted=document.hidden?[]:[musicOn&&(court?'council':'lotus'),pondOn&&!court&&'pond']
 for(const k of Object.keys(tracks))if(!wanted.includes(k))tracks[k].pause()
 for(const k of wanted.filter(Boolean)){
 let a=tracks[k]
 if(!a){a=tracks[k]=new Audio(k+'.mp3');a.loop=true;a.volume=volume99(k)}
 if(a.paused!==false)a.play().catch(()=>{})
 }
}
document.addEventListener?.('click',()=>{awakened=true;playScene()})
document.addEventListener?.('visibilitychange',playScene)
function mixButtons(){
 return [musicOn,pondOn].map((on,i)=>btn((i?say('บรรยากาศ','Ambience'):say('เพลง','Music'))+' · '+(on?say('เปิด','On'):say('ปิด','Off')),'mixToggle('+i+')')).join('')
}
function mixToggle(i){
 if(i)pondOn=!pondOn;else musicOn=!musicOn
 try{localStorage.setItem(i?'ek.pond':'ek.music',(i?pondOn:musicOn)?'on':'off')}catch{}
 draw()
}
const heirs=[['องค์ชายเหิง','Prince Heng','ราชศาสตร์','Statecraft','บารมี +12','Prestige +12'],['องค์ชายรุ่ย','Prince Rui','พิชัยสงคราม','Strategy','ความสงบ +12','Order +12'],['องค์ชายอัน','Prince An','การคลัง','Finance','ทอง +100','Gold +100']]
function heirText(i,k=0){return say(heirs[i][k],heirs[i][k+1])}
function heirScores(){
 return s.lineage.finalScores??s.lineage.skills.map((row,i)=>row.reduce((a,b)=>a+b,0)+Math.min(...row)*2+(i===0&&s.a[4]>=60?2:0))
}
function heirOrder(){let p=heirScores();return [0,1,2].sort((a,b)=>p[b]-p[a]||a-b)}
function teach(i,n){
 if(page!==15||n!==s.lineage.log.length||n>=6)return
 pop(heirText(i),say('ใช้เวลา 1 ช่วง','Costs one period')+(n===5?tr48('<br>จบบทนี้จะปิดเวลาส่วนตัวและล็อกคะแนน','<br>This lesson ends family time and locks scores.','<br>本课后结束亲子时光并锁定成绩。'):''),heirs.map((_,k)=>btn(heirText(k,2)+' +'+(i===k?5:3),'lesson('+[i,k,n]+')')).join(''))
}
function lesson(i,k,n){
 const l=s.lineage
 if(page!==15||!heirs[i]||!heirs[k]||n!==l.log.length||n>=6)return
 l.skills.forEach((row,j)=>{if(j===i)row[k]+=k===i?5:3;else row[(n+j)%3]++})
 l.log.push([i,k]);if(n===5)l.finalScores=heirScores();advance('study');dlg.close();signalFX('scroll','ink');draw()
}
function coronate(yes){
 let l=s.lineage,i=heirOrder()[0]
 if(page!==15||l.crown!==null||l.log.length!==6)return
 if(!yes)return pop(heirText(i),heirText(i,4),btn(say('ยืนยันสถาปนา','Confirm succession'),'coronate(true)'))
 l.crown=i;s[['r','o','g'][i]]+=[12,12,100][i];dlg.close();draw();rite()
}
function cameo(i){
 return '<span class="cameo" style="background-position:'+i%3*50+'% '+(i>2?100:0)+'%"></span>'
}
function academy(){
 const l=s.lineage,n=l.log.length,p=heirScores(),w=heirOrder()[0]
 const action=l.crown!==null?btn(say('ชมพิธีอีกครั้ง','Replay ceremony'),'rite()'):n===6?btn(say('สถาปนา ','Crown ')+heirText(w),'coronate(false)'):''
 return '<section class="royals"><h3>❖ '+say('ศึกชิงบัลลังก์','Imperial succession')+' · '+n+'/6 ❖</h3><section class="extras">'+btn(say('ผังราชวงศ์','Dynasty tree'),'royalTree()')+btn(say('บันทึกการอบรม','Study records'),'studyLog()')+'</section>'+careLink74()+action+heirOrder().map((i,j)=>
 '<section class="son '+(j?'':'first')+'"><span>'+cameo(i)+(n<6?btn(say('อบรม','Train'),'teach('+i+','+n+')'):'')+'</span><span><b>'+(l.crown===i?'♛ ':j+1+'. ')+heirText(i)+' <em>✦ '+p[i]+'</em></b>'+
 l.skills[i].map((v,k)=>'<label>'+(i===k?'✧ ':'')+heirText(k,2)+'<progress max="42" value="'+v+'"></progress>'+v+'</label>').join('')+'<small>'+say('เมื่อครองตำแหน่ง ','As heir · ')+heirText(i,4)+'</small></span></section>').join('')+
 '<small>'+say('✧ วิชาถนัด +5 · วิชาอื่น +3 · อีกสององค์ฝึกเอง +1','✧ Talent +5 · Other +3 · Rivals train +1')+'</small>'+btn(say('กลับท้องพระโรง','Return to court'),'go(2)')+'</section>'
}
function studyLog(){
 pop(say('บันทึกการอบรม','Study records'),say('คะแนนรวมทุกวิชา บวกสองเท่าของวิชาที่ต่ำสุด เหิงได้เพิ่ม 2 เมื่อสัมพันธ์ถึง 60 หากเสมอเรียงตามเหิง รุ่ย อัน','Total plus twice the weakest skill. Heng gets 2 at 60 affection. Ties favor Heng, Rui, then An.')+'<br>'+s.lineage.log.map(([i,k],j)=>'<br>'+(j+1)+' · '+heirText(i)+' · '+heirText(k,2)+' +'+(i===k?5:3)).join(''))
}
function royalTree(){
 const l=s.lineage
 pop(say('ราชวงศ์หย่งเฉิน','House of Yongchen'),say('จักรพรรดิและฮองเฮา','Emperor and Empress'),
 '<section class="ancestors">'+[3,4].map((i,j)=>'<span>'+cameo(i)+(j?say('ฮองเฮา','Empress'):say('หย่งเฉิน','Yongchen'))+'</span>').join('')+'</section><section class="branches">'+heirs.map((_,i)=>'<button onclick="princeCard('+i+')">'+cameo(i)+heirText(i)+'<small>'+(l.crown===i?say('♛ รัชทายาท','♛ Heir'):'✦ '+heirScores()[i])+'</small></button>').join('')+'</section>')
}
function princeCard(i){
 dlg.close()
 const l=s.lineage
 pop(heirText(i),cameo(i)+say('วิชาถนัด · ','Talent · ')+heirText(i,2)+'<br>'+say(['“ข้าจะเปิดประตูวังรับฎีกาด้วยตนเอง”','“ชัยชนะที่ดีที่สุดคือพาทหารทุกคนกลับบ้าน”','“ท้องพระคลังเต็มแล้ว ยุ้งข้าวชาวบ้านเล่า?”'][i],['“I will hear petitions at the palace gate.”','“Victory means bringing every soldier home.”','“The treasury is full. What of the village granaries?”'][i]),btn(say('ผังราชวงศ์','Dynasty tree'),'dlg.close();royalTree()'))
}
function rite(){
 const i=s.lineage.crown
 if(page!==15||i===null)return
 signalFX('jade','gold')
 pop(say('พระราชพิธีสถาปนา','Investiture'),'<span class="rite">'+cameo(i)+cameo(5)+'<b>'+heirText(i)+'</b></span>'+say('ขอประกาศแต่งตั้งเป็นองค์รัชทายาท','Named heir to the imperial throne')+'<br>'+say('ได้รับแล้ว · ','Already granted · ')+heirText(i,4))
}
