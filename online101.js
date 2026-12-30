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
async function lights103(send=false){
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
 const rows=a.top.map((x,i)=>'<div class="row103"><b>0'+(i+1)+'　✧ '+x.alias+'</b><span>'+x.score+' 🏮</span></div>').join('')
 dlg.close()
 const unread=Math.max(0,a.received-Number(localStorage.getItem('ek.seen108.'+a.code)||0))
 pop(title,'<span class="hall108"><b>✧ '+a.code+'</b><small>'+t('ผู้ร่วมเทศกาล','Festival guests','灯会参与者')+' · '+a.players+'</small></span>',
 '<section class="menu108">'+btn('❀ '+t('เทศกาลสี่ฤดู','Four Seasons','四季庆典'),'seasonUI106(2)')+
 '<section class="pair106">'+btn('✦ '+t('ภารกิจวันนี้','Daily tasks','每日任务'),'hub109()')+btn('♜ '+t('ค้นหาและอันดับ','Discover & rank','发现与排行'),"hub109('hub','',1)")+'</section>'+
 '<section class="pair106">'+btn('❖ '+t('ตลาดกลาง','Market','市场'),'shopUI107(0)')+btn((unread?'🔴 '+unread+' · ':'✉ ')+t('กล่องจดหมาย','Inbox','信箱'),'shopUI107(1)')+'</section>'+
 '<section class="pair106">'+btn('♥ '+t('ประกวดชุด','Fashion','华服'),'seasonUI106(0)')+btn('⚔ '+t('ศึกตระกูล','Clan war','家族战'),'seasonUI106(1)')+'</section>'+
 btn('❀ '+t('เพื่อนและตำหนัก','Friends and residences','好友与宫殿'),'court104()')+'</section><h4 class="gold108">🏮 '+t('เทศกาลโคมไฟ','Lantern Festival','灯会')+'</h4>'+
 '<section class="fest103">'+(a.added?'<i>🏮</i>':'')+'<strong>'+total+' / 100 '+(total>=100?'✦':'')+'</strong><progress max="100" value="'+total+'"></progress></section>'+
 '<section class="desk101">Guest '+a.alias+' · '+t('ของฉัน','Mine','我的')+' '+(a.score||0)+'<small>'+t('อันดับสัปดาห์นี้ · เริ่มใหม่วันจันทร์ UTC','Weekly top 5 · Monday UTC reset','本周前五 · 周一 UTC 重置')+'</small>'+rows+'</section>'+
 ''+(total>=100?btn('✦ '+t('รับตราโคมทอง','Claim lantern badge','领取金灯徽章'),'court104(1)',!a.score):'<small>'+t('ครบ 100 โคม ผู้ร่วมกิจกรรมรับตราโคมทอง','100 lights unlock a badge for contributors','满100盏参与者可领取徽章')+'</small>')+
 btn('🏮 '+t('ปล่อยโคม','Release','放灯')+' · '+used+'/3','lights103(true)',used>=3)+
 '<small>'+t('วันละ 3 โคมต่อเบราว์เซอร์ · รีเซ็ต 00:00 UTC · แสดงรหัส Guest และคะแนนเมื่อร่วมกิจกรรม','3 per browser daily at 00:00 UTC · Joining displays guest ID and score','每个浏览器每日3盏 · UTC零点重置 · 参与后显示访客编号和分数')+'</small>'+btn('↻ '+t('อัปเดตอันดับ','Refresh','刷新'),'lights103()'))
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
 const op=['home','claim','add','visit','gift','remove','style','host','join'][mode]
 const r=await fetch('/api/lights',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({id,payload:{op,to,gift,...style}}),signal:AbortSignal.timeout(12000)})
 if(!r.ok)throw Error()
 const a=await r.json()
 if(!mark.isConnected||!dlg.open)return
 const action=(label,m,x,disabled=false)=>btn(label,"court104("+m+",'"+x+"')",disabled)
 const visit=a.guest!==a.me
 const home=t('ตำหนักของฉัน','My residence','我的宫殿')
 const remove=x=>action(t('ยกเลิก','Remove','移除'),5,x)
 const profile=x=>a.profiles.find(p=>p.code===x)||{face:0,room:0}
 const host=profile(a.guest)
 const icon=n=>'<span class="avatar105" style="background-position:'+((n%4)*100/3)+'% '+(Math.floor(n/4)*100/3)+'%"></span>'
 const relics=[['flowers','🌺',t('แจกันคราม','Blue porcelain','青花瓶')],['jade','💎',t('กระต่ายหยก','Jade rabbit','玉兔')],['fan','🪭',t('กระจกสำริด','Bronze mirror','铜镜')]]
 const display=relics.map(([k,emoji,name],i)=>'<div class="piece108 '+(a.stats[k]?'owned108':'')+'"><i style="background-position:'+i*50+'% 0%"></i>'+name+'<small>'+(a.stats[k]?'✓':'0/1 '+emoji)+'</small></div>').join('')
 const header='<section class="fest103 room104 style105-'+host.room+'">'+icon(host.face)+'<b>'+a.guest+'</b><br>🌺 '+a.stats.flowers+'　💎 '+a.stats.jade+'　🪭 '+a.stats.fan+'　🏮 '+a.stats.badges+'</section><section class="shelf108">'+display+'</section><small>'+t('รับของขวัญแต่ละชนิดครั้งแรกเพื่อปลดล็อกของแต่งตำหนักถาวร','First gift of each kind unlocks permanent decor','首次收到每类礼物解锁永久装饰')+'</small>'
 const edit='<details class="edit105"><summary>'+t('รูปตัวละครและตำหนัก','Portrait & room','头像与宫殿')+'</summary><section class="faces105">'+Array.from({length:16},(_,n)=>'<label><input type="radio" name="face105" value="'+n+'" '+(n===host.face?'checked':'')+'>'+icon(n)+'</label>').join('')+'</section><select id="room105">'+[t('ตำหนักทอง','Golden Hall','金殿'),t('สวนบุปผา','Flower Garden','花园'),t('ศาลาจันทร์','Moon Pavilion','月亭')].map((v,n)=>'<option value="'+n+'" '+(n===host.room?'selected':'')+'>'+v+'</option>').join('')+'</select>'+btn(t('บันทึก','Save','保存'),'court104(6)')+'</details>'
 const joined=a.seats.some(x=>x.mine)
 const party=(!visit||host.hosting)?'<section class="party105"><b>'+t('งานเลี้ยง','Banquet','宴会')+' · '+a.seats.length+'/6</b><div>'+a.seats.map(x=>icon(x.face)).join('')+'</div>'+
 (host.hosting?(joined?t('ร่วมงานแล้ว','Attending','已参加'):action(t('ร่วมงาน','Join','参加'),8,to,a.seats.length>=6)):btn(t('เปิดโต๊ะให้เพื่อน','Host for friends','邀请好友'),'court104(7)'))+'<small>'+t('ปิดโต๊ะ 00:00 UTC','Ends at 00:00 UTC','UTC 零点结束')+'</small></section>':''
 const gifts=a.sent.includes(to)?t('ส่งวันนี้แล้ว','Sent today','今日已送'):[t('🌺 โบตั๋น','🌺 Peony','🌺 牡丹'),t('💎 หยก','💎 Jade','💎 玉'),t('🪭 พัด','🪭 Fan','🪭 扇')].map((v,i)=>btn(v,"court104(4,'"+to+"',"+i+")")).join('')
 const note=mode===0||mode===3?'':a.changed?t('สำเร็จ','Done','成功'):t('ไม่มีการเปลี่ยนแปลง ตรวจรหัสหรือสิทธิ์อีกครั้ง','No change. Check code or eligibility.','未更改，请检查编号或资格')
 const list=(label,items,render)=>items.length?'<section class="desk101"><b>'+label+'</b>'+items.map(x=>'<div>'+x+render(x)+'</div>').join('')+'</section>':''
 dlg.close()
 pop(visit?t('เยี่ยมตำหนัก','Visit','拜访'):title,note,(mode===1&&a.changed?prize108("🏮"):"")+header+party+(visit?
 btn('♥ '+t('ชื่นชมตำหนัก','Like residence','点赞宫殿'),"hub109('like','"+to+"',1)")+gifts+btn(home,'court104()'):edit+
 '<small>'+t('รหัสเพื่อนของคุณอยู่บนภาพ แชร์ให้เพื่อนเพิ่มได้ · ยอดบนภาพคือของขวัญที่เคยได้รับ · เพื่อนเห็นสถานะล่าสุด · ส่งของขวัญวันละ 1 ชิ้นต่อเพื่อน UTC','Share the code above. Friends see recent activity. One gift per friend per UTC day.','分享上方好友码，好友可见活跃状态，每人每天一份礼物 UTC')+'</small><input id="friend104" maxlength="12" placeholder="'+t('รหัสเพื่อน 12 ตัว','12-character friend code','12位好友码')+'">'+btn(t('เพิ่มเพื่อน','Add friend','添加好友'),'court104(2)')+
 list(t('คำขอ','Requests','请求'),a.requests,x=>action(t('ยอมรับ','Accept','接受'),2,x)+remove(x))+
 list(title,a.friends,x=>icon(profile(x).face)+(profile(x).recent?t('🟢 ใช้งานใน 5 นาที','🟢 Active within 5 min','🟢 5分钟内活跃'):'')+(profile(x).hosting?' 🥂':'')+action(t('เยี่ยมชม','Visit','拜访'),3,x)+remove(x))+
 list(t('รอตอบรับ','Pending','等待'),a.pending,remove)+btn('↻ '+home,'court104()'))+btn('🏮 '+t('เทศกาล','Festival','灯会'),'lights103()'))
 }catch{if(mark.isConnected&&dlg.open){dlg.close();pop(title,t('ตรวจรหัสหรือการเชื่อมต่อ','Check code or connection','请检查编号或连接'),btn('↻','court104()'))}}
 finally{busy103=false}
}
let outfit106=0
function portrait106(n){
 if(n>=24)return '<div class="look106" style="'+(n<28?silkSeason(n-24):galaStyle(n-28))+'"></div>'
 return '<div class="look106" style="'+lookStyle({face:Math.floor(n/6)&1,hair:Math.floor(n/12)},{r:n%3,h:Math.floor(n/3)%2})+'"></div>'
}
function cycle106(step=1){
 outfit106=(outfit106+step+30)%30
 document.getElementById('preview106').innerHTML=portrait106(outfit106)+'<small>'+(outfit106+1)+' / 30</small>'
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
 h+='<section class="pair106"><div id="preview106">'+portrait106(entered?+m.enter:outfit106)+'<small>'+((entered?+m.enter:outfit106)+1)+' / 30</small></div><div>'+(entered?t('ส่งชุดแล้ว','Entered','已参赛'):btn(t('‹ ก่อนหน้า','‹ Previous','上一套'),'cycle106(-1)')+btn(t('เปลี่ยนชุด','Next look','换装'),'cycle106()')+btn(t('ชุดพิเศษ','Special looks','特别款'),'outfit106=23;cycle106()')+btn(t('ส่งชุดประจำสัปดาห์','Enter for week','本周参赛'),"seasonUI106(0,'enter',outfit106)"))+'</div></section>'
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
 localStorage.setItem('ek.seen108.'+a.me,String(a.received))
 h+=a.friends.length?'<section class="compose107"><select aria-label="Friend" id="recipient107">'+a.friends.map(x=>'<option>'+x+'</option>').join('')+'</select><select aria-label="Letter" id="note107">'+notes.map((x,i)=>'<option value="'+i+'">'+x+'</option>').join('')+'</select>'+act(t('ส่งจดหมาย','Send letter','寄信'),'mail',0)+'</section>':btn(t('เพิ่มเพื่อน','Add friend','添加好友'),'court104()')
 h+='<small>'+t('ส่งได้วันละ 1 ฉบับต่อเพื่อน UTC · ของขวัญเข้าคลังตลาดอัตโนมัติ','One letter per friend per UTC day. Gifts go to market inventory.','每人每天一封 UTC · 礼物自动入库')+'</small><section class="desk101">'+(a.inbox.map(x=>'<div>'+x.src+' · '+new Date(x.stamp*86400000).toISOString().slice(0,10)+'<br>'+(names[x.kind]||'✉ '+notes[+x.kind.slice(-1)])+'</div>').join('')||t('ยังไม่มีจดหมายหรือของขวัญ','Inbox empty','暂无来信'))+'</section>'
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
 const cards=(arr,order=false)=>arr.map((p,i)=>'<div class="guest109"><span class="avatar105" style="background-position:'+(p.face%4*100/3)+'% '+Math.floor(p.face/4)*100/3+'%"></span><b>'+(order?(i+1)+' · ':'')+p.code+'<br>♥ '+p.hearts+'</b>'+(p.code===a.me?'✧':has('friend',p.code)?btn(t('สหาย','Friends','好友'),'court104()'):btn(t('เพิ่ม','Add','添加'),"court104(2,'"+p.code+"')"))+'</div>').join('')
 const empty=t('ยังไม่มีตำหนักที่เปิดแสดง','No listed residences yet','暂无公开宫殿')
 if(op==='find')h+=cards(a.result)||t('ไม่พบรหัสสาธารณะ','Public code not found','未找到公开编号')
 h+='<h4 class="gold108">'+t('แนะนำเพื่อน','Suggested friends','推荐好友')+'</h4>'+(cards(a.suggest)||empty)+'<h4 class="gold108">'+t('ตำหนักยอดนิยม','Popular residences','人气宫殿')+'</h4><small>'+t('ชื่นชมได้วันละครั้งต่อเพื่อน · เริ่มใหม่วันจันทร์ UTC','One like per friend daily · Monday UTC reset','每日每位好友一次 · 周一 UTC 重置')+'</small>'+(cards(a.top,true)||'—')
 }
 dlg.close()
 pop(title,op==='like'?(a.changed?t('ส่งหัวใจแล้ว','Liked','已点赞'):t('ชื่นชมแล้วหรือไม่ได้เป็นเพื่อน','Already liked or not friends','已点赞或非好友')):'',h+btn(tab?day:rank,tab?'hub109()':"hub109('hub','',1)")+btn('🏮 '+t('กลับวังออนไลน์','Online palace','线上宫廷'),'lights103()'))
 }catch{if(mark.isConnected&&dlg.open){dlg.close();pop(title,t('ตรวจรหัสหรือการเชื่อมต่อ','Check code or connection','请检查编号或连接'),btn('↻','lights103()'))}}
 finally{busy103=false}
}
