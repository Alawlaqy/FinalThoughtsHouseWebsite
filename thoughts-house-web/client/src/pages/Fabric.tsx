import { useRef, useEffect, useState } from 'react'
import {Pause,Play} from 'lucide-react'
export default function Fabric({ar}:{ar:boolean}){
 const ref=useRef<HTMLCanvasElement>(null)
 const [stop,setStop]=useState(false)
 const time=useRef(.6)
 useEffect(()=>{
  const mq=matchMedia('(prefers-reduced-motion: reduce)')
  function prefs(){setStop(mq.matches)}
  prefs();mq.addEventListener('change',prefs)
  return ()=>mq.removeEventListener('change',prefs)
 },[])
 useEffect(()=>{
  const el=ref.current!,ctx=el.getContext('2d')
  if(!ctx)return
  const g=ctx, parent=el.parentElement!
  let w=1,h=1,frame=0,tick=0,active=true,tx=.5,px=.5,ty=0,py=0
  function paint(){
   const t=time.current,thin=w<740
   g.clearRect(0,0,w,h)
   const N=thin?84:156
   const L=thin?39:64
   const amp=thin?.66:1
   for(let fan=0;fan<3;fan++){
    const grad=g.createLinearGradient(0,0,w,0)
    const shades=[
     ['#0464d8','#29bcfa','#009def','#045eda'],
     ['#022c77','#006bd3','#11b2f0','#004bba'],
     ['#0084e0','#193fa3','#0371d4','#072d72']
    ][fan]
    shades.forEach((s,k)=>grad.addColorStop(k/3,s))
    const ys=new Float32Array(N+1),slopes=new Float32Array(N+1)
    for(let j=0;j<=N;j++){
     const u=j/N,r=u-.5
     const center=1-Math.exp(-Math.pow((u-px)*5,2))
     const surge=.032*Math.sin(t*1.12+u*10+fan*2)+.017*Math.sin(u*21-t*.77)+py*.11*(1-center)
     const hill=.35*Math.exp(-Math.pow((u-(.09+.045*Math.sin(t*.68)))*5,2))+.42*Math.exp(-Math.pow((u-(.9+.035*Math.cos(t*.73)))*5,2))
     ys[j]=h*(.68+fan*.084-amp*hill+surge+.060*Math.sin(u*12+t*.57+fan*2.4))
     slopes[j]=h*(.13+.11*Math.cos(u*9-t*.53+fan*1.7))
    }
    for(let i=0;i<=L;i++){
     const v=i/L
     g.strokeStyle=grad
     g.lineWidth=(i%11===0?1.22:.8)*(thin?.88:1)
     g.globalAlpha=(fan===0?.33:fan===1?.72:.56)*(.25+.75*Math.sin(v*Math.PI))
     g.beginPath()
     const knot=Math.sin(t*.7+fan*2+v*3.6)
     for(let j=0;j<=N;j++){
      const u=j/N
      const y=ys[j]+v*slopes[j]+h*(.09*Math.sin(u*9+v*3.1+fan*2.2-t*.72)+.04*knot+.05*v*v)
      if(j)g.lineTo(u*w,y);else g.moveTo(0,y)
     }
     g.stroke()
     if(i%9===2){
      g.globalAlpha=.96;g.strokeStyle=i%3?'#fff':'#5cdeff';g.lineWidth=1.45
      g.setLineDash([thin?13:30,w*1.4]);g.lineDashOffset=-(t*(.084+.002*i)+i*.317+fan*.21)%1.4*w
      g.stroke();g.setLineDash([])
     }
    }
    g.fillStyle=grad
    for(let j=0;j<N;j+=2){
     const u=j/N
     for(let i=0;i<9;i++){
      const f=(Math.sin(j*354.6+i*72+fan*808)+1)*.5
      g.globalAlpha=.18+.52*f
      const y=ys[j]-h*(f*.29+.04*Math.sin(t+u*13+i))+slopes[j]*i*.12
      g.beginPath();g.arc(u*w+Math.sin(i*8+j)*6,y,.4+f*(thin?.75:1.15),0,Math.PI*2);g.fill()
     }
    }
   }
   g.globalAlpha=1
  }
  function animate(now:number){
   if(!active||stop||document.hidden){frame=0;return}
   if(now-tick>=32){
    time.current+=Math.min(.05,(now-tick)*.001);tick=now
    px+=(tx-px)*.08;py+=(ty-py)*.08;paint()
   }
   frame=requestAnimationFrame(animate)
  }
  function start(){if(!frame&&!stop&&active&&!document.hidden)frame=requestAnimationFrame(animate)}
  function size(){
   const ratio=Math.min(2,devicePixelRatio||1);w=el.clientWidth;h=el.clientHeight
   el.width=w*ratio;el.height=h*ratio;g.setTransform(ratio,0,0,ratio,0,0);paint()
  }
  function move(e:PointerEvent){const b=parent.getBoundingClientRect();tx=(e.clientX-b.x)/b.width;ty=(e.clientY-b.y)/b.height-.6}
  function leave(){tx=.5;ty=0}
  const resize=new ResizeObserver(size),observe=new IntersectionObserver(es=>{active=es[0].isIntersecting;start()})
  resize.observe(el);observe.observe(el);parent.addEventListener('pointermove',move);parent.addEventListener('pointerleave',leave);document.addEventListener('visibilitychange',start)
  size();start()
  return ()=>{cancelAnimationFrame(frame);resize.disconnect();observe.disconnect();parent.removeEventListener('pointermove',move);parent.removeEventListener('pointerleave',leave);document.removeEventListener('visibilitychange',start)}
 },[stop])
 const title=stop?(ar?'تشغيل الحركة':'Play motion'):(ar?'إيقاف الحركة':'Pause motion')
 return <><canvas ref={ref} aria-hidden="true" className="threads"/><button className="freeze" aria-label={title} title={title} onClick={()=>setStop(s=>!s)}>{stop?<Play size={16}/>:<Pause size={16}/>}</button></>
}