// Derive every angle from wall time so sleeping tabs do not accumulate drift.
function handAngles(now){
 const seconds=now.getSeconds()+now.getMilliseconds()/1000
 const minutes=now.getMinutes()+seconds/60
 return [(now.getHours()%12+minutes/60)*30,minutes*6,seconds*6]
}
function animateEstate(scene,reduced){
 const clock=document.createElement('div')
 clock.className='tower-clock'
 clock.setAttribute('role','timer')
 const numerals='XII I II III IV V VI VII VIII IX X XI'.split(' ')
 clock.innerHTML=`<svg viewBox="-90 -90 180 180" preserveAspectRatio="none" aria-hidden="true">
 <defs><radialGradient id="enamel" cx="37%" cy="62%" r="64%"><stop stop-color="#f8e3c6"/><stop offset=".84" stop-color="#e4bea0"/><stop offset="1" stop-color="#ae7854"/></radialGradient></defs>
 <circle r="87" fill="url(#enamel)" stroke="#53301d" stroke-width="2"/>
 <circle r="80" stroke="#9b6739"/><circle r="55" stroke="#b5865a" stroke-width=".8"/>
 ${Array.from({length:60},(_,i)=>`<path transform="rotate(${i*6})" d="M0 -85v${i%5?3:6}" stroke-width="${i%5?1:2.5}"/>`).join('')}
 ${numerals.map((n,i)=>`<text transform="rotate(${i*30})" y="-59" text-anchor="middle" font-family="Georgia,serif" font-size="22" letter-spacing="-1.8" fill="#321e13" stroke="none">${n}</text>`).join('')}
 <g class="hands" fill="#2c1c14">
 <path d="M0 -54L-6 -38Q-2 -32 -2 0L-3 12L0 17L3 12L2 0Q2 -32 6 -38Z"/>
 <path d="M0 -77L-4 -58L-1.5 -51L-2 14L0 20L2 14L1.5 -51L4 -58Z"/>
 <path d="M0 -79V23" stroke="#922f23" stroke-width="1.6"/>
 </g><circle r="5" fill="#cc8c3e" stroke-width="1.5"/></svg>`
 scene.append(clock)
 const hands=clock.querySelector('.hands').children
 let timer,frame,last=-100
 function tick(){
  const date=new Date()
  handAngles(date).forEach((angle,i)=>hands[i].setAttribute('transform','rotate('+angle+')'))
  const label=date.toLocaleTimeString()
  clock.setAttribute('aria-label',label);clock.title=label
  timer=setTimeout(tick,1000-date.getMilliseconds())
 }
 // Pin the cloth to the mast. Integrate projected strip widths so the
 // fly edge draws inward as folds deepen, instead of stretching the silk.
 const flags=[[428,179],[577,182],[1098,189],[1246,182]].map(([x,y],i)=>{
  const canvas=document.createElement('canvas')
  canvas.width=312;canvas.height=360;canvas.className='silk'
  canvas.style.left=(x-8)/16.72+'%';canvas.style.top=(y-113)/9.41+'%'
  scene.append(canvas)
  const ctx=canvas.getContext('2d');ctx.scale(3,3)
  const gold=ctx.createLinearGradient(6,0,10,0)
  ;['#392315','#f4cf91','#a0682d','#4b2a15'].forEach((v,k)=>gold.addColorStop(k/3,v))
  ctx.fillStyle=gold;ctx.fillRect(6.7,16,2.6,100)
  ctx.beginPath();ctx.arc(8,15,3.3,0,Math.PI*2);ctx.fill()
  return t=>{
   ctx.clearRect(9.3,0,95,120)
   const phase=t*4.1-i*1.45+.75*Math.sin(t*1.3+i)
   const gust=.67+.23*Math.sin(t*1.6-i*.3)+.1*Math.sin(t*3.3+i)
   let x=9.3,top=21,bottom=60
   for(let k=1;k<=70;k++){
    const u=k/70,w=10*u-phase,r=18*u-1.75*phase
    const fold=.58*Math.cos(w)+.18*Math.sin(r)
    const next=x+Math.sqrt(1-fold*fold)*1.04
    const y=21+u*(21-19*gust)+Math.pow(u,.72)*(6*Math.sin(w)+2.2*Math.cos(r)+3*Math.sin(phase*.45))
    const b=y+39-u*(9+2*Math.cos(r))
    const shade=fold*29+3*Math.cos(w*2)
    ctx.fillStyle='hsl(349 47% '+(64+shade)+'%)'
    ctx.beginPath();ctx.moveTo(x,top);ctx.lineTo(next+.38,y);ctx.lineTo(next+.38,b);ctx.lineTo(x,bottom);ctx.fill()
    ctx.fillStyle='#ffce9cad';ctx.fillRect(x,y+1.4,1.25,.9);ctx.fillRect(x,b-2.3,1.25,.9)
    x=next;top=y;bottom=b
   }
  }
 })
 function draw(t){
  if(t-last>=32){flags.forEach(fn=>fn(t/1000));last=t}
  if(!reduced)frame=requestAnimationFrame(draw)
 }
 function sync(){
  cancelAnimationFrame(frame);clearTimeout(timer)
  if(!document.hidden){tick();draw(performance.now())}
 }
 document.addEventListener('visibilitychange',sync);sync()
 return ()=>{clearTimeout(timer);cancelAnimationFrame(frame);document.removeEventListener('visibilitychange',sync)}
}
