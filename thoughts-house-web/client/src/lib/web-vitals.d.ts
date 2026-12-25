type Listener = (metric: {name:string;value:number;rating:string})=>void
export function onLCP(callback:Listener):void
export function onCLS(callback:Listener):void
export function onINP(callback:Listener):void
