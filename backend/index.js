const reply=(status,data={})=>Response.json(data,{status,headers:{'cache-control':'no-store'}})
export default {async fetch(req,env){
 const url=new URL(req.url)
 if(!['/api/transfer','/api/lights'].includes(url.pathname))return env.ASSETS.fetch(req)
 if(req.method!=='POST'||req.headers.get('origin')!==url.origin||req.headers.get('content-type')!=='application/json')return reply(403)
 const size=Number(req.headers.get('content-length'))
 if(!size||size>150000)return reply(413)
 const {id,payload}=await req.json().catch(()=>null)||{}
 if(typeof id!=='string'||!/^[a-f0-9]{64}$/.test(id))return reply(400)
 const sql=(q,...args)=>env.DB.prepare(q).bind(...args)
 const now=Date.now()
 if(url.pathname==='/api/lights')return lights(env.DB,sql,id,payload,now)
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
async function lights(db,sql,id,action,now){
 const day=Math.floor(now/86400000),week=day-(day+3)%7
 const alias=id.slice(0,8).toUpperCase()
 const queries=[]
 if(action==='light'){
 queries.push(sql('DELETE FROM lights WHERE day<?',week),
 sql('INSERT INTO lights VALUES(?,?,1) ON CONFLICT(day,guest) DO UPDATE SET n=n+1 WHERE n<3',day,id))
 }
 queries.push(sql('SELECT SUM(n) total,COUNT(DISTINCT guest) players FROM lights WHERE day>=?',week),
 sql('SELECT SUM(n) score,SUM(CASE WHEN day=? THEN n ELSE 0 END) used FROM lights WHERE day>=? AND guest=?',day,week,id),
 sql('SELECT upper(substr(guest,1,8)) alias,SUM(n) score FROM lights WHERE day>=? GROUP BY guest ORDER BY score DESC,guest LIMIT 5',week))
 const results=await db.batch(queries)
 const [all,me,top]=results.slice(-3)
 return reply(200,{alias,...all.results[0],...me.results[0],top:top.results,added:action==='light'&&results[1].meta.changes===1})
}
