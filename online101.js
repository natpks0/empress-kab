// Only a Supabase project URL and public publishable key belong in this file.
const project101='',public101=''
const enabled101=/^https:\/\/[a-z0-9]+\.supabase\.co$/.test(project101)&&public101.startsWith('sb_publishable_')
let client101=null,user101='',busy101=false,list101=[]
function label101(){return tr48('วังออนไลน์','Online Palace','在线宫廷')}
function portal101(){
 const t=tr48
 return '<button class="portal101" onclick="panel101()">'+label101()+' · '+(!enabled101?t('กำลังเตรียม','Coming soon','筹备中'):user101?t('ผู้เล่นรับเชิญ','Guest','访客'):t('เชื่อมต่อ','Connect','连接'))+'</button>'
}
function panel101(msg=''){
 const t=tr48
 const info=records.map((r,i)=>r&&!damaged.has(i)?'<div>'+caption(i)+' · '+label75(r)+'<small>'+t('รหัสในเครื่อง','Local ID','本地编号')+' '+String(r.profile?.id||'—').replace(/[^A-Za-z0-9-]/g,'')+'</small></div>':'').join('')
 let h='<section class="desk101">'+info+'</section>'
 if(enabled101&&persist&&!busy101){
 if(!user101)h+=btn(t('เข้าแบบ Guest','Connect as guest','访客连接'),'run101("connect")'.replaceAll('"',"'"))
 else{
 h+='<section class="desk101">Player ID<small>'+user101+'</small></section>'
 for(let i=0;i<3;i++){
 const row=list101.find(x=>x.slot===i)
 if(row)h+=btn('↓ '+caption(i)+' · '+new Date(row.saved_at).toLocaleString(),'run101(\'read\','+i+')')
 if(records[i]&&!damaged.has(i))h+=btn('↑ '+t('สำรอง','Back up','备份')+' · '+caption(i),'confirm101('+i+')')
 }
 h+=btn(t('รีเฟรช','Refresh','刷新'),"run101('connect')")
 }
 }
 const desc=!persist?t('บันทึกไม่ได้ โปรดส่งออกเซฟ','Storage unavailable. Export your save.','无法保存，请导出存档。'):!enabled101?t('ยังไม่เชื่อมเซิร์ฟเวอร์ เล่นต่อในเครื่องได้ ควรส่งออกไฟล์ก่อนย้ายเครื่อง','Server not connected. Play locally and export a save before switching devices.','尚未连接服务器。可在本地游戏，换设备前请导出存档。'):t('Guest ผูกกับเว็บไซต์และเบราว์เซอร์นี้ สำรองขึ้นคลาวด์เฉพาะเมื่อกดยืนยัน ล้างข้อมูลแล้วอาจเข้าไม่ได้ โปรดเก็บไฟล์เซฟ','Guest access is tied to this site and browser. Uploads require confirmation. Clearing browser data may lose access. Keep a file backup.','访客绑定此网站和浏览器。确认后才上传。清除数据可能失去访问权限，请保留备份。')
 dlg.close();pop(label101(),(msg?'<b>'+msg+'</b><br>':'')+desc,h+(busy101?'':transferBtn()));dlg.scrollTop=0
}
function confirm101(i){
 if(!user101||busy101||!records[i])return
 const row=list101.find(x=>x.slot===i)
 dlg.close();pop(label101(),caption(i)+' · '+label75(records[i])+'<br>'+tr48('ส่งชื่อและข้อมูลเซฟช่องนี้ไปยัง Supabase','Send this character name and save to Supabase','将角色名和此存档发送至 Supabase')+(row?'<br>'+tr48('จะแทนที่เซฟคลาวด์เดิม','Replaces the previous cloud copy','将覆盖原云存档'):''),btn(tr48('ยืนยันสำรอง','Confirm backup','确认备份'),"run101('write',"+i+")"))
}
async function connect101(){
 if(!client101){
 const sdk=await import('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.49.4/+esm')
 client101=sdk.createClient(project101,public101,{auth:{storageKey:'ek.guest101.'+project101,persistSession:true,autoRefreshToken:true,detectSessionInUrl:false}})
 }
 const auth=client101.auth
 let {data,error}=await auth.getSession()
 if(error)throw error
 if(!data.session&&!user101){
 const signed=await auth.signInAnonymously()
 if(signed.error)throw signed.error
 }
 const u=await auth.getUser()
 if(u.error||!u.data.user?.id||user101&&user101!==u.data.user.id)throw Error()
 user101=u.data.user.id
}
async function run101(op,i){
 if(!enabled101||busy101||!persist||op!=='connect'&&(!user101||![0,1,2].includes(i)))return
 const t=tr48
 busy101=true
 panel101(t('กำลังติดต่อเซิร์ฟเวอร์…','Connecting…','连接中…'))
 const active=()=>dlg.open&&dlg.querySelector('.desk101')
 try{
 const raw=op==='write'?pack47(i):null
 if(raw)unpack47(raw)
 await connect101()
 const table=()=>client101.from('ek_saves')
 if(op==='read'){
 const r=await table().select('payload').eq('owner',user101).eq('slot',i).single()
 if(r.error)throw r.error
 const data=JSON.stringify(r.data.payload)
 unpack47(data)
 if(active())await read47(new Blob([data],{type:'application/json'}))
 return
 }
 if(op==='write'){
 const row=list101.find(x=>x.slot===i),payload=JSON.parse(raw)
 const q=row?table().update({payload}).eq('owner',user101).eq('slot',i).eq('saved_at',row.saved_at):table().insert({owner:user101,slot:i,payload})
 const saved=await q.select('saved_at').single()
 if(saved.error)throw saved.error
 }
 const result=await table().select('slot,saved_at').eq('owner',user101)
 if(result.error)throw result.error
 list101=result.data
 busy101=false
 if(active())panel101(op==='write'?t('สำรองแล้ว','Backup saved','备份成功'):t('เชื่อมต่อแล้ว','Connected','已连接'))
 }catch{
 busy101=false
 if(active())panel101(t('ตรวจสอบเครือข่ายหรือรีเฟรชรายการ เซฟในเครื่องยังอยู่','Check connection or refresh. Local saves are intact.','请检查网络或刷新。本地存档未变。'))
 }finally{busy101=false}
}
