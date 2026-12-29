function ornament82(n){
 if(!n)return ''
 const color=['','#cf3153','#24867b','#a7569b'][n]
 const flower=Array.from({length:6},(_,i)=>'<ellipse cx="30" cy="23" rx="7" ry="13" transform="rotate('+i*60+' 30 34)"/>').join('')
 const shape=n===1?'<ellipse cx="30" cy="32" rx="25" ry="20"/><ellipse cx="30" cy="32" rx="13" ry="20"/><path d="M30 12V52M6 32H54"/>':n===2?'<path d="M30 10L53 33 30 56 7 33Z"/><circle cx="30" cy="33" r="13"/><circle cx="30" cy="33" r="6" fill="#ffdc91"/>':flower+'<circle cx="30" cy="34" r="7" fill="#ffdc91"/>'
 return '<svg class="pendant82" viewBox="0 0 60 98" aria-hidden="true" fill="'+color+'" stroke="#ffda86" stroke-width="1.6"><path d="M30 0V13M30 50V67M26 66L23 94M30 66V97M34 66L37 94"/>'+shape+'<rect x="21" y="9" width="18" height="4" rx="2" fill="#edb562"/><circle cx="30" cy="63" r="5"/></svg>'
}
function link82(){return btn('❖ '+tr48('ชุดและตำหนัก','Looks & rooms','衣饰与宫室')+' · '+(s.styles82||[]).filter(Boolean).length+'/3 ›','studio82()',!!preview)}
function current82(){
 return [s.profile.face||0,s.profile.hair||0,s.w.r,s.w.h,s.w.gala??-1,s.w.fair??-1,...s.home.active,s.trim82||0]
}
function valid82(a){
 return Array.isArray(a)&&a.length===9&&a.every((v,i)=>Number.isInteger(v)&&v>=(i===4||i===5?-1:0)&&v<=[1,1,2,1,1,3,2,2,3][i])&&(a[4]<0||a[5]<0)
}
function owned82(a){
 return valid82(a)&&(a[2]!==2||s.w.paid)&&(a[4]<0||s.ball?.robes?.includes(a[4]))&&(a[5]<0||s.fair?.owned?.includes(a[5]))&&s.home.owned.every((bag,i)=>bag.includes(a[6+i]))
}
function preview82(a){
 const [face,hair,r,h,gala,fair,x,y,n]=a,w={r,h}
 if(gala>=0)w.gala=gala
 if(fair>=0)w.fair=fair
 return '<div class="display82"><div style="'+lookStyle({face,hair},w)+'">'+ornament82(n)+'</div><div style="background-position:0% '+x*50+'%"></div><div style="background-position:100% '+y*50+'%"></div></div><small>'+[gala>=0?dressTitle(gala):fair>=0?festText(4,fair):silk[r],jewel[h],decor[0][x][0],decor[1][y][0]].join(' · ')+'</small>'
}
function studio82(n=s.trim82||0){
 if(![7,10].includes(page)||preview||![0,1,2,3].includes(n))return
 const a=current82(),t=tr48;a[8]=n
 const labels=t(['ไม่แขวน','โคมแดง','หยกคู่','บุปผา'],['None','Lantern','Jade','Bloom'],['无','红灯','双玉','花饰'])
 let h=preview82(a)+'<div class="trim82">'+labels.map((x,i)=>'<button aria-pressed="'+(i===n)+'" onclick="studio82('+i+')">'+x+'</button>').join('')+'</div>'
 h+=btn(t('ใช้ของแขวนนี้','Apply ornament','使用挂饰'),'apply82(-1,'+n+')',n===(s.trim82||0))
 for(let i=0;i<3;i++){
  const b=s.styles82?.[i]
  h+='<div class="slot82"><b>❖ '+(i+1)+'</b>'+btn(b?t('ดูชุด','Preview','预览'):t('ว่าง','Empty','空'),'pick82('+i+','+n+',0)',!b)+btn(b?t('บันทึกทับ','Replace','覆盖'):t('บันทึก','Save','保存'),'pick82('+i+','+n+',1)')+'</div>'
 }
 dlg.close();pop(t('ชุดและตำหนัก','Looks & rooms','衣饰与宫室'),t('เลือกของแขวนแล้วบันทึกชุดพร้อมห้องและสวน','Choose an ornament and save your look, room and garden.','选择挂饰，保存衣饰、房间和庭院。'),'<section class="closet82">'+h+'</section>')
}
function pick82(i,n,save){
 if(![7,10].includes(page)||preview||![0,1,2].includes(i))return
 const a=save?current82():s.styles82?.[i],t=tr48
 if(save)a[8]=n
 if(!valid82(a))return
 dlg.close()
 pop(t('ช่อง ','Slot ','栏位 ')+(i+1),save?t('บันทึกภาพชุดนี้ลงช่องที่เลือก','Save this combination in this slot','保存此组合到该栏位'):t('ใช้ชุดและจัดตำหนักพร้อมกัน','Apply look and furnishings together','同时使用衣饰与陈设'),'<section class="closet82">'+preview82(a)+btn(!owned82(a)?t('ยังไม่ได้ปลดล็อก','Not yet unlocked','尚未解锁'):save?t('ยืนยันบันทึก','Confirm save','确认保存'):t('ใช้ชุดนี้','Apply','使用'),(save?'save82':'apply82')+'('+i+','+n+')',!owned82(a))+btn(t('กลับ','Back','返回'),'studio82('+n+')')+'</section>')
}
function save82(i,n){
 if(![7,10].includes(page)||preview||![0,1,2].includes(i))return
 const a=current82();a[8]=n
 if(!owned82(a))return
 ;(s.styles82??=[null,null,null])[i]=a
 storeSlot();draw();studio82(n)
}
function apply82(i,n){
 if(![7,10].includes(page)||preview||![-1,0,1,2].includes(i))return
 if(i===-1){if(![0,1,2,3].includes(n))return;s.trim82=n}
 else{
  const a=s.styles82?.[i]
  if(!owned82(a))return
  const [face,hair,r,h,gala,fair,x,y,trim]=a
  Object.assign(s.profile,{face,hair});Object.assign(s.w,{r,h})
  delete s.w.gala;delete s.w.fair
  if(gala>=0)s.w.gala=gala
  if(fair>=0)s.w.fair=fair
  s.home.active=[x,y];s.trim82=trim
 }
 dlg.close();draw();signalFX('jade','rose')
}
