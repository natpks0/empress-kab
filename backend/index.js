const purse="SELECT coalesce(sum(CASE WHEN kind='win122' THEN 3 ELSE 1 END),0)-(SELECT coalesce(sum(CAST(choice AS INTEGER)),0) FROM seasons WHERE player=? AND kind IN ('decor','shop122')) balance FROM seasons WHERE player=? AND kind IN ('tribute','secret','star','duet','toast','trio120','win122')"
const podium122="SELECT choice code,count(*) votes FROM seasons WHERE period=? AND kind='vote121' GROUP BY choice ORDER BY votes DESC,choice"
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
 const code=await code108(id)
 queries.unshift(sql("SELECT EXISTS(SELECT 1 FROM seasons WHERE period=0 AND kind='cat123' AND player=?) cat123,(SELECT group_concat(kind) FROM seasons WHERE period=? AND player=? AND kind IN ('site0','site1','site2','site3','site4','secret','star')) trail,(SELECT group_concat(coalesce(h.face,0)) FROM seasons m LEFT JOIN hosts h ON h.code=m.player WHERE m.period=? AND m.kind='member' AND m.player<>? AND m.choice=(SELECT choice FROM seasons WHERE period=? AND player=? AND kind='member')) companions,(SELECT face FROM hosts WHERE code=?) face,(SELECT group_concat(choice) FROM seasons WHERE player=? AND kind='decor') decor,count(*) received FROM palace_social WHERE dst=? AND kind IN ('flower','jade','fan','pearl','phoenix','note0','note1','note2')",code,week,code,week,code,week,code,code,code,code))
 const results=await db.batch(queries)
 const [all,me,top]=results.slice(-3)
 return reply(200,{code,cycle:Math.floor(week/7)%3,...results[0].results[0],alias,...all.results[0],...me.results[0],top:top.results,added:action==='light'&&results[2].meta.changes===1})
}
async function social(db,q,id,{op,to='',face,room,gift=0,choice},day,week){
 const me=await code108(id)
 const hasPlum120="EXISTS(SELECT 1 FROM seasons s WHERE s.kind='duet' AND s.player=p.src GROUP BY CAST((s.period+3)/7 AS INTEGER) HAVING count(*)>=3)"
 const jewel118=hasPlum120+" jewel"
 const look120="(SELECT CAST(choice AS INTEGER) FROM seasons WHERE period=0 AND kind='outfit120' AND player=p.src) outfit"
 if(['gallery121','enter121','leave121','vote121','award122'].includes(op)){
 const jobs=[]
 if(op==='award122')jobs.push(q("INSERT OR IGNORE INTO seasons SELECT ?,'win122',?,'3' FROM ("+podium122+") WHERE code=? AND votes=(SELECT max(votes) FROM ("+podium122+"))",week-7,me,week-7,me,week-7))
 if(op==='enter121')jobs.push(q("INSERT OR IGNORE INTO seasons SELECT ?,'show121',s.player,CAST(h.room AS TEXT)||s.choice FROM seasons s JOIN hosts h ON h.code=s.player WHERE s.period=0 AND s.kind='room121' AND s.player=? AND s.choice<>'000'",week,me))
 if(op==='leave121')jobs.push(q("DELETE FROM seasons WHERE period=? AND kind='show121' AND player=?",week,me))
 if(op==='leave121')jobs.push(q("DELETE FROM seasons WHERE period=? AND kind='vote121' AND choice=?",week,me))
 if(op==='vote121'){
 if(typeof to!=='string'||!/^[A-F0-9]{12}$/.test(to)||to===me)return reply(400)
 jobs.push(q("INSERT OR IGNORE INTO seasons SELECT ?,'vote121',?,player FROM seasons WHERE period=? AND kind='show121' AND player=?",week,me,week,to))
 }
 const page=Number.isInteger(choice)&&choice>=0&&choice<100000?choice:0
 jobs.push(q("SELECT coalesce(max(votes),0) best,coalesce(max(CASE WHEN code=? THEN votes END),0) ownVotes,EXISTS(SELECT 1 FROM seasons WHERE player=? AND kind='win122' AND period=?) collected FROM ("+podium122+")",me,me,week-7,week-7))
 jobs.push(q("SELECT (SELECT choice FROM seasons WHERE period=? AND kind='vote121' AND player=?) voted,(SELECT choice FROM seasons WHERE period=? AND kind='show121' AND player=?) mine,(SELECT choice FROM seasons WHERE period=0 AND kind='room121' AND player=?) layout,count(*) total FROM seasons WHERE period=? AND kind='show121'",week,me,week,me,me,week),
 q("SELECT e.player code,e.choice design,count(v.player) votes FROM seasons e LEFT JOIN seasons v ON v.period=e.period AND v.kind='vote121' AND v.choice=e.player WHERE e.period=? AND e.kind='show121' GROUP BY e.player,e.choice ORDER BY votes DESC,e.player LIMIT 4 OFFSET ?",week,page*4))
 const r=await db.batch(jobs)
 return reply(200,{...r.at(-3).results[0],...r.at(-2).results[0],me,page,entries:r.at(-1).results,changed:r.length>3&&!!r[0].meta.changes})
 }
 if(op==='visitors'){
 const now=Date.now()
 const [rows,alerts]=await db.batch([q("SELECT "+jewel118+","+look120+",p.src code,coalesce(h.face,0) face,p.stamp-? ttl FROM palace_social p LEFT JOIN hosts h ON h.code=p.src WHERE p.kind='plaza' AND p.src<>? AND p.stamp>? ORDER BY p.stamp DESC LIMIT 3",now,me,now),
 q(`SELECT count(*) n FROM palace_social w WHERE w.dst=? AND w.stamp=? AND w.kind IN ('wave0','wave1','wave2')
 AND EXISTS(SELECT 1 FROM palace_social WHERE src=w.dst AND dst=w.src AND kind='friend')
 AND EXISTS(SELECT 1 FROM palace_social WHERE src=w.src AND dst=w.dst AND kind='friend')
 AND NOT EXISTS(SELECT 1 FROM palace_social WHERE src=w.dst AND dst=w.src AND stamp=w.stamp AND kind IN ('wave0','wave1','wave2'))`,me,day)])
 return reply(200,{guests:rows.results,pending:alerts.results[0].n})
 }
 if(op==='greet'){
 if(typeof to!=='string'||!/^[0-9A-F]{12}$/.test(to)||to===me||![0,1,2].includes(choice))return reply(400)
 const both="EXISTS(SELECT 1 FROM palace_social WHERE src=? AND dst=? AND kind='friend') AND EXISTS(SELECT 1 FROM palace_social WHERE src=? AND dst=? AND kind='friend')"
 const wave="EXISTS(SELECT 1 FROM palace_social WHERE src=? AND dst=? AND kind IN ('wave0','wave1','wave2') AND stamp=?)"
 const result=await db.batch([
 q("INSERT OR IGNORE INTO palace_social SELECT ?,?,?,? WHERE "+both+" AND NOT "+wave,me,to,'wave'+choice,day,me,to,to,me,me,to,day),
 ...[me,to].map(code=>q("INSERT OR IGNORE INTO seasons SELECT ?,'duet',?,'1' WHERE "+both+" AND "+wave+" AND "+wave,day,code,me,to,to,me,me,to,day,to,me,day))])
 return reply(200,{changed:!!result[0].meta.changes})
 }
 if(op==='plaza'){
 const now=Date.now(),jobs=[q("DELETE FROM palace_social WHERE kind='plaza' AND stamp<=?",now)]
 if(choice===1){
 jobs.push(q("INSERT OR IGNORE INTO palace_social VALUES(?,?,'home',0)",me,me),
 q("DELETE FROM palace_social WHERE kind='plaza' AND src=?",me),
 q("INSERT INTO palace_social VALUES(?,?,'plaza',?)",me,me,now+300000))
 }else if(choice===2)jobs.push(q("DELETE FROM palace_social WHERE kind='plaza' AND src=?",me))
 jobs.push(q(`SELECT ${jewel118},${look120},p.src code,coalesce(h.face,0) face,
 EXISTS(SELECT 1 FROM palace_social WHERE kind='friend' AND src=? AND dst=p.src) sent,
 EXISTS(SELECT 1 FROM palace_social WHERE kind='friend' AND dst=? AND src=p.src) incoming
 FROM palace_social p LEFT JOIN hosts h ON h.code=p.src
 WHERE p.kind='plaza' AND p.src<>? AND p.stamp>? ORDER BY (sent AND incoming) DESC,p.stamp DESC LIMIT 12`,me,me,me,now),
 q("SELECT EXISTS(SELECT 1 FROM palace_social WHERE kind='plaza' AND src=? AND stamp>?) visible,coalesce(sum(n),0) total,coalesce(sum(CASE WHEN guest=? AND day=? THEN n ELSE 0 END),0) used FROM lights WHERE day>=?",me,now,id,day,week))
 jobs.push(q(`SELECT f.dst code,coalesce(h.face,0) face,
 (SELECT kind FROM palace_social WHERE src=f.src AND dst=f.dst AND stamp=? AND kind IN ('wave0','wave1','wave2')) outgoing,
 (SELECT kind FROM palace_social WHERE src=f.dst AND dst=f.src AND stamp=? AND kind IN ('wave0','wave1','wave2')) received
 FROM palace_social f LEFT JOIN hosts h ON h.code=f.dst WHERE f.src=? AND f.kind='friend'
 AND EXISTS(SELECT 1 FROM palace_social WHERE src=f.dst AND dst=f.src AND kind='friend')
 ORDER BY received IS NOT NULL DESC,f.dst`,day,day,me),
 q("SELECT 1 FROM seasons WHERE player=? AND period=? AND kind='duet'",me,day))
 jobs.push(q("SELECT "+jewel118+",(SELECT count(*) FROM seasons WHERE player=p.src AND kind='duet' AND period BETWEEN ? AND ?) days FROM (SELECT ? src) p",week,week+6,me))
 const [guests,stats,pals,award,progress]=(await db.batch(jobs)).slice(-5)
 return reply(200,{guests:guests.results,pals:pals.results,...progress.results[0],duet:!!award.results.length,...stats.results[0]})

 }
 if(op==='travel'||op==='unlockBox'||op==='star'){
 if(!Number.isInteger(choice)||choice<0||choice>=(op==='travel'?5:3))return reply(400)
 const cycle=Math.floor(week/7)%3
 const jobs=[]
 if(op==='travel')jobs.push(q("INSERT OR IGNORE INTO seasons VALUES(?,?,?,'1')",week,'site'+choice,me))
 if(op==='unlockBox'&&choice===cycle)jobs.push(q("INSERT OR IGNORE INTO seasons SELECT ?,'secret',?,'1' WHERE (SELECT count(*) FROM seasons WHERE period=? AND player=? AND kind IN ('site0','site1','site2','site3','site4'))=5",week,me,week,me))
 if(op==='star'&&choice===(cycle+1)%3)jobs.push(q("INSERT OR IGNORE INTO seasons SELECT ?,'star',?,'1' WHERE (SELECT count(*) FROM seasons WHERE period=? AND player=? AND kind IN ('site0','site1','site2','site3','site4'))>=3",week,me,week,me))
 jobs.push(q("SELECT group_concat(kind) trail FROM seasons WHERE period=? AND player=? AND kind IN ('site0','site1','site2','site3','site4','secret','star')",week,me))
 const rows=await db.batch(jobs)
 return reply(200,{cycle,trail:rows.at(-1).results[0].trail,changed:jobs.length===2&&!!rows[0].meta.changes})
 }
 if(['invite','exchange','league','found','enlist','tribute','lock','unlock','teamBonus','rankBonus'].includes(op))return league111(db,q,me,day,week,op,to,choice)
 if(['cloud','upload'].includes(op))return cloud111(db,q,id,op,choice)
 if(["hub","publish","hide","find","like","daily"].includes(op))return hub109(db,q,id,me,day,week,op,to)
 if(['shop','sell','buy','cancel','mail','bonus'].includes(op))return shop107(db,q,me,day,week,op,choice,to)
 if(['season','enter','vote','clan','march','stamp'].includes(op))return season106(db,q,me,day,week,op,choice)
 const jobs=[q("INSERT OR IGNORE INTO palace_social VALUES(?,?,'home',0)",me,me)]
 const seen=Date.now()
 if(op==='adopt123')jobs.push(q("INSERT OR IGNORE INTO seasons SELECT 0,'cat123',?,'1' WHERE (SELECT count(*) FROM seasons WHERE period=? AND player=? AND kind IN ('site3','site4'))=2",me,week,me))
 if(op==='feed123')jobs.push(q("INSERT OR IGNORE INTO seasons SELECT ?,'meal123',?,'1' WHERE EXISTS(SELECT 1 FROM seasons WHERE period=0 AND kind='cat123' AND player=?)",day,me,me))
 if(op==='buy122'){
 if(![6,7,8].includes(gift))return reply(400)
 const cost=gift-4
 jobs.push(q("INSERT OR IGNORE INTO seasons SELECT ?,'shop122',?,? FROM ("+purse+") WHERE balance>=?",gift,me,String(cost),me,me,cost))
 }
 if(op==='furnish121'){
 if(typeof gift!=='string'||!/^[0-8]{3}$/.test(gift))return reply(400)
 const needed=[...new Set(gift)].filter(x=>+x>5).length
 jobs.push(q("INSERT OR REPLACE INTO seasons SELECT 0,'room121',?,? WHERE (SELECT count(*) FROM seasons WHERE player=? AND kind='shop122' AND instr(?,CAST(period AS TEXT))>0)=?",me,gift,me,gift,needed))
 }
 const tasks120="SELECT EXISTS(SELECT 1 FROM seasons WHERE player=? AND period=? AND kind='duet') greeted, EXISTS(SELECT 1 FROM seasons WHERE player=? AND period=? AND kind='toast') toastedToday, EXISTS(SELECT 1 FROM palace_social WHERE src=? AND stamp=? AND kind IN ('flower','jade','fan','pearl','phoenix')) gifted, EXISTS(SELECT 1 FROM seasons WHERE player=? AND period=? AND kind='trio120') claimed120"
 const args120=[me,day,me,day,me,day,me,day]
 if(op==='trio120')jobs.push(q("INSERT OR IGNORE INTO seasons SELECT ?,'trio120',?,'1' FROM ("+tasks120+") WHERE greeted AND toastedToday AND gifted",day,me,...args120))
 if(op==='wear120'){
 if(!Number.isInteger(gift)||gift<0||gift>11)return reply(400)
 const frame=Math.floor(gift/4),pin=gift%4
 const owned=["1","EXISTS(SELECT 1 FROM palace_social WHERE dst=p.src AND kind='pearl')","EXISTS(SELECT 1 FROM palace_social WHERE dst=p.src AND kind='phoenix')",hasPlum120]
 jobs.push(q("INSERT OR REPLACE INTO seasons SELECT 0,'outfit120',p.src,? FROM (SELECT ? src) p WHERE "+owned[frame]+" AND "+owned[pin],String(gift),me))
 }
 if(op==='style'&&(!Number.isInteger(face)||face<0||face>19||!Number.isInteger(room)||room<0||room>2))return reply(400)
 if(op==='gift'&&![0,1,2].includes(gift))return reply(400)
 if(['add','visit','gift','remove','join'].includes(op)&&(!/^[0-9A-F]{12}$/.test(to)||typeof to!=='string'||me===to))return reply(400)
 const mutual="EXISTS(SELECT 1 FROM palace_social WHERE src=? AND dst=? AND kind='friend') AND EXISTS(SELECT 1 FROM palace_social WHERE src=? AND dst=? AND kind='friend')"
 const bond="(SELECT count(*) FROM palace_social WHERE ((src=? AND dst=?) OR (src=? AND dst=?)) AND kind IN ('flower','jade','fan','wave0','wave1','wave2','party','pearl','phoenix') AND src<>dst)"
 const pair=[me,to,to,me]
 if(['special','toast'].includes(op)&&(typeof to!=='string'||!/^[0-9A-F]{12}$/.test(to)))return reply(400)
 if(op==='special'){
 if(to===me||![0,1].includes(gift))return reply(400)
 jobs.push(q("INSERT OR IGNORE INTO palace_social SELECT ?,?,?,? WHERE "+mutual+" AND "+bond+">=? AND NOT EXISTS(SELECT 1 FROM palace_social WHERE src=? AND dst=? AND kind IN ('pearl','phoenix') AND stamp BETWEEN ? AND ?)",me,to,gift?'phoenix':'pearl',day,...pair,...pair,gift?10:4,me,to,week,week+6))
 }
 if(op==='toast')jobs.push(q("INSERT OR IGNORE INTO palace_social SELECT ?,?,'toast',? WHERE EXISTS(SELECT 1 FROM palace_social WHERE src=? AND dst=? AND kind='party' AND stamp=?) AND (?=? OR ("+mutual+"))",me,to,day,me,to,day,me,to,...pair))
 if(op==='add')jobs.push(q("INSERT OR IGNORE INTO palace_social SELECT ?,?,'friend',0 WHERE EXISTS(SELECT 1 FROM palace_social WHERE src=? AND kind='home') AND (SELECT count(*) FROM palace_social WHERE src=? AND kind='friend')<30",me,to,to,me))
 if(op==='remove')jobs.push(q("DELETE FROM palace_social WHERE kind='friend' AND ((src=? AND dst=?) OR (src=? AND dst=?))",me,to,to,me))
 if(op==='gift')jobs.push(q("INSERT OR IGNORE INTO palace_social SELECT ?,?,?,? WHERE NOT EXISTS(SELECT 1 FROM palace_social WHERE src=? AND dst=? AND stamp=? AND kind IN ('flower','jade','fan')) AND "+mutual,me,to,['flower','jade','fan'][gift],day,me,to,day,me,to,to,me))
 if(op==='host')jobs.push(q("INSERT OR IGNORE INTO palace_social VALUES(?,?,'party',?)",me,me,day))
 if(op==='join')jobs.push(q("INSERT OR IGNORE INTO palace_social SELECT ?,?,'party',? WHERE EXISTS(SELECT 1 FROM palace_social WHERE src=? AND dst=? AND kind='party' AND stamp=?) AND (SELECT count(*) FROM palace_social WHERE dst=? AND kind='party' AND stamp=?)<6 AND "+mutual,me,to,day,to,to,day,to,day,me,to,to,me))
 if(op==='claim')jobs.push(q("INSERT OR IGNORE INTO palace_social SELECT ?,?,'badge',? WHERE (SELECT sum(n) FROM lights WHERE day>=?)>=100 AND EXISTS(SELECT 1 FROM lights WHERE guest=? AND day>=?)",me,me,week,week,id,week))
 const mutation=jobs.length===2
 if(op==='toast')jobs.push(q("INSERT OR IGNORE INTO seasons SELECT ?,'toast',src,'1' FROM palace_social WHERE dst=? AND kind='toast' AND stamp=? AND (SELECT count(*) FROM palace_social WHERE dst=? AND kind='toast' AND stamp=?)>=2",day,to,day,to,day))

 jobs.push(op==='style'?q("INSERT INTO hosts VALUES(?,?,?,?) ON CONFLICT(code) DO UPDATE SET seen=excluded.seen,face=excluded.face,room=excluded.room",me,face,room,seen):q("INSERT INTO hosts(code,seen) VALUES(?,?) ON CONFLICT(code) DO UPDATE SET seen=excluded.seen",me,seen))
 jobs.push(q("SELECT src,dst FROM palace_social WHERE kind='friend' AND (src=? OR dst=?) ORDER BY src=? DESC",me,me,me),
 q("SELECT count(*) flowers FROM palace_social WHERE dst=? AND kind='flower'",me),
 q("SELECT count(*) badges,max(stamp)=? claimed FROM palace_social WHERE src=? AND kind='badge'",week,me),
 q("SELECT dst FROM palace_social WHERE src=? AND kind IN ('flower','jade','fan') AND stamp=?",me,day))
 const res=await db.batch(jobs)
 const [edges,flowers,badges,sent]=res.slice(-4)
 const friends=edges.results.filter(x=>x.src===me&&edges.results.some(y=>y.src===x.dst)).map(x=>x.dst)
 const guest=friends.includes(to)?to:me
 const [cat,cash,stock,tasks,look,extras,stats,profiles,seats]=await db.batch([
 q("SELECT EXISTS(SELECT 1 FROM seasons WHERE player=? AND period=0 AND kind='cat123') cat123,count(*) meals123,coalesce(max(period=?),0) fed123 FROM seasons WHERE player=? AND kind='meal123'",guest,day,guest),
 q(purse,me,me),q("SELECT period FROM seasons WHERE kind='shop122' AND player=?",me),
 q(tasks120,...args120),
 q("SELECT "+jewel118+","+look120+",(SELECT choice FROM seasons WHERE period=0 AND kind='room121' AND player=p.src) layout FROM (SELECT ? src) p",guest),
 q("SELECT "+bond+" points, EXISTS(SELECT 1 FROM palace_social WHERE src=? AND dst=? AND kind IN ('pearl','phoenix') AND stamp BETWEEN ? AND ?) specialSent,(SELECT count(*) FROM palace_social WHERE dst=? AND kind='toast' AND stamp=?) cheers, EXISTS(SELECT 1 FROM palace_social WHERE src=? AND dst=? AND kind='toast' AND stamp=?) toasted, EXISTS(SELECT 1 FROM seasons WHERE kind='toast' AND player=? AND period=?) earned",me,guest,guest,me,me,guest,week,week+6,guest,day,me,guest,day,me,day),
 q("SELECT sum(kind='pearl') pearls,sum(kind='phoenix') phoenix,sum(kind='flower') flowers,sum(kind='badge') badges,sum(kind='jade') jade,sum(kind='fan') fan FROM palace_social WHERE dst=?",guest),
 q("SELECT code,face,room,seen>=? recent,EXISTS(SELECT 1 FROM palace_social WHERE src=code AND dst=code AND kind='party' AND stamp=?) hosting FROM hosts WHERE code=? OR code IN (SELECT dst FROM palace_social WHERE src=? AND kind='friend' INTERSECT SELECT src FROM palace_social WHERE dst=? AND kind='friend')",seen-300000,day,me,me,me),
 q("SELECT coalesce(face,0) face,src=? mine FROM palace_social LEFT JOIN hosts ON code=src WHERE dst=? AND kind='party' AND stamp=? ORDER BY src=dst DESC,src",me,guest,day)])
 return reply(200,{...cat.results[0],seals:cash.results[0].balance,stock122:stock.results.map(x=>x.period),tasks120:tasks.results[0],...look.results[0],...extras.results[0],me,guest,profiles:profiles.results,seats:seats.results,changed:mutation&&!!res[1].meta.changes,friends,requests:edges.results.filter(x=>x.dst===me&&!friends.includes(x.src)).map(x=>x.src),pending:edges.results.filter(x=>x.src===me&&!friends.includes(x.dst)).map(x=>x.dst),...flowers.results[0],...badges.results[0],sent:sent.results.map(x=>x.dst),stats:stats.results[0]})
}
async function season106(db,q,me,day,week,op,v){
 const jobs=[]
 const theme=Math.floor(week/7)%4
 if(op==='stamp')jobs.push(q("INSERT OR IGNORE INTO seasons VALUES(?,'stamp',?,?)",day,me,String(theme)))
 if(op==='clan'||op==='enter'){
 if(!Number.isInteger(v)||v<0||v>=(op==='clan'?2:34))return reply(400)
 jobs.push(q('INSERT OR IGNORE INTO seasons VALUES(?,?,?,?)',week,op,me,String(v)))
 }
 if(op==='vote'){
 if(typeof v!=='string'||!/^[A-F0-9]{12}$/.test(v)||v===me)return reply(400)
 jobs.push(q("INSERT OR IGNORE INTO seasons SELECT ?,'vote',?,player FROM seasons WHERE period=? AND kind='enter' AND player=?",day,me,week,v))
 }
 if(op==='march'){
 if(![0,1,2].includes(v))return reply(400)
 jobs.push(q("INSERT OR IGNORE INTO seasons SELECT ?,'march',?,choice||? FROM seasons WHERE period=? AND kind='clan' AND player=?",day,me,String(v),week,me))
 }
 jobs.push(q("SELECT kind,choice FROM seasons WHERE player=? AND ((period=? AND kind IN ('enter','clan')) OR (period=? AND kind IN ('vote','march')))",me,week,day),
 q("SELECT e.player,e.choice,coalesce(v.points,0) points FROM seasons e LEFT JOIN (SELECT choice,count(*) points FROM seasons WHERE kind='vote' AND period>=? GROUP BY choice) v ON v.choice=e.player WHERE e.kind='enter' AND e.period=? ORDER BY points DESC,e.player LIMIT 20",week,week),
 q("SELECT player,choice FROM seasons WHERE kind='enter' AND period=? AND player<>? ORDER BY random() LIMIT 4",week,me),
 q("SELECT choice,count(*) points FROM seasons WHERE kind='march' AND period>=? GROUP BY choice",week),
 q("SELECT choice,count(*) members FROM seasons WHERE kind='clan' AND period=? GROUP BY choice",week))
 jobs.unshift(q("SELECT period FROM seasons WHERE player=? AND kind='stamp' AND period>=?",me,week))
 const rows=await db.batch(jobs)
 const stamped=op==='stamp'&&!!rows[1].meta.changes
 const stamps=rows[0].results.length+Number(stamped)
 const [mine,top,ballot,war,teams]=rows.slice(-5).map(r=>r.results)
 return reply(200,{me,theme,stamps,today:stamped||rows[0].results.some(x=>x.period===day),mine:Object.fromEntries(mine.map(x=>[x.kind,x.choice])),top,ballot,war,teams,changed:jobs.length>6&&!!rows[1].meta.changes})
}
async function shop107(db,q,me,day,week,op,v,to){
 const jobs=[],items=['flower','jade','fan']
 const money="30+10*(SELECT count(*) FROM exchange107 WHERE seller=? AND buyer IS NOT NULL AND item!='reward')-10*(SELECT count(*) FROM exchange107 WHERE buyer=? AND item!='reward')+20*(SELECT count(*) FROM exchange107 WHERE seller=? AND item='reward')+5*(SELECT count(*) FROM palace_social WHERE src=? AND kind='daily')+(SELECT coalesce(sum(CASE kind WHEN 'rankBonus' THEN 15 ELSE 5 END),0) FROM seasons WHERE player=? AND kind IN ('teamBonus','rankBonus'))"
 const stock="(SELECT count(*) FROM palace_social WHERE dst=? AND kind=?)+(SELECT count(*) FROM exchange107 WHERE buyer=? AND item=?)-(SELECT count(*) FROM exchange107 WHERE seller=? AND item=?)"
 const args=i=>[me,i,me,i,me,i]
 if(op==='sell'){
 if(![0,1,2].includes(v))return reply(400)
 const item=items[v]
 jobs.push(q("INSERT OR IGNORE INTO exchange107(seller,item,stamp) SELECT ?,?,? WHERE "+stock+">0",me,item,day,...args(item)))
 }
 if(op==='buy'||op==='cancel'){
 if(!Number.isSafeInteger(v)||v<1)return reply(400)
 jobs.push(op==='buy'?q("UPDATE exchange107 SET buyer=? WHERE lot=? AND seller<>? AND buyer IS NULL AND "+money+">=10",me,v,me,me,me,me,me,me):q("DELETE FROM exchange107 WHERE seller=? AND lot=? AND buyer IS NULL",me,v))
 }
 if(op==='mail'){
 if(![0,1,2].includes(v)||typeof to!=='string'||!/^[0-9A-F]{12}$/.test(to)||to===me)return reply(400)
 jobs.push(q("INSERT OR IGNORE INTO palace_social SELECT ?,?,?,? WHERE NOT EXISTS(SELECT 1 FROM palace_social WHERE src=? AND dst=? AND kind LIKE 'note%' AND stamp=?) AND EXISTS(SELECT 1 FROM palace_social WHERE src=? AND dst=? AND kind='friend') AND EXISTS(SELECT 1 FROM palace_social WHERE src=? AND dst=? AND kind='friend')",me,to,'note'+v,day,me,to,day,me,to,to,me))
 }
 const eligible="EXISTS(SELECT 1 FROM seasons WHERE player=? AND period>=? AND period<? AND kind IN ('enter','march'))"
 if(op==='bonus')jobs.push(q("INSERT OR IGNORE INTO exchange107(seller,item,buyer,stamp) SELECT ?,'reward',?,? WHERE "+eligible,me,me,week,me,week-7,week))
 jobs.push(q("SELECT "+money+" coins,"+eligible+" eligible,EXISTS(SELECT 1 FROM exchange107 WHERE seller=? AND item='reward' AND stamp=?) claimed",me,me,me,me,me,me,week-7,week,me,week),
 ...items.map(i=>q("SELECT "+stock+" n, EXISTS(SELECT 1 FROM exchange107 WHERE seller=? AND item=? AND stamp=?) listed",...args(i),me,i,day)),
 q("SELECT lot,seller,item FROM exchange107 WHERE buyer IS NULL ORDER BY seller=? DESC,lot DESC LIMIT 30",me),
 q("SELECT src,kind,stamp FROM palace_social WHERE dst=? AND kind IN ('flower','jade','fan','pearl','phoenix','note0','note1','note2') ORDER BY stamp DESC,rowid DESC LIMIT 30",me),
 q("SELECT dst FROM palace_social WHERE src=? AND kind='friend' INTERSECT SELECT src FROM palace_social WHERE dst=? AND kind='friend'",me,me))
 jobs.push(q("SELECT seller,buyer,item,lot,stamp FROM exchange107 WHERE (buyer=? OR seller=?) AND buyer IS NOT NULL AND item!='reward' ORDER BY lot DESC LIMIT 30",me,me),
 q("SELECT count(*) received FROM palace_social WHERE dst=? AND kind IN ('flower','jade','fan','pearl','phoenix','note0','note1','note2')",me))
 const res=await db.batch(jobs)
 const [account,f,j,p,lots,inbox,friends,history,counts]=res.slice(-9).map(r=>r.results)
 return reply(200,{me,...account[0],inventory:[f[0],j[0],p[0]],history,received:counts[0].received,lots,inbox,friends:friends.map(x=>x.dst),changed:jobs.length>9&&!!res[0].meta.changes})
}

async function code108(id){return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(id)))).slice(0,6).map(n=>n.toString(16).padStart(2,'0')).join('').toUpperCase()}
async function hub109(db,q,id,me,day,week,op,to){
 if(['find','like'].includes(op)&&(typeof to!=='string'||!/^[A-F0-9]{12}$/.test(to)||to===me))return reply(400)
 const tasks="SELECT EXISTS(SELECT 1 FROM lights WHERE guest=? AND day=? AND n>=3) lamps,EXISTS(SELECT 1 FROM palace_social WHERE src=? AND kind='party' AND stamp=?) party,EXISTS(SELECT 1 FROM palace_social WHERE src=? AND kind IN ('flower','jade','fan') AND stamp=?) gift"
 const args=[id,day,me,day,me,day]
 const jobs=[]
 if(op==='publish')jobs.push(q("INSERT OR IGNORE INTO palace_social VALUES(?,?,'public',0)",me,me))
 if(op==='hide')jobs.push(q("DELETE FROM palace_social WHERE src=? AND kind='public'",me))
 if(op==='like')jobs.push(q("INSERT OR IGNORE INTO palace_social SELECT ?,?,'like',? WHERE EXISTS(SELECT 1 FROM palace_social WHERE src=? AND dst=? AND kind='friend') AND EXISTS(SELECT 1 FROM palace_social WHERE src=? AND dst=? AND kind='friend')",me,to,day,me,to,to,me))
 if(op==='daily')jobs.push(q("INSERT OR IGNORE INTO palace_social SELECT ?,?,'daily',? FROM ("+tasks+") WHERE lamps+party+gift>=2",me,me,day,...args))
 const shown="SELECT p.src code,coalesce(h.face,0) face,(SELECT count(*) FROM palace_social WHERE dst=p.src AND kind='like' AND stamp>=?) hearts FROM palace_social p LEFT JOIN hosts h ON h.code=p.src WHERE p.kind='public'"
 jobs.push(q(tasks,...args),q("SELECT kind,dst FROM palace_social WHERE src=? AND (kind IN ('public','friend') OR (kind IN ('daily','like') AND stamp=?))",me,day),
 q(shown+" AND p.src<>? AND NOT EXISTS(SELECT 1 FROM palace_social WHERE src=? AND dst=p.src AND kind='friend') ORDER BY random() LIMIT 5",week,me,me),
 q(shown+" AND EXISTS(SELECT 1 FROM palace_social WHERE dst=p.src AND kind='like' AND stamp>=?) ORDER BY hearts DESC,p.src LIMIT 10",week,week),
 q(shown+" AND p.src=?",week,op==='find'?to:me))
 const res=await db.batch(jobs)
 const [todo,state,suggest,top,result]=res.slice(-5).map(x=>x.results)
 return reply(200,{me,todo:todo[0],state,suggest,top,result,changed:jobs.length>5&&!!res[0].meta.changes})
}
async function league111(db,q,me,day,week,op,to,choice){
 const jobs=[]
 if(op==='found'){
 if(!Number.isInteger(choice)||choice<0||choice>15)return reply(400)
 jobs.push(q("INSERT OR IGNORE INTO seasons SELECT ?,'team',?,? WHERE NOT EXISTS(SELECT 1 FROM seasons WHERE period=? AND kind='member' AND player=?)",week,me,String(choice),week,me),
 q("INSERT OR IGNORE INTO seasons SELECT ?,'member',?,? WHERE EXISTS(SELECT 1 FROM seasons WHERE period=? AND kind='team' AND player=?)",week,me,me,week,me))
 }
 if(op==='enlist'){
 if(typeof to!=='string'||!/^[A-F0-9]{12}$/.test(to))return reply(400)
 jobs.push(q("INSERT OR IGNORE INTO seasons SELECT ?,'member',?,player FROM seasons WHERE kind='team' AND period=? AND player=? AND NOT EXISTS(SELECT 1 FROM seasons WHERE period=? AND kind='locked' AND player=?) AND (SELECT count(*) FROM seasons WHERE period=? AND kind='member' AND choice=?)<6",week,me,week,to,week,to,week,to))
 }
 if(op==='tribute')jobs.push(q("INSERT OR IGNORE INTO seasons SELECT ?,'tribute',?,choice FROM seasons WHERE period=? AND kind='member' AND player=?",day,me,week,me))
 const board="SELECT t.player code,t.choice name,EXISTS(SELECT 1 FROM seasons WHERE player=t.player AND period=t.period AND kind='locked') locked,(SELECT count(*) FROM seasons WHERE period=? AND kind='member' AND choice=t.player) members,(SELECT count(*) FROM seasons WHERE period>=? AND kind='tribute' AND choice=t.player) points FROM seasons t WHERE t.period=? AND t.kind='team'"
 if(op==='lock')jobs.push(q("INSERT OR IGNORE INTO seasons SELECT ?,'locked',player,'1' FROM seasons WHERE period=? AND kind='team' AND player=?",week,week,me))
 if(op==='unlock')jobs.push(q("DELETE FROM seasons WHERE period=? AND kind='locked' AND player=?",week,me))
 const prior="WITH scores AS (SELECT choice code,count(*) points FROM seasons WHERE kind='tribute' AND period>=? AND period<? GROUP BY choice), ranks AS (SELECT code,row_number() OVER (ORDER BY points DESC,code) place FROM scores) SELECT place FROM ranks WHERE code IN (SELECT choice FROM seasons WHERE player=? AND kind='tribute' AND period>=? AND period<?)"
 const args=[week-7,week,me,week-7,week]
 if(op==='rankBonus')jobs.push(q("INSERT OR IGNORE INTO seasons SELECT ?,'rankBonus',?,'15' FROM ("+prior+") WHERE place<=10",week,me,...args))
 if(op==='teamBonus')jobs.push(q("INSERT OR IGNORE INTO seasons SELECT ?,'teamBonus',?,'5' FROM seasons WHERE kind='tribute' AND period>=? AND choice IN (SELECT choice FROM seasons WHERE kind='tribute' AND period>=? AND player=?) GROUP BY choice HAVING count(*)>=6 AND count(DISTINCT player)>=2",week,me,week,week,me))
 const mutual="SELECT dst FROM palace_social WHERE src=? AND kind='friend' INTERSECT SELECT src FROM palace_social WHERE dst=? AND kind='friend'"

 if(op==='exchange'){
 if(![1,2,3].includes(choice))return reply(400)
 jobs.push(q("INSERT OR IGNORE INTO seasons SELECT ?,'decor',?,? FROM ("+purse+") WHERE balance>=?",choice,me,String(choice),me,me,choice))
 }
 if(op==='invite'){
 if(typeof to!=='string'||!/^[A-F0-9]{12}$/.test(to)||to===me)return reply(400)
 jobs.push(q("INSERT OR IGNORE INTO palace_social SELECT ?,?,'invite',? WHERE ? IN ("+mutual+") AND EXISTS(SELECT 1 FROM seasons WHERE period=? AND kind='team' AND player=?) AND NOT EXISTS(SELECT 1 FROM seasons WHERE period=? AND ((kind='member' AND player=?) OR (kind='locked' AND player=?))) AND (SELECT count(*) FROM seasons WHERE period=? AND kind='member' AND choice=?)<6",me,to,week,to,me,me,week,me,week,to,me,week,me))
 }
 const changed=jobs.length
 jobs.push(q(board+" ORDER BY points DESC,code LIMIT 10",week,week,week),q(board+" AND t.player=(SELECT choice FROM seasons WHERE player=? AND period=t.period AND kind='member')",week,week,week,me),
 q("SELECT kind FROM seasons WHERE player=? AND ((kind='tribute' AND period=?) OR (kind IN ('rankBonus','teamBonus') AND period=?))",me,day,week),
 q("SELECT m.player,coalesce(h.face,0) face,(SELECT count(*) FROM seasons WHERE player=m.player AND kind='tribute' AND period>=?) points FROM seasons m LEFT JOIN hosts h ON h.code=m.player WHERE m.period=? AND m.kind='member' AND m.choice=(SELECT choice FROM seasons WHERE player=? AND kind='member' AND period=?) ORDER BY points DESC,m.player",week,week,me,week),q(prior,...args))
 jobs.push(q(purse,me,me),q("SELECT choice FROM seasons WHERE kind='decor' AND player=?",me),
 q("SELECT dst FROM ("+mutual+") WHERE dst NOT IN (SELECT player FROM seasons WHERE period=? AND kind='member') AND dst NOT IN (SELECT dst FROM palace_social WHERE src=? AND kind='invite' AND stamp=?)",me,me,week,me,week),
 q(board+" AND t.player IN (SELECT src FROM palace_social WHERE kind='invite' AND dst=? AND stamp=?) AND t.player IN ("+mutual+")",week,week,week,me,week,me,me))
 const rows=await db.batch(jobs)
 const [top,own,status,members,last,pocket,decor,eligible,invites]=rows.slice(-9).map(r=>r.results)
 const flags=status.map(x=>x.kind)
 return reply(200,{me,balance:pocket[0].balance,decor:decor.map(x=>+x.choice),eligible,invites,top,own:own[0],members,place:last[0]?.place,flags,today:flags.includes('tribute'),changed:!!changed&&!!rows[0].meta.changes})
}
async function cloud111(db,q,id,op,choice){
 const now=Date.now(),cutoff=now-30*86400000
 const jobs=[]
 if(op==='upload'){
 if(typeof choice?.data!=='string'||choice.data.length<40||choice.data.length>140000||!/^[a-zA-Z0-9+/]+=*$/.test(choice.data)||!Number.isSafeInteger(choice.version))return reply(400)
 jobs.push(q("DELETE FROM cloud111 WHERE updated<=?",cutoff),choice.version===0?q("INSERT OR IGNORE INTO cloud111 VALUES(?,?,?)",id,choice.data,now):q("UPDATE cloud111 SET data=?,updated=? WHERE owner=? AND updated=?",choice.data,now,id,choice.version))
 }
 jobs.push(q("SELECT data,updated FROM cloud111 WHERE owner=? AND updated>?",id,cutoff))
 const rows=await db.batch(jobs)
 return reply(200,{save:rows.at(-1).results[0],changed:jobs.length===3&&!!rows[1].meta.changes})
}
