let import47=null
function transferBtn(){return btn(say('สำรอง / นำเข้าเซฟ','Backup / import'),'transfer47()')}
function transfer47(){
 import47=null;dlg.close()
 pop(say('ย้ายเซฟ','Transfer saves'),say('ส่งออกทีละช่องเป็นไฟล์ JSON เก็บไฟล์ไว้ก่อนเปลี่ยนเครื่องหรือเว็บไซต์','Export one slot as JSON before switching devices or sites.'),
 records.map((v,i)=>v&&!damaged.has(i)?btn(say('ส่งออก · ','Export · ')+caption(i)+' · '+label75(v),'download47('+i+')'):'').join('')+
 '<label class="load47">'+say('เลือกไฟล์เซฟ EMPRESS KAB','Choose an EMPRESS KAB save')+'<input type="file" accept=".json,application/json" onchange="read47(this.files[0])"></label><small>'+say('ใช้ไฟล์ที่ส่งออกจากเกมเท่านั้น ไม่มีการส่งข้อมูลไปยังเซิร์ฟเวอร์','Only use your own game exports. Files are read locally.')+'</small>')
}
function pack47(i){
 if(!records[i]||damaged.has(i))throw Error()
 return JSON.stringify({game:'EMPRESS KAB',format:1,state:records[i]})
}
function download47(i){
 const url=URL.createObjectURL(new Blob([pack47(i)],{type:'application/json'}))
 const link=document.createElement('a');link.href=url;link.download='EMPRESS-KAB-slot-'+(i+1)+'-'+Date.now()+'.json'
 dlg.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),30000)
}
function unpack47(raw){
 if(typeof raw!=='string'||raw.length>500000)throw Error()
 const f=JSON.parse(raw),v=f?.state
 function check(x){if(!x)throw Error('invalid')}
 const num=(x,l=0,h=1e9)=>Number.isSafeInteger(x)&&x>=l&&x<=h
 const arr=(x,max,len)=>Array.isArray(x)&&(len==null||x.length===len)&&x.every(y=>num(y,0,max))
 check(f?.game==='EMPRESS KAB'&&f.format===1&&v?.profile&&typeof v.profile.name==='string'&&v.profile.name.length<=24)
 const scan=(x,path='',depth=0)=>{
 check(depth<16)
 if(typeof x==='string'){
 if(path==='profile.name')return
 check(['profile.id','end','out','first','p.log'].includes(path)&&x.length<4096&&!/[<>]/.test(x.replaceAll('<br>','')))
 }else if(typeof x==='number')check(num(x,-1e9))
 else if(x&&typeof x==='object')for(const [k,y] of Object.entries(x)){
 check(/^[a-zA-Z0-9_]+$/.test(k)&&!['constructor','prototype','__proto__','toString','valueOf'].includes(k))
 scan(y,Array.isArray(x)?path:(path?path+'.':'')+k,depth+1)
 }
 }
 scan(v)
 if(v.pact98!=null){const a=v.pact98;check(Array.isArray(a)&&a.length>=2&&a.length<=5&&num(a[0],0,5)&&num(a[1],0,1));if(a.length>2)check(a.length>=4&&num(a[2],0,5)&&group[a[0]]!==group[a[2]]&&num(a[3],0,1));if(a.length===5)check(num(a[4],0,1))}
 if(v.audit99!=null)check(v.audit99===1&&v.pact98?.length>=4)
 if(v.now95!=null)check(arr(v.now95,100,13))
 if(v.was95!=null)check(arr(v.was95,100,13)&&Array.isArray(v.now95))
 if(v.peak93!=null)check(num(v.peak93,0,60))
 if(v.jobs93!=null)check(num(v.jobs93,0,1048575))
 if(v.heir89!=null)check(num(v.heir89,0,2))
 if(v.dowager88!=null)check(num(v.dowager88,0,2))
 if(v.collection88!=null)check(num(v.collection88,0,16383))
 if(v.fate88!=null)check(num(v.fate88,0,13)&&v.arc85?.log?.length===20&&(v.collection88&(1<<v.fate88)))
 if(v.ends87!=null){const z=v.ends87;check(arr(z.routes,7,6)&&num(z.paid,0,7)&&[1,3,6].every((n,i)=>!(z.paid&(1<<i))||z.routes.filter(Boolean).length>=n))}
 if(v.bond83!=null)check(arr(v.bond83,2,3))
 if(v.trim82!=null)check(num(v.trim82,0,3))
 if(v.styles82!=null)check(Array.isArray(v.styles82)&&v.styles82.length===3&&v.styles82.every(a=>a===null||valid82(a)))
 if(v.rites81!=null){const r=v.rites81;check(num(r.season)&&arr(r.steps,1)&&r.steps.length<=3&&num(r.mask,0,15))}
 if(v.seal75!=null)check(v.n===20&&arr(v.seal75,1)&&v.seal75.length<=20)
 if(v.arc85!=null)check(v.seal75?.length===20&&num(v.arc85.prince,0,2)&&arr(v.arc85.log,1)&&v.arc85.log.length<=20)
 if(v.history96!=null)check(Array.isArray(v.history96)&&v.history96.length===v.n+count75(v)+count85(v)&&v.history96.every(row=>row===null||(Array.isArray(row)&&row.length===17&&row.every((x,i)=>num(x,i<13?-100:-1e9,i<13?100:1e9)))))
 if(v.arc85?.secret!=null)check(v.arc85.log.length===20&&num(v.arc85.secret,1,2))
 const valid63=a=>Array.isArray(a)&&num(a[0])&&num(a[1],1)&&num(a[2],1,2)
 if(v.letters63)check(Array.isArray(v.letters63)&&v.letters63.every(a=>valid63(a)&&a.length===3))
 const answered65=a=>valid63(a)&&(a.length===4||(a.length===5&&a[4]===1))&&num(a[3],1,2)
 if(v.last63)check(answered65(v.last63))
 if(v.prior64!=null)check(Array.isArray(v.prior64)&&v.prior64.every(answered65))
 if(v.week61){const w=v.week61;check(num(w.key)&&num(w.court)&&num(w.meet)&&num(w.secret,0,2)&&arr(w.paid,27)&&w.paid.every(i=>i>=25)&&new Set(w.paid).size===w.paid.length)}
 if(v.date61){const d=v.date61;check(num(d.day)&&num(d.id,0,4)&&num(d.reply,0,2))}
 if(v.heart73!=null){const a=v.heart73;check(num(a.day,1)&&num(a.scene,0,2)&&num(a.reply,0,2))}
 if(v.rumors59){const r=v.rumors59;check(v.court58&&num(r.best,0,100)&&num(r.heard)&&num(r.settled)&&Array.isArray(r.items)&&r.items.length+r.settled===r.heard&&arr(r.paid,24)&&r.paid.every(i=>i>=22)&&new Set(r.paid).size===r.paid.length);r.items.forEach(([day,k,a],i)=>check(num(day,1,v.court58.last)&&(!i||day>r.items[i-1][0])&&num(k,0,2)&&num(a,0,2)))}
 if(v.paid68!=null)check(arr(v.paid68,30)&&v.paid68.every(i=>i>=28)&&new Set(v.paid68).size===v.paid68.length)
 if(v.houses67!=null){const h=v.houses67;check(num(h.last,1)&&arr(h.votes,1)&&h.votes.length>=1&&h.votes.length<=3&&num(h.wins)&&num(h.losses))}
 if(v.spy72!=null){const z=v.spy72;check(num(z.round,1)&&typeof z.trueLead==="boolean"&&num(z.plan,0,2))}
 if(v.pact70!=null){const p=v.pact70;check(num(p.round,1)&&num(p.who,0,2)&&num(p.result,0,2))}
 if(v.pact70?.first!=null)check(num(v.pact70.first,0,3))
 if(v.confide71!=null)check(arr(v.confide71,2)&&new Set(v.confide71).size===v.confide71.length)
 if(v.court58){const d=v.court58;check(arr(d.ranks,3,3)&&num(d.trust,0,100)&&num(d.last)&&num(d.who,0,2)&&num(d.act,0,2))}
 if(v.visits56){const rows=v.visits56;check(Array.isArray(rows)&&rows.length<=5&&new Set(rows.map(e=>e.id)).size===rows.length);rows.forEach((e,i)=>{check(moments56.includes(e.n)&&e.n<=v.n&&(!i||e.n>rows[i-1].n)&&num(e.id,0,4)&&num(e.actor,0,5)&&num(e.result,0,2));if(e.result)check(num(e.level,0,2)&&num(e.heart,0,100)&&num(e.envy,0,100));if(e.result===2)check(num(e.gain,0,6)&&num(e.drop,0,12))})}
 if(v.pin53!=null)check(num(v.pin53,0,30))
 if(v.round53)check(num(v.round53.day)&&num(v.round53.mask,0,7)&&typeof v.round53.paid==="boolean")
 if(v.log52!==undefined)check(arr(v.log52,3,v.n))
 check(num(v.n,0,20)&&num(v.g)&&num(v.r,-1e9)&&num(v.o,-1e9)&&num(v.e)&&num(v.time?.tick))
 check(arr(v.a,100,6)&&arr(v.m,5)&&arr(v.c,2)&&arr(v.v,5)&&arr(v.p?.j,100,6)&&Array.isArray(v.p.log))
 check(num(v.w?.r,0,2)&&num(v.w.h,0,1)&&arr(v.book?.paid,11)&&arr(v.book.art,13)&&arr(v.book.boxes,2))
 check(Array.isArray(v.love?.visits)&&Array.isArray(v.love.sent)&&Array.isArray(v.love.gifts)&&num(v.love.h,0,100))
 check(v.n<7||num(v.path,0,2));check(v.n<15||num(v.fire,0,2));check(v.n!==20||typeof v.end==='string')
 if(v.garden)check([3,6].includes(v.garden.bond.length)&&num(v.garden.pet,0,v.garden.bond.length-1)&&arr(v.garden.flowers,1e9,3)&&arr(v.garden.gifts,1e9,3))
 if(v.moon)check(arr(v.moon.path,1)&&v.moon.path.length<=5&&(v.moon.path.length<5||num(v.moon.end,0,2)))
 check(arr(v.home?.active,2,2)&&Array.isArray(v.home.owned)&&v.home.owned.length===2&&v.home.owned.every(a=>arr(a,2)))
 check(arr(v.grounds?.met,35)&&num(v.grounds.at,-1,5)&&v.social&&Array.isArray(v.season?.moves)&&arr(v.season.scores,1e9,12))
 check(Array.isArray(v.lineage?.log)&&Array.isArray(v.lineage.skills)&&v.lineage.skills.length===3&&v.lineage.skills.every(a=>arr(a,100,3)))
 if(v.lineage.care74!=null)check(arr(v.lineage.care74,2,3))
 if(v.lineage.crown!=null)check(num(v.lineage.crown,0,2))
 if(v.clans!=null){const c=v.clans;check(num(c.id,0,2)&&arr(c.points,1e9,3)&&num(c.step,0,3)&&Array.isArray(c.log)&&c.log.length<=6&&c.log.every(row=>arr(row,14,3)&&row[0]<3&&row[0]!==c.id&&row[1]<3))}
 check(arr(v.love.visits,1)&&v.love.visits.length<=6&&arr(v.love.sent,5)&&arr(v.love.gifts,5))
 if(v.lineage.duty74!=null)check(num(v.lineage.duty74,1,2)&&num(v.lineage.crown,0,2))
 if(v.biz)check(Array.isArray(v.biz.book)&&arr(v.biz.owns,4)&&v.town&&Array.isArray(v.biz.crew))
 if(v.social.date)check(num(v.social.date.at,0,5)&&num(v.social.date.who,0,5)&&num(v.social.date.t,0,v.time.tick+4))
 if(v.first)check(Array.isArray(v.first)&&v.first.length===2)
 if(v.checkin)check(num(v.checkin.last,1,99991231)&&num(v.checkin.count,1))
 const collected92=(v.ends87?.routes.filter(Boolean).length||0)+(v.collection88||0).toString(2).split('1').length-1
 if(v.paid92!=null)check(num(v.paid92,0,31))
 tiers92.forEach(([target],i)=>{
  if((v.paid92&(1<<i))||v.honors?.includes?.(i+8))check(collected92>=target)
 })
 if(v.honors)check(arr(v.honors,12)&&new Set(v.honors).size===v.honors.length)
 if(v.badge!=null)check(num(v.badge,0,12)&&v.honors?.includes(v.badge))
 if(v.payout46)check(arr(v.payout46,7))
 return v
}
function error47(){
 import47=null;dlg.close();pop(say('นำเข้าไม่ได้','Import failed'),say('ตรวจไฟล์เซฟ พื้นที่จัดเก็บ และปิดแท็บเกมอื่น เซฟเดิมยังอยู่','Check the file and storage, then close other game tabs. Existing saves were kept.'),transferBtn())
}
async function read47(file){
 if(!file)return
 try{
 if(file.size>500000)throw Error()
 import47=unpack47(await file.text())
 const v=import47
 dlg.close()
 pop(say('เลือกช่องปลายทาง','Select destination'),say('ผ่านแล้ว ','Completed ')+label75(v)+' · '+say('ทอง ','Gold ')+v.g,records.map((x,i)=>btn(caption(i)+(x?' · '+label75(x):say(' · ว่าง',' · Empty')),'restore47('+i+',false)',damaged.has(i))).join(''))
 }catch{error47()}
}
function restore47(i,yes){
 if(!import47||![0,1,2].includes(i)||damaged.has(i))return
 if(records[i]&&!yes){
 dlg.close();return pop(caption(i),say('เซฟในช่องนี้จะถูกแทนที่ โปรดสำรองก่อนยืนยัน','This replaces the current save in this slot. Back it up first.'),btn(say('ยืนยันเขียนทับ','Confirm overwrite'),'restore47('+i+',true)')+transferBtn())
 }
 const raw=JSON.stringify(import47)
 try{
 if(!persist||localStorage.getItem(slotKey(i))!==rawSlots[i])throw Error()
 localStorage.setItem(slotKey(i),raw)
 }catch{return error47()}
 clear57(i);records[i]=import47;rawSlots[i]=raw;import47=null;selectSlot(i)
}
const lessons47=[
 ['คำตัดสินแรก','First decision','เลือกคำตอบหนึ่งข้อเพื่อขยับเวลา 1 ช่วง ดูบารมีและความสงบด้านล่าง','Choose a reply to advance one period. Check prestige and order below.',0],
 ['หาพันธมิตร','Find allies','เยี่ยมคนในวัง เพิ่มหัวใจให้ถึง 60 และรักษาความริษยาให้ต่ำกว่า 60','Visit courtiers. Reach 60 affection and keep envy below 60.',1],
 ['อ่านแผนที่','Explore','แตะสถานที่เพื่อดูว่าใครจะอยู่เมื่อไปถึง การเดินทางใช้ 1 ช่วง','Tap a location to preview who will be there after one period of travel.',3],
 ['ติดตามรางวัล','Track rewards','เปิดเส้นทางเรื่องเพื่อรับทองและดูทางเลือกที่เคยตัดสินใจ เปลี่ยนความยากได้ตลอด','Check the story map to claim gold, review decisions or change difficulty.',28],
 ['เก็บความคืบหน้า','Protect progress','เกมบันทึกในเบราว์เซอร์นี้ แตะตั้งค่าที่แถบล่างเพื่อสำรองไฟล์ก่อนย้ายเครื่อง','Progress saves in this browser. Export from Settings in the bottom bar before changing devices.',5]]
function tutorial47(i=0){
 const a=lessons47[i];dlg.close()
 pop((i+1)+'/5 · '+say(...a),say(a[2],a[3]),(i===0&&hasSave&&s.n<20?btn(tr48('แนะนำเมนูทีละจุด','Show me around','菜单导览'),'tour51()'):'')+(i===0?btn(tr48('ดูบทนำ','Watch intro','观看序章'),'prologue50()'):'')+(hasSave&&i!==4?btn(say('ลองทำเลย','Try it now'),'go('+a[4]+')'):'')+'<section class="extras">'+btn(say('ย้อนกลับ','Previous'),'tutorial47('+(i-1)+')',!i)+btn(i<4?say('ถัดไป','Next'):say('คู่มือเต็ม','Full guide'),i<4?'tutorial47('+(i+1)+')':'dlg.close();guide()')+'</section>')
}
