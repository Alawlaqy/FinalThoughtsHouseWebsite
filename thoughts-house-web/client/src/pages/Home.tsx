import {useState,useEffect} from 'react'
import {ArrowRight,ArrowLeft,ArrowUpRight,ArrowUpLeft,Globe,Menu,X,ChevronDown,ArrowDown,Plus,Minus,HardDrive,BrickWall,Network,ShieldCheck} from 'lucide-react'
import {useLanguage} from '@/contexts/LanguageContext'
import {SERVICES,SERVICE_SLUGS} from '@/content/services'
import {PROJECTS} from '@/content/projects'
import {partners} from '@/components/PartnersSection'
import ContactSection from '@/components/ContactSection'
import Footer from '@/components/Footer'
import FaqSection from '@/components/FaqSection'
import WhatsAppWidget from '@/components/WhatsAppWidget'
import Chatbot from '@/components/Chatbot'
import './concept.css'

const paths=['services/nas-storage/','services/firewall-installation/','brands/cisco/','services/cybersecurity/','services/cloud-backup/','services/it-support-amc/']
const logoNames=['Cisco','Dell','Palo Alto Networks','Sophos','HP','Veritas']
const studies=PROJECTS.filter(p=>p.study).sort((p,q)=>Number(q.brand==='qnap')-Number(p.brand==='qnap'))
export default function Home(){
const {lang,altHref,homeHref:h,dir}=useLanguage(), ar=lang==='ar'
const t=(a:string,e:string)=>ar?a:e, Next=ar?ArrowLeft:ArrowRight, Out=ar?ArrowUpLeft:ArrowUpRight
const [menu,toggle]=useState(false),[mega,expand]=useState(false),[study,pick]=useState(0),[solution,show]=useState(0)
useEffect(()=>{const exit=(e:KeyboardEvent)=>{if(e.key==='Escape'){toggle(false);expand(false)}};window.addEventListener('keydown',exit);return()=>window.removeEventListener('keydown',exit)},[])
const labels=ar?['حلول التخزين','جدران الحماية','شبكات سيسكو','الأمن السيبراني','النسخ السحابي','الدعم الفني']:['NAS storage','Firewalls','Cisco networking','Cybersecurity','Cloud backup','IT support']
const details=ar?['خطّط للسعة المطلوبة واختر وحدات التخزين المناسبة لبياناتك.','قارن بين Fortinet وSophos وحدّد متطلبات الفروع.','احسب عدد المنافذ والطاقة اللازمة لتجهيز شبكة مؤسستك.','حدّد احتياجات حماية الأجهزة والبريد الإلكتروني.','ضع خطة للنسخ والاستعادة تحمي استمرارية عملك.','اختر عقد الصيانة المناسب لمواقعك وأجهزتك.']:['Size a storage system for your data and future growth.','Compare Fortinet and Sophos for your sites.','Plan switch ports and power for your network.','Scope protection for endpoints and email.','Plan backup and recovery for critical workloads.','Choose maintenance coverage for your sites and devices.']
const current=studies[study], p=current.content[lang]
const nav=[[t('مشاريعنا','Projects'),'projects/'],[t('العلامات التجارية','Brands'),'brands/'],[t('المعرفة','Insights'),'insights/'],[t('من نحن','About'),'about/']]
const tools=ar?['احسب سعة التخزين','حدّد متطلبات الحماية','خطّط لشبكة سيسكو','خطّط لحماية الأجهزة']:['Size your storage','Plan a firewall','Plan Cisco ports','Scope endpoint security']
const quote=t('اطلب عرض سعر','Get a quote')
const close=()=>{expand(false);toggle(false)}
return <div dir={dir} className="th sa enterprise" id="home">
<header className="mast"><div className="wrap flex items-center">
<a href={h} className="mark" ><img src="/images/logo-96.webp" alt={t('بيت الأفكار','Thoughts House')} width="52" height="52"/><span>{t('بيت الأفكار','Thoughts House')}<small>{t('THOUGHTS HOUSE','بيت الأفكار')}</small></span></a>
<nav className={menu?'opened':''} aria-label={t('الرئيسية','Main')}>
<button onClick={()=>expand(!mega)} aria-expanded={mega}>{t('الحلول','Solutions')} <ChevronDown size={15}/></button>
{nav.map(([name,path])=><a key={path} href={h+path}>{name}</a>)}
<a className="mobQuote" href="#contact" onClick={close}>{quote}</a>{mega&&<div className="mega">{SERVICE_SLUGS.map(k=><a key={k} href={h+'services/'+k+'/'}>{SERVICES[k].content[lang].name}<Out size={16}/></a>)}</div>}
</nav>
<a className="locale" href={altHref}><Globe size={17}/>{ar?'EN':'عربي'}</a>
<a className="action topquote" href="#contact" onClick={close}>{quote}<Out size={17}/></a>
<button className="hamb" aria-label={t('القائمة','Menu')} aria-expanded={menu} onClick={()=>{toggle(!menu);expand(false)}}>{menu?<X/>:<Menu/>}</button>
</div></header>
<main onClick={close}>
<section className="business">
<img src="/images/enterprise-ksa.webp" fetchPriority="high" alt="" className="portraitKsa"/>
<svg className="frequency" viewBox="0 0 1440 240" preserveAspectRatio="none" aria-hidden="true" fill="none">
<defs><linearGradient id="thread"><stop stopColor="#14a8fd" stopOpacity="0"/><stop offset=".5" stopColor="#188be3" stopOpacity=".32"/><stop offset="1" stopColor="#41baff" stopOpacity=".67"/></linearGradient></defs>
{[0,1,2].map(i=><path key={i} d={'M120 235 Q560 '+(192-i*48)+' 876 '+(202-i*14)+' T1500 '+(56-i*26)} stroke="url(#thread)" strokeWidth="1.3"/>)}
</svg>
<div className="wrap">
<div className="headline">
<div className="brandLabel">{t('بيت الأفكار لتقنية المعلومات','THOUGHTS HOUSE  /  SAUDI ARABIA')}</div>
<h1>{t('نربط فروعك.','Connected teams.')}<span>{t('ونحمي بياناتك.','Protected data.')}</span></h1>
<p>{t('من مقرّنا في الدمام، نصمّم وننفّذ حلول الشبكات والتخزين والأمن السيبراني للشركات في أنحاء المملكة.','Based in Dammam, we design and deploy networks, storage and cybersecurity for businesses across Saudi Arabia.')}</p>
<div className="buttons"><a className="action" href="#services">{t('استكشف حلولنا','Explore solutions')}<Next size={19}/></a><a className="caseLink" href="#projects">{t('تعرّف على مشاريعنا','See our work')}<Out size={17}/></a></div>
</div></div></section>
<div className="wrap plannerStrip">{[HardDrive,BrickWall,Network,ShieldCheck].map((Icon,i)=><a key={i} href={h+paths[i]+'#plan'}><Icon strokeWidth={1.65} size={31}/><span>{tools[i]}</span><Out size={17}/></a>)}</div>
<div id="partners" className="makers"><div className="wrap"><a href={h+'brands/'}>{t('علامات نورّدها','Brands we supply')}<Out size={15}/></a>{logoNames.map(n=><a aria-label={n} key={n} href={h+'brands/'+n.toLowerCase().replaceAll(' ','-')+'/'}><img width="110" height="45" src={partners.find(p=>p.name===n)?.logo} alt={n}/></a>)}</div></div>
<section className="wrap showroom" id="services">
<div className="signature">{t('حلول بيت الأفكار','OUR SOLUTIONS')}</div>
<div className="split"><h2>{t('حلول تقنية للشركات','Business IT solutions')}</h2><a href={h+'services/'}>{t('كل الخدمات','All services')} <Next size={19}/></a></div>
<div className="chooser"><div className="choiceList">{labels.slice(0,4).map((name,i)=><div className="solutionChoice" key={name}>
<button aria-expanded={solution===i} aria-controls={'info'+i} onClick={()=>show(i)}><small>0{i+1}</small>{name}{solution===i?<Minus/>:<Plus/>}</button>
<div id={'info'+i} hidden={solution!==i}><p>{details[i]}</p><a href={h+paths[i]}>{t('تفاصيل الحل','View solution')}<Next size={17}/></a></div></div>)}</div>
<div className="product" key={solution}><div style={{backgroundPosition:(solution%2?'100%':'0%')+' '+(solution>1?'100%':'0%')}}/></div></div>
<div className="extras">{[4,5].map(i=><a key={i} href={h+paths[i]}>{labels[i]}<Out size={16}/></a>)}<a href={h+'tests/'}>{t('قيّم جاهزية منشأتك','Assess your IT readiness')}<Out size={16}/></a></div>
</section>
<section className="stories" id="projects">
<div className="wrap">
<div className="chapters"><div className="signature">{t('قصص من الميدان','FIELD NOTES')}</div><h2>{t('مشاريعنا في المملكة','Projects in Saudi Arabia')}</h2>
{studies.map((pr,i)=><button key={i} aria-pressed={study===i} onClick={()=>pick(i)}><small>0{i+1}</small><b dir="ltr">{pr.brand==='qnap'?'QNAP':pr.brand==='microsoft'?'Microsoft 365':pr.brand==='sophos'?'Sophos EDR':'Dell'}</b>{study===i?<Minus size={18}/>:<Plus size={18}/>}</button>)}</div>
<article aria-live="polite" key={study}><small>{p.type}</small><h3>{p.title}</h3><p>{p.text}</p><a href={h+'insights/'+current.study+'/'}>{t('اقرأ دراسة الحالة','Read the case study')}<Next size={19}/></a></article>
</div></section>
<div className="tailTH"><FaqSection/><ContactSection/></div>
</main><Footer/><WhatsAppWidget/><Chatbot/>
</div>}


