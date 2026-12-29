const moments56=[2,5,9,13,17]
function queue56(actor){
 if(!moments56.includes(s.n))return
 const list=s.visits56??=[]
 if(list.some(v=>v.n===s.n))return
 const pool=[0,1,2,3,4].filter(id=>!list.some(v=>v.id===id))
 const id=pool[Math.floor(Math.random()*pool.length)]
 list.push({n:s.n,id,actor,result:0})
}
function link56(){
 const list=s.visits56||[]
 if(!list.length)return ''
 const count=list.filter(v=>!v.result).length
 return '<section class="bell56">'+btn('✦ '+tr48('เสียงกระซิบในวัง','Palace whispers','宫中密语')+' · '+(count?tr48('รอคำตอบ ','Pending ','待处理 ')+count:tr48('ดูบันทึก','Review','回顾'))+' ›','whispers56()')+'</section>'
}
function tales56(){
 const t=tr48
 return [
 [t('ที่นั่งข้างบัลลังก์','A seat by the throne','御座之侧'),t('มีคนสลับป้ายชื่อในงานเลี้ยง ทุกตำหนักคิดว่าพระองค์จงใจให้คนโปรดนั่งแทนผู้อาวุโส','Someone switched the banquet cards. The court thinks you put a favorite above an elder.','有人调换了席签，各宫都以为您偏爱亲信。'),t('ตรวจป้ายก่อนเปิดงาน','Check the seating cards','核对席签')],
 [t('สำเนาในแขนเสื้อ','A hidden copy','袖中密信'),t('คนส่งสารลอบคัดจดหมายของพระองค์ไว้หนึ่งฉบับ มีคนเสนอทองแลกกับชื่อผู้รับ','A courier copied your letter. Someone offered gold for the recipient’s name.','信使抄下了您的信，有人出金买收信人的姓名。'),t('ตามตัวคนส่งสาร','Find the courier','追查信使')],
 [t('ปิ่นหยกสองอัน','Twin jade pins','双玉簪'),t('ปิ่นที่พระองค์มอบเป็นรางวัลมีของเลียนแบบ ผู้รับทั้งสองกำลังโต้เถียงกันว่าใครได้ของจริง','A prize hairpin has been copied. Two courtiers are arguing over who received the original.','赏赐的玉簪出现了仿品，两人为真伪争执不休。'),t('สอบถามช่างหยก','Ask the jeweler','询问玉匠')],
 [t('พยานที่หายตัว','The empty chair','失踪的证人'),t('พยานไม่มาตามนัด บนเก้าอี้มีถุงเงินกับกระดาษเขียนว่า “ความเงียบมีราคา”','A witness left a purse and a note on an empty chair. “Silence has a price.”','证人没有赴约，椅上留下钱袋和字条：“沉默有价。”'),t('ตามหาพยาน','Find the witness','寻找证人')],
 [t('แสงโคมลวง','A false signal','假灯号'),t('มีคนแขวนโคมรหัสของตำหนักเราไว้ที่ประตูต้องห้าม หากยามเปิดประตู ความผิดจะตกอยู่กับพระองค์','Our signal lantern hangs at a forbidden gate. If the guards open it, you will be blamed.','禁门挂着本宫的信号灯，若守卫开门，您将被问责。'),t('ตรวจเวรยาม','Check the watch','核查守卫')]]
}
function trust56(a){return s.p.j[a]>=60||s.a[a]<30?0:s.a[a]>=60?2:1}
function whispers56(i){
 const list=s.visits56||[],t=tr48
 if(!list.length)return
 if(i==null)i=list.findIndex(v=>!v.result)
 if(i<0)i=list.length-1
 const v=list[i],a=v.actor,[title,detail,action]=tales56()[v.id],choice=answer52(v.n-1)
 const level=v.result?v.level:trust56(a)
 const prev=list.slice(0,i).reverse().find(x=>x.actor===a&&x.result)
 const memory=choice<0?'':t('ครั้งนั้นพระองค์เลือก','You once chose','当时您选择了')+' “'+scene(v.n-1)[choice+2]+'”'
 const tone=t(['เรื่องนี้อาจถึงหูคนอื่นก่อนค่ำ','ขอให้ข้าตรวจสอบให้แน่ใจก่อน','ข้าจะรักษาความลับนี้ด้วยชีวิต'],['By dusk others may know.','Let me check the facts first.','I will guard this secret with my life.'],['入夜前或许就传开了。','请让我先查清。','我会誓死守密。'])[level]
 const history=prev?t(['','ครั้งก่อนพระองค์ไว้วางใจข้า','ครั้งก่อนเราร่วมกันไกล่เกลี่ย'],['','Last time you trusted me.','Last time we made peace together.'],['','上次您信任了我。','上次我们一起调解。'])[prev.result]:''
 const outcomes=t(['ข่าวรั่วถึงฝ่ายตรงข้าม · บารมี −3','หยุดข่าวลือได้ · ความสงบ +3','ปกป้องความลับสำเร็จ · บารมี +4 • ความสงบ +3'],['Betrayed · Authority −3','Rumor stopped · Order +3','Secret kept · Authority +4 • Order +3'],['泄密 · 威望 −3','平息流言 · 治安 +3','守密成功 · 威望 +4 • 治安 +3'])
 const tabs=list.map((x,j)=>'<button aria-pressed="'+(i===j)+'" onclick="whispers56('+j+')">'+(x.result?'✓ ':'◆ ')+x.n+'</button>').join('')
 const done=v.result===2?t('ไกล่เกลี่ยแล้ว','Mediated','已调解')+' · ♥ +'+v.gain+' • '+t('ริษยา','Jealousy','嫉妒')+' −'+v.drop:outcomes[level]
 dlg.innerHTML='<section class="whisper56"><h3>'+title+'</h3><section class="tabs52">'+tabs+'</section><small>'+t('หลังฉาก ','After scene ','第')+v.n+'</small><p>'+detail+'</p><section class="confide56"><i style="'+faceStyle(a)+'"></i><section><b>'+names[a]+'</b><br>♥ '+(v.result?v.heart:s.a[a])+' · '+t('ริษยา ','Jealousy ','嫉妒 ')+(v.result?v.envy:s.p.j[a])+'</section></section><blockquote>'+[history,memory,tone].filter(Boolean).join('<br>')+'</blockquote>'+
 (v.result?'<p>✓ '+done+'</p>':(level===0?'<p class="risk56">'+t('⚠ เสี่ยงถูกหักหลัง หากมอบหมายงานนี้ บารมี −3','⚠ Betrayal if entrusted · Authority −3','⚠ 委托会遭背叛 · 威望 −3')+'</p>':'')+
 btn(t('มอบหมายให้','Entrust','委托')+' '+names[a]+' · '+action,'resolve56('+i+',1)')+
 btn(t('ไกล่เกลี่ยเอง · เพิ่มสัมพันธ์ ลดริษยา','Mediate · Improve bond, ease jealousy','亲自调解 · 增好感，减嫉妒'),'resolve56('+i+',2)'))+
 btn(v.result?t('ปิด','Close','关闭'):t('ไว้ตัดสินใจทีหลัง','Decide later','稍后决定'),'dlg.close()')+'</section>'
 localize(dlg);if(!dlg.open)dlg.showModal();dlg.scrollTop=0
}
function resolve56(i,result){
 const v=s.visits56?.[i]
 if(!v||v.result||page!==0||![1,2].includes(result))return
 const a=v.actor
 Object.assign(v,{level:trust56(a),heart:s.a[a],envy:s.p.j[a],result})
 if(result===2){
  v.gain=Math.min(6,100-s.a[a]);v.drop=Math.min(12,s.p.j[a])
  s.a[a]+=v.gain;s.p.j[a]-=v.drop
 }else if(!v.level)s.r-=3
 else{s.o+=3;if(v.level===2)s.r+=4}
 draw();whispers56(i)
}
