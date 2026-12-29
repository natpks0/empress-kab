function palette91(n){return [0,1,2,3,0,0,1,1,1,0,2,2,2,1,0,2,3,3,4,0][n]}
function frame91(n){
 if(n<6)return art87(n)
 const [file,id]=[['heart',1],['heart',2],['heart',3],['chapter',3],['inner',0],['chapter',0],['events55',2],['heart',0],['chapter',1],['events55',3],['moon',0],['chapter',2],['events55',1],['events55',0]][n-6]
 return art80(file,id)
}
function replay91(){
 const t=tr48
 const cards=[...names84(),...titles88()].map((name,n)=>{
 const owned=n<6?s.ends87?.routes[n]:s.collection88&(1<<(n-6))
 return owned?btn('<span style="'+frame91(n)+'"><b>▶ '+String(n+1).padStart(2,'0')+'</b></span>'+name,n<6?'read87('+n+')':'read88('+(n-6)+')'):''
 }).join('')
 dlg.close();pop(title87(),meter91(),'<section class="shelf80 album91">'+cards+'</section>'+btn(t('ดูทั้งหมด','All endings','全部结局'),'gallery87()'))
 dlg.scrollTop=0
}
function meter91(){
 const n=count87()+total88()
 return '<progress class="meter91" max="20" value="'+n+'" aria-label="'+title87()+'"></progress>'
}
function scene91(n){
 const quiet=!moving||window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
 const kind=palette91(n)
 const intro=art80(['inner','moon','inner','moon','moon'][kind],0)
 const sparks=Array.from({length:18},(_,i)=>'<i style="left:'+((37*i+3)%100)+'%;animation-delay:-'+(i*.29)+'s;animation-duration:'+(kind===3?1+i%3*.2:3+i%4)+'s"></i>').join('')
 return '<span aria-hidden="true" class="stage91 fx91'+kind+(quiet?' still91':'')+'"><span style="'+frame91(n)+'"></span><span style="'+intro+'"></span>'+sparks+'<b>❖　'+String(n+1).padStart(2,'0')+'　❖</b></span>'
}
function controls91(){
 dlg.scrollTop=0
 const stage=dlg.querySelector?.('.stage91')
 if(!stage||stage.classList.contains('still91'))return
 const button=document.createElement('button')
 const label=()=>button.textContent=stage.classList.contains('still91')?tr48('▶ ดูอีกครั้ง','▶ Replay','▶ 重播'):tr48('ข้ามภาพเคลื่อนไหว','Skip animation','跳过动画')
 button.onclick=()=>{stage.classList.toggle('still91');label()}
 stage.addEventListener('animationend',e=>{if(e.animationName==='rise91'){stage.classList.add('still91');label()}})
 label();stage.after(button)
}
