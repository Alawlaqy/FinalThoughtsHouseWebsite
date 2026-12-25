import {useEffect,useRef,useState} from 'react'
import {Pause,Play} from 'lucide-react'

type Point={x:number,y:number,z:number}
const pi=Math.PI, tau=2*pi, {cos,sin,sqrt}=Math
function mesh(n:number){
 const nodes=Array.from({length:n},(_,i)=>{
  const y=1-(2*i+1)/n,r=sqrt(1-y*y),a=i*2.399963+.03*sin(i*13)
  return {x:r*cos(a),y,z:r*sin(a)}
 })
 const edges:number[][]=[]
 nodes.forEach((p,i)=>{
  for(let j=0;j<i;j++){
   const q=nodes[j]
   if((p.x-q.x)**2+(p.y-q.y)**2+(p.z-q.z)**2<18/n)edges.push([i,j])
  }
 })
 return {nodes,edges}
}
export default function Fabric({ar}:{ar:boolean}){
 const ref=useRef<HTMLCanvasElement>(null)
 const [stop,pause]=useState(false)
 const state=useRef({time:0,x:0,y:0,scroll:0})
 useEffect(()=>{
  const mq=matchMedia('(prefers-reduced-motion: reduce)')
  const sync=()=>pause(mq.matches)
  sync();mq.addEventListener('change',sync)
  return ()=>mq.removeEventListener('change',sync)
 },[])
 useEffect(()=>{
  const el=ref.current!,ctx=el.getContext('2d')
  if(!ctx)return
  const g=ctx,s=state.current, hero=el.parentElement!.querySelector<HTMLElement>('.kinetic')!
  let w=0,h=0,mobile=false,frame=0,last=0,tx=0,ty=0
  let net=mesh(innerWidth<761?200:420)
  const halo=document.createElement('canvas')
  halo.width=halo.height=64
  const c=halo.getContext('2d')!,light=c.createRadialGradient(32,32,0,32,32,32)
  light.addColorStop(0,'white');light.addColorStop(.14,'#dcfbff');light.addColorStop(.24,'#00bcff');light.addColorStop(1,'#0094ff00')
  c.fillStyle=light;c.fillRect(0,0,64,64)
  function draw(){
   const t=s.time,scroll=s.scroll,blend=Math.min(1,scroll/550)
   const side=ar?1:-1
   const X=w*(.5-(mobile?0:side*(.225-.32*blend))+s.x*.022)
   const Y=(mobile?461:82+hero.offsetHeight*.405)*(1-blend)+blend*h*.54+s.y*15
   const R=(mobile?Math.min(w*.295,122):Math.min(w*.158,hero.offsetHeight*.335))*(1+blend*.76)
   const yaw=t*.112+s.x*.57+scroll*.0019, tilt=-.32+s.y*.4+.14*sin(t*.35+scroll*.002)
   const a=cos(yaw),b=sin(yaw),d=cos(tilt),e=sin(tilt)
   function project({x,y,z}:Point){
    const u=x*a-z*b,v=x*b+z*a,depth=v*d+y*e,k=R*4/(4-depth)
    return {x:X+u*k,y:Y+(y*d-v*e)*k,z:depth}
   }
   function dot(x:number,y:number,r:number){g.beginPath();g.arc(x,y,r,0,tau);g.fill()}
   function glow(x:number,y:number,r:number){g.drawImage(halo,x-r,y-r,r*2,r*2)}
   g.clearRect(0,0,w,h)
   g.save();g.globalAlpha=1-blend*.56
   const wash=g.createRadialGradient(X,Y,0,X,Y,R*1.75)
   wash.addColorStop(0,'#86daff80');wash.addColorStop(.58,'#59bfff64');wash.addColorStop(1,'#a4dfff00')
   g.fillStyle=wash;dot(X,Y,R*1.75)
   // Fibre paths radiate from the same hub toward the four service controls.
   for(let i=0;i<42;i++){
    const u=i/41, end=w*(ar?u:1-u), drift=sin(u*5+t*.5+scroll*.003)*R*.21
    const y=mobile?634:82+hero.offsetHeight*.91
    const ey=y+drift+blend*(h*.77-y)
    g.beginPath();g.moveTo(X,Y)
    g.bezierCurveTo(X+side*R*(u-.6)*4,Y+R*1.65,end-side*R*.7,ey-R*.62,end+side*R*.7,ey+R*.87)
    g.lineWidth=.85;g.strokeStyle=i%4?'#168fe534':'#0274cc69';g.stroke()
   }
   const points=net.nodes.map(project)
   for(const front of [false,true]){
    if(front){
     const skin=g.createRadialGradient(X-R*.42,Y-R*.54,R*.04,X,Y,R*1.033)
     skin.addColorStop(0,'#faffffb8');skin.addColorStop(.57,'#73d5ff80');skin.addColorStop(.92,'#0878d4ad');skin.addColorStop(1,'#003975cc')
     g.fillStyle=skin;dot(X,Y,R*1.033)
    }
    g.lineWidth=front?.93:.55;g.strokeStyle=front?'#005591a6':'#298cd85e'
    g.beginPath()
    for(const [i,j] of net.edges){
     const p=points[i],q=points[j]
     if((p.z+q.z>0)!==front)continue
     g.moveTo(p.x,p.y);g.lineTo(q.x,q.y)
    }
    g.stroke()
    points.forEach((p,i)=>{
     if((p.z>0)!==front)return
     g.fillStyle=front?'#064779':'#41afff';dot(p.x,p.y,front?1.4+p.z:1)
     if(i%13===0&&front)glow(p.x,p.y,10+5*sin(t*2+i))
    })
    for(let j=0;j<5;j++){
     const axis=-.84+j*.42+.16*s.y+.12*sin(t*.25+j),k=1.16+j*.094
     const orbit=(u:number)=>{
      const x=k*cos(u),y=k*sin(u)*(.21+.09*cos(j+t*.23+s.x)),z=k*sin(u)*.94,f=R*5/(5-z)
      return [X+f*(x*cos(axis)-y*sin(axis)),Y+f*(x*sin(axis)+y*cos(axis))]
     }
     g.beginPath()
     for(let i=0;i<=84;i++){
      const [x,y]=orbit(pi*(i/84+(front?0:1)))
      if(i)g.lineTo(x,y);else g.moveTo(x,y)
     }
     g.strokeStyle=front?'#0076cfac':'#0b88d95c';g.lineWidth=front?1.28:.9;g.stroke()
     const u=(t*(.56+j*.097)+j*2.45+scroll*.004)%tau
     if((u<pi)===front){
      const [x,y]=orbit(u)
      g.fillStyle='#00539a';dot(x,y,5);glow(x,y,15)
      for(let i=1;i<20;i++){const [px,py]=orbit(u-i*.015);g.fillStyle='#00a9ff';dot(px,py,2-i*.096)}
     }
    }
   }
   g.restore()
  }
  function size(){
   w=el.clientWidth;h=el.clientHeight
   if(mobile!==(w<761)){mobile=w<761;net=mesh(mobile?200:420)}
   const ratio=Math.min(devicePixelRatio,mobile?1.5:1.6)
   el.width=w*ratio;el.height=h*ratio;g.setTransform(ratio,0,0,ratio,0,0);draw()
  }
  function loop(now:number){
   frame=requestAnimationFrame(loop)
   if(now-last<(mobile?32:22))return
   const dt=Math.min(.06,(now-last)/1000),ease=1-Math.exp(-dt*6)
   last=now;s.time+=dt;s.x+=(tx-s.x)*ease;s.y+=(ty-s.y)*ease;s.scroll+=(Math.max(scrollY,0)-s.scroll)*ease
   draw()
  }
  function move(ev:PointerEvent){if(ev.pointerType==='mouse'){tx=ev.clientX/w*2-1;ty=ev.clientY/h*2-1}}
  function reset(){tx=ty=0}
  size()
  if(!stop)frame=requestAnimationFrame(loop)
  window.addEventListener('resize',size);window.addEventListener('pointermove',move);document.addEventListener('pointerleave',reset)
  return ()=>{cancelAnimationFrame(frame);window.removeEventListener('resize',size);window.removeEventListener('pointermove',move);document.removeEventListener('pointerleave',reset)}
 },[ar,stop])
 return <><canvas ref={ref} className="threads" aria-hidden="true"/><button className="freeze" aria-label={stop?(ar?'تشغيل الحركة':'Play motion'):(ar?'إيقاف الحركة':'Pause motion')} onClick={()=>pause(!stop)}>{stop?<Play size={16}/>:<Pause size={16}/>}</button></>
}