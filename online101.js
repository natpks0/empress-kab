const palace102='https://empress-kab-phoenix-2712.roanlabel7.chatgpt.site'
const enabled101=globalThis.location?.origin===palace102
function portal101(){return btn(tr48('ย้ายเซฟข้ามเครื่อง','Transfer saves','跨设备传档'),'panel101()')}
function panel101(msg=''){
 const t=tr48
 let h=''
 if(enabled101&&persist){
 h=records.map((r,i)=>r&&!damaged.has(i)?btn('↑ '+caption(i)+' · '+label75(r),'move102('+i+')'):'').join('')
 h+='<input id="code102" maxlength="48" autocomplete="off" spellcheck="false" placeholder="'+t('ใส่รหัสลับ 32 ตัว','32-character code','32位密钥')+'">'+btn('↓ '+t('รับเซฟ','Receive','接收'),'move102(-1)')
 }else h='<a class="desk101" href="'+palace102+'" target="_blank" rel="noopener">'+t('เปิดเว็บหลักเพื่อย้ายเซฟ','Open official site','打开官网')+'</a>'
 dlg.close()
 pop(t('ย้ายเซฟข้ามเครื่อง','Transfer saves','跨设备传档'),msg||t('เลือกช่องเพื่อส่งสำเนาเข้ารหัส เก็บรหัสไว้เป็นความลับ ผู้มีรหัสเปิดเซฟได้ภายใน 24 ชม. ใช้เฉพาะรหัสของคุณ','Send an encrypted copy. Anyone with the code can open it for 24 hours. Use only your own code.','发送加密副本。持码者可在24小时内读取。请仅使用自己的密钥。'),h+transferBtn())
}
const hex102=a=>Array.from(new Uint8Array(a),x=>x.toString(16).padStart(2,'0')).join('')
async function move102(i){
 const t=tr48,send=i>=0
 const code=send?hex102(crypto.getRandomValues(new Uint8Array(16))):document.querySelector('#code102').value.replace(/[\s-]/g,'').toLowerCase()
 if(!/^[a-f0-9]{32}$/.test(code))return panel101(t('ตรวจรหัส 32 ตัว','Check your code','请检查密钥'))
 const marker=document.querySelector('#code102')
 if(marker.disabled)return
 marker.disabled=true
 try{
 const bytes=Uint8Array.from(code.match(/../g),x=>parseInt(x,16))
 const key=await crypto.subtle.importKey('raw',bytes,'AES-GCM',false,['encrypt','decrypt'])
 const body={id:hex102(await crypto.subtle.digest('SHA-256',bytes))}
 if(send){
 const raw=pack47(i);unpack47(raw)
 const iv=crypto.getRandomValues(new Uint8Array(12))
 const buf=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv},key,new TextEncoder().encode(raw)))
 body.payload=btoa(Array.from([...iv,...buf],x=>String.fromCharCode(x)).join(''))
 }
 const res=await fetch('/api/transfer',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body),signal:AbortSignal.timeout(15000)})
 if(!res.ok)throw Error()
 const data=await res.json()
 if(!dlg.open||marker!==document.querySelector('#code102'))return
 if(send){
 dlg.close()
 pop(t('ส่งสำเนาแล้ว','Copy sent','已发送'),t('เปิดเมนูย้ายเซฟบนเครื่องใหม่ภายใน 24 ชม. เก็บรหัสนี้ก่อนปิด','Save this code before closing. Enter it on the other device within 24 hours.','请保存密钥并在24小时内输入。'),'<input id="secret102" readonly onclick="this.select()" value="'+code+'">'+btn(t('คัดลอกรหัส','Copy code','复制密钥'),'copy102(this)'))
 }else{
 const buf=Uint8Array.from(atob(data.payload),x=>x.charCodeAt(0))
 const raw=await crypto.subtle.decrypt({name:'AES-GCM',iv:buf.slice(0,12)},key,buf.slice(12))
 if(dlg.open&&marker===document.querySelector('#code102'))await read47(new Blob([raw]))
 }
 }catch{if(dlg.open&&marker===document.querySelector('#code102'))panel101(t('ย้ายไม่สำเร็จ ตรวจเน็ต รหัส และอายุเซฟ หรือใช้ไฟล์สำรอง','Check connection, code and expiry or transfer by file.','请检查网络、密钥和有效期，或用文件转移。'))}
 finally{marker.disabled=false}
}
async function copy102(b){
 const el=document.querySelector('#secret102');el.select()
 try{await navigator.clipboard.writeText(el.value);b.textContent='✓'}catch{el.focus();el.select()}
}
function lightBtn103(){
 return enabled101?btn('🏮 '+tr48('วังออนไลน์ · กิจกรรมและเพื่อน','Online Palace · Events & friends','线上宫廷'),'lights103()'):''
}
let busy103=false
async function lights103(send=false,openMap=false){
 if(busy103)return
 const t=tr48,title=t('วังออนไลน์','Online Palace','线上宫廷')
 busy103=true
 dlg.close();pop(title,'<span id="wait103">✧ … ✧</span>')
 const mark=document.getElementById('wait103')
 try{
 let key=localStorage.getItem('ek.lights103')
 if(!key){key=hex102(crypto.getRandomValues(new Uint8Array(32)));localStorage.setItem('ek.lights103',key)}
 const id=hex102(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(key)))
 const r=await fetch('/api/lights',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({id,payload:send?'light':'view'}),signal:AbortSignal.timeout(12000)})
 if(!r.ok)throw Error()
 const a=await r.json(),used=a.used||0,total=a.total||0
 if(!dlg.open||!mark.isConnected)return
 mapState113=a
 if(openMap)return map112()
 const rows=a.top.map((x,i)=>'<div class="row103"><b>0'+(i+1)+'　✧ '+x.alias+'</b><span>'+x.score+' 🏮</span></div>').join('')
 dlg.close()
 const unread=Math.max(0,a.received-Number(localStorage.getItem('ek.seen108.'+a.code)||0))
 pop(title,'<span class="hall108"><b>✧ '+a.code+'</b><small>'+t('ผู้ร่วมเทศกาล','Festival guests','灯会参与者')+' · '+a.players+'</small></span>',
 '<button class="travel112" onclick="map112()">'+t('แผนที่วังหลวง','Palace map','皇宫地图')+'　›</button><section class="menu108">'+btn('❀ '+t('เทศกาลสี่ฤดู','Four Seasons','四季庆典'),'seasonUI106(2)')+
 '<section class="pair106">'+btn('♜ '+t('ลีกตระกูล','House league','家族联赛'),'hall111()')+btn('☁ '+t('เซฟและกู้คืน','Save & recover','云存档'),'hall111(1)')+'</section>'+
 '<section class="pair106">'+btn('✦ '+t('ภารกิจวันนี้','Daily tasks','每日任务'),'hub109()')+btn('♜ '+t('ค้นหาและอันดับ','Discover & rank','发现与排行'),"hub109('hub','',1)")+'</section>'+
 '<section class="pair106">'+btn('❖ '+t('ตลาดกลาง','Market','市场'),'shopUI107(0)')+btn((unread?'🔴 '+unread+' · ':'✉ ')+t('กล่องจดหมาย','Inbox','信箱'),'shopUI107(1)')+'</section>'+
 '<section class="pair106">'+btn('♥ '+t('ประกวดชุด','Fashion','华服'),'seasonUI106(0)')+btn('⚔ '+t('ศึกตระกูล','Clan war','家族战'),'seasonUI106(1)')+'</section>'+
 btn('❀ '+t('เพื่อนและตำหนัก','Friends and residences','好友与宫殿'),'court104()')+'</section><h4 class="gold108">🏮 '+t('เทศกาลโคมไฟ','Lantern Festival','灯会')+'</h4>'+
 float117(total)+'<section class="fest103">'+(a.added?'<i>🏮</i>':'')+'<strong>'+total+' / 100 '+(total>=100?'✦':'')+'</strong><progress max="100" value="'+total+'"></progress></section>'+
 '<section class="desk101">Guest '+a.alias+' · '+t('ของฉัน','Mine','我的')+' '+(a.score||0)+'<small>'+t('อันดับสัปดาห์นี้ · เริ่มใหม่วันจันทร์ UTC','Weekly top 5 · Monday UTC reset','本周前五 · 周一 UTC 重置')+'</small>'+rows+'</section>'+
 ''+(total>=100?btn('✦ '+t('รับตราโคมทอง','Claim lantern badge','领取金灯徽章'),'court104(1)',!a.score):'<small>'+t('ครบ 100 โคม ผู้ร่วมกิจกรรมรับตราโคมทอง','100 lights unlock a badge for contributors','满100盏参与者可领取徽章')+'</small>')+
 btn('🏮 '+t('ปล่อยโคม','Release','放灯')+' · '+used+'/3','lights103(true)',used>=3)+
 '<small>'+t('วันละ 3 โคมต่อเบราว์เซอร์ · รีเซ็ต 00:00 UTC · แสดงรหัส Guest และคะแนนเมื่อร่วมกิจกรรม','3 per browser daily at 00:00 UTC · Joining displays guest ID and score','每个浏览器每日3盏 · UTC零点重置 · 参与后显示访客编号和分数')+'</small>'+btn(t('ลานเทศกาล','Festival plaza','灯会广场'),'plaza116()')+btn('↻ '+t('อัปเดตอันดับ','Refresh','刷新'),'lights103()'))
 }catch{if(dlg.open&&mark.isConnected){dlg.close();pop(title,t('เชื่อมต่อไม่ได้ ลองตรวจยอดอีกครั้ง','Unable to connect. Check totals again.','连接失败，请刷新'),btn('↻','lights103()'))}}
 finally{busy103=false}
}
async function court104(mode=0,to='',gift=0){
 if(busy103)return
 const t=tr48,title=t('สหายในวัง','Palace friends','宫中好友')
 if(mode===2&&!to)to=document.querySelector('#friend104').value.trim().toUpperCase()
 if(mode===2&&!/^[A-F0-9]{12}$/.test(to)){document.querySelector('#friend104').focus();return}
 const style=mode===6?{face:+document.querySelector('input[name=face105]:checked').value,room:+document.getElementById('room105').value}:{}
 busy103=true
 dlg.close();pop(title,'<span id="busy104" >✧ … ✧</span>')
 const mark=document.getElementById('busy104')
 try{
 const key=localStorage.getItem('ek.lights103')
 if(!key)throw Error()
 const id=hex102(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(key)))
 const op=['home','claim','add','visit','gift','remove','style','host','join','special','toast','wear120','trio120','furnish121','buy122','adopt123','feed123'][mode]
 const r=await fetch('/api/lights',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({id,payload:{op,to,gift,...style}}),signal:AbortSignal.timeout(12000)})
 if(!r.ok)throw Error()
 const a=await r.json()
 if(!mark.isConnected||!dlg.open)return
 const action=(label,m,x,disabled=false)=>btn(label,"court104("+m+",'"+x+"')",disabled)
 const visit=a.guest!==a.me
 if(!visit&&a.me===mapState113.code)mapState113.cat123=a.cat123
 const home=t('ตำหนักของฉัน','My residence','我的宫殿')
 const remove=x=>action(t('ยกเลิก','Remove','移除'),5,x)
 const profile=x=>a.profiles.find(p=>p.code===x)||{face:0,room:0}
 const host=profile(a.guest)
 const icon=n=>n>=16?art111(n-16,"avatar105"):'<span class="avatar105" style="background-position:'+((n%4)*100/3)+'% '+(Math.floor(n/4)*100/3)+'%"></span>'
 const relics=[['flowers','🌺',t('แจกันคราม','Blue porcelain','青花瓶')],['jade','💎',t('กระต่ายหยก','Jade rabbit','玉兔')],['fan','🪭',t('กระจกสำริด','Bronze mirror','铜镜')]]
 const display=relics.map(([k,emoji,name],i)=>'<div class="piece108 '+(a.stats[k]?'owned108':'')+'"><i style="background-position:'+i*50+'% 0%"></i>'+name+'<small>'+(a.stats[k]?'✓':'0/1 '+emoji)+'</small></div>').join('')
 const outfit=a.outfit??((a.stats.phoenix?8:a.stats.pearls?4:0)+(a.jewel?3:0))
 const header='<section class="fest103 room104 suite120 '+frame120(outfit)+'style105-'+host.room+'">'+portrait118({face:host.face,outfit})+(title119(a.stats)?'<strong>✧ '+title119(a.stats)+' ✧</strong><br>':'')+'<b>'+a.guest+'</b><br>🌺 '+a.stats.flowers+'　💎 '+a.stats.jade+'　🪭 '+a.stats.fan+'　🏮 '+a.stats.badges+'</section><section class="shelf108">'+display+'</section><small>'+t('รับของขวัญแต่ละชนิดครั้งแรกเพื่อปลดล็อกของแต่งตำหนักถาวร','First gift of each kind unlocks permanent decor','首次收到每类礼物解锁永久装饰')+'</small>'
 const edit='<details class="edit105"><summary>'+t('รูปตัวละครและตำหนัก','Portrait & room','头像与宫殿')+'</summary><section class="faces105">'+Array.from({length:20},(_,n)=>'<label><input type="radio" name="face105" value="'+n+'" '+(n===host.face?'checked':'')+'>'+icon(n)+'</label>').join('')+'</section><select id="room105">'+[t('ตำหนักทอง','Golden Hall','金殿'),t('สวนบุปผา','Flower Garden','花园'),t('ศาลาจันทร์','Moon Pavilion','月亭')].map((v,n)=>'<option value="'+n+'" '+(n===host.room?'selected':'')+'>'+v+'</option>').join('')+'</select>'+btn(t('บันทึก','Save','保存'),'court104(6)')+'</details>'
 const joined=a.seats.some(x=>x.mine)
 const party=(!visit||host.hosting)?'<section id="party120" class="party105"><b>'+t('งานเลี้ยง','Banquet','宴会')+' · '+a.seats.length+'/6</b><div>'+a.seats.map(x=>icon(x.face)).join('')+'</div>'+
 (host.hosting?(joined?t('ร่วมงานแล้ว','Attending','已参加'):action(t('ร่วมงาน','Join','参加'),8,to,a.seats.length>=6)):btn(t('เปิดโต๊ะให้เพื่อน','Host for friends','邀请好友'),'court104(7)'))+(joined?toast119(a):'')+'<small>'+t('ปิดโต๊ะ 00:00 UTC','Ends at 00:00 UTC','UTC 零点结束')+'</small></section>':''
 const gifts=a.sent.includes(to)?t('ส่งวันนี้แล้ว','Sent today','今日已送'):[t('🌺 โบตั๋น','🌺 Peony','🌺 牡丹'),t('💎 หยก','💎 Jade','💎 玉'),t('🪭 พัด','🪭 Fan','🪭 扇')].map((v,i)=>btn(v,"court104(4,'"+to+"',"+i+")")).join('')
 const note=mode===0||mode===3?'':a.changed?t('สำเร็จ','Done','成功'):t('ไม่มีการเปลี่ยนแปลง ตรวจรหัสหรือสิทธิ์อีกครั้ง','No change. Check code or eligibility.','未更改，请检查编号或资格')
 const list=(label,items,render)=>items.length?'<section class="desk101"><b>'+label+'</b>'+items.map(x=>'<div>'+x+render(x)+'</div>').join('')+'</section>':''
 dlg.close()
 pop(visit?t('เยี่ยมตำหนัก','Visit','拜访'):title,note,(mode===1&&a.changed?prize108("🏮"):"")+header+pet123(a,visit,mode)+salon121(a,host.room,visit)+(visit?'':imperial120(a,outfit,host.face))+party+(visit?
 btn('♥ '+t('ชื่นชมตำหนัก','Like residence','点赞宫殿'),"hub109('like','"+to+"',1)")+gifts+bond119(a)+btn(home,'court104()'):edit+
 '<small>'+t('รหัสเพื่อนของคุณอยู่บนภาพ แชร์ให้เพื่อนเพิ่มได้ · ยอดบนภาพคือของขวัญที่เคยได้รับ · เพื่อนเห็นสถานะล่าสุด · ส่งของขวัญวันละ 1 ชิ้นต่อเพื่อน UTC','Share the code above. Friends see recent activity. One gift per friend per UTC day.','分享上方好友码，好友可见活跃状态，每人每天一份礼物 UTC')+'</small><span id="friends120"></span><input id="friend104" maxlength="12" placeholder="'+t('รหัสเพื่อน 12 ตัว','12-character friend code','12位好友码')+'">'+btn(t('เพิ่มเพื่อน','Add friend','添加好友'),'court104(2)')+
 list(t('คำขอ','Requests','请求'),a.requests,x=>action(t('ยอมรับ','Accept','接受'),2,x)+remove(x))+
 list(title,a.friends,x=>icon(profile(x).face)+(profile(x).recent?t('🟢 ใช้งานใน 5 นาที','🟢 Active within 5 min','🟢 5分钟内活跃'):'')+(profile(x).hosting?' 🥂':'')+action(t('เยี่ยมชม','Visit','拜访'),3,x)+remove(x))+
 list(t('รอตอบรับ','Pending','等待'),a.pending,remove)+btn('↻ '+home,'court104()'))+btn('🏮 '+t('ลานเทศกาล','Festival plaza','灯会广场'),'plaza116()')+btn(t('กลับวังออนไลน์','Back','返回'),'lights103()'))
 }catch{if(mark.isConnected&&dlg.open){dlg.close();pop(title,t('ตรวจรหัสหรือการเชื่อมต่อ','Check code or connection','请检查编号或连接'),btn('↻','court104()'))}}
 finally{busy103=false}
}
let outfit106=0
function art111(i,cls){
 const tag=cls==='look106'?'div':'span'
 return '<'+tag+' class="'+cls+'" style="background-image:url(portraits111.webp);background-size:200% 200%;background-position:'+(i%2*100)+'% '+(i>1?100:0)+'%"></'+tag+'>'
}
function portrait106(n){
 if(n>=30)return art111(n-30,'look106')
 if(n>=24)return '<div class="look106" style="'+(n<28?silkSeason(n-24):galaStyle(n-28))+'"></div>'
 return '<div class="look106" style="'+lookStyle({face:Math.floor(n/6)&1,hair:Math.floor(n/12)},{r:n%3,h:Math.floor(n/3)%2})+'"></div>'
}
function cycle106(step=1){
 outfit106=(outfit106+step+34)%34
 document.getElementById('preview106').innerHTML=portrait106(outfit106)+'<small>'+(outfit106+1)+' / 34</small>'
}
async function seasonUI106(war,op='season',choice){
 if(busy103)return
 const t=tr48,title=war===2?t('เทศกาลสี่ฤดู','Four Seasons','四季庆典'):war?t('ศึกตระกูล','Clan war','家族战'):t('ประกวดชุด','Fashion contest','华服大赛')
 busy103=true
 dlg.close();pop(title,'<span id="loading106">✧ … ✧</span>')
 const mark=document.getElementById('loading106')
 try{
 const key=localStorage.getItem('ek.lights103')
 if(!key)throw Error()
 const id=hex102(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(key)))
 const r=await fetch('/api/lights',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({id,payload:{op,choice}}),signal:AbortSignal.timeout(12000)})
 if(!r.ok)throw Error()
 const a=await r.json(),m=a.mine
 if(!dlg.open||!mark.isConnected)return
 const send=(label,act,v,off=false)=>btn(label,"seasonUI106("+war+",'"+act+"',"+(typeof v==='number'?v:"'"+v+"'")+")",off)
 let h='<small>'+a.me+' · '+t('เริ่มรอบใหม่วันจันทร์ 00:00 UTC','Resets Monday 00:00 UTC','周一 UTC 零点重置')+'</small>'
 if(war===2){
 const names=[t('บุปผาแรกแย้ม','Spring blossoms','春花'),t('บัวกลางนที','Summer lotus','夏荷'),t('จันทร์กลางสารท','Autumn moon','秋月'),t('หิมะแรก','First snow','初雪')]
 h+='<section class="season110">'+portrait106(24+a.theme)+'<strong>'+names[a.theme]+'</strong></section>'+
 '<div class="stamps110">'+[1,2,3].map(i=>a.stamps>=i?'❀':'◇').join('　')+'</div>'+
 '<small>'+t('เก็บตรา 3 วันในสัปดาห์นี้เพื่อปลดล็อกกรอบดอกไม้ในหน้าเทศกาล · เปลี่ยนธีมทุกวันจันทร์','Collect stamps on 3 days for a festival frame this week. Theme changes Mondays.','本周签到三天解锁花框，周一更换主题')+'</small>'+
 send(a.today?t('รับตราวันนี้แล้ว','Collected today','今日已领'):t('ประทับตราวันนี้','Collect stamp','今日签到'),'stamp',0,a.today)+
 btn(t('ลองชุดประจำฤดู','Try this look','试穿'),"outfit106="+(24+a.theme)+";seasonUI106(0)")
 if(a.stamps>=3)h=h.replace('class="season110"','class="season110 bloom110"')
 }else if(war){
 const names=[t('หงส์เพลิง','Phoenix','火凤'),t('มังกรคราม','Dragon','青龙')]
 const count=k=>a.war.find(x=>x.choice===k)?.points||0
 h+='<div class="pair106">'+names.map((n,i)=>'<div class="flag106">'+n+'<br>♟ '+(a.teams.find(x=>x.choice==i)?.members||0)+' · ⚔ '+[0,1,2].reduce((s,j)=>s+count(String(i)+j),0)+(m.clan==null?send(t('เข้าร่วม','Join','加入'),'clan',i):m.clan==i?' ✓':'')+'</div>').join('')+'</div>'
 h+='<small>'+t('เลือกฝ่ายได้ครั้งเดียวต่อสัปดาห์ ส่งกำลังวันละครั้งได้ 1 คะแนน ฝ่ายที่คะแนนสูงกว่าครองจุดนั้น','Pick one side per week. One daily move adds a point. Higher score holds the site.','每周选一方，每日出兵一次得一分。高分占领。')+'</small><section class="map106">'
 ;[t('ประตูเมือง','Gate','城门'),t('สะพานหยก','Bridge','玉桥'),t('ท้องพระโรง','Great Hall','大殿')].forEach((n,i)=>{
 const l=count('0'+i),r=count('1'+i)
 h+=send(n+' · '+l+' : '+r+'　'+(l===r?'◇':names[l>r?0:1])+(m.march?.[1]==i?' ✓':''),'march',i,m.clan==null||m.march!=null)
 })
 h+='</section>'
 }else{
 const entered=m.enter!=null
 h+='<section class="pair106"><div id="preview106">'+portrait106(entered?+m.enter:outfit106)+'<small>'+((entered?+m.enter:outfit106)+1)+' / 34</small></div><div>'+(entered?t('ส่งชุดแล้ว','Entered','已参赛'):btn(t('‹ ก่อนหน้า','‹ Previous','上一套'),'cycle106(-1)')+btn(t('เปลี่ยนชุด','Next look','换装'),'cycle106()')+btn(t('ชุดพิเศษ','Special looks','特别款'),'outfit106=29;cycle106()')+btn(t('ส่งชุดประจำสัปดาห์','Enter for week','本周参赛'),"seasonUI106(0,'enter',outfit106)"))+'</div></section>'
 h+='<small>'+t('ส่งได้ 1 ชุดต่อสัปดาห์ · โหวตให้คนอื่นวันละครั้ง UTC','One weekly entry · Vote for others once per UTC day','每周一套 · 每天投他人一次 UTC')+'</small>'
 h+=m.vote?'♥ '+m.vote:a.ballot.length?'<section class="pair106">'+a.ballot.map(x=>'<div>'+portrait106(+x.choice)+send('♥ '+x.player,'vote',x.player)+'</div>').join('')+'</section>':t('รอผู้เล่นอื่นส่งชุด','Waiting for other entries','等待其他玩家')
 h+=a.top.map((x,i)=>'<div class="row103">'+(i+1)+'　'+x.player+'<b>♥ '+x.points+'</b></div>').join('')
 }
 if(a.changed)signalFX('jade',op==='stamp'?'rose':'ink')
 dlg.close();pop(title,op==='season'?'':a.changed?t('บันทึกแล้ว','Saved','已保存'):t('ตรวจสิทธิ์รอบนี้','Check eligibility','请检查资格'),h+btn('↻ '+title,'seasonUI106('+war+')')+btn('🏮 '+t('กลับ','Back','返回'),'lights103()'))
 }catch{if(mark.isConnected&&dlg.open){dlg.close();pop(title,t('เชื่อมต่อไม่ได้','Connection error','连接失败'),btn('↻','lights103()'))}}
 finally{busy103=false}
}
async function shopUI107(tab,op='shop',choice,to){
 if(busy103)return
 const t=tr48,title=tab?t('จดหมายและของขวัญ','Letters & gifts','信件与礼物'):t('ตลาดกลาง','Palace market','市场')
 const names={flower:t('🌺 โบตั๋น','🌺 Peony','🌺 牡丹'),jade:t('💎 หยก','💎 Jade','💎 玉'),fan:t('🪭 พัด','🪭 Fan','🪭 扇')}
 const notes=[t('ขอบคุณสำหรับของขวัญ','Thank you for the gift','谢谢你的礼物'),t('ขอให้โชคดีในศึกตระกูล','Good luck in the clan war','祝家族战顺利'),t('มาเยี่ยมตำหนักฉันนะ','Come visit my palace','欢迎来访')]
 if(op==='mail'){
 to=document.getElementById('recipient107').value
 choice=+document.getElementById('note107').value
 }
 busy103=true
 dlg.close();pop(title,'<span id="wait107">✧ … ✧</span>')
 const mark=document.getElementById('wait107')
 try{
 const key=localStorage.getItem('ek.lights103')
 if(!key)throw Error()
 const id=hex102(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(key)))
 const r=await fetch('/api/lights',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({id,payload:{op,choice,to}}),signal:AbortSignal.timeout(15000)})
 if(!r.ok)throw Error()
 const a=await r.json()
 if(!dlg.open||!mark.isConnected)return
 const act=(text,verb,i,disabled=false)=>btn(text,"shopUI107("+tab+",'"+verb+"',"+i+")",disabled)
 let h='<section class="banner107 '+(tab?'letter107':'')+'">'+a.me+'　❖ '+a.coins+' '+t('เหรียญตลาด','market coins','市币')+'</section>'
 if(tab){
 names.pearl=t('ไข่มุก','Pearl','珍珠');names.phoenix=t('ปิ่นหงส์','Phoenix pin','凤簪')
 localStorage.setItem('ek.seen108.'+a.me,String(a.received))
 h+=a.friends.length?'<section class="compose107"><select aria-label="Friend" id="recipient107">'+a.friends.map(x=>'<option>'+x+'</option>').join('')+'</select><select aria-label="Letter" id="note107">'+notes.map((x,i)=>'<option value="'+i+'">'+x+'</option>').join('')+'</select>'+act(t('ส่งจดหมาย','Send letter','寄信'),'mail',0)+'</section>':btn(t('เพิ่มเพื่อน','Add friend','添加好友'),'court104()')
 h+='<small>'+t('ส่งได้วันละ 1 ฉบับต่อเพื่อน UTC · ของทั่วไปเข้าคลังตลาด ของพิเศษประดับโปรไฟล์','One letter per friend per UTC day. Regular gifts go to market inventory, keepsakes decorate your profile.','每人每天一封 UTC · 普通礼物入库，珍礼装饰头像')+'</small><section class="desk101">'+(a.inbox.map(x=>'<div>'+x.src+' · '+new Date(x.stamp*86400000).toISOString().slice(0,10)+'<br>'+(names[x.kind]||'✉ '+notes[+x.kind.slice(-1)])+'</div>').join('')||t('ยังไม่มีจดหมายหรือของขวัญ','Inbox empty','暂无来信'))+'</section>'
 }else{
 if(op==='bonus'&&a.changed)h+=prize108('✦ +20')
 h+='<details class="edit105"><summary>'+t('ประวัติซื้อขาย','Trade history','交易记录')+' · '+a.history.length+'</summary>'+a.history.map(x=>'<div class="row103"><b>'+names[x.item]+'</b><span>'+(x.buyer===a.me?'−10 · '+x.seller:'+10 · '+x.buyer)+'</span></div>').join('')+'<small>'+t('เรียงตามเลขประกาศ · สูงสุด 30 รายการ','By listing number · up to 30 trades','按挂单号排序 · 最多30条')+'</small></details>'
 h+=act(a.claimed?t('รับรางวัลแล้ว','Claimed','已领取'):t('รับรางวัลสัปดาห์ก่อน +20','Last week +20','上周奖励 +20'),'bonus',0,!a.eligible||a.claimed)
 h+='<small>'+t('สำหรับผู้ส่งชุดหรือส่งกำลังสัปดาห์ก่อน · แยกจากทองเนื้อเรื่อง','For last week’s entrants or troops. Separate from story gold.','上周参赛或出兵可领 · 独立于剧情金币')+'</small>'
 h+='<section class="stock107">'+Object.values(names).map((x,i)=>'<div>'+x+'<br>× '+a.inventory[i].n+act(t('ขาย','Sell','卖')+' 10','sell',i,!a.inventory[i].n||a.inventory[i].listed)+'</div>').join('')+'</section><small>'+t('ขายได้ชนิดละ 1 ชิ้นต่อวัน UTC · ราคาคงที่ 10 เหรียญ','One sale per type per UTC day · 10 coins each','每类每天一件 UTC · 单价10')+'</small>'
 h+='<section class="desk101">'+(a.lots.map(x=>'<div>'+names[x.item]+' · '+x.seller+(x.seller===a.me?act(t('ถอนขาย','Withdraw','撤回'),'cancel',x.lot):act(t('ซื้อ','Buy','买')+' 10','buy',x.lot,a.coins<10))+'</div>').join('')||t('ยังไม่มีสินค้าลงขาย','No listings yet','暂无商品'))+'</section>'
 }
 dlg.close();pop(title,op==='shop'?'':a.changed?t('สำเร็จ','Done','成功'):t('รายการไม่สำเร็จ ตรวจสิทธิ์หรือสินค้าคงเหลือ','Check availability or daily limits','请检查库存或次数'),h+btn('↻ '+title,'shopUI107('+tab+')')+btn('🏮 '+t('กลับ','Back','返回'),'lights103()'))
 }catch{if(mark.isConnected&&dlg.open){dlg.close();pop(title,t('ตรวจการเชื่อมต่อและยอดล่าสุด','Check connection and balance','请检查连接和余额'),btn('↻','shopUI107('+tab+')'))}}
 finally{busy103=false}
}
function prize108(icon){return `<div class="prize108" role="status">✧　${icon}　✧</div>`}
async function hub109(op='hub',to='',tab=0){
 if(busy103)return
 const t=tr48,day=t('ภารกิจวันนี้','Daily tasks','每日任务'),rank=t('ค้นหาและอันดับ','Discover & rank','发现与排行'),title=tab?rank:day
 if(op==='find'){
 const input=document.getElementById('search109')
 to=input.value.trim().toUpperCase()
 if(!/^[A-F0-9]{12}$/.test(to)){input.reportValidity();return}
 }
 busy103=true
 dlg.close();pop(title,'<span id="wait109">✧ … ✧</span>')
 const mark=document.getElementById('wait109')
 try{
 const key=localStorage.getItem('ek.lights103')
 if(!key)throw Error()
 const id=hex102(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(key)))
 const r=await fetch('/api/lights',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({id,payload:{op,to}}),signal:AbortSignal.timeout(12000)})
 if(!r.ok)throw Error()
 const a=await r.json()
 if(!mark.isConnected||!dlg.open)return
 const has=(k,x)=>a.state.some(v=>v.kind===k&&(!x||x===v.dst))
 const count=Object.values(a.todo).reduce((s,n)=>s+n,0)
 let h='<section class="banner107 hub109">'+a.me+'　'+(tab?'♥ '+(a.result.find(x=>x.code===a.me)?.hearts??'—'):count+' / 3')+'</section>'
 if(!tab){
 const tasks=[['lamps','🏮 '+t('ปล่อยโคม 3 ดวง','Release 3 lanterns','放三盏灯'),'lights103()'],['party','🥂 '+t('จัดหรือร่วมงานเลี้ยง','Host or join a banquet','举办或参加宴会'),'court104()'],['gift','🌺 '+t('ส่งของขวัญให้เพื่อน','Send a gift','赠送礼物'),'court104()']]
 h+='<small>'+t('ทำ 2 จาก 3 งาน รับ 5 เหรียญตลาด · เริ่มใหม่ 00:00 UTC','Finish 2 of 3 for 5 market coins · Resets 00:00 UTC','完成两项得5市币 · UTC零点重置')+'</small>'
 h+=tasks.map(([k,label,go])=>btn(label+(a.todo[k]?' ✓':' ›'),go,!!a.todo[k])).join('')
 if(op==='daily'&&a.changed)h+=prize108('✦ +5')
 h+=btn(has('daily')?t('รับแล้ว','Claimed','已领取'):t('รับ 5 เหรียญ','Claim 5 coins','领取5市币'),"hub109('daily')",has('daily')||count<2)
 }else{
 const visible=has('public')
 h+='<small>'+t('เปิดแสดงเพื่อให้คนอื่นเห็นรูป รหัส และยอดหัวใจในผลค้นหาและอันดับ','Opt in to show portrait, code and likes in discovery and rankings.','开启后展示头像、编号和点赞数')+'</small>'+
 btn(visible?t('ซ่อนตำหนัก','Hide residence','隐藏宫殿'):t('เปิดแสดงตำหนัก','List my residence','公开宫殿'),visible?"hub109('hide','',1)":"hub109('publish','',1)")+
 '<input id="search109" required pattern="[0-9A-Fa-f]{12}" maxlength="12" placeholder="'+t('รหัสเพื่อน 12 ตัว','12-character code','12位好友码')+'">'+btn(t('ค้นหา','Search','查找'),"hub109('find','',1)")
 const cards=(arr,order=false)=>arr.map((p,i)=>'<div class="guest109">'+(p.face>=16?art111(p.face-16,'avatar105'):'<span class="avatar105" style="background-position:'+(p.face%4*100/3)+'% '+Math.floor(p.face/4)*100/3+'%"></span>')+'<b>'+(order?(i+1)+' · ':'')+p.code+'<br>♥ '+p.hearts+'</b>'+(p.code===a.me?'✧':has('friend',p.code)?btn(t('สหาย','Friends','好友'),'court104()'):btn(t('เพิ่ม','Add','添加'),"court104(2,'"+p.code+"')"))+'</div>').join('')
 const empty=t('ยังไม่มีตำหนักที่เปิดแสดง','No listed residences yet','暂无公开宫殿')
 if(op==='find')h+=cards(a.result)||t('ไม่พบรหัสสาธารณะ','Public code not found','未找到公开编号')
 h+='<h4 class="gold108">'+t('แนะนำเพื่อน','Suggested friends','推荐好友')+'</h4>'+(cards(a.suggest)||empty)+'<h4 class="gold108">'+t('ตำหนักยอดนิยม','Popular residences','人气宫殿')+'</h4><small>'+t('ชื่นชมได้วันละครั้งต่อเพื่อน · เริ่มใหม่วันจันทร์ UTC','One like per friend daily · Monday UTC reset','每日每位好友一次 · 周一 UTC 重置')+'</small>'+(cards(a.top,true)||'—')
 }
 dlg.close()
 pop(title,op==='like'?(a.changed?t('ส่งหัวใจแล้ว','Liked','已点赞'):t('ชื่นชมแล้วหรือไม่ได้เป็นเพื่อน','Already liked or not friends','已点赞或非好友')):'',h+btn(tab?day:rank,tab?'hub109()':"hub109('hub','',1)")+btn('🏮 '+t('กลับวังออนไลน์','Online palace','线上宫廷'),'lights103()'))
 }catch{if(mark.isConnected&&dlg.open){dlg.close();pop(title,t('ตรวจรหัสหรือการเชื่อมต่อ','Check code or connection','请检查编号或连接'),btn('↻','lights103()'))}}
 finally{busy103=false}
}
function backup111(){
 const key=localStorage.getItem('ek.lights103')
 if(!/^[a-f0-9]{64}$/.test(key))return
 const link=document.createElement('a')
 link.href=URL.createObjectURL(new Blob(['EK111-'+key],{type:'text/plain'}))
 link.download='EMPRESS-Guest-'+Date.now()+'.txt'
 link.click();setTimeout(()=>URL.revokeObjectURL(link.href),5000)
}
async function restore111(file){
 if(!file)return
 const t=tr48,txt=file.size<100?(await file.text()).trim():''
 if(!/^EK111-[a-f0-9]{64}$/.test(txt))return alert(t('ไฟล์ไม่ถูกต้อง','Invalid file','文件无效'))
 if(!confirm(t('เปลี่ยน Guest บนเครื่องนี้? เก็บไฟล์ Guest เดิมไว้ก่อน เซฟเนื้อเรื่องไม่เปลี่ยน','Switch Guest? Back up your current Guest first. Story slots stay unchanged.','切换访客前请备份当前访客。剧情存档不变。')))return
 localStorage.setItem('ek.lights103',txt.slice(6))
 await lights103()
}
async function hall111(cloud=0,op='',choice,to=''){
 if(busy103)return
 const t=tr48,title=cloud?t('เซฟและกู้คืน','Save & recover','云存档'):t('ลีกตระกูล','House league','家族联赛')
 if(op==='found')choice=+document.getElementById('name111').value
 if(op==='enlist'&&!to)to=document.getElementById('code111').value.trim().toUpperCase()
 if(op==='enlist'&&!/^[A-F0-9]{12}$/.test(to))return alert(t('ตรวจรหัส 12 ตัว','Check code','检查编号'))
 if(op==='upload'&&!confirm(t('สำรองช่องนี้แทนที่สำเนาบนคลาวด์?','Replace cloud copy with this slot?','替换云存档？')))return
 busy103=true
 dlg.close();pop(title,'<span id="wait111">✧ … ✧</span>')
 const mark=document.getElementById('wait111')
 try{
 const secret=localStorage.getItem('ek.lights103')
 if(!/^[a-f0-9]{64}$/.test(secret))throw Error()
 const enc=new TextEncoder(),id=hex102(await crypto.subtle.digest('SHA-256',enc.encode(secret)))
 const key=cloud&&await crypto.subtle.importKey('raw',Uint8Array.from(secret.match(/../g),x=>parseInt(x,16)),'AES-GCM',false,['encrypt','decrypt'])
 if(op==='upload'){
 const raw=pack47(choice);unpack47(raw)
 const iv=crypto.getRandomValues(new Uint8Array(12))
 const cipher=await crypto.subtle.encrypt({name:'AES-GCM',iv},key,enc.encode(raw))
 choice={version:Number(to),data:btoa(Array.from([...iv,...new Uint8Array(cipher)],n=>String.fromCharCode(n)).join(''))}
 }
 const r=await fetch('/api/lights',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({id,payload:{op:cloud?(op==='upload'?'upload':'cloud'):op||'league',choice,to}}),signal:AbortSignal.timeout(15000)})
 if(!r.ok)throw Error()
 const a=await r.json()
 if(!mark.isConnected||!dlg.open||localStorage.getItem('ek.lights103')!==secret)return
 let h=''
 if(cloud){
 const version=a.save?.updated||0
 if(op==='read'&&version){
 const b=Uint8Array.from(atob(a.save.data),x=>x.charCodeAt(0))
 const raw=await crypto.subtle.decrypt({name:'AES-GCM',iv:b.slice(0,12)},key,b.slice(12))
 if(mark.isConnected&&dlg.open)await read47(new Blob([raw]))
 return
 }
 h='<section class="desk101">'+t('สำรองเอง 1 ช่อง · อายุ 30 วัน','Manual backup · 1 slot · 30 days','手动备份一个存档 · 30天')+(version?'<small>'+new Date(version).toLocaleString()+'</small>'+btn(t('เลือกช่องเพื่อกู้เซฟ','Restore to slot','恢复存档'),"hall111(1,'read')"):'')+'</section>'+
 records.map((x,i)=>x&&!damaged.has(i)?btn('↑ '+caption(i)+' · '+label75(x),"hall111(1,'upload',"+i+","+version+")"):'').join('')+
 '<h4 class="gold108">Guest ID</h4><small>'+t('เก็บไฟล์นี้เป็นความลับ ผู้มีไฟล์เข้าใช้ Guest และเซฟคลาวด์ได้ เก็บก่อนล้างเบราว์เซอร์','Keep this file private. It grants Guest and cloud access. Save before clearing the browser.','文件可访问访客及云存档，请妥善保管。')+'</small>'+btn(t('เก็บไฟล์กู้คืน Guest','Export Guest key','导出密钥'),'backup111()')+'<label class="load47">'+t('กู้ Guest จากไฟล์','Restore Guest from file','导入密钥')+'<input type="file" accept=".txt" onchange="restore111(this.files[0])"></label>'
 }else{
 const name=n=>t(['หงส์','มังกร','บัว','จันทรา'],['Phoenix ','Dragon ','Lotus ','Moon '],['凤','龙','莲','月'])[n%4]+t(['หยก','ทอง','เหมันต์','สวรรค์'],['Jade','Gold','Frost','Sky'],['玉','金','雪','天'])[Math.floor(n/4)]
 h='<section class="banner107 league111">'+t('6 คน · เริ่มใหม่วันจันทร์ UTC','6 seats · Monday UTC reset','6人 · 周一 UTC 重置')+'</section><small>'+t('เลือกตระกูลเดียวต่อสัปดาห์ ทุกคนส่งบรรณาการได้วันละ 1 คะแนน รหัสเจ้าตระกูลจะแสดงในอันดับ','One house per week. Each member contributes one point daily. Leader codes are public.','每周一个家族，每人每天贡献一分。族长编号公开。')+'</small>'
 if(a.own)h+='<div class="gold108">'+name(a.own.name)+' · '+a.own.code+'<br>♟ '+a.own.members+'/6　✦ '+a.own.points+'</div>'+btn(a.today?t('ส่งวันนี้แล้ว','Sent today','今日已送'):t('ส่งบรรณาการ +1','Tribute +1','进贡 +1'),"hall111(0,'tribute')",a.today)
 else h+='<select id="name111">'+Array.from({length:16},(_,i)=>'<option value="'+i+'">'+name(i)+'</option>').join('')+'</select>'+btn(t('ก่อตั้งตระกูล','Found house','创建家族'),"hall111(0,'found')")+'<input id="code111" maxlength="12" placeholder="'+t('รหัสเจ้าตระกูล','Leader code','族长编号')+'">'+btn(t('เข้าร่วมด้วยรหัส','Join by code','输入编号加入'),"hall111(0,'enlist')")
 h+=store113(a,name)+room112(a)
 h+='<h4 class="gold108">✦ TOP 10 ✦</h4>'+a.top.map((x,i)=>'<div class="desk101">'+(i+1)+' · '+name(x.name)+' · '+x.points+' ✦<small>'+x.code+'　'+x.members+'/6</small>'+(!a.own&&!x.locked&&x.members<6?btn(t('เข้าร่วม','Join','加入'),"hall111(0,'enlist',0,'"+x.code+"')"):'')+'</div>').join('')
 }
 dlg.close();pop(title,!op?'':a.changed?t('สำเร็จ','Done','成功'):t('ไม่สำเร็จ ตรวจข้อมูลล่าสุด','No change. Check current data.','未更改，请检查数据'),h+btn('↻ '+title,'hall111('+cloud+')')+btn('🏮 '+t('กลับ','Back','返回'),'lights103()'))
 }catch{if(mark.isConnected&&dlg.open){dlg.close();pop(title,t('ตรวจการเชื่อมต่อหรือไฟล์','Check network or file','检查网络或文件'),btn('↻','lights103()'))}}
 finally{busy103=false}
}
let mapState113={},sun113=null
function icon113(n){
 return n>=16?art111(n-16,'avatar105'):'<span class="avatar105" style="background-position:'+(n%4*100/3)+'% '+Math.floor(n/4)*100/3+'%"></span>'
}
let stop114=-1
const coords114=[[25,45],[75,45],[17,62],[25,75],[75,72],[50,44]]
function trail114(){return (mapState113.trail||'').split(',').filter(Boolean)}
function sky114(){
 skyMode=(skyMode+1)%5
 try{localStorage.setItem('ek.sky',skyMode)}catch{}
 map112()
}
function map112(){
 const a=mapState113,day=sun113??(new Date().getHours()>=6&&new Date().getHours()<18)
 const party=[a.face??0,...(a.companions?a.companions.split(',').map(Number):[])]
 const deco=String(a.decor||'').split(',').map(n=>['','🌸','🏮','✨'][+n]).join('')

 const t=tr48
 const spots=[[t('ศึกตระกูล','Clan war','家族战'),'seasonUI106(1)'],[t('ลีกตระกูล','League','联赛'),'hall111()'],[t('ประกวดชุด','Fashion','华服'),'seasonUI106(0)'],[t('ตลาดกลาง','Market','市场'),'shopUI107(0)'],[t('เยี่ยมสหาย','Friends','好友'),'court104()']]
 dlg.close()
 const seen=trail114(),n=seen.filter(x=>x.startsWith('site')).length,xy=coords114[stop114<0?5:stop114]
 const weather=skyClass()
 const drops=weather==='clear'?'':Array.from({length:18},(_,i)=>'<b style="left:'+((i*31)%100)+'%;animation-delay:-'+(i*.43)+'s">'+({rain:'╱',snow:'❄',petals:'❀'}[weather]||'')+'</b>').join('')
 const map='<div class="city112 '+(moving?'motion114 ':'')+(day?'day113':'night113')+'">'+spots.map(([name],i)=>btn((seen.includes('site'+i)?'✓ ':'')+name,'travel114('+i+')')).join('')+'<span class="weather114 '+weather+'114" aria-hidden="true">'+drops+'</span><span class="decor113">'+deco+'</span><span id="walker114" style="left:'+xy[0]+'%;top:'+xy[1]+'%"><span class="sprite115"></span></span>'+people115()+'<div id="visitors117"></div></div>'
 const mission='<div class="quest114">'+(stop114>=0&&seen.includes('site'+stop114)?'<strong>✧ '+clue114()[stop114]+'</strong>':'')+t('สำรวจวัง','Explore','探索')+' · '+n+'/5　'+(n===5?btn(seen.includes('secret')?t('ศาลาลับ ✓','Pavilion ✓','秘亭 ✓'):t('เปิดศาลาลับ','Secret pavilion','开启秘亭'),'box114()'):t('ครบ 5 จุดเปิดศาลาลับ','Visit 5 sites to unlock','探索五处解锁秘亭'))+'</div>'
 const entry=stop114>=0?btn(spots[stop114][0]+' ›',spots[stop114][1]):''
 pop(t('แผนที่วังหลวง','Palace map','皇宫地图'),t('แตะจุดหมาย · เริ่มใหม่วันจันทร์ UTC','Tap to travel · Monday UTC reset','点击前往 · 周一 UTC 重置'),map+'<div id="alert118" role="status"></div>'+mission+entry+quest123(seen)+btn('🏮 '+t('ลานเทศกาล · พบผู้เล่น','Festival plaza · Meet players','灯会广场 · 遇见玩家'),'plaza116()')+extra115(day,n)+'<section class="pair106">'+btn(day?'☾ '+t('ยามค่ำ','Night','夜景'):'☀ '+t('ยามเช้า','Day','日景'),'sun113='+!day+';map112()')+btn('☁ '+weatherName(),'sky114()')+'</section><div class="party114">'+party.map(icon113).join('')+'</div>'+btn('🏮 '+t('กลับวังออนไลน์','Back','返回'),'lights103()'))
 visitors117()
}
function room112(a){
 const t=tr48
 let h='<h4 class="gold108">'+t('รางวัลสัปดาห์ก่อน','Last week','上周奖励')+'</h4><small>'+t('อันดับ 1–10 ได้ 15 เหรียญ เฉพาะคนที่ส่งบรรณาการ · คะแนนเท่ากันเรียงตามรหัส','Top 10 contributors’ houses earn 15 coins per contributor. Ties by code.','前十名贡献者可领15币，同分按编号')+'</small>'
 h+=a.place?btn('#'+a.place+' · '+(a.flags.includes('rankBonus')?'✓':'+15'),"hall111(0,'rankBonus')",a.place>10||a.flags.includes('rankBonus')):''
 if(!a.own)return h
 const count=a.members.filter(m=>m.points>0).length
 const mine=a.members.some(m=>m.player===a.me&&m.points)
 const earned=a.flags.includes('teamBonus')
 let team='<section class="desk101"><b>'+t('ภารกิจร่วม','Team quest','团队任务')+' · '+a.own.points+'/6</b><progress max="6" value="'+a.own.points+'"></progress><small>'+t('ส่งบรรณาการรวม 6 ครั้ง จากอย่างน้อย 2 คน ผู้ร่วมส่งรับคนละ 5 เหรียญ','6 tributes from at least 2 members. Contributors get 5 coins each.','至少两人共进贡六次，贡献者各得5币')+'</small>'
 team+=btn(earned?'✓':t('รับรางวัล +5','Claim +5','领取 +5'),"hall111(0,'teamBonus')",earned||!mine||count<2||a.own.points<6)
 team+=a.members.map(m=>'<div class="member112">'+(m.face>=16?art111(m.face-16,'avatar105'):'<span class="avatar105" style="background-position:'+(m.face%4*100/3)+'% '+Math.floor(m.face/4)*100/3+'%"></span>')+'<b>'+(a.own.code===m.player?'♜ ':'')+m.player+'</b><span>✦ '+m.points+'</span></div>').join('')
 if(a.me===a.own.code)team+=btn(a.own.locked?t('เปิดรับสมาชิก','Open membership','开放加入'):t('ปิดรับสมาชิก','Close membership','停止加入'),"hall111(0,'"+(a.own.locked?'unlock':'lock')+"')")
 return team+'</section>'+h
}
function store113(a,name){
 const t=tr48
 let h=''
 if(!a.own&&a.invites.length)h='<h4 class="gold108">'+t('คำเชิญประจำสัปดาห์','Weekly invitations','本周邀请')+'</h4>'+a.invites.map(x=>btn(name(x.name)+' · '+x.code+' '+x.members+'/6 ›',"hall111(0,'enlist',0,'"+x.code+"')",!!x.locked||x.members>=6)).join('')
 if(a.own?.code===a.me&&!a.own.locked&&a.members.length<6)h+='<details class="edit105"><summary>'+t('เชิญเพื่อน','Invite friends','邀请好友')+'</summary>'+(a.eligible.map(x=>btn('✉ '+x.dst,"hall111(0,'invite',0,'"+x.dst+"')")).join('')||t('ไม่มีเพื่อนที่เชิญเพิ่มได้','No eligible friends','暂无可邀请好友'))+'</details>'
 const items=[t('🌸 บุปผา','🌸 Blossom','🌸 花'),t('🏮 โคมแดง','🏮 Lantern','🏮 红灯'),t('✨ แสงดาว','✨ Stars','✨ 星光')]
 return h+'<details class="edit105"><summary>'+t('ร้านตระกูล','House shop','家族商店')+' · ✦ '+a.balance+'</summary><small>'+t('ส่งบรรณาการ 1 ครั้ง ได้ 1 ตรา เก็บข้ามสัปดาห์ แลกของแต่งแผนที่ถาวร','One seal per tribute. Seals carry over. Redeem permanent map ornaments.','每次进贡得一枚印记，可累计兑换永久地图装饰。')+'</small>'+items.map((x,i)=>btn(x+(a.decor.includes(i+1)?' ✓':' · ✦ '+(i+1)),"hall111(0,'exchange',"+(i+1)+")",a.balance<i+1||a.decor.includes(i+1))).join('')+'</details>'
}
const clue114=()=>tr48([
 ['ปีกสีเพลิง','ขนนกทอง','หงส์ใต้แสงตะวัน','ครั่งแดง','เงาสีชาด'],
 ['ใบบัวเขียว','หยกแกะสลัก','กลีบบัว','หินสีมรกต','ดอกไม้กลางน้ำ'],
 ['เสี้ยวจันทร์','ดาวเงิน','ฟ้าคราม','ไหมสีน้ำเงิน','เงาจันทร์บนน้ำ']
],[['Flame wings','Gold feathers','Phoenix','Red wax','Scarlet'],['Lotus leaf','Carved jade','Lotus','Emerald','Water flower'],['Crescent','Silver stars','Indigo','Blue silk','Moonlight']],[['火翼','金羽','凤凰','红蜡','朱红'],['荷叶','雕玉','莲花','翡翠','水中花'],['弯月','银星','靛蓝','蓝丝','月影']])[mapState113.cycle||0]
async function visit114(op,choice,to=''){
 const key=localStorage.getItem('ek.lights103')
 if(!key)throw Error()
 const id=hex102(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(key)))
 const r=await fetch('/api/lights',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({id,payload:{op,choice,to}}),signal:AbortSignal.timeout(12000)})
 if(!r.ok||key!==localStorage.getItem('ek.lights103'))throw Error()
 return r.json()
}
async function travel114(i){
 const el=document.getElementById('walker114')
 if(!el||el.dataset.go)return
 el.dataset.go='1'
 const old=stop114<0?5:stop114
 const [x,y]=coords114[i]
 const animate=moving&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches
 if(animate){el.classList.add('walk114');el.style.transition='left .8s ease,top .8s ease'}
 el.style.left=x+'%';el.style.top=y+'%';el.style.transform='translate(-50%,-100%) scaleX('+(x<coords114[old][0]?-1:1)+')'
 try{
 const [a]=await Promise.all([visit114('travel',i),new Promise(done=>setTimeout(done,animate?820:0))])
 if(!dlg.open||!el.isConnected)return
 Object.assign(mapState113,a);stop114=i
 map112()
 if(a.changed)signalFX('jade','rose')
 if((a.changed&&trail114().filter(x=>x.startsWith("site")).length===1)||Math.random()<0.35)encounter115(Math.floor(Math.random()*3),true)
 }catch{if(dlg.open&&el.isConnected){map112();dlg.querySelector('.quest114').textContent=tr48('บันทึกไม่สำเร็จ แตะอีกครั้ง','Not saved. Tap again.','保存失败，请重试')}}
}
function box114(msg=''){
 const t=tr48,done=trail114().includes('secret')
 dlg.close()
 pop(t('ศาลาลับริมบัว','Hidden lotus pavilion','莲池秘亭'),msg||t('กล่องใดซ่อนตราไว้?','Which box hides the seal?','哪只盒子藏着印章？'),'<img class="boxes114" src="boxes114.webp" alt=""><small>'+clue114().join(' · ')+'</small>'+(done?prize108(t('รับแล้ว · 1 ตรา','Collected · 1 seal','已领一枚印记')):t(['แดง · หงส์','เขียว · บัว','น้ำเงิน · จันทร์'],['Red · Phoenix','Green · Lotus','Blue · Moon'],['红 · 凤','绿 · 莲','蓝 · 月']).map((v,i)=>btn(v,'pick114('+i+',this)')).join(''))+btn(t('กลับแผนที่','Map','地图'),'map112()'))
}
async function pick114(i,b){
 if(busy103)return
 busy103=true
 try{
 const a=await visit114('unlockBox',i)
 if(!b.isConnected||!dlg.open)return
 Object.assign(mapState113,a)
 if(trail114().filter(x=>x.startsWith('site')).length<5)return map112()
 box114(a.changed?tr48('พบตราตระกูลแล้ว','Seal found','找到印记'):tr48('ลองดูคำใบ้อีกครั้ง','Check the clues again','再看提示'))
 if(a.changed)signalFX('jade','rose')
 }catch{if(b.isConnected&&dlg.open)box114(tr48('ตรวจการเชื่อมต่อ','Check connection','检查网络'))}
 finally{busy103=false}
}
function people115(){
 const names=tr48(['นักพยากรณ์','พ่อค้า','นางกำนัล'],['Astronomer','Merchant','Maid'],['星官','商人','宫女'])
 return names.map((name,i)=>'<button class="npc115 p115'+i+'" aria-label="'+name+'" onclick="encounter115('+i+')">'+icon113([18,7,17][i])+'<em>!</em></button>').join('')
}
function extra115(day,n){
 const t=tr48
 if(n<3)return '<small>✦ '+t('หอดูดาว · สำรวจ 3 จุดแล้วเลือกยามค่ำ','Observatory · Visit 3 sites and select night','探索三处后切换夜景')+'</small>'
 return day?btn('☾ '+t('ยามค่ำ · ไปหอดูดาว','Night · Observatory','夜访观星台'),'sun113=false;map112();stars115()'):btn('✦ '+t('หอดูดาว','Observatory','观星台')+(trail114().includes('star')?' ✓':''),'stars115()')
}
function encounter115(i,onRoad=false){
 const t=tr48
 const names=t(['นักพยากรณ์','พ่อค้า','นางกำนัล'],['Astronomer','Merchant','Maid'],['星官','商人','宫女'])
 const lines=t(['คืนนี้มีดาวตกเหนือหลังคาวัง หากเสด็จครบสามแห่งแล้ว เชิญขึ้นหอดูดาวเพคะ','ลมพัดห่อของข้าหล่นริมสะพาน! ช่วยเลือกของฝากให้สหายที่ตลาดได้ไหม','หม่อมฉันเก็บเศษจดหมายได้ริมสระ มีคำหนึ่งเขียนไว้ว่า'],['A star falls above the palace. Visit three places to climb the observatory at night.','A parcel fell by the bridge! Come to the market to pick a gift for a friend.','I found a note by the pond. It reads'],['流星划过宫殿，探索三处后可夜访观星台。','包裹掉在桥边了！到市场挑选礼物吧。','池边的纸条上写着'])
 const ready=trail114().filter(x=>x.startsWith('site')).length>=3
 dlg.close()
 pop((onRoad?t('ระหว่างทาง · ','On the road · ','途中 · '):'')+names[i],'<div class="talk115">'+icon113([18,7,17][i])+lines[i]+(i===2?'「'+clue114()[4]+'」':'')+'</div>',
 (i===0&&ready?btn(t('ไปหอดูดาว','Observatory','观星台'),'sun113=false;stars115()'):i===1?btn(t('ตลาดกลาง','Market','市场'),'shopUI107(0)'):'')+btn(t('กลับแผนที่','Map','地图'),'map112()'))
}
function stars115(message=''){
 const t=tr48,done=trail114().includes('star'),symbols=['☾','✦','☀'],n=mapState113.cycle||0
 const puzzle=[0,2,1,0,2].map(i=>symbols[(n+i)%3]).join('　')+'　?'
 dlg.close()
 pop(t('หอดูดาวลับ','Secret observatory','秘密观星台'),message||t('สัญลักษณ์ใดต่อจากลำดับนี้?','Which symbol comes next?','下一个符号是什么？'),'<img class="boxes114" src="stars115.webp" alt=""><div class="gold108">'+puzzle+'</div>'+(done?prize108(t('รับแล้ว · 1 ตรา','Collected · 1 seal','已领一枚印记')):'<div class="stars115">'+symbols.map((s,i)=>btn(s,'answer115('+i+',this)')).join('')+'</div>')+btn(t('กลับแผนที่','Map','地图'),'map112()'))
}
async function answer115(i,b){
 if(busy103)return
 busy103=true
 try{
 const a=await visit114('star',i)
 if(!b.isConnected||!dlg.open)return
 Object.assign(mapState113,a)
 if(trail114().filter(x=>x.startsWith('site')).length<3)return map112()
 stars115(trail114().includes('star')?tr48('อ่านแผนดาวสำเร็จ','Star chart solved','解开星图'):tr48('ลองแบ่งเป็นกลุ่มละ 3 ดวง','Try groups of three','试着每组三个'))
 if(a.changed)signalFX('jade','rose')
 }catch{if(b.isConnected&&dlg.open)stars115(tr48('ตรวจการเชื่อมต่อ','Check connection','检查网络'))}
 finally{busy103=false}
}

async function plaza116(choice=0,code='',emoji=0){
 if(busy103)return
 const t=tr48,title=t('ลานเทศกาล','Festival plaza','灯会广场')
 busy103=true
 dlg.close();pop(title,'<span id="wait116">✧ … ✧</span>')
 const mark=document.getElementById('wait116')
 try{
 const reply=choice===3?await visit114('greet',emoji,code):null
 const a=await visit114('plaza',choice===3?0:choice)
 if(code)a.guests.sort((x,y)=>Number(y.code===code)-Number(x.code===code))
 if(!mark.isConnected||!dlg.open)return
 dlg.close()
 pop(title,t('ผู้ที่เลือกแสดงตัวใน 5 นาทีที่ผ่านมา','Players who opted in within 5 minutes','五分钟内主动现身的玩家'),
 float117(a.total)+(reply?prize108(reply.changed?t('ส่งคำทักทายแล้ว','Greeting sent','已问候'):t('ไม่ได้ส่งซ้ำ','No new greeting','未重复发送')):'')+'<div id="live118">'+content118(a)+'</div>')
 const root=document.getElementById('live118')
 let previous=JSON.stringify(a)
 poll118(root,async()=>{
 const next=await visit114('plaza',0)
 if(!root.isConnected||!dlg.open||JSON.stringify(next)===previous)return
 const open=root.querySelector('details')?.open
 root.innerHTML=content118(next)
 if(open)root.querySelector('details').open=true
 if(next.total>=100&&a.total<100)root.insertAdjacentHTML('beforebegin',float117(next.total))
 a.total=next.total
 previous=JSON.stringify(next)
 })
 }catch{if(mark.isConnected&&dlg.open){dlg.close();pop(title,t('โหลดลานเทศกาลไม่ได้','Plaza unavailable','广场暂不可用'),btn('↻','plaza116()')+btn(t('แผนที่','Map','地图'),'map112()'))}}
 finally{busy103=false}
}

function float117(total){
 if(!moving||total<100||!total)return ''
 return '<span aria-hidden="true" class="float117">'+Array.from({length:12},(_,i)=>'<span style="left:'+((i*37)%91)+'%;animation-delay:'+i*.21+'s">🏮</span>').join('')+'</span>'
}
async function visitors117(){
 const node=document.getElementById('visitors117')
 if(!node)return
 if(!node.dataset?.polling&&node.dataset){node.dataset.polling='1';poll118(node,visitors117)}
 if(document.hidden)return
 try{
 const a=await visit114('visitors')
 if(!node.isConnected||!dlg.open)return
 const alert=document.getElementById('alert118')
 if(alert)alert.innerHTML=a.pending?btn('👋 '+tr48('รอทักทายกลับ','Awaiting reply','待回复')+' · '+a.pending,'plaza116()'):''
 node.innerHTML=a.guests.map(g=>'<button aria-label="'+tr48('พบผู้เล่น','Meet player','见玩家')+' '+g.code+'" onclick="plaza116(0,\''+g.code+'\')">'+portrait118(g)+'</button>').join('')
 Array.from(node.children).forEach((el,i)=>setTimeout(()=>el.remove(),a.guests[i].ttl))
 }catch{ /* Keep travel available during connection loss. */ }
}
function duet117(a){
 const t=tr48,icons=['👋','🌸','🙏']
 const rows=(a.pals||[]).map(p=>{
 const sent=p.outgoing?icons[+p.outgoing.slice(-1)]:''
 const received=p.received?icons[+p.received.slice(-1)]:''
 return '<div class="pal117"><b>'+p.code+'</b> '+(received?' ← '+received:'')+'<div>'+(sent?'→ '+sent+(received?' ✓':''):icons.map((icon,i)=>btn(icon,"plaza116(3,'"+p.code+"',"+i+")")).join(''))+'</div></div>'
 }).join('')
 return '<details class="duet117" '+((a.pals||[]).some(p=>p.received&&!p.outgoing)?'open':'')+'><summary>'+t('ทักทายสหาย','Greet friends','好友问候')+' · '+(a.duet?'✓ ✦ 1':'0/1')+'</summary><small>'+t('เลือกอีโมจิส่งหาสหาย เมื่อทักทายกันครบทั้งคู่ รับตราคนละ 1 ดวงต่อวัน รีเซ็ต 00:00 UTC','Exchange greetings with a friend for one seal each per day. Resets 00:00 UTC.','与好友互相问候，每人每天获得一枚印记。UTC零点重置。')+'</small>'+(rows||t('เพิ่มสหายก่อนเริ่มภารกิจ','Add a friend to begin','请先添加好友'))+'</details>'
}

function content118(a){
 const t=tr48
 const guests=a.guests.map(g=>{
 const friend=g.sent&&g.incoming
 const label=friend?t('เยี่ยม · ส่งของขวัญ','Visit · Gift','拜访 · 送礼'):g.sent?t('รอตอบรับ','Pending','待确认'):g.incoming?t('รับเป็นสหาย','Accept','接受'):t('เพิ่มสหาย','Add friend','添加好友')
 return '<div class="guest116">'+portrait118(g)+'<b>'+g.code+'</b>'+btn(label,"court104("+(friend?3:2)+",'"+g.code+"')",!!g.sent&&!friend)+'</div>'
 }).join('')
 return quest118(a)+duet117(a)+'<section class="lantern116"><b>🏮 '+t('โคมรวมประจำสัปดาห์','Weekly community lanterns','本周共同点灯')+' · '+a.total+'</b><progress max="100" value="'+Math.min(a.total,100)+'"></progress>'+
 (a.total>=100?t('✧ จุดโคมครบ 100 ดวงแล้ว','✧ 100 lanterns lit!','✧ 已点亮一百盏灯'):t('เป้าหมาย 100 ดวง','Goal · 100','目标 100'))+
 (a.total>=100?btn(t('รับตราโคมทอง','Claim badge','领取金灯徽章'),'court104(1)'):'')+'<small>'+t('จุดโคมแล้วจะแสดงรหัส Guest และคะแนน · วันละ 3 ดวง','Lighting shows guest ID and score · 3 daily','点灯公开访客编号与分数 · 每日三盏')+'</small>'+btn(t('ร่วมจุดโคม','Light a lantern','点灯')+' · '+a.used+'/3','lights103(true)',a.used>=3)+'</section>'+
 (guests||'<p>'+t('ยังไม่มีผู้แสดงตัว ชวนสหายมาพบกันที่นี่','No visitors yet. Invite a friend.','暂无访客，邀请好友来吧')+'</p>')+
 '<small>'+t('แสดงรูปและรหัสเพื่อนแก่ทุกคน 5 นาที · เยี่ยมและส่งของได้เมื่อตอบรับกันแล้ว','Show portrait and code publicly for 5 minutes. Only friends can visit and send gifts.','公开头像和好友码五分钟，互为好友后可拜访送礼')+'</small>'+
 '<section class="pair106">'+(a.visible?btn(t('ซ่อนตัวทันที','Hide now','立即隐藏'),'plaza116(2)'):btn(t('แสดงตัว 5 นาที','Show for 5 min','现身五分钟'),'plaza116(1)'))+btn(t('↻ อัปเดต','↻ Refresh','↻ 刷新'),'plaza116()')+'</section>'+btn(t('กลับแผนที่','Map','地图'),'map112()')
}
function poll118(root,refresh){
 if(!root||typeof setTimeout==='undefined')return
 async function tick(){
 if(!root.isConnected||!dlg.open)return
 try{if(!document.hidden&&!busy103)await refresh()}catch{/* retry after a transient connection loss */}
 if(root.isConnected&&dlg.open)setTimeout(tick,20000)
 }
 setTimeout(tick,20000)
}
function portrait118(g){
 const outfit=g.outfit??(g.jewel?3:0),pin=['','◉','⚜','✿'][outfit%4]
 return '<span class="jewel118 '+frame120(outfit)+'">'+icon113(g.face)+(pin?'<b>'+pin+'</b>':'')+'</span>'

}
function quest118(a){
 const t=tr48,n=(a.pals||[]).filter(p=>p.received&&!p.outgoing).length
 return '<section class="quest118"><b>✿ '+t('เข็มกลัดดอกเหมย','Plum blossom brooch','梅花胸针')+' · '+Math.min(a.days||0,3)+'/3</b><progress max="3" value="'+Math.min(a.days||0,3)+'"></progress><small>'+t('ทักทายกัน 3 วันต่อสัปดาห์ · เริ่มใหม่วันจันทร์ UTC','Exchange greetings on 3 days · Monday UTC reset','每周互相问候三天 · 周一 UTC 重置')+'</small>'+(a.jewel?'<strong>✿ '+t('ปลดล็อกถาวรแล้ว','Permanently unlocked','已永久解锁')+'</strong>':'')+'<div role="status">'+(n?'👋 '+t('รอทักทายกลับ','Awaiting reply','待回复')+' · '+n:'')+'</div></section>'
}

function title119(s){
 const t=tr48
 return s.phoenix?t('หงส์ทอง','Golden Phoenix','金凤'):s.pearls?t('ไข่มุกแห่งวัง','Palace Pearl','宫廷明珠'):''
}
function bond119(a){
 const t=tr48,n=a.points||0,l=n>=10?3:n>=4?2:1
 const send=(label,i)=>btn(label,"court104(9,'"+a.guest+"',"+i+")",l<i+2)
 return '<section class="bond119"><b>♥ '+t('มิตรภาพ','Friendship','友谊')+' Lv.'+l+' · '+n+' ✦</b><progress max="'+(l===1?4:10)+'" value="'+Math.min(10,n)+'"></progress><small>'+t('ทักทาย ส่งของ หรือร่วมโต๊ะกัน +1 ต่อครั้ง · รับของพิเศษเพื่อปลดล็อกกรอบและฉายา','+1 per greeting, gift or banquet visit. Receive keepsakes to unlock frames and titles.','问候、赠礼、赴宴每次加一。收到珍礼解锁头像框与称号。')+'</small>'+
 (a.specialSent?t('ส่งของพิเศษสัปดาห์นี้แล้ว','Weekly keepsake sent','本周已送珍礼'):send(t('ไข่มุก · 4 แต้ม','Pearl · 4 pts','珍珠 · 4分'),0)+send(t('ปิ่นหงส์ · 10 แต้ม','Phoenix pin · 10 pts','凤簪 · 10分'),1))+
 '<small>'+t('เลือกส่ง 1 ชิ้นต่อสหายต่อสัปดาห์ · เริ่มใหม่วันจันทร์ UTC','One per friend per week · Monday UTC reset','每位好友每周一件 · 周一 UTC 重置')+'</small></section>'
}
function toast119(a){
 const t=tr48
 return '<div class="toast119">🥂 '+(a.cheers||0)+' / 6 '+(a.toasted?t('ยกจอกแล้ว','Toasted','已举杯'):btn(t('ยกจอก','Raise a cup','举杯'),"court104(10,'"+a.guest+"')"))+'<small>'+t('ยกจอกอย่างน้อย 2 คนในโต๊ะเดียวกันภายในวันนี้ รับคนละ 1 ตราต่อวัน','Two or more toasts at this table today earn each participant one seal per day','今日同桌两人举杯，每人每天可得一枚印记')+'</small>'+(a.earned?t('✓ ได้ตราวันนี้แล้ว','✓ Seal earned today','✓ 今日已得印记'):'')+'</div>'
}

function frame120(n){return ['plain120 ','pearl119 ','gold119 '][Math.floor(n/4)]}
function preview120(face){
 const n=4*Number(document.getElementById('frame120').value)+Number(document.getElementById('pin120').value)
 document.getElementById('mirror120').innerHTML=portrait118({face,outfit:n})
 return n
}
function imperial120(a,outfit,face){
 const t=tr48,s=a.stats,d=a.tasks120||{}
 const labels=[t('ไม่สวม','None','不佩戴'),t('ไข่มุก','Pearl','明珠'),t('ปิ่นหงส์','Phoenix','凤簪'),t('ดอกเหมย','Plum','梅花')]
 const owned=[true,s.pearls,s.phoenix,a.jewel]
 const select=(id,name,n,len)=>'<label>'+name+'<select id="'+id+'" onchange="preview120('+face+')">'+labels.slice(0,len).map((text,i)=>'<option value="'+i+'" '+(n===i?'selected ':'')+(owned[i]?'':'disabled')+'>'+(owned[i]?'':'🔒 ')+text+'</option>').join('')+'</select></label>'
 const closet='<details class="edit105"><summary>✧ '+t('แต่งโปรไฟล์','Dress profile','装扮头像')+'</summary><div id="mirror120">'+portrait118({face,outfit})+'</div><div class="select120">'+select('frame120',t('กรอบ','Frame','头像框'),Math.floor(outfit/4),3)+select('pin120',t('เครื่องประดับ','Accessory','配饰'),outfit%4,4)+'</div><small>'+t('รับไข่มุกหรือปิ่นหงส์จากสหาย หรือทักทายกัน 3 วันในหนึ่งสัปดาห์เพื่อรับดอกเหมย','Receive a pearl or phoenix pin. Greet each other on 3 days in a week for the plum brooch.','好友赠礼可得明珠或凤簪，一周互相问候三天可得梅花。')+'</small>'+btn(t('สวมใส่','Equip','佩戴'),"court104(11,'',preview120("+face+"))")+'</details>'
 const items=[['🌺',t('โบตั๋น','Peony','牡丹'),s.flowers],['💎',t('หยก','Jade','玉'),s.jade],['🪭',t('พัด','Fan','扇'),s.fan],['◉',labels[1],s.pearls],['⚜',labels[2],s.phoenix]]
 const album='<details class="edit105"><summary>❖ '+t('สมุดของขวัญ','Gift album','礼物图鉴')+' · '+items.filter(x=>x[2]).length+'/5</summary><div class="album120">'+items.map(([icon,name,count])=>'<div class="'+(count?'collected120':'')+'"><div>'+icon+'</div>'+name+' × '+(count||0)+'</div>').join('')+'</div></details>'
 const tasks=[[d.greeted,t('ทักทายกัน','Exchange greetings','互相问候'),'plaza116()'],[d.gifted,t('ส่งของขวัญ','Send a gift','送礼'),"jump120('friends120')"],[d.toastedToday,t('ยกจอกร่วมกัน','Toast together','同桌举杯'),"jump120('party120')"]]
 const n=tasks.filter(x=>x[0]).length
 return '<section class="life120">'+closet+album+'<details class="edit105" '+(n===3&&!d.claimed120?'open':'')+'><summary>♥ '+t('สามสัญญาสหาย','Three promises','好友三约')+' · '+n+'/3 '+(d.claimed120?'✓':'')+'</summary><small>'+t('ทำครบวันนี้รับ 1 ตรา · เริ่มใหม่ 00:00 UTC','One seal for all three · Reset at 00:00 UTC','完成三项可领一枚印记 · UTC零点重置')+'</small>'+tasks.map(([done,label,action])=>btn((done?'✓ ':'› ')+label,action,!!done)).join('')+btn(d.claimed120?t('รับแล้ว','Claimed','已领取'):t('รับตรา +1','Claim +1','领取 +1'),'court104(12)',n<3||!!d.claimed120)+'</details></section>'
}
function jump120(id){
 const node=document.getElementById(id)
 if(node)node.scrollIntoView({block:'center'})
}

function furniture121(n){
 const wood='#561e26',gold='#ffcf79'
 const art=[
 '',
 '<path fill="#8c3530" d="M14 91V52H8V37H92V52H86V91H77L74 55H26L23 91Z"/><path d="M9 43H91M35 48H65M32 36V29H68V36"/><path fill="#dc5750" d="M39 29Q20 9 50 25Q80 9 61 29Z"/>',
 '<path fill="#742330" d="M45 88V56H55V88L71 92H29Z"/><path fill="#ffad42" d="M50 3L76 16L70 56H30L24 16Z"/><path fill="#ce352e" d="M24 16H76L70 23H30ZM29 50H71V56H29Z"/><path d="M50 23V49M37 23L40 49M63 23L60 49"/><ellipse class="glow121" cx="50" cy="36" rx="14" ry="13" fill="#fff9b5" stroke="none"/>',
 '<path d="M50 60Q20 35 34 8M48 58Q76 32 67 10M47 48L16 33M54 45L86 24" stroke="#42241a" stroke-width="4"/>'+[[32,11],[22,29],[42,22],[64,14],[80,26],[60,36],[15,38],[76,9]].map(([x,y])=>'<circle cx="'+x+'" cy="'+y+'" r="8" fill="#ff94b3"/><circle cx="'+x+'" cy="'+y+'" r="3" fill="#fff2cf"/>').join('')+'<path fill="#447887" d="M35 47H65Q56 55 70 68Q75 82 60 93H40Q25 82 30 68Q44 55 35 47Z"/><path d="M32 70Q50 85 68 70M35 86H65"/>',
 '<path fill="#762033" d="M5 92V18L30 24V10H70V24L95 18V92H87V85H13V92ZM30 22V85M70 22V85"/><path fill="#f1c280" d="M36 17H64V77H36Z"/><path fill="#8a4231" d="M36 62L49 39L55 52L64 43V77H36Z"/><circle cx="54" cy="30" r="7" fill="#da5640"/>',
 '<path fill="#802934" d="M12 92V34Q12 17 26 21H74Q88 17 88 34V92H77V79H23V92Z"/><path fill="#e6b762" d="M21 29H79V55H21Z"/><path fill="#44908b" d="M12 55H88V72H12Z"/><path d="M34 30V54M50 30V54M66 30V54M15 63H85"/><circle cx="50" cy="63" r="4" fill="#ffdd88"/>',
 '<path fill="#194541" d="M7 82Q50 70 93 82L88 92H12Z"/><path fill="#b98645" d="M19 76Q50 60 81 76L76 82H24Z"/><path fill="#398c88" d="M50 74Q15 79 8 47Q41 46 50 74Q58 47 92 47Q85 79 50 74Z"/><path fill="#da5689" d="M50 73Q18 67 24 30Q49 38 50 73Q51 38 76 30Q82 67 50 73Z"/><path fill="#ffd0bc" d="M50 73Q25 49 50 15Q75 49 50 73Z"/><circle class="glow121" cx="50" cy="43" r="12" fill="#ffe594" stroke="none"/>',
 '<path fill="#2e675e" d="M17 92L21 74H79L83 92Z"/><path fill="#a66035" d="M40 76L45 34H55L60 76Z"/><path fill="#438a92" d="M10 50Q50 58 90 50Q83 78 50 75Q17 78 10 50ZM24 26Q50 33 76 26Q69 45 50 43Q31 45 24 26Z"/><g fill="none" stroke="#aaefff" stroke-width="3" class="stream122"><path d="M50 27Q49 3 33 20M50 27Q51 3 67 20M30 35Q19 30 21 55M70 35Q81 30 79 55M36 40V56M64 40V56"/></g><circle cx="50" cy="12" r="5" fill="#ffe39f"/>',
 '<path fill="#a73330" d="M21 89V54H79V89ZM29 49V28H71V49Z"/><path fill="#ffdc73" d="M29 83V61H39V83ZM61 83V61H71V83ZM44 89V63Q50 55 56 63V89ZM41 48V34H59V48Z"/><path fill="#214450" d="M50 4Q39 28 15 21Q20 35 50 31Q80 35 85 21Q61 28 50 4ZM50 32Q27 53 5 44Q12 61 50 55Q88 61 95 44Q73 53 50 32Z"/><path fill="#885236" d="M11 87H89V95H11Z"/><circle cx="50" cy="6" r="4" fill="#ffe9a5"/>'
 ]
 return '<svg aria-hidden="true" viewBox="0 0 100 100" stroke="'+gold+'" stroke-width="2" stroke-linejoin="round" fill="'+wood+'">'+art[n]+'</svg>'
}
function room121(room,layout){
 const season=Math.floor(((new Date().getUTCMonth()+1)%12)/3)
 const label=tr48(['เหมันต์','วสันต์','คิมหันต์','สารท'],['Winter','Spring','Summer','Autumn'],['冬','春','夏','秋'])[season]
 const fx=moving?Array.from({length:8},(_,i)=>'<i style="left:'+(7+i*12)+'%;animation-delay:-'+(i*.83)+'s"></i>').join(''):''
 return '<div class="room121 style105-'+room+' season122 s122'+season+'"><small>'+label+'</small>'+fx+Array.from(layout,furniture121).join('')+'</div>'
}
function layout121(){
 return [0,1,2].map(i=>document.getElementById('place121'+i).value).join('')
}
function salon121(a,room,visit){
 const t=tr48,layout=a.layout||'000'
 if(visit)return a.layout&&layout!=='000'?room121(room,layout):''
 const extra=tr48(['โคมบัว','น้ำพุหยก','หอทอง'],['Lotus lamp','Jade fountain','Golden tower'],['莲灯','玉泉','金楼'])
 const owned=a.stock122||[]
 const items=t(['ว่าง','โต๊ะชา','โคมไฟ','แจกัน','ฉากกั้น','เก้าอี้'],['Empty','Tea table','Lamp','Vase','Screen','Chair'],['空','茶几','宫灯','花瓶','屏风','座椅']).concat(extra)
 return shop122(a,extra,owned)+'<details class="edit105"><summary>❖ '+t('จัดตำหนัก','Furnish residence','布置宫殿')+'</summary><div id="preview121">'+room121(room,layout)+'</div><div class="slots121">'+t(['ซ้าย','กลาง','ขวา'],['Left','Center','Right'],['左','中','右']).map((name,i)=>'<label>'+name+'<select id="place121'+i+'" onchange="document.getElementById(\'preview121\').innerHTML=room121('+room+',layout121())">'+items.map((item,n)=>'<option value="'+n+'" '+(n>5&&!owned.includes(n)?'disabled ':'')+(+layout[i]===n?'selected':'')+'>'+item+'</option>').join('')+'</select></label>').join('')+'</div>'+btn(t('บันทึกการจัดวาง','Save layout','保存布置'),"court104(13,'',layout121())")+'</details>'+btn('✧ '+t('ประกวดตำหนัก','Residence contest','宫殿评选'),'contest121()')
}
async function contest121(op='gallery121',to='',page=0){
 if(busy103)return
 busy103=true
 const t=tr48,title=t('ตำหนักยอดนิยม','Residence contest','宫殿评选')
 dlg.close();pop(title,'<span id="wait121">✧ … ✧</span>')
 const mark=document.getElementById('wait121')
 try{
 const a=await visit114(op,page,to)
 if(!dlg.open||!mark.isConnected)return
 const show=d=>room121(+d[0],d.slice(1))
 const back=btn(t('กลับตำหนัก','My residence','返回宫殿'),'court104()')
 const enter=a.mine?'<details><summary>'+t('ผลงานของฉัน','My entry','我的作品')+'</summary>'+show(a.mine)+btn(t('ถอนผลงานและคืนสิทธิ์โหวต','Withdraw and refund votes','撤回并退票'),"contest121('leave121')")+'</details>':a.layout&&a.layout!=='000'?btn(t('เผยแพร่แบบที่บันทึกและรหัสเพื่อน','Publish saved design and friend code','公开已保存布置和好友码'),"contest121('enter121')"):t('จัดวางอย่างน้อย 1 ชิ้นแล้วบันทึกก่อนส่ง','Save at least one furnishing first','请先保存至少一件家具')
 const cards=a.entries.map((e,i)=>'<article class="entry121"><b>#'+(page*4+i+1)+'　'+e.code+'　♥ '+e.votes+'</b>'+show(e.design)+(a.me===e.code?t('ของฉัน','Mine','我的'):btn(a.voted===e.code?'♥ ✓':t('โหวต','Vote','投票'),"contest121('vote121','"+e.code+"',"+page+")",!!a.voted))+'</article>').join('')
 dlg.close()
 pop(title,t('1 เสียงต่อสัปดาห์ · เริ่มใหม่วันจันทร์ UTC','One vote weekly · Monday UTC reset','每周一票 · 周一 UTC 重置'),award122(a)+enter+(cards||'<p>'+t('ยังไม่มีผลงาน','No entries yet','暂无作品')+'</p>')+'<section class="pair106">'+btn('‹', "contest121('gallery121','',"+(page-1)+")",page===0)+btn('›',"contest121('gallery121','',"+(page+1)+")",(page+1)*4>=a.total)+'</section>'+back)
 }catch{if(mark.isConnected&&dlg.open){dlg.close();pop(title,t('ตรวจการเชื่อมต่อ','Check connection','检查网络'),btn('↻','contest121()'))}}
 finally{busy103=false}
}

function shop122(a,names,owned){
 const t=tr48
 return '<details class="edit105"><summary>✦ '+t('ร้านเครื่องเรือน','Furnishing shop','家具铺')+' · '+(a.seals||0)+'</summary><small>'+t('ใช้ตราร่วมกับร้านตระกูล ซื้อครั้งเดียววางซ้ำได้','Uses house seals. Buy once and reuse.','共用家族印记，购买后可重复摆放')+'</small><div class="goods122">'+names.map((name,i)=>'<div>'+furniture121(i+6)+'<small>'+name+'</small>'+btn(owned.includes(i+6)?'✓':t('ซื้อ','Buy','购买')+' ✦'+(i+2),"court104(14,'',"+(i+6)+")",owned.includes(i+6)||!(a.seals>=i+2))+'</div>').join('')+'</div></details>'
}
function award122(a){
 const t=tr48
 return '<section class="quest118"><b>'+t('ผลสัปดาห์ก่อน','Last week','上周结果')+'</b>'+(!a.best?t('ไม่มีคะแนนโหวต','No votes','暂无投票'):t('สูงสุด','Highest','最高')+' ♥ '+a.best+' · '+t('ของฉัน','Mine','我的')+' ♥ '+a.ownVotes)+(a.best>0&&a.ownVotes===a.best?btn(a.collected?t('รับแล้ว ✓','Claimed ✓','已领取 ✓'):t('รับรางวัล +3 ตรา','Claim 3 seals','领取三枚印记'),"contest121('award122')",!!a.collected):'')+'<small>'+t('อันดับหนึ่งร่วมรับคนละ 3 ตราเมื่อมีคะแนน รับได้ในสัปดาห์ถัดไป','All first-place ties with votes earn 3 seals each. Claim the following week.','有票并列第一各得三枚印记，次周领取')+'</small></section>'
}

function quest123(seen){
 if(mapState113.cat123)return ''
 const t=tr48,market=seen.includes('site3'),friend=seen.includes('site4')
 const hint=!market?t('แม่ค้าเห็นลูกแมวคาบถุงผ้าวิ่งผ่านแผงปลา','A kitten carrying a purse ran past the fish stall.','小猫叼着钱袋跑过鱼摊。'):!friend?t('พบรอยเท้าเล็ก ๆ มุ่งไปยังตำหนักสหาย','Tiny paw prints lead to a friend’s door.','小爪印通往好友宫殿。'):t('ลูกแมวสามสีซุกอยู่ใต้โคมไฟ มันเดินตามท่านมาแล้ว','A calico kitten peeks from under a lantern and follows you.','三花猫从灯下探头，跟了过来。')
 return '<section class="quest118"><b>🐾 '+t('ตามหาเจ้าถุงทอง','Find Goldpouch','寻找小金袋')+' · '+(+market+ +friend)+'/2</b><small>'+hint+'</small>'+(market&&friend?btn(t('พากลับตำหนัก','Adopt kitten','带回宫殿'),'court104(15)'):btn(!market?t('ไปตลาดกลาง','Visit market','前往市场'):t('ไปเยี่ยมสหาย','Visit friends','拜访好友'),'travel114('+(market?4:3)+')'))+'</section>'
}
function cat123(level){
 return `<svg class="cat123" viewBox="0 0 180 146" aria-hidden="true">
 <ellipse cx="91" cy="132" rx="76" ry="9" fill="#200d1e" opacity=".42"/>
 <g stroke="#482333" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round">
 <g class="tail123" fill="none"><path d="M110 121Q163 138 156 100Q151 74 164 71" stroke="#452435" stroke-width="20"/><path d="M110 121Q163 138 156 100Q151 74 164 71" stroke="#df8436" stroke-width="15"/><path d="M156 98L155 92" stroke="#493037" stroke-width="15"/><path d="M158 79Q160 73 164 71" stroke="#fff0d7" stroke-width="15"/></g>
 <path fill="#fff1d7" d="M57 74Q28 104 45 128Q62 139 89 128Q129 143 137 121Q139 94 110 75Z"/>
 <path fill="#493038" stroke="none" d="M107 81Q133 91 135 117Q108 123 107 81"/>
 <path fill="#fff3dc" d="M64 99L62 117Q42 134 76 133L82 126L91 133Q125 135 105 117L103 99"/>
 <g class="head123">
 <path fill="#fff4db" d="M36 55L32 14Q31 4 62 26Q84 18 106 26Q139 2 136 18L132 55Q146 94 84 95Q19 91 36 55Z"/>
 <path stroke="none" fill="#ec983a" d="M34 16Q37 9 62 28L80 24Q71 50 37 56Z"/>
 <path stroke="none" fill="#483038" d="M91 24L107 28Q137 7 135 19L130 57Q101 56 91 24Z"/>
 <path fill="#f19b93" stroke="none" d="M40 22L44 42L55 32ZM128 22L114 32L125 42Z"/>
 <g class="eyes123" fill="#342334"><ellipse cx="61" cy="61" rx="6" ry="8"/><ellipse cx="107" cy="61" rx="6" ry="8"/><path stroke="#fff" d="M59 58h1M105 58h1"/></g>
 <path fill="#d76964" d="M80 67H88L84 71Z"/><path fill="none" d="M73 73Q79 80 84 71Q90 80 96 73M47 70L25 66M47 75L26 79M121 70L143 66M121 75L143 79"/>
 <path d="M58 91Q84 101 111 91L105 100Q83 109 62 100Z" fill="#c01d40"/>
 <circle cx="84" cy="104" r="8" fill="${level>=50?'#8ce8c4':'#ffd05e'}"/><path d="M81 108H87M84 108V112"/>
 ${level>=100?'<path fill="#ffdc62" d="M113 37L103 25L118 28L124 14L128 30L142 30L130 40Z"/>':''}
 </g></g></svg>`
}
function pet123(a,visit,mode){
 const t=tr48
 if(!a.cat123)return visit?'':btn('🐾 '+t('ตามหาเจ้าถุงทอง','Find Goldpouch','寻找小金袋'),'lights103(false,true)')
 const love=Math.min(100,(a.meals123||0)*10)
 const mood=love>=100?t('คู่ใจ','Soulmate','知己'):love>=50?t('ไว้ใจ','Trusting','信赖'):t('กำลังทำความรู้จัก','Getting acquainted','初识')
 return '<section class="pet123 '+(moving?'play123':'')+'">'+cat123(love)+'<div><b>'+t('เจ้าถุงทอง','Goldpouch','小金袋')+'</b><small>'+mood+' · ♥ '+love+'/100</small><progress value="'+love+'" max="100"></progress>'+
 (visit?'':btn(a.fed123?t('อิ่มแล้ววันนี้','Fed today','今日已喂'):t('ให้อาหาร','Feed','喂食')+(love<100?' +10 ♥':''),'court104(16)',!!a.fed123)+'<small>'+t('วันละครั้ง · 00:00 UTC','Daily · 00:00 UTC','每天 UTC 零点')+'</small>')+'</div>'+
 (mode===16&&a.changed?'<strong aria-live="polite">♥ '+t('เมี้ยว!','Meow!','喵！')+'</strong>':'')+'</section>'
}
