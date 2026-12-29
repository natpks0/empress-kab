const nobleHouses=[
 ['ตระกูลหลิน','House Lin','คุ้มครองพยาน','Shelter a witness',[0,1,0]],
 ['ตระกูลเยว่','House Yue','สกัดราชโองการปลอม','Stop a forged decree',[1,2,1]],
 ['ตระกูลเว่ย','House Wei','ตามเงินบรรณาการ','Trace missing tribute',[2,0,2]]
]
function clanSupport(x){
 return Math.max(0,Math.round(names.reduce((v,n,i)=>v+(group[i]===x?s.a[i]-s.p.j[i]/2:0),0)/2))
}
function houseTitle(i){return say(...nobleHouses[i])}
function clanLink(){return btn(say('⚔ สงครามตระกูล','⚔ Clan rivalry')+' · '+(s.clans?.log.length||0)+'/6 ›','go(21)')}
function tactic(i){return say(['เจรจา','สืบข่าว','ระดมทุน'],['Negotiate','Investigate','Raise funds'])[i]}
function clanRow(i){
 return '<span class="insignia">'+goldIcon([3,1,2][i])+'</span><span><b>'+houseTitle(i)+'</b><small>'+say(camps[i],['East Palace','Moon Palace','Council'][i])+' · '+clanSupport(i)+'%</small></span>'
}
function clanRanks(c){return [0,1,2].sort((a,b)=>c.points[b]-c.points[a]||a-b)}
function clanStart(i,yes){
 if(page!==21||s.clans||!nobleHouses[i])return
 if(!yes)return pop(houseTitle(i),say('เลือกได้หนึ่งตระกูลต่อรัชกาล แต่ละรอบใช้เวลา 1 ช่วง','One house per reign. Each round takes one period.'),btn(say('เข้าร่วม','Join'),'clanStart('+i+',true)'))
 dlg.close()
 s.clans={id:i,points:[0,1,2].map(x=>20+Math.floor(clanSupport(x)/5)),log:[],step:0}
 draw()
}
function rivalPlan(i,n){return (i+n+Math.floor(n/2))%3}
function clanUI(){
 const c=s.clans,back=btn(say('กลับสู่แผนลับ','Back to plots'),'go(6)')
 const top='<section class="guild"><h3>⚔ '+say('สงครามตระกูล','Clan rivalry')+'</h3>'
 if(!c)return top+'<p>'+say('เลือกหนึ่งตระกูลเพื่อชิงอันดับ 6 รอบ ทุกฝ่ายเริ่มที่ 20 แต้ม และได้เพิ่ม 1 แต้มต่อแรงสนับสนุน 5%','Choose a house for six rounds. Each starts with 20 points plus one per 5% support.')+'</p>'+nobleHouses.map((a,i)=>'<button class="crestRow" onclick="clanStart('+i+',false)">'+clanRow(i)+'<span>›</span></button>').join('')+'<small>'+say('อันดับ 1 / 2 / 3 รับทอง 60 / 35 / 15 และบารมี 12 / 6 / 2','Ranks 1 / 2 / 3 earn 60 / 35 / 15 gold and 12 / 6 / 2 prestige')+'</small>'+back+'</section>'
 const i=c.id,n=c.log.length,ranks=clanRanks(c),rank=ranks.indexOf(i),h=nobleHouses[i],path=h[4]
 let html=top+'<b>'+houseTitle(i)+' · '+n+'/6</b>'+ranks.map((k,j)=>'<section class="crestRow '+(i===k?'mine':'')+'">'+clanRow(k)+'<b>#'+(j+1)+'　✦ '+c.points[k]+'</b><progress max="'+c.points[ranks[0]]+'" value="'+c.points[k]+'"></progress></section>').join('')
 html+='<section class="clanScroll"><b>'+say('ภารกิจลับ · ','Secret mission · ')+say(h[2],h[3])+'</b><p>'+path.map((x,j)=>(j<c.step?'✓ ':j===c.step?'➤ ':'')+tactic(x)).join(' › ')+'</p>'+say('ทำตามลำดับ ไม่ต้องติดกัน · อิทธิพล +6 และลดริษยาฝ่ายเรา 10','Complete in order, even across turns · +6 influence and −10 envy for your faction')+'</section>'
 if(n<6){
 html+='<p>'+say('เลือกคู่แข่งเพื่อดูกลยุทธ์และตอบโต้','Choose a rival to view and counter their tactic')+'</p>'+ranks.filter(k=>k!==i).map(k=>btn(houseTitle(k)+' · '+tactic(rivalPlan(k,n))+' ›','counterClan('+k+','+n+')')).join('')
 }else html+='<h3>'+say('จบศึก · อันดับ ','Final rank ')+(rank+1)+'</h3>'+say('รับแล้ว · ทอง +','Awarded · Gold +')+[60,35,15][rank]+say(' · บารมี +',' · Prestige +')+[12,6,2][rank]
 return html+back+c.log.slice().reverse().map(([k,a,v],j)=>'<small>'+(n-j)+' · '+houseTitle(k)+' · '+tactic(a)+' · +'+v+'</small>').join('')+'</section>'
}
function clanGain(a,k,n){return [4,8,2][(a-rivalPlan(k,n)+3)%3]}
function counterClan(k,n){
 const c=s.clans
 if(page!==21||!c||n!==c.log.length||n>=6||k===c.id)return
 pop(houseTitle(k)+' · '+tactic(rivalPlan(k,n)),say('ใช้เวลา 1 ช่วง คู่แข่งได้ 4 แต้ม หากเราชนะจะได้เพียง 1 อีกฝ่ายได้ 5 แต้ม คะแนนเสมอเรียง หลิน เยว่ เว่ย','One period. Target gains 4, or 1 if you win. Third house gains 5. Ties favor Lin, Yue, then Wei.'),[0,1,2].map(a=>btn(tactic(a)+' +'+clanGain(a,k,n)+(nobleHouses[c.id][4][c.step]===a?' ❖':''),'clanMove('+[k,n,a]+')')).join(''))
}
function clanMove(k,n,a){
 const c=s.clans
 if(page!==21||!c||n!==c.log.length||n>=6||k===c.id||![0,1,2].includes(k)||![0,1,2].includes(a))return
 const i=c.id,gain=clanGain(a,k,n)
 c.points[k]+=gain===8?1:4;c.points[3-i-k]+=5;c.points[i]+=gain
 let bonus=0
 if(nobleHouses[i][4][c.step]===a&&++c.step===3){
 bonus=6;c.points[i]+=bonus;s.p.j=s.p.j.map((v,x)=>group[x]===i?Math.max(0,v-10):v)
 }
 c.log.push([k,a,gain+bonus])
 if(n===5){const rank=clanRanks(c).indexOf(i);s.g+=[60,35,15][rank];s.r+=[12,6,2][rank]}
 dlg.close();advance('clan');draw();signalFX(n===5||bonus?'jade':'scroll',n===5||bonus?'gold':'ink')
 pop(houseTitle(i)+' · '+(n+1)+'/6',tactic(a)+' +'+gain+(bonus?say('<br>ภารกิจสำเร็จ · อิทธิพล +6 · ริษยา −10','<br>Mission complete · +6 influence · −10 envy'):'')+(n===5?'<br>'+say('อันดับ ','Rank ')+(clanRanks(c).indexOf(i)+1):''))
}
