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
