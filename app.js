const $=s=>document.querySelector(s),main=$('main'),modal=$('dialog'),reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
const collections=['Old Money','Rose Ball','Midnight'],names=['The Heiress','First Waltz','After Hours','Sunday Club','Tea for Two','Black Tie'],looks=[[0,1,2,3],[8,9,10],[12,13,14],[6,4,5,3],[11,7,1,10],[15,4,5,14]]
const catalog=['Belgravia tweed jacket','Champagne pleated skirt','Chester top handle','Mayfair loafers','Oxford poplin shirt','Chelsea trousers','Willow cable knit','Ivory cotton tee','Rosette ball gown','Ballet bow bag','Blush satin pumps','Juliet cardigan','Celeste evening gown','Starlight clutch','Midnight pumps','Velvet tuxedo jacket']
const prices=[12900,4900,7900,6500,3900,5900,6900,1900,29900,4900,6500,5900,27900,6900,7400,11900],money=n=>'₹'+n.toLocaleString('en-IN')
const rooms=['Jackets','Bags','Sweaters','Shirts','Gowns','Shoes','T-shirts','Separates'],stock=[[0,15],[2,9,13],[6,11],[4],[8,12],[3,10,14],[7],[1,5]]
let cart=[],cleanup=()=>{},audioCtx,timer,done=false
try{cart=JSON.parse(localStorage.rmcf||'[]')}catch{}
function save(){ $('#count').textContent=cart.reduce((n,o)=>n+o.q,0);try{localStorage.rmcf=JSON.stringify(cart)}catch{}}
save()
function music(){
 if(audioCtx){clearInterval(timer);audioCtx.close();audioCtx=null;$('#sound span').textContent='Sound off';return}
 audioCtx=new AudioContext();let n=0
 function play(){const a=audioCtx,t=a.currentTime,o=a.createOscillator(),g=a.createGain();o.frequency.value=220*2**([0,7,12,16,19,16,5,12,17,21,17,12,-3,4,9,12,16,12,-5,2,7,11,14,7][n++%24]/12);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.035,t+.045);g.gain.exponentialRampToValueAtTime(.0001,t+2.5);o.connect(g).connect(a.destination);o.start();o.stop(t+2.6)}
 play();timer=setInterval(play,440);$('#sound span').textContent='Sound on'
}
function panel(html){$('article').innerHTML=html;modal.scrollTop=0;if(!modal.open){modal.showModal();if(!reduced)gsap.fromTo(modal,{xPercent:100},{xPercent:0,duration:.42,ease:'power3.out'})}}
modal.onclick=e=>{if(e.clientX<modal.getBoundingClientRect().left||e.target.closest('a'))modal.close()}
function menu(){panel('<small>Explore RMCF</small><div class="menu">'+['The Castle','Outfits','Wardrobes',...collections].map((s,i)=>'<a href="#'+(['castle','outfits','wardrobes'][i]||'look-'+(i-3))+'">'+s+'</a>').join('')+'</div>')}
function product(i){
 let sizes=[2,9,13].includes(i)?['One size']:[3,10,14].includes(i)?[36,37,38,39,40,41]:['XS','S','M','L','XL']
 panel('<img class="detail" src="p'+i+'.webp" alt=""><small>RMCF</small><h2>'+catalog[i]+'</h2><p>'+money(prices[i])+'</p><div class="sizes">'+sizes.map((s,j)=>'<button class="'+(j?'':'active')+'" onclick="choose(this)">'+s+'</button>').join('')+'</div><button class="action" onclick="add('+i+')">Add to bag</button>')
}
function choose(el){$('.sizes .active').className='';el.className='active'}
function add(i){let s=$('.sizes .active').textContent,o=cart.find(c=>c.i===i&&c.s===s);if(o)o.q++;else cart.push({i,s,q:1});save();bag()}
function qty(j,d){if(!(cart[j].q+=d))cart.splice(j,1);save();bag()}
function bag(){panel('<small>RMCF</small><h2>Shopping bag</h2>'+(cart.length?cart.map(({i,q,s},j)=>'<div class="item"><img src="p'+i+'.webp" alt=""><div><h3>'+catalog[i]+'</h3><small>'+s+' · '+money(prices[i]*q)+'</small><div class="qty"><button aria-label="Remove one" onclick="qty('+j+',-1)">−</button>'+q+'　<button aria-label="Add one" onclick="qty('+j+',1)">+</button></div></div></div>').join('')+'<h3 class="line">Subtotal <span>'+money(cart.reduce((a,c)=>a+c.q*prices[c.i],0))+'</span></h3><p style="margin-top:20px">Preview collection. Checkout is unavailable.</p>':'<p>Your bag is empty.</p>')+'<button class="action" onclick="modal.close()">Continue browsing</button>')}
function castle(){
 main.innerHTML='<div class="stage"><div class="house"><div class="scene">'+[267,421,575,1109,1261,1411].map((x,j)=>{
 let i=[0,3,1,4,5,2][j];return '<a class="window" href="#look-'+i+'" style="left:'+100*x/1672+'%" aria-label="'+collections[i%3]+', '+names[i]+'"><img src="look'+i+'.webp" alt=""><span class="pin"></span><span class="tip">'+collections[i%3]+' · '+names[i]+'</span></a>'
 }).join('')+'<a class="door" href="#wardrobes" aria-label="Enter wardrobes"><span class="pin"><svg><use href="#key"/></svg></span><span class="tip">Wardrobes</span></a></div></div></div><footer><button onclick="menu()">Collections</button><strong>Choose a window to explore</strong><button onclick="location.hash=\'outfits\'">View outfits</button></footer>'
 const stage=$('.stage')
 stage.scrollLeft=(stage.scrollWidth-stage.clientWidth)/2
 if(stage.scrollWidth>stage.clientWidth+10){
  $('footer strong').textContent='Swipe to explore ↔'
  const pan=document.createElement('div')
  pan.className='pan'
  pan.innerHTML='<button aria-label="Left wing">‹</button><button aria-label="Right wing">›</button>'
  main.append(pan)
  ;[...pan.children].forEach((button,i)=>button.onclick=()=>stage.scrollBy({left:(i?1:-1)*stage.clientWidth*.78,behavior:reduced?'instant':'smooth'}))
 }
 cleanup=animateEstate($('.scene'),reduced)
 $('.scene').onclick=e=>{let a=e.target.closest('a');if(!a||reduced||e.ctrlKey||e.metaKey)return;e.preventDefault();let scene=$('.scene');let r=a.getBoundingClientRect(),b=scene.getBoundingClientRect();gsap.to(scene,{transformOrigin:(r.left+r.width/2-b.left)+'px '+(r.top+r.height/2-b.top)+'px',scale:3,opacity:0,duration:.65,ease:'power3.inOut',onComplete:()=>{if(scene.isConnected)location.hash=a.hash}})}
}
function outfits(){
 main.innerHTML='<div class="heading"><small>The RMCF lookbook</small><h1>Outfits</h1><p>Select a look to shop its pieces</p></div><div class="gallery">'+names.map((n,i)=>'<a href="#look-'+i+'"><img src="look'+i+'.webp" alt="'+n+'"><small>0'+(i+1)+' / '+collections[i%3]+'</small><h3>'+n+' <i>↗</i></h3></a>').join('')+'</div>'
}
function card(i){return '<button class="piece" onclick="product('+i+')"><img src="p'+i+'.webp" alt=""><h3>'+catalog[i]+'</h3><small>'+money(prices[i])+'　＋</small></button>'}
function look(i){
 let c=i%3,k=(i+3)%6;document.body.className='theme'+c
 main.innerHTML='<section class="look"><div class="caption"><a class="label" href="#castle">← The Castle</a><div><small>Collection 0'+(c+1)+'</small><h1>'+collections[c]+'</h1><p>'+['Tailoring for afternoons at the estate.','Silk, bows and a room full of roses.','Velvet and gold after the last chime.'][c]+'</p></div><a class="label" href="#look-'+k+'">Next look　→</a></div><button class="portrait" onclick="explode()" aria-expanded="false"><img src="look'+i+'.webp" alt="'+names[i]+'"><span class="action">Shop the look　＋</span></button><div class="pieces"><div><small>Look 0'+(i+1)+'</small><h2>'+names[i]+'</h2><button class="action" onclick="explode()">Reveal '+looks[i].length+' pieces</button></div><div class="grid" hidden>'+looks[i].map(card).join('')+'</div></div></section><div class="other"><small>Also in '+collections[c]+'</small><a href="#look-'+k+'"><img src="look'+k+'.webp" alt=""><h2>'+names[k]+' ↗</h2></a><a class="label" href="#outfits">All outfits →</a></div>'
}
function explode(){
 let grid=$('.grid'),opening=grid.hidden;grid.hidden=!opening;grid.previousElementSibling.hidden=opening;$('.portrait').setAttribute('aria-expanded',opening);$('.portrait span').textContent=opening?'Close look　−':'Shop the look　＋'
 if(opening){let b=$('.portrait').getBoundingClientRect()
 if(innerWidth<850)grid.scrollIntoView({behavior:reduced?'instant':'smooth',block:'center'})
 if(!reduced)gsap.fromTo('.piece',{x:(_,el)=>b.x+b.width/2-el.getBoundingClientRect().left-el.offsetWidth/2,y:(_,el)=>b.y+b.height/2-el.getBoundingClientRect().top-el.offsetHeight/2,scale:.18,opacity:0},{x:0,y:0,scale:1,opacity:1,stagger:.075,duration:.75,ease:'power3.out'})}
}
function showRoom(i){panel('<div class="miniRoom">'+stock[i].map(p=>'<button onclick="product('+p+')" aria-label="'+catalog[p]+'"><img src="p'+p+'.webp" alt=""></button>').join('')+'</div><small>Wardrobe 0'+(i+1)+'</small><h2>'+rooms[i]+'</h2><div class="grid">'+stock[i].map(card).join('')+'</div>')}
function directory(){panel('<h2>Wardrobes</h2><div class="menu">'+rooms.map((r,i)=>'<a href="#wardrobes" onclick="event.preventDefault();event.stopPropagation();showRoom('+i+')">'+r+'</a>').join('')+'</div>')}
async function hall(){
 main.innerHTML='<div class="walk"><div class="sticky"><div id="view"></div><div class="tools"><button onclick="directory()">Wardrobes　＋</button><small>Scroll to walk</small><span><button aria-label="Previous rooms" onclick="step(-1)">↑</button><button aria-label="Next rooms" onclick="step(1)">↓</button></span></div><div class="pair"></div></div></div>'
 let view=$('#view'),pair=$('.pair'),cur=-1
 const update=n=>{if(n===cur)return;cur=n;pair.innerHTML='<button onclick="showRoom('+2*n+')">← '+rooms[2*n]+'</button><small>0'+(n+1)+' / 04</small><button onclick="showRoom('+(2*n+1)+')">'+rooms[2*n+1]+' →</button>'}
 update(0)
 const {walk}=await import('./hall.js')
 if(view.isConnected)cleanup=walk(view,update,stock,rooms,showRoom,reduced)
}
function step(dir){let len=(document.documentElement.scrollHeight-innerHeight)/3;scrollTo({top:(Math.round(scrollY/len)+dir)*len,behavior:reduced?'instant':'smooth'})}
function render(){
 cleanup();cleanup=()=>{};modal.close();document.body.className='';scrollTo(0,0)
 let page=location.hash.slice(1);if(page==='outfits')outfits();else if(page==='wardrobes')hall();else if(/^look-[0-5]$/.test(page))look(+page.slice(-1));else castle()
 if(!reduced)gsap.fromTo(main,{opacity:0},{opacity:1,duration:.48,clearProps:'opacity'})
}
history.scrollRestoration='manual';onhashchange=render;render()
const intro=$('#intro')
let sequence,exitTimer
function arrive(){
 if(done)return
 done=true
 clearTimeout(exitTimer)
 sequence?.pause()
 const finish=()=>{
  intro.hidden=true
  sequence?.cancel()
  document.body.classList.remove('opening')
  main.inert=false
  $('header').inert=false
 }
 if(reduced)finish()
 else intro.animate([{opacity:1},{opacity:0}],{duration:500}).onfinish=finish
}
async function introPlay(){
 done=false
 intro.hidden=false
 main.inert=true
 $('header').inert=true
 document.body.classList.add('opening')
 const rail=$('.track img')
 try{await rail.decode()}catch{arrive();return}
 if(done)return
 if(!reduced)sequence=rail.animate([{transform:'translateX(0)'},{transform:'translateX(calc(100vw - 100%))'}],{duration:3250,delay:250,easing:'cubic-bezier(.52,0,.32,1)',fill:'both'})
 exitTimer=setTimeout(arrive,reduced?2000:3850)
}
introPlay()
document.addEventListener('keydown',e=>{if(!done&&e.key==='Escape')arrive()})
$('header .logo').addEventListener('click',e=>{
 if($('.scene')&&!e.metaKey&&!e.ctrlKey){e.preventDefault();introPlay()}
})
