import type {Scene} from './networkPaint'
import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";


export default function Fabric({ ar }: { ar: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const [stop, pause] = useState(false);
  const state = useRef({ time: 0, x: 0, y: 0, scroll: 0 });
  useEffect(() => {
    const mq = matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => pause(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);
  useEffect(() => {
const el=ref.current!
 const ctx=el.getContext("2d")
 if(!ctx)return
 const g=ctx,s=state.current,hero=el.parentElement!.querySelector<HTMLElement>(".kinetic, main #home")
 const reading=!!el.parentElement?.querySelector('main[data-guide],.th-labs')
 const weak=navigator.hardwareConcurrency<=4||((navigator as Navigator & {deviceMemory?:number}).deviceMemory??8)<=2
 let lite=weak,disposed=false,busy=false,started=false,slow=0,last=0,hover=0,tx=0,ty=0,presence=0
 let worker:Worker|undefined,paint:((a:Scene)=>void)|undefined
 let timer=0,raf=0,w=0,h=0,height=0,mobile=false,ratio=1
 function size(){
  w=el.clientWidth;h=el.clientHeight;mobile=w<761;height=hero?.offsetHeight||h
  ratio=Math.min(devicePixelRatio,lite?1:mobile?(reading?1.1:1.25):1.5)
 }
 function schedule(delay=0){
  if(disposed||!started||document.hidden||busy)return
  clearTimeout(timer);cancelAnimationFrame(raf)
  timer=window.setTimeout(()=>{raf=requestAnimationFrame(loop)},delay)
 }
 function done(cost:number){
  busy=false
  if(!lite&&cost>24&&++slow>=4){lite=true;size()}
  if(stop||disposed||document.hidden)return
  const moving=Math.abs(scrollY-s.scroll)>2||Math.abs(tx-s.x)>.04||Math.abs(ty-s.y)>.04
  const interval=lite?(moving?72:170):mobile?(moving?48:85):(moving?31:46)
  schedule(Math.max(0,interval-(performance.now()-last)-8))
 }
 function loop(now:number){
  if(document.hidden||busy||disposed)return
  const dt=Math.min(.2,(now-last)/1000),ease=1-Math.exp(-dt*9)
  last=now
  if(!stop){
   presence+=(hover-presence)*ease;s.time+=dt
   s.x+=(tx-s.x)*ease;s.y+=(ty-s.y)*ease
   s.scroll+=(Math.max(scrollY,0)-s.scroll)*ease
  }
  const scene={w,h,height,mobile,ar,inner:hero?.id==='home',presence,ratio,s,scrollY,lite}
  busy=true
  if(worker)worker.postMessage(scene)
  else if(paint){const start=performance.now();paint(scene);done(performance.now()-start)}
 }
 async function fallback(){
  worker?.terminate();worker=undefined;started=false;busy=false
  const {painter}=await import('./networkPaint')
  if(disposed)return
  lite=true;size();paint=painter(el);started=true;schedule()
 }
 function start(){
  if(disposed)return
  size()
  if(typeof OffscreenCanvas==='undefined'||!OffscreenCanvas.prototype.transferToImageBitmap||typeof Worker==='undefined'){void fallback();return}
  try{
   worker=new Worker(new URL('./network.worker.ts',import.meta.url),{type:'module'})
   worker.onerror=()=>void fallback()
   worker.onmessage=({data}:{data:{image:ImageBitmap;cost:number}})=>{
    const {image,cost}=data
    if(!disposed&&!document.hidden){
     if(el.width!==image.width||el.height!==image.height){el.width=image.width;el.height=image.height}
     g.clearRect(0,0,el.width,el.height);g.drawImage(image,0,0)
    }
    image.close();done(cost)
   }
   started=true;schedule()
  }catch{void fallback()}
 }
 function visible(){
  if(!started)return
 if(document.hidden){clearTimeout(timer);cancelAnimationFrame(raf)}
  else {size();schedule()}
 }
 function resize(){
  if(reading&&mobile&&el.clientWidth===w&&el.clientHeight===h)return
  size();schedule()
 }
 function move(e:PointerEvent){if(e.pointerType==='mouse'&&w&&h){hover=1;tx=e.clientX/w*2-1;ty=e.clientY/h*2-1}}
 function reset(){hover=tx=ty=0}
 // Give text and controls the first paint. Keep at most one frame in flight.
 raf=requestAnimationFrame(()=>{timer=window.setTimeout(start,60)})
 window.addEventListener('resize',resize)
 document.addEventListener('visibilitychange',visible)
 if(!stop){window.addEventListener('pointermove',move,{passive:true});document.addEventListener('pointerleave',reset)}
 return ()=>{disposed=true;worker?.terminate();clearTimeout(timer);cancelAnimationFrame(raf)
 window.removeEventListener('resize',resize);document.removeEventListener('visibilitychange',visible)
 window.removeEventListener('pointermove',move);document.removeEventListener('pointerleave',reset)}
  }, [ar, stop]);
  return (
    <>
      <canvas ref={ref} className="threads" aria-hidden="true" />
      <button
        className="freeze"
        aria-label={
          stop
            ? ar
              ? "تشغيل الحركة"
              : "Play motion"
            : ar
              ? "إيقاف الحركة"
              : "Pause motion"
        }
        onClick={() => pause(!stop)}
      >
        {stop ? <Play size={16} /> : <Pause size={16} />}
      </button>
    </>
  );
}
