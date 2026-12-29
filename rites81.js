function ritual81(){
 const old=s.rites81
 if(old&&(old.steps.length<3||old.season===seasonNo()))return old
 return {season:seasonNo(),steps:[],mask:old?.mask||0}
}
function label81(i){
 return tr48(['ถวายบุปผา','จุดโคมบัว','บูชาจันทร์','พรหิมะแรก'],['Peony offering','Lotus lights','Moon tribute','Snow blessing'],['献花礼','燃莲灯','拜月礼','初雪祈福'])[i]
}
function link81(){
 const d=ritual81()
 return btn('❖ '+tr48('พระราชพิธี','Royal rite','宫廷典礼')+' · '+label81(d.season%4)+'　'+d.steps.length+'/3 ›','ritualHall81()')
}
function story81(i){
 const t=tr48
 return [
 t(['ฝนยามเช้าทำดอกโบตั๋นช้ำ เหลือดอกสมบูรณ์เพียงช่อเดียว','จัดช่อถวายไทเฮา','แบ่งกลีบให้เด็กโปรย','กลางงานเลี้ยง ชาวสวนรออยู่นอกกำแพง','เชิญหัวหน้าสวนกล่าวคำถวาย','ตั้งโต๊ะให้ครอบครัวชาวสวน','เมื่อกลองดังครั้งสุดท้าย จะปลูกต้นแรกที่ใด','ลานหน้าท้องพระโรง','สวนสาธารณะริมคลอง'],['Rain spared just one bouquet.','Offer it to the Dowager','Share petals with children','Gardeners wait outside the banquet.','Honor the head gardener','Seat their families','Where will the first peony grow?','In the throne courtyard','In the public garden'],['雨后只余一束牡丹。','献给太后','分花瓣给孩子','园丁在宴席外等候。','请园长致辞','宴请园丁家属','首株牡丹种在哪里？','殿前','河畔公园']),
 t(['ลมแรงพัดโคมหลวงดับ ชิงส่งตะเกียงดวงสุดท้ายให้ท่าน','จุดโคมประธาน','จุดไฟนำทางคนเรือ','เรือเลี้ยงรับแขกได้อีกเพียงคณะเดียว','รับคณะทูต','รับช่างทำโคม','น้ำขึ้นถึงบันไดศาลา ใครจะได้ลอยโคมแรก','รัชสำนัก','เด็กจากหมู่บ้านริมน้ำ'],['Qing saves one flame from the wind.','Light the royal lantern','Guide the boatmen','One party can still board the banquet boat.','Seat the envoys','Seat the lantern makers','Who floats the first lantern?','The court','Riverside children'],['清护住最后一盏灯火。','点亮宫灯','为船夫引路','宴船只剩一桌。','招待使节','招待灯匠','谁先放灯？','宫廷代表','河边的孩子']),
 t(['เมฆบังจันทร์ เหมยถามว่าจะเปิดพิธีอย่างไร','อ่านโองการใต้แสงเทียน','ชวนทุกบ้านจุดประทีป','ขนมจันทร์ชิ้นใหญ่ถูกยกขึ้นกลางโต๊ะ','มอบให้ทูตชายแดน','แบ่งให้ทหารเวร','จันทร์พ้นเมฆ เสียงพิณเงียบลง','ประกาศคำสัตย์ของราชวงศ์','อ่านจดหมายจากครอบครัวทหาร'],['Clouds hide the moon. Mei awaits your cue.','Read a decree by candlelight','Light lamps in every home','A giant mooncake arrives.','Present it to the envoy','Share it with the guards','The clouds part. The music stops.','Proclaim the royal oath','Read soldiers’ family letters'],['乌云遮月，梅等候示意。','烛下宣诏','邀万家点灯','大月饼送到席间。','赠给使臣','分给守卫','云开月明，琴声停了。','宣读皇室誓言','读将士家书']),
 t(['หิมะปิดทางขึ้นศาล เหลียนขอคำสั่ง','เปิดทางขบวนหลวง','เปิดทางไปโรงหมอ','หม้อน้ำแกงเดือดพร้อมเสียงระฆัง','เลี้ยงคณะราชทูต','ตั้งครัวหน้าเมือง','คำอธิษฐานสุดท้ายจะเขียนลงบนผ้าไหม','ขอให้ราชวงศ์มั่นคง','ขอให้ทุกเรือนมีฟืน'],['Snow blocks the shrine road. Lian awaits orders.','Clear the royal route','Clear the clinic road','Soup boils as the bell sounds.','Serve the embassy','Open a public kitchen','Write the final prayer on silk.','A lasting dynasty','Firewood for every home'],['雪封山路，莲等候命令。','清理御道','疏通医馆道路','钟响汤沸。','宴请使团','城外施粥','在绢上写下心愿。','王朝长久','家家有柴'])
 ][i]
}
function ritualHall81(d=ritual81(),bonus=false){
 const t=tr48,n=d.steps.length,i=d.season%4,a=story81(i)
 const stages=t(['เตรียมงาน','งานเลี้ยง','ประกอบพิธี'],['Prepare','Banquet','Ceremony'],['筹备','宴会','典礼'])
 let h='<section class="scene61"><div class="galaPic"></div><div class="guide62">'+stages.map((x,j)=>j<n?'✓ '+a[j*3+1+d.steps[j]]:j===n?'<b>'+x+'</b>':x).join(' · ')+'</div>'
 if(n<3){
  h+='<p>'+a[n*3]+'</p><small>'+t('ครั้งละ 1 ช่วงเวลา · ครบสามขั้นรับ 25 ทอง','One period each · Finish for 25 gold','每步一个时段 · 完成获25金')+'</small>'
  for(let k=0;k<2;k++)h+=btn(a[n*3+1+k]+'<small>'+(k?t('ความสงบ +3','Order +3','安定 +3'):t('บารมี +3','Prestige +3','威望 +3'))+'</small>','act81('+[d.season,n,k]+')')
 }else{
  const publicWin=d.steps.reduce((x,y)=>x+y,0)>=2
  h+='<p>✓ '+(publicWin?t('ขวัญใจราษฎร · ความสงบ +5','People’s blessing · Order +5','民心所向 · 安定 +5'):t('เกียรติแห่งราชวงศ์ · บารมี +5','Royal honor · Prestige +5','皇室荣耀 · 威望 +5'))+'<br>'+t('ได้รับแล้ว · 25 ทอง','Received · 25 gold','已领25金')+(bonus?t(' และโบนัส 60 ทอง',' and 60 bonus gold','及60金奖励'):'')+'</p>'
  h+=seasonNo()>d.season?link81():t('พิธีถัดไปวันที่ ','Next rite on game day ','下次典礼日 ')+(d.season*2+3)
 }
 h+='<div class="guide62">'+[0,1,2,3].map(j=>(d.mask&(1<<j)?'✓ ':'◇ ')+label81(j)).join(' · ')+'<small>'+t('สะสมครบสี่ตราครั้งแรก รับ 60 ทอง','First set of four seals · 60 gold','首次集齐四印获60金')+'</small></div></section>'
 dlg.close();pop(label81(i)+' · '+n+'/3',t('พระราชพิธีสี่ฤดู','Four seasonal rites','四季典礼'),h)
}
function act81(season,n,k){
 const d=ritual81()
 if(d.season!==season||n!==d.steps.length||n>=3||![0,1].includes(k))return
 s.rites81=d;d.steps.push(k);s[k?'o':'r']+=3
 let bonus=false
 if(n===2){
  s[d.steps.reduce((x,y)=>x+y,0)>=2?'o':'r']+=5
  const old=d.mask
  d.mask|=1<<(season%4);bonus=old!==15&&d.mask===15
  s.g+=bonus?85:25
 }
 advance('rite');dlg.close();draw();signalFX('jade','gold');ritualHall81(d,bonus)
}
