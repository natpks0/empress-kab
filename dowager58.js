function state58(){
 return s.court58||{ranks:[1,1,1],trust:50,last:0,who:0,act:0}
}
function audienceLink58(){
 const t=tr48
 return '<section class="link58">'+btn('❀ '+t('วังหลัง · เข้าเฝ้าไทเฮา','Inner court · Empress Dowager','后宫 · 太后召见')+'<small>'+(state58().last===today()?t('ดูผลวันนี้','Review ruling','今日裁决'):t('มีคำร้องใหม่','New petition','新请示'))+' ›</small>','audience58()')+'</section>'
}
function ranks58(){return tr48(['กุ้ยเหริน','ผิน','เฟย','กุ้ยเฟย'],['Noble Lady','Concubine','Consort','Noble Consort'],['贵人','嫔','妃','贵妃'])}
function acts58(){return tr48(['เลื่อนยศ','คงยศ','ลดยศ'],['Promote','Retain','Demote'],['晋位','留任','降位'])}
function petition58(i){
 const t=tr48
 return [
 t('เหลียนเปิดยุ้งข้าวช่วยคนในวังโดยไม่รอคำสั่ง ขุนนางขอให้ลงโทษ แต่นางกำนัลยื่นฎีกาขอให้ยกย่องนาง','Lian opened the granary without orders. Officials demand punishment, but the maids petition for recognition.','莲妃擅开粮仓救人，官员请罚，宫女请赏。'),
 t('เหมยได้ที่นั่งข้างจักรพรรดิในงานเลี้ยง ทั้งที่ชิงเป็นผู้จัดงาน หากยกย่องเหมยอีก ตำหนักอื่นจะคิดอย่างไร','Mei sat beside the Emperor at the feast Qing organized. What will the other houses think if Mei is honored again?','清妃筹办宴会，梅妃却坐在皇帝身旁。再赏梅妃，各宫会怎么想？'),
 t('ชิงยกผ้าไหมพระราชทานให้ครอบครัวทหาร การช่วยเหลือครั้งนี้ควรได้รับรางวัลหรือถือว่าผิดธรรมเนียม','Qing gave imperial silk to soldiers’ families. Should generosity outweigh a breach of etiquette?','清妃把御赐丝绸送给将士家眷，该赏善心还是罚失礼？')
 ][i]
}
function plan58(act){
 const d=state58(),who=(today()-1)%3,rank=d.ranks[who]
 const change=[1,0,-1][act],next=rank+change
 const enabled=d.last<today()&&next>=0&&next<=3&&(act!==0||s.g>=20)
 const wished=s.p.j[who]>=60?(rank>0?2:1):s.a[who]>=60&&rank<3&&s.g>=20?0:1
 const trust=act===wished?6:-3
 return {who,rank,next,enabled,wished,trust,heart:[8,3,-10][act],envy:[-8,-5,15][act],favor:[-2,1,3][act],mei:who===1?[6,0,-4][act]:0}
}
function audience58(){
 if(page!==2)return
 const d=state58(),t=tr48,p=plan58(1),done=d.last>=today(),r=ranks58(),a=acts58()
 const cards=d.ranks.map((rank,i)=>'<section class="rank58 '+(i===p.who?'focus58':'')+'"><i style="'+faceStyle(i)+'"></i><b>'+(english?names[i]:names[i].replace("พระสนม",""))+'</b><small>'+r[rank]+'<br>♥ '+s.a[i]+' · '+t('ริษยา','Envy','妒')+' '+s.p.j[i]+'</small></section>').join('')
 const options=a.map((label,i)=>{
 const q=plan58(i)
 return btn(label+(i!==1&&r[q.next]?' → '+r[q.next]:'')+(i===0?' · 20 '+t('ทอง','gold','金'):''),'confirm58('+today()+','+i+')',!q.enabled)
 }).join('')
 dlg.innerHTML='<section class="dowager58"><span class="hall59" aria-hidden="true"></span><h3>'+t('ตำหนักไทเฮา','Dowager’s residence','太后寝宫')+'</h3><small>'+dayText()+' · '+t('ความไว้วางใจ','Trust','信任')+' '+d.trust+'/100</small>'+link59()+'<section class="ranks58">'+cards+'</section><p>'+petition58(p.who)+'</p>'+
 (done?'<b>✓ '+a[d.act]+' · '+names[d.who]+' · '+r[d.ranks[d.who]]+'</b><p>'+t('กลับมาเข้าเฝ้าได้ในวันถัดไป','Return on the next game day.','次日可再觐见。')+'</p>':'<b>'+t('ไทเฮาเสนอให้','The Dowager recommends','太后建议')+' '+a[p.wished]+'</b><small>'+t('วันละ 1 ครั้ง · ใช้เวลา 1 ช่วง · แตะเพื่อดูผลก่อนยืนยัน','Once per game day · One period · Tap to preview','每日一次 · 消耗一个时段 · 点击预览')+'</small>'+options)+
 '<small>'+r.join(' ‹ ')+'</small>'+btn(t('ปิด','Close','关闭'),'dlg.close()')+'</section>'
 localize(dlg);if(!dlg.open)dlg.showModal();dlg.scrollTop=0
}
function confirm58(day,i){
 if(page!==2||day!==today()||![0,1,2].includes(i))return
 const q=plan58(i),t=tr48,r=ranks58()
 if(!q.enabled)return
 const diff=(v,x)=>{const n=Math.max(0,Math.min(100,v+x))-v;return (n>0?'+':'')+n}
 const d=state58(),bonus=d.trust<70&&d.trust+q.trust>=70?2:0
 dlg.close()
 pop(acts58()[i]+' · '+names[q.who],r[q.rank]+' → '+r[q.next]+
 '<br>♥ '+diff(s.a[q.who],q.heart)+' · '+t('ริษยา','Envy','妒')+' '+diff(s.p.j[q.who],q.envy)+
 '<br>'+t('ความไว้วางใจของไทเฮา','Dowager trust','太后信任')+' '+diff(d.trust,q.trust)+
 '<br>'+t('ความโปรดปรานของท่าน','Your favor','您的恩宠')+' '+(q.favor>0?'+':'')+q.favor+
 (q.mei?'<br>'+t('ความโปรดปรานของเหมย','Mei’s favor','梅妃恩宠')+' '+(q.mei>0?'+':'')+q.mei:'')+
 (i===0?'<br>'+t('ทอง −20','Gold −20','黄金 −20'):'')+(bonus?'<br>'+t('บารมี +2','Authority +2','威望 +2'):'')+
 '<br>'+t('ใช้เวลา 1 ช่วง','Costs one period','消耗一个时段'),btn(t('ยืนยันคำตัดสิน','Confirm ruling','确认裁决'),'rule58('+day+','+i+')')+btn(t('ย้อนกลับ','Back','返回'),'audience58()'))
}
function rule58(day,i){
 if(page!==2||day!==today()||![0,1,2].includes(i))return
 const q=plan58(i)
 if(!q.enabled)return
 const d=s.court58=state58(),clamp=x=>Math.max(0,Math.min(100,x))
 if(d.trust<70&&d.trust+q.trust>=70)s.r+=2
 week61(true).court++
 queue59(day,q.who,i)
 d.last=day;d.who=q.who;d.act=i;d.trust=clamp(d.trust+q.trust);d.ranks[q.who]=q.next
 state59().best=Math.max(state59().best||0,d.trust)
 s.a[q.who]=clamp(s.a[q.who]+q.heart);s.p.j[q.who]=clamp(s.p.j[q.who]+q.envy)
 s.love.f+=q.favor;s.love.m+=q.mei
 if(i===0)s.g-=20
 advance('audience');dlg.close();draw();signalFX('jade','gold')
 pop(acts58()[i]+' · '+names[q.who],ranks58()[q.rank]+' → '+ranks58()[q.next]+'<br>'+tr48('ความไว้วางใจของไทเฮา','Dowager trust','太后信任')+' '+d.trust+'/100',link59())
}
