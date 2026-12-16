import {Scene,PerspectiveCamera,CSS3DObject,CSS3DRenderer} from './engine.js'
export function walk(view,update,stock,rooms,show,reduced){
 const scene=new Scene(),camera=new PerspectiveCamera(66,1,1,9000),renderer=new CSS3DRenderer()
 view.append(renderer.domElement)
 function plane(cls,x,y,z,rx,ry,w=801,h=801,button=false){
  const el=document.createElement(button?'button':'div');el.className=cls;el.style.width=w+'px';el.style.height=h+'px'
  const obj=new CSS3DObject(el);obj.position.set(x,y,z);obj.rotation.set(rx,ry,0);scene.add(obj);return el
 }
 const moving=[]
 stock.forEach((items,i)=>{
  const side=i%2?1:-1,wall=plane('bay',400*side,0,-800*Math.floor(i/2),0,-side*Math.PI/2,801,801,true)
  const shelf=i===1||i===5
  wall.innerHTML='<div class="display '+(shelf?'shelf':'')+'">'+items.map(p=>'<div class="hanger">'+(shelf?'':'<svg viewBox="0 0 240 100"><path d="M105 22a16 16 0 1 1 15 16v10L10 93H230L120 48" /></svg>')+'<img alt="" src="p'+p+'.webp"></div>').join('')+'</div><div class="plaque">'+rooms[i]+'</div>'
  wall.onclick=()=>show(i)
  if(!shelf)wall.querySelectorAll('.hanger').forEach((el,j)=>{
   const o={el,v:0,a:0,length:.48+.07*j+.01*i};moving.push(o)
   el.onpointerenter=()=>{if(!reduced){o.v=side*.65;request()}}
  })
 })
 for(let z=800;z>=-2400;z-=800){plane('floor',0,-400,z,-Math.PI/2,0,802,802)
 plane('ceiling',0,400,z,Math.PI/2,0,802,802)}
 plane('end',0,0,-2799,0,0)
 for(let side of [-1,1])plane('bay',side*400,0,800,0,-side*Math.PI/2)
 let frame=0,last=0,target=0,z=0,offset=0
 function request(){if(!frame)frame=requestAnimationFrame(draw)}
 function draw(t){
  frame=0;const dt=Math.min(.033,(t-last)/1000);last=t
  let delta=(target-z)*(reduced?1:1-Math.exp(-dt*11))
  z+=delta;camera.position.z=offset-z;update(Math.round(z/800))
  let active=Math.abs(target-z)>.1
  for(const o of moving){
   if(reduced)break
   o.v+=(-9.81/o.length*Math.sin(o.a)-2.8*o.v)*dt+delta*.00037
   o.a+=dt*o.v;o.el.style.transform='rotate('+o.a+'rad)'
   active ||= Math.abs(o.v)+Math.abs(o.a)>.002
  }
  renderer.render(scene,camera);if(active)request()
 }
 function scroll(){target=Math.min(2400,Math.max(0,2400*scrollY/(document.documentElement.scrollHeight-innerHeight)));request()}
 function resize(){
  const w=view.clientWidth,h=view.clientHeight;renderer.setSize(w,h);camera.aspect=w/h;camera.fov=Math.max(60,Math.min(102,82/camera.aspect));offset=400/(Math.tan(camera.fov*Math.PI/360)*camera.aspect)+320;camera.updateProjectionMatrix();scroll()
 }
 resize();addEventListener('scroll',scroll,{passive:true});addEventListener('resize',resize)
 return ()=>{removeEventListener('scroll',scroll);removeEventListener('resize',resize);cancelAnimationFrame(frame)}
}
