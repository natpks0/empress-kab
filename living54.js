// Coordinates are local to the costume cell, including the banquet crop.
function living54(profile,w){
 const gala=w.gala!=null,fair=!gala&&w.fair!=null
 const look=(profile?.face===1?2:0)+(profile?.hair===1?1:0)
 const size=gala||fair?627:512
 const [left,right,y,earL,earR,earY]=gala?
 [[319,379,184,278,409,258],[312,370,184,273,403,258]][w.gala]:
 fair?[290,344,196,258,376,255]:
 [[237,284,154,215,308,210],[236,284,154,215,308,210],[238,284,159,215,308,210],[237,284,165,215,308,210]][look]
 const mid=(left+right)/2,k=gala?1.29:fair?1.18:1
 const deep=!gala&&!fair&&look>=2
 const color=deep?'#b57160':fair?'#da9786':gala?'#bd7b6b':'#d18b78'
 const interval='10.8s'
 function lid(cx,side){
  const a='M-15 -3 Q-3 -12 13 0 Q0 -10 -15 -3Z'
  const b='M-15 -3 Q-3 -12 13 0 Q2 13 -15 -3Z'
  const lash='M-17 -5 Q-4 3 13 0 Q0 12 -17 -5Z'
  const empty='M-17 -5 Q-4 -7 13 0 Q-4 -7 -17 -5Z'
  const blink=(from,to)=>'<animate attributeName="d" dur="'+interval+'" repeatCount="indefinite" keyTimes="0;.24;.249;.254;.269;.78;.788;.791;.806;1" values="'+[from,from,to,to,from,from,to,to,from,from].join(';')+'"/>'
  return '<g transform="translate('+cx+' '+y+') scale('+(side*k)+' '+k+')"><animate attributeName="opacity" dur="'+interval+'" repeatCount="indefinite" keyTimes="0;.24;.244;.264;.269;.78;.784;.801;.806;1" values="0;0;1;1;0;0;1;1;0;0"/><path fill="url(#lid54)" d="'+a+'">'+blink(a,b)+'</path><path fill="#38151a" d="'+empty+'">'+blink(empty,lash)+'</path></g>'
 }
 function jewels(x,side){
  const delay=side>0?'.32s':'0s'
  const beads=Array.from({length:6},(_,i)=>'<circle cy="'+(4+i*4)+'" r="1.15" fill="url(#pearl54)"/>').join('')
  return '<g transform="translate('+x+' '+earY+') scale('+k+')"><g><animateTransform attributeName="transform" type="rotate" values="-5;4;-3;5;-5" dur="4.7s" begin="'+delay+'" calcMode="spline" keyTimes="0;.25;.5;.75;1" keySplines="'+Array(4).fill('.42 0 .58 1').join(';')+'" repeatCount="indefinite"/><path d="M0 0V28" stroke="#c48838" stroke-width=".7"/>'+beads+'<path d="M0 24Q-6 34 0 35Q6 34 0 24" fill="url(#pearl54)" stroke="#ffc764" stroke-width=".5"/></g>'+glint(side>0?'2.2s':'.3s')+'</g>'
 }
 function glint(delay){
  return '<path d="M0 -10L1 -1 8 0 1 1 0 10 -1 1 -8 0 -1 -1Z" fill="#fffbd9" opacity="0"><animate attributeName="opacity" begin="'+delay+'" dur="5.3s" values="0;1;.1;.72;0;0" keyTimes="0;.068;.12;.15;.22;1" repeatCount="indefinite"/></path>'
 }
 return '<svg class="living54" aria-hidden="true" viewBox="0 0 '+size+' '+size+'"><defs><linearGradient id="lid54" x2="0" y2="1"><stop stop-color="#77382f"/><stop offset=".55" stop-color="'+color+'"/><stop offset="1" stop-color="#8c443e"/></linearGradient><radialGradient id="pearl54" cx=".32" cy=".26" r=".76"><stop stop-color="#fff"/><stop offset=".45" stop-color="#fff0b7"/><stop offset="1" stop-color="#a85e1c"/></radialGradient><radialGradient id="silk54"><stop stop-color="#ffda95" stop-opacity=".21"/><stop offset="1" stop-color="#ffc779" stop-opacity="0"/></radialGradient></defs>'+
 lid(left,1)+lid(right,-1)+jewels(earL,-1)+jewels(earR,1)+
 '<g transform="translate('+mid+' '+(y+139*k)+') scale('+k+')"><g><animateTransform attributeName="transform" type="translate" values="0 1;0 -1.6;0 1" keyTimes="0;.41;1" calcMode="spline" keySplines=".42 0 .58 1;.42 0 .58 1" dur="4.9s" repeatCount="indefinite"/><ellipse cy="33" rx="92" ry="50" fill="url(#silk54)"><animate attributeName="opacity" values=".1;.85;.1" dur="4.9s" repeatCount="indefinite"/></ellipse><path d="M-45 -21Q0 34 45 -21" stroke="#a66a27" stroke-width="2" fill="none"/><path d="M-45 -21Q0 34 45 -21" stroke="#fff1bc" stroke-dasharray="1 2" stroke-linecap="round" stroke-width="1.5" fill="none"/><path d="M0 4L5 10 0 17 -5 10Z" stroke="#ffdb87" fill="#a71633"/><g transform="translate(0 7)">'+glint('1.5s')+'</g></g></g></svg>'
}
