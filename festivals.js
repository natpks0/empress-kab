const festivals=[
 ['ชมบุปผา','Peony Fair','จัดขบวนแห่บุปผา','Lead the flower parade','บุปผาแรกแย้ม','First Bloom'],
 ['โคมบัว','Lotus Night','ลอยโคมริมสระ','Float lotus lanterns','หยกกลางวารี','Jade Waters'],
 ['ไหว้จันทร์','Moon Festival','แบ่งขนมจันทร์แก่ชาวเมือง','Share mooncakes','เมเปิลอำพัน','Amber Maple'],
 ['หิมะแรก','First Snow','เปิดโรงทานหน้าประตูวัง','Open a soup kitchen','หิมะเงิน','Silver Snow']
]
const incidents=[
 ['นกสารหลงทาง ควรส่งจดหมายคืนที่ใด','A courier bird lost its way. Who should return the letter?','ส่งให้ราชครู','Ask the tutor','ส่งให้ทหารยาม','Ask the guards'],
 ['ช่างปักพบผ้าไหมเหลือจากงานพิธี','The embroiderer has silk left after the ceremony.','ปักธงราชวงศ์','Make royal banners','เย็บผ้าห่มให้โรงหมอ','Sew clinic blankets'],
 ['นักดนตรีพเนจรขอเปิดการแสดง','Travelling musicians ask to perform.','เชิญเข้าท้องพระโรง','Invite them to court','จัดเวทีในตลาด','Play at the market'],
 ['พบแผนที่เก่าในหอสมุด','An old map turns up in the archives.','จัดแสดงในวัง','Exhibit it at court','บูรณะทางเดินสาธารณะ','Restore a footpath']
]
function seasonNo(){return Math.floor((today()-1)/2)}
function festText(k=0,j=seasonNo()%4){return say(festivals[j][k],festivals[j][k+1])}
function festivalLink(){return btn('❀ '+festText()+' · '+say('เทศกาลสี่ฤดู','Seasonal fair')+' ›','festival()')}
function silkSeason(i){return 'background-image:url(four.webp);background-size:200% 200%;background-position:'+(i%2*100)+'% '+(i>1?100:0)+'%'}
function festival(){
 const f=s.fair??={owned:[],last:-1,done:0},d=today(),n=seasonNo(),j=n%4
 if(f.day!==d){f.day=d;f.enc=Math.floor(Math.random()*incidents.length)}
 storeSlot()
 const e=incidents[f.enc],x=english?1:0
 dlg.close()
 pop('❀ '+festText(),say('วันที่ ','Day ')+(n*2+1)+'–'+(n*2+2)+say(' · กิจกรรมละ 1 ช่วงเวลา',' · One period per action'),
 '<section class="festival">'+link81()+'<section class="robeShelf">'+festivals.map((a,i)=>'<button '+(f.owned.includes(i)?'':'disabled')+' aria-pressed="'+(s.w.fair===i)+'" onclick="donRobe('+i+')"><span style="'+silkSeason(i)+'"></span>'+(f.owned.includes(i)?(s.w.fair===i?'✓ ':''):'◇ ')+festText(4,i)+'</button>').join('')+'</section><small>'+say('เลือกภาพชุดเพื่อสวมแทนภาพเดิม โบนัสเดิมยังอยู่','Tap a collected portrait to wear it. Equipment bonuses stay active.')+'</small>'+
 (s.w.fair!=null?btn(say('กลับชุดเดิม','Restore outfit'),'donRobe(-1)'):'')+
 (f.last===n?'<p>✓ '+say('ร่วมงานแล้ว','Festival completed')+'</p>':btn(festText(2)+' · '+(f.owned.includes(j)?'':festText(4)+' + ')+say('30 ทอง','30 gold'),'joinFair('+n+')'))+
 '<section class="daycard">'+(f.done===d?say('✓ จัดการเรื่องวันนี้แล้ว','✓ Today’s matter settled'):e[x]+btn(e[x+2]+say(' · บารมี +4',' · Prestige +4'),'incident('+d+',0)')+btn(e[x+4]+say(' · สงบ +5',' · Order +5'),'incident('+d+',1)'))+'</section></section>')
}
function donRobe(i){
 if(i!==-1&&!s.fair?.owned.includes(i))return
 delete s.w.gala;if(i===-1)delete s.w.fair;else s.w.fair=i
 dlg.close();draw();festival()
}
function joinFair(n){
 const f=s.fair,j=n%4
 if(!f||n!==seasonNo()||f.last===n)return
 const fresh=!f.owned.includes(j)
 if(fresh)f.owned.push(j)
 f.last=n;s.g+=30;advance('festival');dlg.close();draw();signalFX('jade','rose')
 pop(festText(0,j),'<span class="fairArt" style="'+silkSeason(j)+'"></span>'+say('ทอง +30','Gold +30')+(fresh?' · '+festText(4,j):''),btn(say('สวมชุดนี้','Wear this outfit'),'donRobe('+j+')'))
}
function incident(d,k){
 const f=s.fair
 if(!f||d!==today()||f.day!==d||f.done===d)return
 f.done=d
 if(k)s.o+=5;else s.r+=4
 advance('incident');dlg.close();draw();signalFX('scroll','ink')
 pop(incidents[f.enc][(english?1:0)+2+2*k],k?say('ความสงบ +5','Order +5'):say('บารมี +4','Prestige +4'),festivalLink())
}
