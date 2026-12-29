function state59(){
 return s.rumors59??={heard:0,settled:0,items:[],paid:[]}
}
function queue59(day,who,act){
 const r=state59()
 r.best=Math.max(r.best||0,state58().trust);r.heard++
 r.items.push([day,who,act])
}
function link59(){
 const n=s.rumors59?.items.length||0
 return n?btn('✉ '+tr48('ข่าวลือรอสะสาง','Unanswered rumors','待处理传闻')+' · '+n+' ›','rumor59()'):''
}
function tasks59(){
 const r=s.rumors59,t=tr48
 const job=(id,name,v,max,g,task)=>[name,v,max,g,2,!!r?.paid.includes(id),task]
 return [
 job(22,t('คำตัดสินแรกของวังหลัง','First ruling','初次裁决'),s.court58?.last?1:0,1,15,t('ตัดสินคำร้องของไทเฮา','Rule on a petition','处理请示')),
 job(23,t('หยุดเสียงซุบซิบ','Silence the whispers','平息传言'),r?.settled||0,2,20,t('สะสางข่าวลือ','Resolve rumors','处理传闻')),
 job(24,t('คนสนิทของไทเฮา','Trusted adviser','太后心腹'),Math.max(r?.best||0,state58().trust),65,30,t('ความไว้วางใจสูงสุด','Peak trust','最高信任'))]
}
function open59(id){
 go(2)
 if(id===23&&s.rumors59?.items.length)rumor59()
 else audience58()
}
function rumor59(){
 const r=s.rumors59,t=tr48
 if(page!==2||!r?.items.length)return
 const [day,k,act]=r.items[0]
 const text=t([
 'มีคนอ้างว่าของกำนัลจากตำหนักนี้แลกกับยศใหม่ เหมยขอให้จักรพรรดิตรวจบัญชีของพระองค์',
 'มีข่าวว่าพระองค์จงใจดองคำร้องเพื่อรักษาฐานอำนาจ เหมยเสนอจัดงานเลี้ยงชี้แจงแทนพระองค์',
 'มีคนลือว่าพระองค์ลดยศเพราะหวงความโปรดปราน เหมยขอเข้าเฝ้าจักรพรรดิตามลำพัง'
 ],[
 'Gifts allegedly bought the promotion. Mei wants the Emperor to audit your accounts.',
 'Some say the ruling protected your allies. Mei offers to host a banquet in your place.',
 'Jealousy is blamed for the demotion. Mei requests a private audience with the Emperor.'
 ],['传言有人送礼换取晋位，梅妃请求皇帝查账。','传言您借留任庇护亲信，梅妃请代您设宴说明。','传言您因争宠而降位，梅妃请求单独面圣。'])[act]
 const diff=Math.min(12,s.p.j[k]),risk=Math.min(8,100-s.p.j[k])
 const favor=s.love
 dlg.close()
 pop(t('ข่าวลือในวังหลัง','Court rumors','后宫传闻'),t('วันที่ ','Day ','第')+day+' · '+names[k]+' · '+acts58()[act]+'<br><br>'+text+
 '<br><br>'+t('ความโปรดปราน · ท่าน ','Favor · You ','恩宠 · 您 ')+favor.f+' / '+t('เหมย ','Mei ','梅妃 ')+favor.m,
 '<section class="answers59">'+btn(t('ชี้แจงต่อจักรพรรดิ','Address the Emperor','面圣澄清')+'<small>'+t('ท่าน +4 · ริษยา ','You +4 · Envy ','您 +4 · 嫉妒 ')+'+'+risk+'</small>','answer59('+day+',0)')+
 btn(t('ให้เหมยเป็นผู้ไกล่เกลี่ย','Let Mei mediate','请梅妃调解')+'<small>'+t('เหมย +4 · สงบ +4 · ริษยา −','Mei +4 · Order +4 · Envy −','梅妃 +4 · 治安 +4 · 嫉妒 −')+diff+'</small>','answer59('+day+',1)')+
 btn(t('เปิดบันทึกให้ไทเฮาตรวจ','Show the records to the Dowager','呈交太后核查')+'<small>'+t('ทอง −10 · ไว้วางใจ +','Gold −10 · Trust +','黄金 −10 · 信任 +')+Math.min(5,100-state58().trust)+'</small>','answer59('+day+',2)',s.g<10)+'</section>')
}
function answer59(day,i){
 const r=s.rumors59,t=tr48
 if(page!==2||r?.items[0]?.[0]!==day||![0,1,2].includes(i)||i===2&&s.g<10)return
 const k=r.items.shift()[1]
 r.settled++
 if(i===0){s.love.f+=4;s.p.j[k]=Math.min(100,s.p.j[k]+8)}
 if(i===1){s.love.m+=4;s.o+=4;s.p.j[k]=Math.max(0,s.p.j[k]-12)}
 if(i===2){s.g-=10;s.court58.trust=Math.min(100,s.court58.trust+5)}
 r.best=Math.max(r.best||0,s.court58.trust)
 dlg.close();draw();signalFX('jade','gold')
 pop(t('สะสางข่าวลือแล้ว','Rumor resolved','传闻已平息'),names[k]+' · '+t('ริษยา ','Envy ','嫉妒 ')+s.p.j[k]+'<br>'+t('ความโปรดปราน · ท่าน ','Favor · You ','恩宠 · 您 ')+s.love.f+' / '+t('เหมย ','Mei ','梅妃 ')+s.love.m+'<br>'+t('ไทเฮาไว้วางใจ ','Trust ','信任 ')+s.court58.trust+'/100',link59())
}
