function verse86(i){
 const t=tr48,prince=prince74(s.arc85?.prince??0)
 return [
 t(['หยกใต้หมอน','คืนนั้น '+prince+' ได้รับหยกเพียงครึ่งซีก','อีกด้านของหยกมีชื่อใครอีกคน'],['Half a jade','That night, '+prince+' found half a jade.','It bore another child’s name.'],['枕下半玉','那夜，'+prince+'收到半块玉。','背面刻着另一个孩子的名字。']),
 t(['เสียงที่หายไป','อวี้ยกค้อนขึ้น แต่ยังไม่ยอมตีระฆัง','“ถ้าแม่ข้าเป็นโจรจริง เหตุใดนางจึงมีหยกอีกครึ่ง”'],['A missing note','Yu lifts his mallet but the bell stays silent.','“If Mother was a thief, why did she hold the other half?”'],['无声之钟','玉举起钟槌，却迟迟不敲。','“娘若是贼，另一半玉为何在她手里？”']),
 t(['น้ำใต้หอหลวง','น้ำเย็นไหลผ่านข้อเท้า เสียงเคาะดังขึ้นสามครั้ง','หลังลูกกรง มีคนยื่นมือออกมา'],['Beneath the hall','Cold water rises. Three knocks.','A hand reaches through the bars.'],['殿下暗潮','冷水漫过脚踝。三声轻叩。','一只手从铁栏后伸出。']),
 t(['สองนามใต้ตรามังกร',prince+' ขอให้ถอยบัลลังก์ออกไปหนึ่งก้าว','“วันนี้ข้าอยากยืนข้างอวี้”'],['Two names, one seal',prince+' steps away from the throne.','“Today I stand beside Yu.”'],['龙印下的两个名字',prince+'走下御阶。','“今日我要与玉并肩而立。”'])
 ][i]
}
function symbol86(i){
 const half='<path fill="url(#jade86)" d="M50 9A41 41 0 0 0 50 91L50 62A12 12 0 0 1 50 38Z"/><path d="M38 19Q-2 50 38 81M32 42l-7 8 7 8" fill="none"/>'
 const jade='<g class="left86">'+half+'</g><g class="right86"><g transform="translate(100 0) scale(-1 1)">'+half+'</g></g>'
 const bell='<g class="bell86"><circle cx="50" cy="14" r="9" fill="none"/><circle cx="50" cy="79" r="8"/><path d="M15 78Q25 68 25 44C25 10 75 10 75 44Q75 68 85 78Z" fill="url(#brass86)"/><path d="M25 42H75M23 66H77M50 45l9 9-9 9-9-9Z" fill="none"/></g>'
 const waves='<g stroke="#b4efff" fill="none">'+[0,1,2].map(j=>'<ellipse class="ripple86" style="animation-delay:'+j*1.2+'s" cx="50" cy="65" rx="39" ry="11"/>').join('')+'<path fill="url(#brass86)" d="M49 24Q41 41 43 46A7 7 0 0 0 57 46Q59 41 49 24Z"/></g>'
 return '<svg class="sig86" viewBox="0 0 100 100" aria-hidden="true"><defs><linearGradient id="jade86" x2="1" y2="1"><stop stop-color="#caffdf"/><stop offset=".5" stop-color="#197664"/><stop offset="1" stop-color="#073731"/></linearGradient><linearGradient id="brass86"><stop stop-color="#833b15"/><stop offset=".48" stop-color="#ffe68b"/><stop offset="1" stop-color="#632912"/></linearGradient></defs><g stroke="#ffe19b" stroke-width="1.6" fill="#ffe19b">'+[half,bell,waves,jade][i]+'</g></svg>'
}
function link86(){
 const t=tr48
 return btn('❖ '+t('ห้องลับหอระฆัง','Bell tower secret','钟楼密室')+(count85()<20?t(' · จบฉาก 60',' · Finish 60',' · 完成第60幕'):s.arc85.secret?' ✓':' ›'),'secret86()',count85()<20)
}
function secret86(){
 if(page!==0||count85()!==20)return
 const t=tr48,a=s.arc85,c=a.secret
 const lead=a.log[14]?t('คนคัดทะเบียนที่ท่านช่วยไว้ส่งกุญแจให้อวี้','The clerk you rescued gives Yu a key.','获救的书记把钥匙交给玉。'):t('ร่องใต้แม่พิมพ์ที่ท่านเก็บมาพอดีกับกลอนลับ','The die you saved fits a hidden latch.','你保住的印模恰好扣住暗锁。')
 const lines=t(['ในห้องมีแผ่นทองแดงจารึกชื่อผู้ช่วยเด็กออกจากกองไฟสิบสองคน อวี้ถามว่า “แม่ข้าเคยขอให้เก็บรายชื่อนี้ไว้ เราควรทำอย่างไร”','อ่านชื่อทั้งสิบสองในพิธีหลวง','ส่งสำเนาให้ครอบครัวทั้งสิบสอง','ระฆังดังสิบสองครั้ง ก่อนเสียงสุดท้ายจะจาง อวี้ได้ยินทั้งวังเรียกชื่อแม่ของเขา','เช้าวันถัดมา ครอบครัวทั้งสิบสองนำดอกเหมยมาวางที่ประตูวังโดยมิได้นัดหมาย'],['A bronze tablet names twelve rescuers. “Mother kept their names safe,” Yu says. “What should we do?”','Read the names at court','Send copies to the families','Twelve bells sound. Before the last fades, the court speaks his mother’s name.','At dawn all twelve families leave plum blossoms at the palace gate.'],['铜牌刻着十二位救人的恩人。玉问：“娘一直守着名单，我们该怎么办？”','在大典上宣读','抄送十二户人家','钟响十二声，满朝齐念母亲的名字。','清晨，十二户人家不约而同在宫门献上梅花。'])
 const rewards=t(['บารมี +8','ความสงบ +8'],['Prestige +8','Order +8'],['威望 +8','安定 +8'])
 dlg.close()
 pop(prince74(a.prince)+' · '+t('สิบสองเสียง','Twelve bells','十二声钟'),lead+'<br>'+lines[0],'<section class="scene61">'+(c?'<p>✓ '+lines[c]+' · '+rewards[c-1]+'<br>'+lines[c+2]+'</p>':[1,2].map(k=>btn(lines[k]+'<small>'+rewards[k-1]+'</small>','answer86('+k+')')).join(''))+'</section>')
}
function answer86(k){
 if(page!==0||count85()!==20||s.arc85.secret||![1,2].includes(k))return
 s.arc85.secret=k;s[k===1?'r':'o']+=8
 dlg.close();draw();signalFX('jade','gold');secret86()
}
