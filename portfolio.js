const nav=document.querySelector('nav'),menu=document.querySelector('.menu'),theme=document.querySelector('.theme');
function paint(dark){
 document.body.classList.toggle('dark',dark);
 theme.setAttribute('aria-label',dark?'Switch to light mode':'Switch to dark mode');
}
try{paint(localStorage.getItem('vk-theme')==='dark')}catch{}
theme.onclick=()=>{
 const next=!document.body.classList.contains('dark');
 paint(next);
 try{localStorage.setItem('vk-theme',next?'dark':'light')}catch{}
};
function toggle(open){
 nav.classList.toggle('open',open);
 menu.setAttribute('aria-expanded',String(open));
}
menu.onclick=()=>toggle(!nav.classList.contains('open'));
document.addEventListener('click',e=>{if(!menu.contains(e.target))toggle(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){toggle(false);menu.focus()}});
const anchors=[...nav.querySelectorAll('a')];
function current(){
 let active=anchors.filter(a=>document.querySelector(a.hash).getBoundingClientRect().top<=120).pop();
 if(innerHeight+scrollY>=document.documentElement.scrollHeight-2){
  const target=anchors.find(a=>a.hash===location.hash);
  active=target&&document.querySelector(target.hash).getBoundingClientRect().top>=74?target:anchors.at(-1);
 }
 for(const a of anchors)if(a===active)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');
}
addEventListener("hashchange",current);addEventListener('scroll',current,{passive:true});addEventListener('resize',current);addEventListener('load',current);current();

if(new URLSearchParams(location.search).get('compare')==='marriott'){
 const logo=document.querySelector('#marriott-logo');
 const group=document.createElement('div');
 group.className='options';
 group.setAttribute('role','group');
 group.setAttribute('aria-label','Compare Marriott logos');
 for(const [name,file] of [['A · Marriott','marriott-name'],['B · Hotels','hotels'],['C · International','Marriott_International']]){
  const b=document.createElement('button'),img=new Image();
  img.alt='';img.src=file+'.svg';
  b.append(img,name);
  b.setAttribute('aria-pressed',String(logo.src===img.src));
  b.onclick=()=>{logo.src=img.src;for(const other of group.children)other.setAttribute('aria-pressed',String(other===b))};
  group.append(b);
 }
 logo.closest('.job').after(group);
}

const portrait=document.querySelector('.portrait-toggle');
const frontLabel=portrait.getAttribute('aria-label');
portrait.onclick=()=>{
 const showingBack=portrait.getAttribute('aria-pressed')!=='true';
 portrait.setAttribute('aria-pressed',String(showingBack));
 portrait.setAttribute('aria-label',showingBack?'Atlanta, Georgia. Show Varsha’s portrait':frontLabel);

};

;(()=>{
 const photos=[
  ['0804','Under the sign','Marriott'],
  ['5892','The Bonvoy crew','Marriott'],
  ['5710','In Arlington','Deloitte'],
  ['5129','Community service','Deloitte'],
  ['2640','Bowling night','IBM'],
  ['9135','Lobby Bob','IBM'],
  ['pumpkins','Pumpkin carving','IBM'],
  ['5884','Lobby photos','Marriott'],
  ['5713','Office selfie','Deloitte'],
  ['2642','Quantum display','IBM'],
  ['0800','In Bethesda','Marriott'],
  ['9174','Back to back','IBM'],
  ['0807','Internship cohort','Marriott'],
  ['0632','Business challenge group','Marriott'],
  ['2641','All the lanes','IBM'],
  ['0735','With the CEO','Marriott'],
  ['0798','Floor six','Marriott'],
  ['9362','The CLA crew','CLA'],
  ['8712','Intern welcome','IBM'],
  ['waterfront','By the water','After hours']
 ].map(([id,title,company])=>({id,src:'IMG_'+id+'.webp',title,company}))
 const el=(tag,cls,parent,label='')=>{const n=document.createElement(tag);n.className=cls;n.textContent=label;parent.append(n);return n}
 const modal=el('dialog','viewer',document.body);modal.setAttribute('aria-label','Internship photos')
 const controls=el('div','photoControls',modal),counter=el('span','',controls)
 el('button','',controls,'Close').onclick=()=>modal.close()
 const full=el('img','fullPhoto',modal)
 const caption=el('div','photoControls',modal)
 el('button','',caption,'Previous').onclick=()=>step(-1)
 const title=el('span','',caption);title.setAttribute('aria-live','polite')
 el('button','',caption,'Next').onclick=()=>step(1)
 let album,pos,start
 function step(by){
  pos=(pos+by+album.length)%album.length
  const p=album[pos];full.classList.toggle('mirror',p.id==='5713');full.src=p.src;full.alt=p.title;
  counter.textContent=p.company+'  ·  '+(pos+1)+' / '+album.length; title.textContent=p.title
 }
 function show(list,index=0){album=list;pos=index;step(0);modal.showModal()}
 modal.onkeydown=e=>{if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1)}
 modal.onclick=e=>{if(e.target===modal)modal.close()}
 full.ontouchstart=e=>start=e.touches[0].clientX
 full.ontouchend=e=>{const d=e.changedTouches[0].clientX-start;if(Math.abs(d)>45)step(d<0?1:-1)}

 const wall=document.querySelector('.snapshots')
 photos.forEach((p,i)=>{
  const b=el('button','print',wall)
  b.setAttribute('aria-label','Enlarge '+p.title+' at '+p.company)
  const img=el('img','',b); img.loading='lazy'; img.alt=''; img.src=p.src;img.classList.toggle("mirror",p.id==="5713")
  el('span','',b,p.title);el('span','company',b,p.company)
  b.onclick=()=>show(photos,i)
 })

 const nav=el('div','albumNav',document.querySelector('.albumTitle'))
 const range=el('span','',nav)
 range.setAttribute('aria-live','polite')
 wall.id='prints'
 wall.setAttribute('aria-label','Internship pictures')
 wall.setAttribute('role','group')
 const cards=[...wall.children]
 const stride=()=>cards[1].offsetLeft-cards[0].offsetLeft
 const count=()=>Math.round(wall.clientWidth/stride())
 const first=()=>Math.round(wall.scrollLeft/stride())
 function move(d){
  const end=cards.length-count()
  const target=Math.min(end,Math.max(0,first()+d))
  wall.scrollTo({left:target*stride(),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
 }
 const arrows=[-1,1].map(d=>{
  const b=el('button','',nav)
  b.setAttribute('aria-label',d<0?'Previous photos':'Next photos')
  b.setAttribute('aria-controls',wall.id)
  b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h16m-7-7 7 7-7 7"/></svg>'
  b.onclick=()=>{play(false);move(d*Math.min(3,count()))}
  return b
 })
 function update(){
  const start=first(),end=Math.min(start+count(),cards.length)
  const label=(start+1)+'–'+end+' of '+cards.length
  if(range.textContent!==label)range.textContent=label
  arrows[0].disabled=start===0
  arrows[1].disabled=end===cards.length
 }
 wall.addEventListener('scroll',update,{passive:true})
 new ResizeObserver(update).observe(wall)
 update()
 const toggleMotion=el('button','motion',nav)
 toggleMotion.setAttribute('aria-controls',wall.id)
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 let playing=false,visible=false,frame,last,x,dir=1
 function tick(t){
  const limit=wall.scrollWidth-wall.clientWidth
  x+=dir*Math.min(50,t-last)*.026
  last=t
  if(x>=limit||x<=0){dir=x>=limit?-1:1;x=Math.max(0,Math.min(limit,x))}
  wall.scrollLeft=x
  frame=requestAnimationFrame(tick)
 }
 function sync(){
  cancelAnimationFrame(frame)
  if(!playing||!visible||document.hidden||modal.open)return
  last=performance.now()
  x=wall.scrollLeft
  frame=requestAnimationFrame(tick)
 }
 function play(on){
  playing=on
  toggleMotion.textContent=on?'Pause':'Play'
  toggleMotion.setAttribute('aria-label',on?'Pause carousel':'Play carousel')
  range.setAttribute('aria-live',on?'off':'polite')
  wall.classList.toggle('rolling',on)
  sync()
 }
 toggleMotion.onclick=()=>play(!playing)
 wall.addEventListener('focusin',()=>play(false))
 wall.addEventListener('click',()=>play(false))
 let touchX,touchY
 wall.addEventListener('touchstart',e=>{
  touchX=e.touches[0].clientX
  touchY=e.touches[0].clientY
 },{passive:true})
 wall.addEventListener('touchmove',e=>{
  const dx=Math.abs(e.touches[0].clientX-touchX)
  if(playing&&dx>8&&dx>Math.abs(e.touches[0].clientY-touchY))play(false)
 },{passive:true})
 wall.addEventListener('wheel',e=>{if(e.deltaX||e.shiftKey)play(false)},{passive:true})
 document.addEventListener('visibilitychange',sync)
 modal.addEventListener('close',sync)
 reduced.addEventListener('change',()=>play(!reduced.matches))
 new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()}).observe(wall)
 play(true)
})()
