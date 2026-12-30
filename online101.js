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
 return enabled101?btn('🏮 '+tr48('เทศกาลโคมไฟ · เพื่อนออนไลน์','Lantern Festival · Online','线上灯会'),'lights103()'):''
}
let busy103=false
async function lights103(send=false){
 if(busy103)return
 const t=tr48,title=t('เทศกาลโคมไฟ','Lantern Festival','灯会')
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
 pop(title,t('รวมพลังทั้งวัง','Community goal','全服目标')+' · '+a.players+' '+t('คน','players','人'),
 '<section class="fest103">'+(a.added?'<i>🏮</i>':'')+'<strong>'+total+' / 100 '+(total>=100?'✦':'')+'</strong><progress max="100" value="'+total+'"></progress></section>'+
 '<section class="desk101">Guest '+a.alias+' · '+t('ของฉัน','Mine','我的')+' '+(a.score||0)+'<small>'+t('อันดับสัปดาห์นี้ · เริ่มใหม่วันจันทร์ UTC','Weekly top 5 · Monday UTC reset','本周前五 · 周一 UTC 重置')+'</small>'+rows+'</section>'+
 btn('❀ '+t('เพื่อนและตำหนัก','Friends and residences','好友与宫殿'),'court104()')+(total>=100?btn('✦ '+t('รับตราโคมทอง','Claim lantern badge','领取金灯徽章'),'court104(1)',!a.score):'<small>'+t('ครบ 100 โคม ผู้ร่วมกิจกรรมรับตราโคมทอง','100 lights unlock a badge for contributors','满100盏参与者可领取徽章')+'</small>')+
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
 const header='<section class="fest103 room104 style105-'+host.room+'">'+icon(host.face)+'<b>'+a.guest+'</b><br>🌺 '+a.stats.flowers+'　💎 '+a.stats.jade+'　🪭 '+a.stats.fan+'　🏮 '+a.stats.badges+'</section>'
 const edit='<details class="edit105"><summary>'+t('รูปตัวละครและตำหนัก','Portrait & room','头像与宫殿')+'</summary><section class="faces105">'+Array.from({length:16},(_,n)=>'<label><input type="radio" name="face105" value="'+n+'" '+(n===host.face?'checked':'')+'>'+icon(n)+'</label>').join('')+'</section><select id="room105">'+[t('ตำหนักทอง','Golden Hall','金殿'),t('สวนบุปผา','Flower Garden','花园'),t('ศาลาจันทร์','Moon Pavilion','月亭')].map((v,n)=>'<option value="'+n+'" '+(n===host.room?'selected':'')+'>'+v+'</option>').join('')+'</select>'+btn(t('บันทึก','Save','保存'),'court104(6)')+'</details>'
 const joined=a.seats.some(x=>x.mine)
 const party=(!visit||host.hosting)?'<section class="party105"><b>'+t('งานเลี้ยง','Banquet','宴会')+' · '+a.seats.length+'/6</b><div>'+a.seats.map(x=>icon(x.face)).join('')+'</div>'+
 (host.hosting?(joined?t('ร่วมงานแล้ว','Attending','已参加'):action(t('ร่วมงาน','Join','参加'),8,to,a.seats.length>=6)):btn(t('เปิดโต๊ะให้เพื่อน','Host for friends','邀请好友'),'court104(7)'))+'<small>'+t('ปิดโต๊ะ 00:00 UTC','Ends at 00:00 UTC','UTC 零点结束')+'</small></section>':''
 const gifts=a.sent.includes(to)?t('ส่งวันนี้แล้ว','Sent today','今日已送'):[t('🌺 โบตั๋น','🌺 Peony','🌺 牡丹'),t('💎 หยก','💎 Jade','💎 玉'),t('🪭 พัด','🪭 Fan','🪭 扇')].map((v,i)=>btn(v,"court104(4,'"+to+"',"+i+")")).join('')
 const note=mode===0||mode===3?'':a.changed?t('สำเร็จ','Done','成功'):t('ไม่มีการเปลี่ยนแปลง ตรวจรหัสหรือสิทธิ์อีกครั้ง','No change. Check code or eligibility.','未更改，请检查编号或资格')
 const list=(label,items,render)=>items.length?'<section class="desk101"><b>'+label+'</b>'+items.map(x=>'<div>'+x+render(x)+'</div>').join('')+'</section>':''
 dlg.close()
 pop(visit?t('เยี่ยมตำหนัก','Visit','拜访'):title,note,header+party+(visit?
 gifts+btn(home,'court104()'):edit+
 '<small>'+t('รหัสเพื่อนของคุณอยู่บนภาพ แชร์ให้เพื่อนเพิ่มได้ · เพื่อนเห็นสถานะล่าสุด · ส่งของขวัญวันละ 1 ชิ้นต่อเพื่อน UTC','Share the code above. Friends see recent activity. One gift per friend per UTC day.','分享上方好友码，好友可见活跃状态，每人每天一份礼物 UTC')+'</small><input id="friend104" maxlength="12" placeholder="'+t('รหัสเพื่อน 12 ตัว','12-character friend code','12位好友码')+'">'+btn(t('เพิ่มเพื่อน','Add friend','添加好友'),'court104(2)')+
 list(t('คำขอ','Requests','请求'),a.requests,x=>action(t('ยอมรับ','Accept','接受'),2,x)+remove(x))+
 list(title,a.friends,x=>icon(profile(x).face)+(profile(x).recent?t('🟢 ใช้งานใน 5 นาที','🟢 Active within 5 min','🟢 5分钟内活跃'):'')+(profile(x).hosting?' 🥂':'')+action(t('เยี่ยมชม','Visit','拜访'),3,x)+remove(x))+
 list(t('รอตอบรับ','Pending','等待'),a.pending,remove)+btn('↻ '+home,'court104()'))+btn('🏮 '+t('เทศกาล','Festival','灯会'),'lights103()'))
 }catch{if(mark.isConnected&&dlg.open){dlg.close();pop(title,t('ตรวจรหัสหรือการเชื่อมต่อ','Check code or connection','请检查编号或连接'),btn('↻','court104()'))}}
 finally{busy103=false}
}
