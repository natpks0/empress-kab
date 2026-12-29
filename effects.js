let audible=true,fxHandled=false
try{audible=localStorage.getItem('empress.sfx')!=='off'}catch{}
const levels=[65,65,65]
try{const v=JSON.parse(localStorage.getItem('ek.mix99'));if(Array.isArray(v)&&v.length===3&&v.every(x=>Number.isInteger(x)&&x>=0&&x<=100))levels.splice(0,3,...v)}catch{}
function volume99(k){
 const i=k==='pond'?1:['lotus','council'].includes(k)?0:2
 return Math.min(1,levels[i]/65*(i===0?.32:i===1?.19:k==='tap'?.42:.65))
}
function levels99(){
 return '<section class="mix99">'+tr48(['เพลง','บรรยากาศ','เอฟเฟกต์'],['Music','Ambience','Effects'],['音乐','环境','音效']).map((n,i)=>'<label>'+n+'<input type="range" min="0" max="100" value="'+levels[i]+'" oninput="adjust99('+i+',this)"><output>'+levels[i]+'%</output></label>').join('')+'</section>'
}
function adjust99(i,input){
 levels[i]=Math.max(0,Math.min(100,Math.round(Number(input.value))))
 input.nextElementSibling.textContent=levels[i]+'%'
 for(const [k,a] of Object.entries({...tracks,...clips}))a.volume=volume99(k)
 try{localStorage.setItem('ek.mix99',JSON.stringify(levels))}catch{}
}
const clips={}
if(typeof Audio==='function'){
 for(const name of ['tap','scroll','jade']){
  const a=clips[name]=new Audio(name+'.mp3')
  a.preload='auto'
  a.volume=volume99(name)
 }
}
function soundButton(){
 return btn((audible?'🔊 ':'🔇 ')+tr48('เอฟเฟกต์','Effects','音效')+' · '+(audible?tr48('เปิด','On','开启'):tr48('ปิด','Off','关闭')),'toggleSfx()')
}
function toggleSfx(){
 fxHandled=true
 audible=!audible
 try{localStorage.setItem('empress.sfx',audible?'on':'off')}catch{}
 if(!audible)Object.values(clips).forEach(a=>a.pause())
 draw()
 if(audible)signalFX('jade')
}
function signalFX(name,kind){
 fxHandled=true
 const a=clips[name]
 if(audible&&a){
  try{a.currentTime=0;a.play().catch(()=>{})}catch{}
 }
 if(!kind||!moving||typeof requestAnimationFrame!=='function'||window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)return
 requestAnimationFrame(()=>{
  const layer=document.createElement('span')
  layer.className='royalFX '+kind
  layer.setAttribute('aria-hidden','true')
  const symbols=kind==='rose'?'♥❀':kind==='ink'?'◇✧':'✦✧'
  for(let i=0;i<16;i++){
   let p=document.createElement('span'),t=Math.PI*i/8,r=72+i%3*32
   p.textContent=symbols[i%2]
   p.style.cssText='--dx:'+Math.round(Math.cos(t)*r)+'px;--dy:'+Math.round(Math.sin(t)*r-42)+'px;animation-delay:'+i%4*42+'ms;font-size:'+(12+i%4*3)+'px'
   layer.append(p)
  }
  const host=dlg.open?dlg:document.body
  host.append(layer)
  setTimeout(()=>layer.remove(),1300)
 })
}
document.addEventListener?.('click',()=>{fxHandled=false},true)
document.addEventListener?.('click',e=>{
 if(!fxHandled&&e.target.closest?.('button:not(:disabled)'))signalFX('tap')
})
document.addEventListener?.('visibilitychange',()=>{
 if(document.hidden)Object.values(clips).forEach(a=>a.pause())
})
