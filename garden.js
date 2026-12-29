const petWords=[['แมวหิมะ','Snow cat'],['กระต่ายหยก','Jade rabbit'],['นกใบไม้','Leafbird']]
const flora=[['โบตั๋น','Peony'],['มะลิ','Jasmine'],['หอมหมื่นลี้','Osmanthus']]
const handmade=[['ถุงหอม','Sachet',[1,1,0],12,6],['ชาดอกไม้','Floral tea',[0,1,1],8,15],['มาลัยทอง','Golden garland',[1,0,2],20,10]]
function gardenLink(){return btn('❀ '+say('สวนส่วนตัว · สัตว์เลี้ยงและของขวัญ','Private garden · Pets & gifts'),'go(16)')}
function gardenStart(){s.garden??={pet:0,bond:[0,0,0],played:0,plots:[0,0,0],flowers:[0,0,0],gifts:[0,0,0]}}
function gardenArt(i){return '<span class="gardenPic" style="background-position:'+i%3*50+'% '+(i>2?100:0)+'%"></span>'}
function gardenUI(){
 const g=s.garden,p=g.pet,t=s.time.tick
 let h='<section class="garden"><h3>❀ '+say('สวนส่วนตัว','Private garden')+'</h3><section class="beds">'+petWords.slice(0,g.bond.length).map((a,i)=>'<button aria-pressed="'+(i===p)+'" onclick="s.garden.pet='+i+';draw()">'+petArt(i)+say(...a)+ '<small>Lv.'+petLevel(i)+' · ♥ '+g.bond[i]+'</small></button>').join('')+'</section>'
 h+=btn(g.played===today()?say('เล่นแล้ววันนี้','Played today'):say('เล่นด้วย · 1 ช่วง · ','Play · 1 period · ')+say(...flora[p%3])+' +'+petYield(p,10),'petPlay('+p+','+t+')',g.played===today())
 if(!s.home.wing0)h+=upgrade36(0)
 h+='<small>'+say('เลือกเพื่อนเล่นได้วันละหนึ่งตัว ปลูกใช้ 1 ช่วง ดอกจะบานอีก 2 ช่วง','Play with one pet daily. Planting takes one period. Blooms two periods later.')+'</small><section class="beds">'+g.plots.map((_,i)=>{
 const a=flora[i%3]
 const d=g.plots[i]-t,ready=g.plots[i]&&d<=0
 return '<button class="'+(ready?'ripe':'')+'" onclick="tend('+i+','+t+')">'+gardenArt(i%3+3)+say(...a)+' ×'+g.flowers[i%3]+'<small>'+(!g.plots[i]?say('ปลูก','Plant'):ready?say('เก็บ +2','Pick +2'):say('รดน้ำ · เหลือ ','Water · left ')+d)+'</small></button>'
 }).join('')+'</section><small>'+say('รดน้ำเพื่อผ่านเวลา 1 ช่วงทุกแปลง','Water to advance all beds one period.')+'</small><h3>'+say('ห้องทำของขวัญ','Gift workshop')+'</h3>'
 return h+handmade.map(([th,en,cost,love,envy],i)=>'<section class="craftRow"><span><b>'+say(th,en)+' ×'+g.gifts[i]+'</b>　♥ +'+love+'<small>'+cost.map((v,k)=>v?say(...flora[k])+' ×'+v:'').filter(Boolean).join(' · ')+'</small></span>'+btn(say('ทำ','Make'),'makeGift('+i+')',!canMake(i))+btn(say('มอบ','Give'),'pickGuest('+i+')',!g.gifts[i])+'</section>').join('')+btn(say('กลับตำหนัก','Return to residence'),'go(7)')+'</section>'
}
function petPlay(p,t){
 const g=s.garden
 if(page!==16||g.pet!==p||t!==s.time.tick||g.played===today())return
 g.played=today();g.bond[p]=Math.min(100,g.bond[p]+10);const count=petYield(p);g.flowers[p%3]+=count;advance('pet');draw();signalFX('jade','rose')
 pop(say(...petWords[p]),petArt(p)+say('คาบดอกไม้มาให้คุณ · ','Brought you a flower · ')+say(...flora[p%3])+' +'+count)
}
function tend(i,t){
 const g=s.garden
 if(page!==16||t!==s.time.tick||g.plots[i]===undefined)return
 const end=g.plots[i]
 if(end&&end<=t){s.market.done[0]=true;g.flowers[i%3]+=2;g.plots[i]=0;draw();signalFX('jade','rose');return}
 if(!end)g.plots[i]=t+3
 advance('garden');draw();signalFX('scroll','ink')
 if(s.social.date?.t===s.time.tick)pop(say('ถึงเวลานัด','Meeting due'),dayText(),btn(say('เดินทาง','Travel'),'go(3)'))
 else timeNote=''
}
function canMake(i){return handmade[i][2].every((v,k)=>s.garden.flowers[k]>=v)}
function makeGift(i){
 if((page!==16&&page!==18)||!handmade[i]||!canMake(i))return
 const g=s.garden
 handmade[i][2].forEach((v,k)=>g.flowers[k]-=v);s.market.done[1]=true;g.gifts[i]++;draw();signalFX('jade','gold')
}
function pickGuest(i){
 if((page!==16&&page!==18)||!s.garden.gifts[i])return
 const a=handmade[i]
 pop(say(...a),'♥ +'+a[3]+say(' · ริษยา −',' · Envy −')+a[4],names.map((n,k)=>btn(n+' ♥ '+s.a[k]+' · '+say('ริษยา ','Envy ')+s.p.j[k],'giveMade('+i+','+k+')',s.a[k]>=100&&!s.p.j[k])).join(''))
}
function giveMade(i,k){
 if((page!==16&&page!==18)||!s.garden.gifts[i]||!names[k]||s.a[k]>=100&&!s.p.j[k])return
 s.market.done[2]=true;s.garden.gifts[i]--;s.a[k]=Math.min(100,s.a[k]+handmade[i][3]);s.p.j[k]=Math.max(0,s.p.j[k]-handmade[i][4])
 dlg.close();draw();signalFX('jade','rose')
 pop(names[k],bondPortrait(k)+say(...handmade[i])+' · ♥ '+s.a[k]+say(' · ริษยา ',' · Envy ')+s.p.j[k])
}
