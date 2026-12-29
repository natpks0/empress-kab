function faction70(){
 return tr48(['เหลียน · ฝ่ายคลัง','เหมย · ฝ่ายพิธีการ','ชิง · ฝ่ายทหาร'],['Lian · Treasury','Mei · Ceremonies','Qing · Military'],['莲 · 库务','梅 · 礼仪','清 · 军务'])
}
function active70(round){return s.pact70?.round===round?s.pact70:null}
function loyalty70(i){return s.a[i]-s.p.j[i]+5*state58().ranks[i]}
function pactUI70(e){
 const t=tr48,r=e.chapter.round,p=active70(r)
 if(!p)return !e.done&&e.i===0?btn('✧ '+t('เลือกพันธมิตรประจำรอบ','Choose a round ally','选择本轮盟友')+' ›','choose70()'):''
 const name=faction70()[p.who]
 if(!e.done&&e.i===1&&!p.result)return '<div class="guide62"><small>'+note71(p)+'</small>'+btn('✉ '+t('สารลับจากซูหลาน','Sulan’s secret letter','苏兰密函')+' ›','letter70()')+'</div>'
 return '<div class="guide62"><b>'+name+'</b><small>'+(p.result?'':note71(p)+'<br>')+(p.result===2?t('เปลี่ยนฝ่าย · แรงสนับสนุน −10','Defected · Support −10','倒戈 · 支持 −10'):t('พันธมิตร · แรงสนับสนุน +10 ถึง +15','Allied · Support +10–15','结盟 · 支持 +10–15'))+'</small></div>'
}
function choose70(){
 const e=event67(),r=e.chapter.round,t=tr48
 if(page!==2||e.done||e.i!==0||active70(r))return
 dlg.close()
 pop(t('สัญญาสามตำหนัก','House pact','三宫盟约'),t('เลือกได้หนึ่งฝ่ายต่อรอบ รับแรงสนับสนุน +10 เมื่อขอแรงพันธมิตร (+15 ในตำหนักที่เลือก) ก่อนเสียงที่สองซูหลานจะทาบทามฝ่ายนี้ ทำตามคำขอเสียงแรก ภักดี +10 และเผยความลับ หากขัดใจ −5 ต่ำกว่า 20 อาจย้ายฝ่าย','Choose one faction per round for +10 when calling on allies (+15 in their own house). Before vote two Sulan approaches them. Honor the first request to learn a secret and gain 10 loyalty, otherwise lose 5. Below 20 risks defection.','每轮可结盟一次，求助时支持 +10（本宫 +15）。第二票前苏兰会拉拢盟友，首票如愿可知秘密，忠诚+10，否则−5。低于20可能倒戈。'),'<section class="scene61">'+faction70().map((name,i)=>btn(name+'<small>'+t('ภักดี ','Loyalty ','忠诚 ')+loyalty70(i)+'<br>'+wish71(i)[0]+(s.confide71?.includes(i)?'<br>“'+wish71(i)[1]+'”':'')+'</small>','sign70('+r+','+i+')')).join('')+btn(t('กลับไปลงเสียง','Back to vote','返回投票'),'hall67()')+'</section>')
}
function sign70(round,who){
 const e=event67()
 if(page!==2||e.done||e.i!==0||round!==e.chapter.round||active70(round)||![0,1,2].includes(who))return
 s.pact70={round,who,result:0}
 storeSlot();hall67()
}
function pending70(e){return !e.done&&e.i===1&&active70(e.chapter.round)?.result===0}
function letter70(){
 const e=event67(),p=s.pact70,t=tr48
 if(page!==2||!pending70(e))return
 const lines=t(['ข้าจะคืนกุญแจคลังให้เจ้า หากเจ้าไม่ช่วยฮองเฮา','ที่นั่งข้างบัลลังก์จะเป็นของเจ้า เพียงถอนคำสัตย์','ข้าจะส่งเสื้อกันหนาวไปชายแดนทันทีที่เจ้าเปลี่ยนฝ่าย'],['Withdraw your support and the treasury keys are yours.','Break your oath for a seat by the throne.','Change sides and I will send coats to the frontier.'],['撤回支持，库房钥匙归你。','毁约便可坐在御座旁。','投靠我，冬衣马上送往边关。'])
 const loyal=loyalty71(p)>=20
 dlg.close()
 pop(faction70()[p.who],t('สารของซูหลาน “','Sulan writes “','苏兰密函：“')+lines[p.who]+'”<br>'+t('ภักดี ','Loyalty ','忠诚 ')+loyalty71(p)+' / 20'+(p.first==null?'':'<br>'+note71(p)),'<section class="scene61">'+btn(t('ส่งของกำนัลรักษาสัญญา · ทอง −10','Secure the pact · Gold −10','赠礼保盟 · 黄金 −10'),'resolve70('+p.round+',1)',s.g<10)+btn(loyal?t('เชื่อใจ · รักษาสัญญา','Trust · Stays loyal','信任 · 守约'):t('ปล่อยให้เลือก · ย้ายฝ่าย (แรงสนับสนุน −10)','Let them choose · Defects (support −10)','任其选择 · 倒戈（支持 −10）'),'resolve70('+p.round+',0)')+'</section>')
}
function resolve70(round,gift){
 const e=event67(),p=active70(round)
 if(page!==2||!p||!pending70(e)||![0,1].includes(gift)||gift&&s.g<10)return
 if(gift)s.g-=10
 p.result=gift||loyalty71(p)>=20?1:2
 storeSlot();dlg.close();draw();hall67()
}
function wish71(i){
 const t=tr48
 return [
 [t('รอบคอบ · ขอแรงพันธมิตร','Prudent · Call on your ally','谨慎 · 请盟友相助'),t('ข้าซ่อนข้าวไว้สามเกวียน หากคลังพร่อง คนงานจะเป็นกลุ่มแรกที่อด','I hid three carts of rice. If the stores run dry, the workers will go hungry first.','我藏了三车米。仓空时最先挨饿的是工人。')],
 [t('รักศักดิ์ศรี · ใช้ 15 ทอง','Proud · Spend 15 gold','重体面 · 花费15金'),t('ปิ่นทองที่ข้าสวมเป็นของยืม หากพิธีล่ม เจ้าของจะทวงคืนกลางงาน','My gold pin is borrowed. If the ceremony fails, its owner will reclaim it in public.','金簪是借来的。典礼若有差池，主人会当众索回。')],
 [t('สุขุม · ยอมเสียเสียงแรก','Patient · Concede vote one','沉稳 · 让出第一票'),t('น้องชายข้าอยู่ในกองทหารของซูหลาน ข้าต้องซื้อเวลาให้เขาถอนตัว','My brother serves in Sulan’s guard. I need time to get him out.','弟弟在苏兰的卫队里，我得争取时间让他撤离。')]
 ][i]
}
function note71(p){
 const t=tr48
 if(p.first==null&&houses67().votes.length===1)return ''
 if(p.first==null)return t('เสียงแรก','First vote','首票')+' · '+wish71(p.who)[0]
 return p.first===p.who?t('เปิดใจ · ภักดี +10','Confided · Loyalty +10','交心 · 忠诚 +10')+'<br>“'+wish71(p.who)[1]+'”':t('ผิดหวัง · ภักดี −5','Disappointed · Loyalty −5','失望 · 忠诚 −5')
}
function loyalty71(p){return loyalty70(p.who)+(intel72(p.round)?.plan===1?12:0)+(p.first==null?0:p.first===p.who?10:-5)}
