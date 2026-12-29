function event55(){
 const n=s.n
 if([1,4,5].includes(n))return 0
 if(n===6||s.path===1&&n>=7&&n<=9)return 1
 if(n===14)return 2
 if(n===18||n===19)return 3
 return null
}
function stage55(fig){
 const event=event55()
 if(event!==null)fig.setAttribute("data-event60",event)
 if(event!==null)fig.style.cssText='background-image:url(events55.webp);background-size:200% 200%;background-position:'+(event%2)*100+'% '+(event>1?100:0)+'%;aspect-ratio:3/2'
 if(s.n>=7&&s.n<=9&&s.path===2)fig.style.cssText='background-image:url(chapter.webp);background-size:200% 200%;background-position:0 100%;aspect-ratio:3/2'
}
function speaker55(){
 const n=s.n
 if(n>=7&&n<=9&&s.path===1)return 8
 if(n>=7&&n<=9&&s.path===2)return 14
 return [0,2,4,6,1,3,8,10,11,11,7,8,12,11,9,5,13,11,9,15][n]
}
function dialogue55(a){
 const id=speaker55()
 const mood=tr48(['สงสัย','รู้ทัน','กังวล','ตกใจ','เคร่งขรึม','ตื่นตระหนก','ระแวดระวัง','เศร้า','กังวล','ร้อนใจ','ลังเล','หนักแน่น','เย็นชา','มั่นใจ','หวาดกลัว','มุ่งมั่น'],
 ['Skeptical','Knowing','Anxious','Shocked','Serious','Alarmed','Wary','Grieving','Worried','Urgent','Uneasy','Resolute','Cold','Confident','Nervous','Determined'],
 ['怀疑','会意','焦虑','震惊','严肃','惊慌','警惕','悲伤','担忧','急切','迟疑','坚定','冷淡','自信','恐惧','果断'])[id]
 return '<article class="dialogue55"><span aria-hidden="true" class="face55" style="background-position:'+id%4*100/3+'% '+Math.floor(id/4)*100/3+'%"></span><strong>'+a[0]+'</strong><small class="tone55">❖ '+mood+'</small><span class="line55">'+a[1]+'</span>'+objective50()+'</article>'
}
