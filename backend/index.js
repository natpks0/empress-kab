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
 if(typeof action==='object'&&action)return social(db,sql,id,action,day,week)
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
async function social(db,q,id,{op,to=''},day,week){
 const me=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(id)))).slice(0,6).map(n=>n.toString(16).padStart(2,'0')).join('').toUpperCase()
 const jobs=[q("INSERT OR IGNORE INTO palace_social VALUES(?,?,'home',0)",me,me)]
 if(['add','visit','gift','remove'].includes(op)&&(!/^[0-9A-F]{12}$/.test(to)||typeof to!=='string'||me===to))return reply(400)
 const mutual="EXISTS(SELECT 1 FROM palace_social WHERE src=? AND dst=? AND kind='friend') AND EXISTS(SELECT 1 FROM palace_social WHERE src=? AND dst=? AND kind='friend')"
 if(op==='add')jobs.push(q("INSERT OR IGNORE INTO palace_social SELECT ?,?,'friend',0 WHERE EXISTS(SELECT 1 FROM palace_social WHERE src=? AND kind='home') AND (SELECT count(*) FROM palace_social WHERE src=? AND kind='friend')<30",me,to,to,me))
 if(op==='remove')jobs.push(q("DELETE FROM palace_social WHERE kind='friend' AND ((src=? AND dst=?) OR (src=? AND dst=?))",me,to,to,me))
 if(op==='gift')jobs.push(q("INSERT OR IGNORE INTO palace_social SELECT ?,?,'flower',? WHERE "+mutual,me,to,day,me,to,to,me))
 if(op==='claim')jobs.push(q("INSERT OR IGNORE INTO palace_social SELECT ?,?,'badge',? WHERE (SELECT sum(n) FROM lights WHERE day>=?)>=100 AND EXISTS(SELECT 1 FROM lights WHERE guest=? AND day>=?)",me,me,week,week,id,week))
 jobs.push(q("SELECT src,dst FROM palace_social WHERE kind='friend' AND (src=? OR dst=?) ORDER BY src=? DESC",me,me,me),
 q("SELECT count(*) flowers FROM palace_social WHERE dst=? AND kind='flower'",me),
 q("SELECT count(*) badges,max(stamp)=? claimed FROM palace_social WHERE src=? AND kind='badge'",week,me),
 q("SELECT dst FROM palace_social WHERE src=? AND kind='flower' AND stamp=?",me,day))
 const res=await db.batch(jobs)
 const [edges,flowers,badges,sent]=res.slice(-4)
 const friends=edges.results.filter(x=>x.src===me&&edges.results.some(y=>y.src===x.dst)).map(x=>x.dst)
 const guest=friends.includes(to)?to:me
 const [stats]=await db.batch([q("SELECT sum(kind='flower') flowers,sum(kind='badge') badges FROM palace_social WHERE dst=?",guest)])
 return reply(200,{me,guest,changed:jobs.length>5&&!!res[1].meta.changes,friends,requests:edges.results.filter(x=>x.dst===me&&!friends.includes(x.src)).map(x=>x.src),pending:edges.results.filter(x=>x.src===me&&!friends.includes(x.dst)).map(x=>x.dst),...flowers.results[0],...badges.results[0],sent:sent.results.map(x=>x.dst),stats:stats.results[0]})
}
