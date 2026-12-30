const reply=(status,data={})=>Response.json(data,{status,headers:{'cache-control':'no-store'}})
export default {async fetch(req,env){
 const url=new URL(req.url)
 if(url.pathname!='/api/transfer')return env.ASSETS.fetch(req)
 if(req.method!=='POST'||req.headers.get('origin')!==url.origin||req.headers.get('content-type')!=='application/json')return reply(403)
 const size=Number(req.headers.get('content-length'))
 if(!size||size>150000)return reply(413)
 const {id,payload}=await req.json().catch(()=>null)||{}
 if(typeof id!=='string'||!/^[a-f0-9]{64}$/.test(id))return reply(400)
 const sql=(q,...args)=>env.DB.prepare(q).bind(...args)
 const now=Date.now()
 if(payload===undefined){
 const row=await sql('SELECT payload FROM transfers WHERE id=? AND expires>?',id,now).first()
 return row?reply(200,row):reply(404)
 }
 if(typeof payload!=='string'||payload.length<40||payload.length>140000||!/^[a-zA-Z0-9+/]+=*$/.test(payload))return reply(400)
 const [,r]=await env.DB.batch([
 sql('DELETE FROM transfers WHERE expires<=?',now),
 sql('INSERT OR IGNORE INTO transfers SELECT ?,?,? WHERE (SELECT COUNT(*) FROM transfers)<2000',id,payload,now+86400000)])
 return reply(r.meta.changes?201:429)
}}
