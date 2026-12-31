import {useState,useEffect,useRef} from "react"
import {useLanguage} from "@/contexts/LanguageContext"
import {trackEvent,whatsappUrl,trackLead} from "@/lib/leads"
import {desk,type DeskId} from "./desk"
import {topics,classify} from "./advisor"
import type {ServiceSlug} from "@/content/services"
import {ArrowUpRight,FileDown,Plus,Trash2} from "lucide-react"
const replacements:Record<string,string>={
 "WS-C2960X-24PD-L":"C9200L-24P-4X","WS-C2960X-24PS-L":"C9200L-24P-4G",
 "WS-C2960X-24TD-L":"C9200L-24T-4X","WS-C2960X-24TS-L":"C9200L-24T-4G",
 "WS-C2960X-48FPS-L":"C9200L-48P-4G","WS-C2960X-48TD-L":"C9200L-48T-4X"
}
type Item={sku:string;qty:string}
const blank=()=>({sku:"",qty:"1"})
const num=(n:string)=>/^[1-9]\d{0,3}$/.test(n)
export default function Planning({id}:{id:DeskId}){
 const {lang,homeHref:h}=useLanguage(),ar=lang==="ar",t=(a:string,e:string)=>ar?a:e
 const [items,set]=useState<Item[]>([blank()]),[busy,wait]=useState(false),[notice,notify]=useState("")
 const [scope,scopeSet]=useState(0),[when,time]=useState(0),[alternatives,allow]=useState(false)
 const [count,sites]=useState("3"),[people,size]=useState("25"),[app,use]=useState(0),[ha,backup]=useState(true),[managed,manage]=useState(true),[sla,carrier]=useState(false)
 const [part,model]=useState(""),[query,ask]=useState(""),[question,remember]=useState(""),[chosen,choose]=useState<number[]>([]),[answers,answer]=useState<Record<number,string>>({})
 const [preview,show]=useState("")
 const event={topic:id,mode:"lab",origin:"labs",language:lang}
 const pick=(label:string,opts:string[],value:number,fn:(n:number)=>void)=><label>{label}<select value={value} onChange={e=>fn(+e.target.value)}>{opts.map((o,i)=><option key={i} value={i}>{o}</option>)}</select></label>
 const check=(label:string,value:boolean,fn:(v:boolean)=>void)=><label className="desk-check"><input type="checkbox" checked={value} onChange={e=>fn(e.target.checked)}/>{label}</label>
 const lastLookup=useRef("")
 const lookup=id==="upgrade"?part.trim().toUpperCase():""
 function recordLookup(){
  if(lookup.length<3||lookup===lastLookup.current)return
  lastLookup.current=lookup
  trackEvent("upgrade_lookup",{...event,lookup_result:replacements[lookup]?"matched":"unlisted"})
 }
 useEffect(()=>{
  if(!lookup){lastLookup.current="";return}
  const timer=window.setTimeout(recordLookup,replacements[lookup]?0:1200)
  return ()=>window.clearTimeout(timer)
 },[lookup,lang])
 let service:ServiceSlug="it-supply",panel,extra,ready=false,summary="",title=desk[id][ar?1:0]
 const labels=t("مراجعة فنية مطلوبة قبل الاعتماد","Subject to engineering review")
 let report: {inputs:[string,string][];metrics:[string,string][];note:string}|undefined
 if(id==="smart-rfq"){
  const modes=ar?["توريد","توريد وتركيب","تجديد تراخيص"]:["Supply","Supply and install","Licence renewal"]
  const dates=ar?["مرن","خلال أسبوع","خلال شهر","خلال ربع سنة"]:["Flexible","Within a week","Within a month","Within a quarter"]
  const update=(i:number,v:Partial<Item>)=>set(items.map((a,k)=>k===i?{...a,...v}:a))
  const valid=items.every(a=>a.sku.trim()&&num(a.qty))
  ready=valid&&!busy
  const merge=()=>{let m=new Map<string,Item>();for(const row of items){const k=row.sku.trim().toLowerCase();const q=Number(m.get(k)?.qty||0)+Number(row.qty);if(q>9999){notify(t("الكمية المجمعة تتجاوز 9999","Merged quantity exceeds 9999"));return}m.set(k,{sku:row.sku.trim(),qty:String(q)})}set([...m.values()])}
  const duplicate=valid&&new Set(items.map(x=>x.sku.trim().toLowerCase())).size<items.length
  const importFile=async(f:File)=>{wait(true);notify("");try{
   const list=await (await import("./importers/read.js")).readList(f)
   const next=[...items.filter(r=>r.sku.trim()),...list]
   if(next.length>30)throw Error()
   set(next);notify(t("بنود مستوردة","Imported rows")+" · "+list.length+" — "+t("طابقها مع الأصل واحذف أي صف غير مطلوب.","Verify against the original and remove unwanted rows."))
   trackEvent("rfq_import",{...event,rows:list.length})
  }catch{notify(t("تعذرت القراءة. استخدم عمود المنتج ثم الكمية، أو أدخلها يدويًا. الحد 30 بندًا.","Could not import. Use product then quantity columns or enter up to 30 rows manually."))}finally{wait(false)}}
  panel=<><h2>{t("قائمة المشتريات","Equipment list")}</h2>
   <label>{t("استيراد من جهازك","Import from device")}<input disabled={busy} type="file" accept=".xlsx,.csv,.pdf" onChange={e=>{let f=e.target.files?.[0];e.target.value="";if(f)void importFile(f)}}/></label>
   <p>{t("القراءة محلية. Excel أو CSV بعمودين، المنتج ثم الكمية. في PDF النصي ضع رمزًا وكمية في كل سطر. حتى 3 MB و8 صفحات. راجع البنود، فقد تتخطى القراءة صفوفًا. لا ترفق معلومات سرية.","Local processing. XLSX or CSV with item then quantity. For text PDFs use one part code and quantity per line. Up to 3 MB and 8 pages. Check for skipped rows. Omit confidential details.")}</p>
   {notice&&<p role="status">{notice}</p>}
   <fieldset disabled={busy} className="grid gap-3">{items.map((r,i)=><div className="desk-row" key={i}>
    <label>{t("المنتج أو الرمز","Product or SKU")} {i+1}<input dir="auto" maxLength={80} placeholder="C9200L-24T-4G" value={r.sku} onChange={e=>update(i,{sku:e.target.value})}/></label>
    <label>{t("الكمية","Qty")}<input min="1" max="9999" type="number" value={r.qty} onChange={e=>update(i,{qty:e.target.value})}/></label>
    <button type="button" className="alt" aria-label={t("حذف","Remove")+" "+(i+1)} onClick={()=>set(items.length===1?[blank()]:items.filter((_,j)=>j!==i))}><Trash2 size={16}/></button></div>)}
    <button type="button" disabled={items.length>=30} className="alt" onClick={()=>set([...items,blank()])}><Plus size={15}/>{t("إضافة بند","Add item")}</button></fieldset>
   {duplicate&&<button onClick={merge}>{t("دمج البنود المتكررة","Merge duplicate items")}</button>}
   {pick(t("النطاق","Scope"),modes,scope,scopeSet)}{pick(t("وقت الاحتياج","Timing"),dates,when,time)}
   {check(t("أقبل مراجعة بدائل متوافقة","Consider compatible alternatives"),alternatives,allow)}</>
  summary=valid?[modes[scope],dates[when],alternatives?t("البدائل مقبولة","Alternatives welcome"):t("حسب القائمة فقط","Listed items only"),...items.map(x=>x.sku.trim()+" × "+x.qty)].join("\n"):t("أضف منتجًا وكمية صحيحة من 1 إلى 9999 لكل بند.","Add a product with a whole quantity of 1–9999 per line.")
  const codes=items.map(item=>item.sku).join(" ")
  const checks=[
   /c9[23]|cisco|switch|سيسكو|سويتش/i.test(codes)&&!/(sfp|optic|وحدات الربط)/i.test(codes)&&t("لم تُذكر وحدات الربط. هل تحتاج SFP أو كابلات ربط؟","No optics listed. Do you need SFPs or uplink cables?"),
   /nas|qnap|synology|تخزين/i.test(codes)&&!/(hdd|ssd|أقراص)/i.test(codes)&&t("هل يتضمن جهاز التخزين الأقراص؟","Are the drives included with your storage system?"),
   /forti|sophos|firewall|حماية/i.test(codes)&&!/(license|subscription|ترخيص|اشتراك)/i.test(codes)&&t("حدّد مدة اشتراك الحماية المطلوبة.","Confirm your security subscription term.")
  ].filter(Boolean)
  extra=<>{checks.map(x=><b key={String(x)}>{x}</b>)}<p>{t("راجع التراخيص والملحقات والضمان مع المهندس. لا نؤكد التوفر تلقائيًا.","Check licences, accessories and warranty with us. Availability requires confirmation.")}</p></>
 }else if(id==="branch-designer"){
  service="managed-network-services"
  const apps=ar?["تطبيقات سحابية","نظام مركزي ERP","صوت وفيديو"]:["Cloud apps","Central ERP","Voice and video"]
  const yes=(v:boolean)=>v?t("نعم","Yes"):t("لا","No")
  ready=num(count)&&+count<=500&&num(people)
  const mode=sla?"MPLS / IP VPN":ha||+count>=4||app===2?"SD-WAN":"Site-to-site VPN"
  const note=sla?t("اطلب من المشغّل التزامًا بمستوى الخدمة وراجع التغطية والتشفير بشكل مستقل.","Check carrier SLA, coverage and encryption separately."):mode==="SD-WAN"?t("اختبر توجيه التطبيقات والتحويل بين المسارات عند توفر خط بديل.","Pilot application routing and failover where a second path is available."):t("ابدأ بنفق آمن لكل فرع وراجع السعة والجدار الناري في المقر.","Start with a secure tunnel for each site. Check head office firewall capacity.")
  panel=<><h2>{t("الفروع والتطبيقات","Sites & applications")}</h2>
   <label>{t("الفروع دون المقر (1–500)","Branches excluding HQ (1–500)")}<input type="number" value={count} min="1" max="500" onChange={e=>sites(e.target.value)}/></label>
   <label>{t("المستخدمون في كل فرع (1–9999)","Users per branch (1–9999)")}<input type="number" value={people} min="1" max="9999" onChange={e=>size(e.target.value)}/></label>
   {pick(t("التطبيق الأهم","Primary application"),apps,app,use)}
   {check(t("خط احتياطي لكل فرع","Backup link per branch"),ha,backup)}
   {check(t("شبكة خاصة من المشغّل باتفاقية خدمة","Private carrier network with SLA"),sla,carrier)}
   {check(t("إدارة الموجّهات ومراقبة الشبكة","Managed routers and monitoring"),managed,manage)}
   <p>{t("نقترح مراجعة SD-WAN عند وجود أربعة فروع فأكثر أو خط ثانٍ أو اتصالات مرئية. هذه نقطة بداية تخطيطية.","We suggest evaluating SD-WAN for four or more branches, dual links or real-time media. This is a planning assumption.")}</p></>
  report={inputs:[[t("الفروع","Branches"),count],[t("المستخدمون لكل فرع","Users per branch"),people],[t("التطبيق","Application"),apps[app]],[t("احتياطي","Redundancy"),yes(ha)],[t("إدارة ومراقبة","Managed"),yes(managed)],[t("شبكة مشغّل خاصة","Private WAN"),yes(sla)]],metrics:[[t("خيار للدراسة","Consider"),mode],[t("خطوط الفروع","Branch links"),String(+count*(ha?2:1))],[t("إجمالي مستخدمي الفروع","Branch users"),String(+count*+people)]],note}
  summary=ready?[...report.inputs,...report.metrics].map(r=>r.join(" · ")).join("\n")+"\n"+note:t("راجع عدد الفروع والمستخدمين.","Check branch and user counts.")
  const nodes=Math.min(5,Number(count))
  extra=ready&&<div className="desk-graph"><b>{t("المقر","HQ")} · {mode}</b><svg viewBox="0 0 320 86" aria-hidden="true">{Array.from({length:nodes},(_,k)=>{const x=320*(k+1)/(nodes+1);return <g key={k}><path d={"M160 10 Q160 42 "+x+" 72"}/>{ha&&<path opacity=".5" d={"M160 10 Q"+x+" 35 "+x+" 72"}/>}<circle cx={x} cy="72" r="6"/></g>})}<circle cx="160" cy="10" r="7"/></svg>{t("فروع موضحة","Branches shown")} {nodes} / {count}</div>
 }else if(id==="upgrade"){
  const sku=part.toUpperCase().trim(),replacement=replacements[sku]
  ready=!!sku
  panel=<><h2>{t("ما رقم القطعة؟","Which part number?")}</h2><label>{t("الموديل دون الرقم التسلسلي","Model only, no serial number")}<input maxLength={65} dir="ltr" value={part} onChange={e=>model(e.target.value)} placeholder="WS-C2960X-24TS-L"/></label>
  <p>{t("الطرازات الموثّقة في هذه النسخة","Models covered in this edition")}</p><div className="desk-flex">{Object.keys(replacements).map(x=><button className="alt" key={x} onClick={()=>model(x)}>{x}</button>)}</div>
  <a href="https://www.cisco.com/c/en/us/products/collateral/switches/catalyst-2960-x-series-switches/eos-eol-notice-c51-744432.html" target="_blank" rel="noopener noreferrer">Cisco · EOL notice 744432 ↗</a></>
  summary=!sku?t("اختر رمزًا للتحقق من مواعيد الدعم.","Select a model to check lifecycle dates."):sku+"\n"+(replacement?[t("انتهى البيع","End of sale")+" · 2022-10-31",t("آخر يوم دعم للمؤهلين","Last eligible support date")+" · 2027-10-31",t("بديل أساسي للدراسة","Base migration option")+" · "+replacement,t("تحقق من طاقة PoE والتراخيص ووحدات الربط والتكديس.","Verify PoE, licences, optics and stacking before ordering.")].join("\n"):t("الطراز خارج القائمة. اطلب تحققًا يدويًا دون افتراض انتهاء الدعم.","Not in the catalogue. Request a manual check. No lifecycle status inferred."))
 }else{
  const services:ServiceSlug[]=["network-infrastructure","nas-storage","cybersecurity","network-infrastructure","cloud-backup","it-supply","it-supply","wifi-installation"]
  service=services[chosen[0]]||"it-supply"
  const match=(s:string)=>{const ids=classify(s);remember(s.trim());choose(ids);answer({});trackEvent("advisor_started",{...event,count:ids.length})}
  const name=(i:number)=>topics[i][ar?1:2], questionFor=(i:number)=>topics[i][ar?4:5]
  panel=<><h2>{t("ما الذي تريد حله؟","What do you need to solve?")}</h2>
    <p>{t("مساعد محلي يصنّف الطلب ويطرح أسئلة من دليل خدماتنا. لا تدخل كلمات مرور أو بيانات حساسة.","Local text classifier with guided questions from our service catalogue. Omit credentials and sensitive information.")}</p>
    <label>{t("اكتب بطريقتك","Describe your project")}<textarea maxLength={500} value={query} onChange={e=>ask(e.target.value)} placeholder={t("لدينا 80 موظفًا ونحتاج تخزين ملفات وحماية","We need storage and security for 80 staff")}/></label>
    <button disabled={!query.trim()} onClick={()=>match(query)}>{t("حلّل احتياجي","Analyse my needs")}</button>
    {question&&!chosen.length&&<p role="status">{t("أحتاج تفاصيل أكثر. حدّد المجال أدناه.","Please select a topic below.")}</p>}
    <div className="desk-flex">{topics.map((o,i)=><button key={o[0]} className={chosen.includes(i)?"":"alt"} aria-pressed={chosen.includes(i)} onClick={()=>{remember(query.trim());choose(chosen.includes(i)?chosen.filter(n=>n!==i):[...chosen,i])}}>{name(i)}</button>)}</div>
    {chosen.map(i=><label key={i} className="desk-chat">{questionFor(i)}<input dir="auto" maxLength={120} value={answers[i]||""} placeholder={t("يمكن تركها للمراجعة","Optional, for review")} onChange={e=>answer({...answers,[i]:e.target.value})}/></label>)}</>
  ready=!!chosen.length&&question===query.trim()
  function advice(i:number){
   const phrase=((answers[i]||"")+" "+question).toLowerCase().replace(/[٠-٩]/g,x=>String("٠١٢٣٤٥٦٧٨٩".indexOf(x)))
   const n=Number(phrase.match(/(\d+(?:\.\d+)?)\s*(?:tb|تيرا)/i)?.[1])
   const offices=Number(phrase.match(/(\d+)\s*(?:فروع|فرع|sites|branches)/i)?.[1])
   const ports=Number(phrase.match(/(\d+)\s*(?:ports|منافذ|منفذ)/)?.[1])
   const guidance=topics[i][ar?6:7]
   if(i===1&&n>0&&n<100000)return guidance+" "+t("مثال عند نمو 20٪ سنويًا لثلاث سنوات وترك 20٪ فارغة، السعة المطلوبة قبل اللقطات والنسخ المستقلة","Example with 20% annual growth over three years and 20% free space, before snapshots and backups")+" ≈ "+(n*1.728/.8).toFixed(2)+" TB"
   if(i===0&&offices>0&&offices<=500)return guidance+" "+t("مع خط احتياطي لكل فرع، إجمالي خطوط الفروع","Branch circuits with one backup at each site")+" · "+offices*2
   if(i===3&&ports>0&&ports<10000)return guidance+" "+t("المنافذ بعد إضافة 20٪ للتوسع","Ports with 20% growth allowance")+" · "+Math.ceil(ports*1.2)
   return guidance
  }
  summary=ready?[question,...chosen.map(i=>name(i)+" · "+(answers[i]?.trim()||t("للمراجعة","To confirm"))+"\n"+advice(i))].filter(Boolean).join("\n\n"):t("حلّل النص أو حدّد المجالات لتخصيص ملخصك.","Analyse your text or select topics to tailor the brief.")
  extra=ready&&chosen.map(i=><a key={i} href={h+(i===4?"services/cloud-backup":i===7?"services/wifi-installation":"labs/"+topics[i][0])+"/"}>{name(i)} ↗</a>)
 }
 const message=title+"\n"+summary+"\n"+labels
 const wa=whatsappUrl(lang,message.replace(/[\uD800-\uDFFF]/gu,"�"))
 function request(){if(!ready)return;recordLookup();window.dispatchEvent(new CustomEvent("quote-ready",{detail:{...event,message,service}}));trackEvent("quote_prepared",event)}
 async function pdf(){if(!report||!ready)return;try{const {downloadReport}=await import("./labPdf");await downloadReport({ar,title,...report});trackEvent("lab_pdf_download",event)}catch{notify(t("أعد محاولة التنزيل","Try downloading again"))}}
 return <><div className="desk-grid"><div className="desk-card">{panel}</div>
 <section className="desk-output"><b>TH / {desk[id][0].replace("TH ","")}</b><h2>{t("ملخص للمراجعة","Review brief")}</h2>{id==="branch-designer"&&extra}<pre aria-live="polite">{summary}</pre>{id!=="branch-designer"&&extra}
 <small>{labels}</small>
 <button disabled={!ready} onClick={request}>{t("راجع الطلب في النموذج","Review in contact form")}<ArrowUpRight size={18}/></button>
 {ready&&wa.length<3900&&<button onClick={()=>show(message)}>{t("معاينة رسالة واتساب","Preview WhatsApp message")}</button>}
 {ready&&preview===message&&<><p>{message}</p><button onClick={()=>{if(location.hostname.endsWith(".vercel.app")){alert(t("معاينة فقط، لم ترسل الرسالة","Preview only. No message sent."));return}trackLead("whatsapp",undefined,event);window.open(wa,"_blank","noopener,noreferrer")}}>{t("فتح واتساب بالملخص","Open WhatsApp with brief")}</button></>}
 {ready&&wa.length>=3900&&<small>{t("القائمة طويلة لواتساب. استخدم النموذج.","Use the form for this long list.")}</small>}
 {report&&<><button disabled={!ready} onClick={pdf}><FileDown size={17}/>{t("تحميل PDF","Download PDF")}</button>{notice}</>}
 </section></div>
 {id==="branch-designer"&&<section className="desk-card mt-8"><h2>{t("إدارة شبكات الفروع في السعودية","Managed network services in Saudi Arabia")}</h2>
 <p>{t("لبضعة فروع بتطبيقات عادية، ابدأ بدراسة VPN عبر الإنترنت. عند تعدد الخطوط والحاجة لتوجيه التطبيقات قارن SD-WAN. إن احتجت شبكة خاصة بمستويات خدمة محددة، اطلب من مشغّل الاتصالات عرض MPLS أو IP VPN وتحقق من التشفير والتغطية.","For secure branch networking, compare internet VPN for simple sites, SD-WAN for application steering across links, and carrier IP VPN services or MPLS for private connectivity with agreed service levels.")}</p>
 <p>{t("لنطاق إدارة الموجّهات حدّد مسؤولية الإعداد والتحديثات والدعم. لمراقبة الشبكة اتفق على مؤشرات فقد الحزم وزمن الاستجابة، ومَن يستقبل التنبيهات وكيف يتم التصعيد.","When scoping managed router services, specify configuration ownership, updates and escalation. For network monitoring services, agree on latency, packet loss, alert recipients and support hours.")}</p>
 <a href={h+"services/managed-network-services/"}>{t("اطلب ربط الفروع وإدارة الشبكة","Request managed branch connectivity")} ↗</a>
 <a href={h+"insights/connect-branch-offices-vpn-sd-wan-mpls/"}>{t("اقرأ دليل ربط الفروع","Read the branch connectivity guide")} ↗</a>
 <a href={h+"services/network-infrastructure/"}>{t("خدمات الشبكات","Network infrastructure")} ↗</a></section>}
 </>
}
