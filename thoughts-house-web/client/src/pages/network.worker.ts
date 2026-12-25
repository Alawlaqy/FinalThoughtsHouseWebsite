import {painter,type Scene} from './networkPaint'
const surface=new OffscreenCanvas(1,1)
const paint=painter(surface)
self.onmessage=({data}:MessageEvent<Scene>)=>{
 const start=performance.now()
 paint(data)
 const image=surface.transferToImageBitmap()
 self.postMessage({image,cost:performance.now()-start},{transfer:[image]})
}