function goldIcon(i){
 const shapes=[
 '<path d="M8 6h17v19H8zM5 5h4v22H5zM24 5h3v22h-3zM13 11h7m-7 5h7m-7 5h4"/>',
 '<path d="M16 27C12 23 3 18 3 11a7 7 0 0 1 13-3 7 7 0 0 1 13 3c0 7-9 12-13 16Z"/><path d="m16 10 2 4 4 2-4 2-2 4-2-4-4-2 4-2z"/>',
 '<path d="M16 3v23M6 28h20M3 9l13-3 13 3M7 9 2 19h10L7 9m18 0-5 10h10L25 9M2 19q5 8 10 0m8 0q5 8 10 0"/>',
 '<path d="M3 13Q14 10 16 4q3 6 13 9l-3 2H6zM8 15v10m5-10v10m6-10v10m5-10v10M5 25h22M2 28h28M16 4V2"/>',
 '<path d="M5 14h22v14H5zM3 10h26v5H3zM14 10h4v18h-4zM16 10C4 12 4 0 11 4l5 6c12 2 12-10 5-6z"/>',
 '<path d="m13 3 6 0 1 4 3 1 4-1 3 5-4 4 4 4-3 5-4-1-3 1-1 4h-6l-1-4-3-1-4 1-3-5 4-4-4-4 3-5 4 1 3-1z"/><circle cx="16" cy="16" r="5"/>',
 '<path d="M3 8h26v17H3zM3 9l13 10L29 9M3 25l9-10m17 10-9-10"/><circle cx="16" cy="18" r="3"/>',
 '<path d="M16 26 2 12Q16-2 30 12ZM16 26 9 8m7 18V6m0 20 7-18M14 28h4"/>',
 '<path d="M3 14Q3 6 10 6h12q7 0 7 8v12H3ZM3 15h26M9 6v20M23 6v20M14 14h4v6h-4z"/>'
 ]
 const extra=[
 'M16 28C1 22 2 9 3 8Q11 8 16 19Q21 8 29 8C30 9 31 22 16 28ZM16 19Q9 11 16 3Q23 11 16 19Z',
 'M4 14V9l3-6h18l3 6v5M5 15v13h22V15M4 10h24M10 10v4q-3 5-6 0M10 14q3 5 6 0q3 5 6 0q3 5 6 0M12 28v-8h8v8',
 'M7 9l7-7 11 11-7 7ZM13 15 2 26l3 3 11-11M14 28h16M17 24h10',
 'M5 4l22 22M27 4 5 26M3 20l8 8m10 0 8-8M5 4l6 2m16-2-6 2',
 'M16 3l5 6-5 6-5-6ZM16 15v6M4 17l12 5 12-5-4 10H8z',
 'M4 7h24v21H4zM4 14h24M11 14v14M21 14v14M10 4v6M22 4v6',
 'M5 28V8l5 3 6-8 6 8 5-3v20zM5 19h22M13 28v-5h6v5',
 'M16 28Q2 24 5 12Q12 12 16 20Q20 12 27 12Q30 24 16 28ZM16 20V4M10 8l6-5 6 5',
 'M5 5h8v8H5zM19 5h8v8h-8zM5 19h8v8H5zM19 19h8v8h-8z',
 'M5 13h6l7-7v20l-7-7H5zM22 11q5 5 0 10M26 7q9 9 0 18'
 ]
 if(i>=9)shapes[i]='<path d="'+extra[i-9]+'"/>'
 return '<svg aria-hidden="true" viewBox="0 0 32 32" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" fill="#ca753455">'+shapes[i]+'</svg>'
}
function palaceControls(){
 pop(say('เสียงและภาพ','Audio & motion'),dayText(),(soundButton()+mixButtons()+weatherControl()+btn(say('ภาพเคลื่อนไหว','Motion')+' · '+(moving?say('เปิด','On'):say('ปิด','Off')),'toggleMotion()')).replaceAll('onclick="','onclick="dlg.close();').replaceAll('">',';palaceControls()">')+levels99())
}
function shortcuts(){
 return '<section class="courtKeys">'+btn(goldIcon(0)+say('วิธีเล่น','Guide'),'tutorial47()')+btn(goldIcon(18)+say('เสียงและภาพ','Audio & motion'),'palaceControls()')+screenKey()+'</section>'
}
let skyMode=0,bondGroup=0
try{skyMode=Number(localStorage.getItem('ek.sky'))||0}catch{}
function weatherName(){
 return say(['อัตโนมัติ','กลีบดอกไม้','ฝน','หิมะ','ปิด'],['Auto','Petals','Rain','Snow','Off'])[skyMode]
}
function weatherControl(){
 return btn(say('สภาพอากาศ · ','Weather · ')+weatherName()+' ›','nextSky()')
}
function nextSky(){
 skyMode=(skyMode+1)%5
 try{localStorage.setItem('ek.sky',skyMode)}catch{}
 draw()
}
function skyClass(){
 return ['','petals','rain','snow','clear'][skyMode||[1,2,1,3][(today()-1)%4]]
}
function bondPortrait(i){
 return '<span class="speaker" style="'+faceStyle(i)+'"></span>'
}
function matchingBonds(){
 return names.map((_,i)=>i).filter(i=>!bondGroup||side(i)===['','พันธมิตร','คู่แข่ง','เป็นกลาง'][bondGroup])
}
function bondTabs(){
 return '<section class="bondTabs">'+say(['ทั้งหมด','พันธมิตร','คู่แข่ง','เป็นกลาง'],['All','Allies','Rivals','Neutral']).map((t,j)=>'<button aria-pressed="'+(j===bondGroup)+'" onclick="bondGroup='+j+';draw()">'+t+'</button>').join('')+'</section>'
}
function faceStyle(i){return 'background-image:url(bonds45.webp);background-size:300% 200%;background-position:'+i%3*50+'% '+Math.floor(i/3)*100+'%;aspect-ratio:1'}
function hallStyle(i){return 'background-image:url(halls45.webp);background-size:100% 300%;background-position:center '+i*50+'%;aspect-ratio:2'}
function emblem(i){return '<i class="gold45">'+goldIcon(i)+'</i>'}
function titleMark(){return '<span class="imperialMark" role="img" aria-label="EMPRESS KAB"><span class="goldName"></span></span>'}
const sceneWatcher=typeof IntersectionObserver==='function'?new IntersectionObserver(rows=>rows.forEach(r=>r.target.classList.toggle('pause45',!r.isIntersecting))):null
function screenLabel(){
 return document.fullscreenElement?tr48('ออกจากเต็มจอ','Exit full screen','退出全屏'):tr48('เต็มจอ','Full screen','全屏')
}
function screenKey(){
 return document.fullscreenEnabled?'<button class="screenKey" onclick="switchView()">'+screenLabel()+'</button>':''
}
async function switchView(){
 try{
  if(document.fullscreenElement)await document.exitFullscreen()
  else await document.documentElement.requestFullscreen()
 }catch{pop(screenLabel(),tr48('เบราว์เซอร์ไม่อนุญาตให้เปิดเต็มจอ','Full screen unavailable in this browser','浏览器无法切换全屏'))}
}
document.addEventListener?.('fullscreenchange',()=>{
 const key=document.querySelector('.screenKey')
 if(key)key.textContent=screenLabel()
})

// Five individually opening petals around a gold centre.
function springBranch(){
 const petals=Array.from({length:5},(_,i)=>'<g transform="rotate('+72*i+')"><path class="silkPetal" d="M0 1Q-16-13-7-19Q-3-22 0-18Q5-23 9-16Q12-8 0 1" fill="url(#blush49)" stroke="#ffe6cb" stroke-width=".55"/><path d="M0 0L-2-8M0 0L3-7" stroke="#ffe985" stroke-width=".8"/></g>').join('')
 const buds=[[10,89,1.16],[40,60,.78],[52,91,.54],[73,41,.52],[12,36,.66],[101,26,.35],[32,115,.44]]
 return '<svg class="plum49" aria-hidden="true" viewBox="0 0 116 145"><defs><linearGradient id="blush49" x2="0%" y2="100%"><stop stop-color="#fff6e8"/><stop offset=".48" stop-color="#ffabc2"/><stop offset="1" stop-color="#bd164c"/></linearGradient></defs><path d="M-10 148Q17 64 101 26M29 77Q8 58 12 36M38 67L52 91M1 117L32 115" fill="none" stroke="#763429" stroke-width="4"/><path d="M-10 146Q17 62 101 25M29 75Q8 56 12 35M38 65L52 90" fill="none" stroke="#ffc582" stroke-width="1.3"/>'+buds.map(([x,y,k],i)=>'<g transform="translate('+x+' '+y+') rotate('+i*27+') scale('+k+')" style="--bud:'+(.22+i*.14)+'s">'+petals+'<circle r="3" fill="#ffda69"/></g>').join('')+'</svg>'
}
