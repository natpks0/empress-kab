function tour51(){
 if(!hasSave||s.n>=20||document.getElementById('tour51'))return
 dlg.close()
 if(page!==0)go(0)
 const stops=[
 ['.goal50 button',tr48('เป้าหมายของฉาก','Scene goal','本幕目标'),tr48('แตะ “ทำอะไรต่อ?” เพื่อดูผลของตัวเลือกและจำนวนหลักฐานที่ยังขาด','Open Next steps to check the effects of each reply and your evidence target.','点击“下一步”，查看各回答的影响和证据进度。')],
 ['.twin .secret',tr48('แผนลับ','Plots','阴谋'),tr48('ถ้าค่าภัยถึง 55 ให้ตรวจแผนลับก่อนตอบ มิฉะนั้นความสงบอาจลดลง','At 55 danger or higher, check the plot before replying to protect public order.','危险达到55时，回答前先查看阴谋，以免治安下降。')],
 ['nav button[onclick="go(1)"]',tr48('ผูกมิตร','Build alliances','结交盟友'),tr48('เยี่ยมคนในวังเพื่อเพิ่มความสนิท แล้วกลับมาที่เมนูเนื้อเรื่องเพื่อเล่นต่อ','Visit courtiers to build bonds, then return to Story to continue.','拜访宫中人物增进感情，再回到剧情继续。')],
 ['.twin button:last-child',tr48('ภารกิจ','Quests','任务'),tr48('ตรวจงานที่ทำได้และรับรางวัลที่นี่ ตัวเลขในวงเล็บบอกจำนวนรางวัลที่พร้อมรับ','Check tasks and collect rewards. The count shows how many are ready.','查看任务并领取奖励。括号内是可领取的数量。')],
 ['button.story',tr48('ถึงตาท่านตัดสินใจ','Your decision','请做决定'),tr48('อ่านบทสนทนาแล้วเลือกหนึ่งในสามคำตอบ แสงชี้ตำแหน่งคำตอบแรกเท่านั้น เลือกข้อใดก็ได้ เกมจะบันทึกผลทันที','Read the dialogue and choose any of three answers. The first is highlighted as an example. Your choice saves immediately.','阅读对话，三选一。高亮首项仅为示例，选择后立即保存。')]
 ].map(([q,...text])=>[$(q),...text]).filter(([el])=>el)
 if(!stops.length)return
 const main=$('main'),layer=document.createElement('guide-layer'),start=window.scrollY
 layer.id='tour51'
 layer.setAttribute('role','dialog')
 layer.setAttribute('aria-modal','true')
 layer.setAttribute('aria-labelledby','lesson51')
 layer.innerHTML='<guide-ring class="ring51"></guide-ring><guide-card class="card51"><b id="lesson51" aria-live="polite"></b><p></p><guide-actions>'+['skip','prev','next'].map(k=>'<button data-key="'+k+'"></button>').join('')+'</guide-actions></guide-card>'
 document.body.append(layer);main.inert=true
 const [ring,card]=layer.children,[skip,prev,next]=card.querySelectorAll('button')
 let i=0
 skip.textContent=tr48('ข้าม','Skip','跳过')
 prev.textContent=tr48('ย้อนกลับ','Back','上一步')
 function place(){
  const r=stops[i][0].getBoundingClientRect(),w=layer.clientWidth,h=layer.clientHeight
  const below=h-r.bottom>=card.offsetHeight+24||r.top<h-r.bottom
  const x=r.left+r.width/2
  Object.assign(ring.style,{left:r.left-3+'px',top:r.top-3+'px',width:r.width+6+'px',height:r.height+6+'px'})
  card.style.left=Math.max(8,Math.min(w-card.offsetWidth-8,x-card.offsetWidth/2))+'px'
  card.style.top=Math.max(6,Math.min(h-card.offsetHeight-6,below?r.bottom+20:r.top-card.offsetHeight-20))+'px'
  ring.classList.toggle('below',below)
 }
 function show(){
  const [el,title,body]=stops[i]
  card.firstChild.textContent=(i+1)+' / '+stops.length+'　'+title
  card.querySelector('p').textContent=body
  prev.disabled=!i
  next.textContent=i===stops.length-1?tr48('เข้าใจแล้ว','Done','完成'):tr48('ถัดไป','Next','下一步')
  el.scrollIntoView({block:'center',behavior:'instant'})
  next.focus({preventScroll:true});place()
 }
 function end(){
  window.removeEventListener('resize',show)
  window.removeEventListener('scroll',place)
  document.body.classList.remove('guiding51');layer.remove();main.inert=false
  window.scrollTo(0,start)
  stops[0][0].focus({preventScroll:true})
 }
 document.body.classList.add('guiding51')
 skip.onclick=end
 prev.onclick=()=>{if(i){i--;show()}}
 next.onclick=()=>{if(i+1===stops.length)end();else{i++;show()}}
 layer.onkeydown=e=>{if(e.key==='Escape')end();else if(e.key==='Tab'){if(e.shiftKey&&e.target===skip){e.preventDefault();next.focus()}else if(!e.shiftKey&&e.target===next){e.preventDefault();skip.focus()}}}
 window.addEventListener('resize',show)
 window.addEventListener('scroll',place)
 show()
}
