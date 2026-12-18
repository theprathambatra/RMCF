const campaigns=[
 {image:'rose',label:'The knitwear edit',title:'Tied in <i>Pink</i>',look:4,id:11,group:1},
 {image:'chester',label:'The accessories edit',title:'The <i>Chester</i>',look:0,id:2,group:0},
 {image:'velvet',label:'Eveningwear',title:'After <i>Dark</i>',look:5,id:15,group:2}
]
const order=[11,2,15,1,8,6,9,12,0,10,7,5,13,4,3,14]
const colors=['Ivory','Champagne','Espresso','Chestnut','White','Espresso','Sage','Cream','Blush','Rose','Blush','Petal pink','Midnight blue','Gold','Navy','Black']
const details=['A cropped tweed jacket with gold-tone buttons and four patch pockets.','Sharp pleats open out from a structured waistband to a mini hem.','A structured top handle with a pebbled finish and gold-tone clasp.','A low stacked heel and a classic penny strap.','A crisp button front, pointed collar and long cuffs.','High rise with a pressed crease and a wide, fluid leg.','A softly textured crew neck with ribbed edges.','A close-fitting crew neck with short sleeves.','A sweetheart bodice opens into layers of ruffled tulle.','A rounded top handle finished with an oversized satin bow.','A pointed toe and slender heel in a soft satin finish.','A cropped pink knit with three satin bows down the front and ribbed cuffs.','A floor-length evening dress with gold floral detailing.','A compact evening clutch with a crystal-set clasp.','A pointed court shoe with a high tapered heel.','A fitted velvet jacket framed by satin peak lapels.']
let wishes=[],slide=0,filter=-1,sortBy='featured'
try{wishes=JSON.parse(localStorage.rmcfSaved||'[]')}catch{}
const icon=id=>'<svg aria-hidden="true"><use href="#'+id+'"/></svg>'
function heart(i){return `<button class="heart" aria-label="Save ${catalog[i]}" aria-pressed="${wishes.includes(i)}" data-save="${i}" onclick="wish(${i})">${icon('heart')}</button>`}
function wish(i){
 wishes=wishes.includes(i)?wishes.filter(j=>j!==i):[...wishes,i]
 try{localStorage.rmcfSaved=JSON.stringify(wishes)}catch{}
 document.querySelectorAll('[data-save="'+i+'"]').forEach(el=>el.setAttribute('aria-pressed',wishes.includes(i)))
 $('#favorites').classList.toggle('filled',!!wishes.length)
 if($('#saved'))saved()
}
function saved(){panel('<h2>Wishlist</h2><div id="saved">'+(wishes.length?tiles(wishes):'<p>Save your favourites with the heart on each piece.</p>')+'</div><a class="action" href="#shop">Shop all</a>')}
function menu(){
 panel('<small>RMCF</small><div class="menu">'+[['home','Home'],['shop','Shop all'],['collections','Collections'],['outfits','Lookbook'],['wardrobes','Wardrobes'],['castle','The Castle']].map(([url,label])=>'<a href="#'+url+'">'+label+'</a>').join('')+'</div><button class="label" onclick="saved()">Wishlist</button><button class="label" onclick="modal.close();introPlay()">Replay opening</button><button class="label" id="sound" onclick="music()"><span>Sound '+(audioCtx?'on':'off')+'</span></button>')
}
function searchStore(){
 panel('<h2>Search</h2><input id="query" type="search" aria-label="Search products" placeholder="Try pink, bags or tweed" oninput="matchesFor(this.value)"><div id="matches"></div>')
 $('#query').focus();matchesFor('')
}
function matchesFor(value){
 const q=value.trim().toLowerCase()
 const ids=q?order.filter(i=>[catalog[i],colors[i],rooms[stock.findIndex(a=>a.includes(i))],details[i]].join(' ').toLowerCase().includes(q)):order.slice(0,4)
 $('#matches').innerHTML='<small>'+(q?ids.length+(ids.length===1?' result':' results'):'Featured pieces')+'</small>'+ids.map(i=>`<button class="result" onclick="product(${i})"><img src="p${i}.webp" alt=""><span>${catalog[i]}</span>${money(prices[i])}</button>`).join('')+(ids.length?'':'<p>Try another colour or category.</p>')
}
function tiles(ids){
 return '<div class="tiles">'+ids.map(i=>{
 const k=looks.findIndex(l=>l.includes(i))
 return `<div class="tile">${heart(i)}<button onclick="product(${i})" class="tileLink"><span class="pack"><img loading="lazy" alt="" src="p${i}.webp"><img loading="lazy" alt="" class="worn" src="look${k}.webp"></span><span class="pname">${catalog[i]}</span><span class="amount">${money(prices[i])}</span></button>
 <button class="quick" onclick="product(${i})" aria-label="Quick shop ${catalog[i]}">＋</button></div>`
 }).join('')+'</div>'
}
function product(i){
 const sizes=[2,9,13].includes(i)?['One size']:[3,10,14].includes(i)?[36,37,38,39,40,41]:['XS','S','M','L','XL']
 const k=looks.findIndex(l=>l.includes(i))
 panel(`<div class="productPhoto"><img class="detail" src="p${i}.webp" alt="${catalog[i]}">${heart(i)}</div>
 <div class="switch"><button class="on" onclick="viewPiece(this,'p${i}')">Product</button><button onclick="viewPiece(this,'look${k}')">On model</button></div>
 <h2 class="productName">${catalog[i]}</h2><p>${money(prices[i])}　 /　${colors[i]}</p><p class="description">${details[i]}</p>
 <small>${sizes.length===1?'Size':sizes[0]===36?'Select EU size':'Select size'}</small>
 <div class="sizes">${sizes.map(s=>`<button class="${sizes.length===1?'active':''}" onclick="choose(this)">${s}</button>`).join('')}</div>
 <button class="action add" onclick="add(${i})" ${sizes.length>1?'disabled':''}>Add to bag</button><a class="styled" href="#look-${k}">Shop the full look ↗</a>`)
}
function viewPiece(el,src){$('.switch .on').classList.remove('on');el.classList.add('on');$('.detail').src=src+'.webp';$('.detail').classList.toggle('modelView',src.startsWith('look'))}
function choose(el){$('.sizes .active')?.classList.remove('active');el.className='active';$('.add').disabled=false}
function home(){
 main.innerHTML=`<section class="campaign" aria-label="Campaigns">
 <div id="campaignFrame"></div>
 <div class="controls"><button aria-label="Previous campaign" onclick="changeSlide(-1)">${icon('arrow')}</button><span id="number"></span><button aria-label="Next campaign" onclick="changeSlide(1)">${icon('arrow')}</button></div>
 </section>
 <section class="shelfEdit"><div class="sectionTitle"><h2>New In</h2><a href="#shop">Shop all ↗</a></div>${tiles(order.slice(0,4))}</section>
 <section class="duo">${[1,2].map(feature).join('')}</section>
 <section class="shelfEdit"><div class="sectionTitle"><h2>The Lookbook</h2><a href="#outfits">View all looks ↗</a></div>${portraits([3,4,0])}</section>
 <div class="explore"><a href="#castle">The Castle ↗</a><a href="#wardrobes">Wardrobes ↗</a></div>`
 changeSlide(0)
 const hero=$('.campaign')
 let start
 hero.ontouchstart=e=>start=e.touches[0]
 hero.ontouchend=e=>{const t=e.changedTouches[0];if(start&&Math.abs(t.clientX-start.clientX)>Math.max(55,Math.abs(t.clientY-start.clientY)*1.5))changeSlide(t.clientX<start.clientX?1:-1)}
}
function changeSlide(step){
 slide=(slide+step+3)%3
 const c=campaigns[slide],frame=$('#campaignFrame')
 frame.innerHTML=`<img class="campaignPhoto ${c.image}" src="${c.image}.webp" fetchpriority="high" alt="${catalog[c.id]} in ${colors[c.id]}">
 <div class="heroCopy"><small>${c.label}</small><h1>${c.title}</h1><a class="shopNow" href="#edit-${c.group}">Shop the edit</a></div>
 <a class="shopLook" href="#look-${c.look}">${icon('bag')} Shop the look</a>
 <button class="spot spot${slide}" onclick="product(${c.id})" aria-label="Shop ${catalog[c.id]}"><span>${catalog[c.id]}　${money(prices[c.id])}</span></button>`
 $('#number').innerHTML='0'+(slide+1)+' <i></i> 03'
 if(step&&!reduced)frame.animate([{opacity:.3},{opacity:1}],{duration:420})
}
function feature(j){const c=campaigns[j];return `<a href="#edit-${c.group}" class="feature"><img loading="lazy" src="${c.image}.webp" alt=""><div><h2>${collections[c.group]}</h2><span>Shop the collection</span></div></a>`}
function portraits(ids){return '<div class="portraits">'+ids.map(i=>`<a href="#look-${i}"><img loading="lazy" src="look${i}.webp" alt="${names[i]}"><div><span>${names[i]}</span>↗</div></a>`).join('')+'</div>'}
function outfits(){main.innerHTML='<section class="shelfEdit"><h1>The Lookbook</h1>'+portraits([4,0,5,3,1,2])+'</section>'}
function allEdits(){main.innerHTML='<section class="shelfEdit"><h1>Collections</h1><div class="features">'+[0,1,2].map(feature).join('')+'</div></section>'}
function edit(c){
 const photo=campaigns.find(item=>item.group===c)
 document.body.classList.add('edit'+c)
 main.innerHTML=`<div class="editCover"><img src="${photo.image}.webp" alt=""><h1>${collections[c]}</h1></div>
 <section class="shelfEdit"><div class="sectionTitle"><h2>Shop the collection</h2><a href="#collections">All collections ↗</a></div>
 ${tiles([...new Set([...looks[photo.look],...looks[(photo.look+3)%6]])])}
 <h2>Styled together</h2>${portraits([c,c+3])}</section>`
}
function shop(){
 main.innerHTML=`<section class="shelfEdit"><h1>Shop all</h1><div class="sort"><select aria-label="Category" onchange="filter=+this.value;populate()"><option value="-1">All categories</option>${rooms.map((r,i)=>`<option value="${i}">${r}</option>`).join('')}</select><span id="total"></span><select aria-label="Sort products" onchange="sortBy=this.value;populate()"><option value="featured">Featured</option><option value="low">Price, low to high</option><option value="high">Price, high to low</option></select></div><div id="inventory"></div></section>`
 $('.sort select').value=filter;$('.sort select:last-child').value=sortBy;populate()
}
function populate(){
 const ids=filter<0?[...order]:[...stock[filter]]
 if(sortBy!=='featured')ids.sort((a,b)=>(prices[a]-prices[b])*(sortBy==='low'?1:-1))
 $('#total').textContent=ids.length+(ids.length===1?' piece':' pieces')
 $('#inventory').innerHTML=tiles(ids)
}
function showRoom(i){panel('<small>Wardrobe 0'+(i+1)+'</small><h2>'+rooms[i]+'</h2>'+tiles(stock[i])+'<button class="action" onclick="directory()">All wardrobes</button>')}
