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
const [menu,toggle]=useState(false),[mega,expand]=useState(false),[study,pick]=useState(0)
useEffect(()=>{const exit=(e:KeyboardEvent)=>{if(e.key==='Escape'){toggle(false);expand(false)}};window.addEventListener('keydown',exit);return()=>window.removeEventListener('keydown',exit)},[])
const labels=ar?['حلول التخزين','جدران الحماية','شبكات سيسكو','الأمن السيبراني','النسخ السحابي','الدعم الفني']:['NAS storage','Firewalls','Cisco networking','Cybersecurity','Cloud backup','IT support']
const details=ar?['خطّط للسعة المطلوبة واختر وحدات التخزين المناسبة لبياناتك.','قارن بين Fortinet وSophos وحدّد متطلبات الفروع.','احسب عدد المنافذ والطاقة اللازمة لتجهيز شبكة مؤسستك.','حدّد احتياجات حماية الأجهزة والبريد الإلكتروني.','ضع خطة للنسخ والاستعادة تحمي استمرارية عملك.','اختر عقد الصيانة المناسب لمواقعك وأجهزتك.']:['Size a storage system for your data and future growth.','Compare Fortinet and Sophos for your sites.','Plan switch ports and power for your network.','Scope protection for endpoints and email.','Plan backup and recovery for critical workloads.','Choose maintenance coverage for your sites and devices.']
const current=studies[study], p=current.content[lang]
const nav=[[t('مشاريعنا','Projects'),'projects/'],[t('العلامات التجارية','Brands'),'brands/'],[t('المعرفة','Insights'),'insights/'],[t('من نحن','About'),'about/']]
const quote=t('اطلب عرض سعر','Get a quote')
const close=()=>{expand(false);toggle(false)}
return <div dir={dir} className="th sa identity" id="home">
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
<section className="signalHouse"><div className="wrap lead">
<div className="story">
<div className="signature"><Motif/>{t('شركة سعودية لتقنية المعلومات','SAUDI IT SOLUTIONS')}</div>
<h1>{t('بيت الأفكار','Thoughts House')}<em>{t('نبني ونحمي شبكتك.','We build and protect your network.')}</em></h1>
<p>{t('من الدمام إلى مختلف أنحاء المملكة، نصمّم شبكات الشركات ونورّد حلول التخزين وجدران الحماية ونقدّم الدعم الفني.','From Dammam, we design business networks, supply storage and firewalls, and provide IT support across Saudi Arabia.')}</p>
<div className="buttons"><a className="action" href="#services">{t('استكشف الحلول','Explore solutions')}<ArrowDown size={18}/></a><a className="caseLink" href="#projects">{t('شاهد مشاريعنا','View our work')}<Out size={18}/></a></div>
</div>
<div className="brandNet" dir="ltr">
<svg className="traces" viewBox="0 0 700 580" aria-hidden="true" fill="none">
<defs>
<linearGradient id="wire"><stop stopColor="#128ee2" stopOpacity="0"/><stop offset=".44" stopColor="#128ee2"/><stop offset="1" stopColor="#006cc5" stopOpacity=".28"/></linearGradient>
<pattern id="meshDots" patternUnits="userSpaceOnUse" width="16" height="16"><circle cx="4" cy="4" r="1" fill="#127ec4" opacity=".22"/></pattern>
</defs>
<circle cx="350" cy="290" r="284" stroke="#2686d2" strokeOpacity=".18" strokeDasharray="2 7"/>
<circle cx="350" cy="290" r="246" stroke="#2686d2" strokeOpacity=".17"/>
<circle cx="350" cy="290" r="211" stroke="white" strokeWidth="2"/>
{[0,1,2,3].map(i=><g key={i} transform={'translate('+(i%2?700:0)+' '+(i>1?580:0)+') scale('+(i%2?-1:1)+' '+(i>1?-1:1)+')'}>
<path d="M-40 66H120V180H-40Z" fill="url(#meshDots)"/>
{Array.from({length:7},(_,j)=><path key={j} transform={'translate(0 '+j*10+')'} stroke="url(#wire)" opacity=".65" d="M-90 100H103Q114 100 123 109L185 171Q194 180 204 180H275"/>)}
<path className="pulseLine" d="M-90 130H103Q114 130 123 139L185 201Q194 210 204 210H275" stroke="#027ac8" strokeWidth="2" strokeDasharray="36 365" style={{animationDelay:-i*1.1+'s'}}/>
<path d="M-70 268H108L139 237H187M-82 279H117L149 247H220" stroke="url(#wire)" opacity=".55"/>
<circle cx="108" cy="268" r="4" fill="#1299dc"/><circle cx="220" cy="247" r="3" fill="#1299dc"/>
<circle cx="264" cy="60" r="5" fill="#2898df" stroke="white" strokeWidth="2"/>
</g>)}
</svg>
<div className="roundel"><img src="/images/thoughts-house-logo.png" alt="Thoughts House" fetchPriority="high" width="440" height="461"/></div>
{[HardDrive,BrickWall,Network,ShieldCheck].map((Icon,i)=><a key={i} href={h+paths[i]} className={'port port'+i} aria-label={labels[i]} title={labels[i]}><Icon strokeWidth={1.6}/><span dir={dir}>{labels[i]}</span></a>)}
</div></div></section>
<div id="partners" className="makers"><div className="wrap"><a href={h+'brands/'}>{t('علامات نورّدها','Brands we supply')}<Out size={15}/></a>{logoNames.map(n=><a aria-label={n} key={n} href={h+'brands/'+n.toLowerCase().replaceAll(' ','-')+'/'}><img width="110" height="45" src={partners.find(p=>p.name===n)?.logo} alt={n}/></a>)}</div></div>
<section className="wrap showroom" id="services">
<div className="signature">{t('حلول بيت الأفكار','OUR SOLUTIONS')}</div>
<div className="split"><h2>{t('من الشبكة إلى حماية البيانات','From connectivity to data protection')}</h2><a href={h+'services/'}>{t('كل الخدمات','All services')} <Next size={19}/></a></div>
<div className="catalog">{labels.slice(0,4).map((l,i)=><a key={l} href={h+paths[i]}>
<div className="product"><div style={{backgroundPosition:(i%2?'100%':'0%')+' '+(i>1?'100%':'0%')}}/></div>
<h3>{l}<Out size={19}/></h3><p>{details[i]}</p></a>)}</div>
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


function Motif(){return <svg width="54" height="20" viewBox="0 0 54 20" fill="none" aria-hidden="true"><path fill="currentColor" d="M0 10L7 3v14zm54 0-7-7v14zM9 3l7 7-7 7zm36 0-7 7 7 7zM27 5l5 5-5 5-5-5z"/><path d="M17 10 27 1l10 9-10 9Z" stroke="currentColor" strokeWidth="1.5"/></svg>}
