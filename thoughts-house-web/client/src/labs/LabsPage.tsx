import {desk,isDesk,type DeskId} from "./desk"
import Planning from "./Planning"
import deskStyle from "./desk.css?inline"
import WhatsAppWidget from "@/components/WhatsAppWidget"
import { useState } from "react";
import {ArrowLeft,ArrowRight,Download,HardDrive,Layers,Camera,Network,Zap,ShieldCheck,Scale,Database,RotateCcw,ArrowUpRight} from "lucide-react";
import {useLanguage} from "@/contexts/LanguageContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ContactSection from "@/components/ContactSection";
import {LABS,labPath,type LabId} from "@/seo";
import {trackEvent} from "@/lib/leads";
import {storageTools} from "./labStorage";
import {networkTools} from "./labNet";
import {comparisons,sources} from "./labCompare";
import type {LabTool} from "./labTypes";
import css from "./labs.css?inline";

const tools=[...storageTools,...networkTools,...comparisons];
const icons=[HardDrive,Layers,Camera,Network,Zap,ShieldCheck,Scale,Database];
type Pair=[string,string];
function Workbench({tool}:{tool:LabTool}){
 const {lang}=useLanguage(), ar=lang==="ar", i=ar?1:0;
 const tr=(en:string,a:string)=>ar?a:en;
 const defaults=()=>Object.fromEntries(tool.fields.map(f=>[f.key,String(f.initial)])) as Record<string,string>;
 const [fields,set]=useState(defaults);
 const [busy,loading]=useState(false), [error,reportError]=useState(false);
 const values=Object.fromEntries(Object.entries(fields).map(([k,v])=>[k,Number(v)]));
 const invalid=tool.fields.find(f=>{
  const n=values[f.key];
  return !fields[f.key]?.trim()||!Number.isFinite(n)||n<(f.min??0)||n>(f.max??Infinity)||Math.abs(n/(f.step??1)-Math.round(n/(f.step??1)))>1e-6;
 });
 const result=invalid?null:tool.calc(values,ar);
 const inputs:Pair[]=tool.fields.map(f=>[f.label[i],f.options?.[values[f.key]]?.[i]??(fields[f.key]+" "+(f.unit??"")).trim()]);
 const title=LABS[tool.id][i], Arrow=ar?ArrowLeft:ArrowRight;
 const compared=tool.id.includes("-vs-");
 const event={topic:tool.id,mode:"lab",origin:"labs",language:lang};
 const ready=!!result&&!result.error&&!!result.metrics.length;
 function request(){
   if(!ready||!result)return;
   const message=[tr("Please quote for the following requirements","أرغب في عرض سعر للمتطلبات التالية"),title,
    ...[...inputs,...result.metrics].map(([label,value])=>label+" · "+value),result.note].join("\n");
   window.dispatchEvent(new CustomEvent("quote-ready",{detail:{...event,message,service:tool.service}}));
   trackEvent("quote_prepared",event);
 }
 async function download(){
   if(!ready||!result||busy)return;
   loading(true);reportError(false);
   try{
     const {downloadReport}=await import("./labPdf");
     await downloadReport({ar,title,inputs,metrics:result.metrics,note:result.note});
     trackEvent("lab_pdf_download",event);
   }catch{reportError(true)}finally{loading(false)}
 }
 return <div className="lab-work">
   <div className="lab-pane">
     <div className="lab-row"><h2>{compared?tr("Comparison criteria","معايير المقارنة"):tr("Your requirements","متطلباتك")}</h2>
     <button className="lab-reset" onClick={()=>{set(defaults());reportError(false)}}><RotateCcw size={15}/>{tr("Reset","إعادة ضبط")}</button></div>
     <p className="lab-tip">{tr("Edit the sample values to update the report instantly.","عدّل القيم الافتراضية لتحديث التقرير مباشرة.")}</p>
     <div className="lab-fields">{tool.fields.map(f=><label key={f.key}>{f.label[i]}
       <span>{f.options?<select value={fields[f.key]} onChange={e=>set({...fields,[f.key]:e.target.value})}>{f.options.map((o,j)=><option key={j} value={j}>{o[i]}</option>)}</select>
         :<input type="number" dir="ltr" inputMode={f.step&&f.step<1?"decimal":"numeric"} min={f.min} max={f.max} step={f.step??1} value={fields[f.key]} aria-invalid={invalid?.key===f.key} onChange={e=>set({...fields,[f.key]:e.target.value})}/>}
         {f.unit&&<b dir="ltr">{f.unit}</b>}</span></label>)}</div>
     <div className="lab-tip">{tr("Calculations stay in this browser. Review the brief before sending.","تتم الحسابات داخل متصفحك. راجع الملخص قبل إرسال الطلب.")}</div>
   </div>
   <div className="lab-result">
     <div className="lab-kicker"><i/>{compared?tr("Side by side","المقارنة"):tr("Planning estimate","تقدير أولي")}</div>
     <div aria-live="polite" aria-atomic="true">
     {ready&&result?<><dl className={compared?"lab-vs":""}>{result.metrics.map(([k,v])=><div key={k}><dt>{k}</dt><dd dir="auto">{v}</dd></div>)}</dl>
     <p className="lab-note">{result.note}</p></>:<p role="alert" className="lab-alert">{invalid?invalid.label[i]+" · "+tr("Enter a value between ","أدخل قيمة بين ")+invalid.min+" – "+invalid.max+tr(" in steps of "," بخطوة ")+invalid.step:result?.error}</p>}
     </div>
     <div className="lab-actions">
       <button disabled={!ready} onClick={request}>{tr("Review quote request","مراجعة طلب عرض السعر")}<Arrow size={17}/></button>
       <button disabled={!ready||busy} onClick={download}><Download size={17}/>{busy?tr("Preparing…","جارٍ التجهيز…"):tr("Download PDF","تحميل PDF")}</button>
     </div>
     {error&&<p role="alert">{tr("Download failed. Please retry.","تعذّر تحميل التقرير. أعد المحاولة.")}</p>}
     {compared&&result&&<div className="lab-sources">{tr("Manufacturer references","مراجع الشركات")}{result.metrics.map(([k])=><a key={k} href={sources[k as keyof typeof sources]} target="_blank" rel="noopener noreferrer">{k}<ArrowUpRight size={13}/></a>)}</div>}
   </div>
 </div>
}

export default function LabsPage({slug}:{slug:LabId}){
 const {lang,homeHref}=useLanguage(),ar=lang==="ar",i=ar?1:0;
 const tr=(en:string,a:string)=>ar?a:en, Arrow=ar?ArrowLeft:ArrowRight;
 const tool=tools.find(t=>t.id===slug);
 return <div><style>{css+deskStyle}</style><Navbar/>
 <main><div className="th-labs">
   <header className="lab-header">
     <a className="lab-kicker" href={slug?labPath("",lang):homeHref}><i/>TH LABS <span>/</span> {slug?tr("All tools","كل الأدوات"):tr("Thoughts House","بيت الأفكار")}</a>
     <h1>{isDesk(slug)?desk[slug][i]:tool?LABS[slug][i]:tr("Plan your IT infrastructure","خطّط لبنيتك التقنية")}</h1>
     <p>{isDesk(slug)?desk[slug][i+2]:tool?tool.intro[i]:tr("Size your storage, plan your network or compare two solutions. Save your results as a PDF or send a brief to our team.","احسب سعة التخزين، وخطّط للشبكة، وقارن الحلول. حمّل النتائج في تقرير PDF أو حوّلها إلى طلب عرض سعر.")}</p>
   </header>
   {!slug&&<><h2>{tr("Start with your project","ابدأ من احتياجك")}</h2><div className="desk-nav">{(Object.keys(desk) as DeskId[]).map((key,j)=><a key={key} href={labPath(key,lang)}><b dir="ltr">0{j+1} / TH LABS ↗</b><strong>{desk[key][i]}</strong><span>{desk[key][i+2]}</span></a>)}</div></>}
   {isDesk(slug)&&<Planning id={slug}/>}
   {tool&&<Workbench key={slug} tool={tool}/>}
   {slug?<nav className="lab-more" aria-label={tr("Other tools","أدوات أخرى")}>{(Object.keys(LABS) as LabId[]).filter(k=>k&&k!==slug).map(k=><a key={k} href={labPath(k,lang)}>{LABS[k][i]}</a>)}</nav>:
   [tools.slice(0,6),comparisons].map((items,group)=><section className="lab-group" key={group}>
     <h2>{group?tr("Compare solutions","مقارنة الحلول"):tr("Planning calculators","حاسبات التخطيط")}</h2>
     <div className="lab-cards">{items.map(t=>{
       const n=tools.indexOf(t),Icon=icons[n];
       return <a key={t.id} href={labPath(t.id,lang)}>
         <div className="lab-row"><span className="lab-symbol"><Icon size={23}/></span><Arrow size={19}/></div>
         <h3>{LABS[t.id][i]}</h3><p>{t.intro[i]}</p>
       </a>
     })}</div>
   </section>)}
 </div>
 <ContactSection/></main><Footer/><WhatsAppWidget/></div>
}
