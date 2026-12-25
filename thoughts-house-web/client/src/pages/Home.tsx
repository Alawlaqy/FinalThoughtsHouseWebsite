import {useState,useEffect} from 'react'
import {ArrowRight,ArrowLeft,ArrowUpRight,ArrowUpLeft,Globe,Menu,X,ChevronDown,ShieldCheck,Network,HardDrive,BrickWall,Cloud,Headphones,ChevronRight,ChevronLeft} from 'lucide-react'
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

const variant:string="hybrid"
const corporate=variant==='corp', future=variant==='future'
const media=['hero-1920','network-infrastructure-1280','firewall-installation-1280','cloud-backup-1280']
const list=['nas-storage','firewall-installation','network-infrastructure','cybersecurity','cloud-backup','it-support-amc'] as const
const glyphs=[HardDrive,BrickWall,Network,ShieldCheck,Cloud,Headphones]
const paths=['services/nas-storage/','services/firewall-installation/','brands/cisco/','services/cybersecurity/','services/cloud-backup/','services/it-support-amc/']
const logoNames=['Cisco','Dell','Palo Alto Networks','Sophos','HP','Veritas']
const studies=PROJECTS.filter(p=>p.study).sort((p,q)=>Number(q.brand==='qnap')-Number(p.brand==='qnap'))
export default function Home(){
const {lang,altHref,homeHref:h,dir}=useLanguage(), ar=lang==='ar'
const t=(a:string,e:string)=>ar?a:e, Next=ar?ArrowLeft:ArrowRight, Out=ar?ArrowUpLeft:ArrowUpRight
const [slide,set]=useState(0),[menu,toggle]=useState(false),[mega,expand]=useState(false),[study,pick]=useState(0)
useEffect(()=>{const exit=(e:KeyboardEvent)=>{if(e.key==='Escape'){toggle(false);expand(false)}};window.addEventListener('keydown',exit);return()=>window.removeEventListener('keydown',exit)},[])
const labels=ar?['حلول التخزين','جدران الحماية','شبكات سيسكو','الأمن السيبراني','النسخ السحابي','الدعم الفني']:['NAS storage','Firewalls','Cisco networking','Cybersecurity','Cloud backup','IT support']
const details=ar?['خطّط للسعة المطلوبة واختر وحدات التخزين المناسبة لبياناتك.','قارن بين Fortinet وSophos وحدّد متطلبات الفروع.','احسب عدد المنافذ والطاقة اللازمة لتجهيز شبكة مؤسستك.','حدّد احتياجات حماية الأجهزة والبريد الإلكتروني.','ضع خطة للنسخ والاستعادة تحمي استمرارية عملك.','اختر عقد الصيانة المناسب لمواقعك وأجهزتك.']:['Size a storage system for your data and future growth.','Compare Fortinet and Sophos for your sites.','Plan switch ports and power for your network.','Scope protection for endpoints and email.','Plan backup and recovery for critical workloads.','Choose maintenance coverage for your sites and devices.']
const slides=ar?[
['البنية التحتية','بنية تحتية أقوى.','أعمال أكثر أمانًا.','نصمّم ونورّد وننفّذ حلول الشبكات والتخزين والأمن السيبراني للشركات في المملكة العربية السعودية.','services/network-infrastructure/'],
['شبكات سيسكو','شبكة واحدة','تربط كل فروعك.','من سويتشات سيسكو إلى نقاط الوصول، نخطّط شبكتك حسب عدد المواقع والأجهزة وسرعة الاتصال.','brands/cisco/'],
['الحماية','حماية تبدأ','من بوابة شبكتك.','نجهّز جدران الحماية ونربط الفروع ونحمي أجهزة الموظفين والبريد الإلكتروني.','services/firewall-installation/'],
['التخزين','بياناتك تنمو.','وسعتك تتوسع.','نحسب احتياجك من التخزين الشبكي ونساعدك على اختيار أجهزة NAS وخطة النسخ الاحتياطي.','services/nas-storage/']]:
[['Infrastructure','Stronger systems.','Safer business.','We design, supply and deploy networks, storage and cybersecurity for businesses across Saudi Arabia.','services/network-infrastructure/'],
['Cisco networks','Every branch.','One network.','Plan Cisco switches, wireless access and connectivity around your sites and devices.','brands/cisco/'],
['Protection','Secure access.','Safer teams.','Protect your network edge, branch connections, endpoints and email.','services/firewall-installation/'],
['Storage','More data.','Room to grow.','Size your NAS storage and plan backup capacity for future workloads.','services/nas-storage/']]
const s=slides[slide], current=studies[study], p=current.content[lang]
const title=slide?s.slice(1,3):corporate?[t('شريكك التقني','Your IT partner'),t('في كل خطوة.','at every step.')]:future?[t('شبكتك وبياناتك','Your data.'),t('تحت حمايتك.','Your control.')]:s.slice(1,3)
const nav=[[t('مشاريعنا','Projects'),'projects/'],[t('العلامات التجارية','Brands'),'brands/'],[t('المعرفة','Insights'),'insights/'],[t('من نحن','About'),'about/']]
const quote=t('اطلب عرض سعر','Get a quote')
const close=()=>{expand(false);toggle(false)}
return <div dir={dir} className={'th '+variant} id="home">
<header className="mast"><div className="wrap flex items-center">
<a href={h} className="mark" dir="ltr"><img src="/images/logo-96.webp" alt={t('بيت الأفكار','Thoughts House')} width="52" height="52"/><span>Thoughts House<small>IT Company · Dammam</small></span></a>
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
<section className="stage">
{!future&&!corporate&&<div className="scene"><img key={slide} fetchPriority="high" alt="" src={'/images/'+media[slide]+'.webp'}/></div>}
<div className="wrap billboard">
<div className="message" aria-live="polite">
<div className="kicker">{future?t('بيت الأفكار  /  حلول تقنية المعلومات','THOUGHTS HOUSE  /  IT SOLUTIONS'):t('بيت الأفكار لتقنية المعلومات','THOUGHTS HOUSE  ·  SAUDI ARABIA')}</div>
<h1>{title[0]}<br/><em>{title[1]}</em></h1>
<p>{s[3]}</p>
<div className="buttons"><a className="action" href={slide?h+s[4]:'#services'}>{slide?t('تفاصيل الحل','View solution'):t('استكشف الحلول','Explore solutions')}<Next size={19}/></a>
<a className="action second" href={future?'#contact':h+'projects/'}>{future?quote:t('شاهد مشاريعنا','Our projects')}<Out size={17}/></a></div>
</div>
{corporate&&<div className="portrait"><img key={slide} alt="" src={'/images/'+media[[1,0,2,3][slide]]+'.webp'} fetchPriority="high"/><div className="photoBar"><a href={h+s[4]}>{s[0]} <Out size={19}/></a><div dir="ltr"><button aria-label={t('السابق','Previous')} onClick={()=>set((slide+3)%4)}><ChevronLeft/></button><span>0{slide+1} / 04</span><button aria-label={t('التالي','Next')} onClick={()=>set((slide+1)%4)}><ChevronRight/></button></div></div></div>}
{future&&<div className="machine"><Rig active={slide}/><div className="nodes">{slides.map((x,i)=><button key={i} onClick={()=>set(i)} aria-pressed={i===slide}>{x[0]}</button>)}</div></div>}
</div>
{!corporate&&!future&&<div className="wrap track">{slides.map((x,i)=><button key={i} aria-pressed={slide===i} onClick={()=>set(i)}><b>0{i+1}</b>{x[0]}</button>)}<button className="step" aria-label={t('التالي','Next')} onClick={()=>set((slide+1)%4)}><Next/></button></div>}
</section>
{corporate&&<div className="bar"><div className="wrap">{labels.slice(0,4).map((l,i)=>{const Icon=glyphs[i];return <a key={i} href={h+paths[i]}><Icon/>{l}<Out size={18}/></a>})}</div></div>}
<div id="partners" className="makers"><div className="wrap"><a href={h+'brands/'}>{t('علامات نورّدها','Brands we supply')}<Out size={15}/></a>{logoNames.map(n=><a aria-label={n} key={n} href={h+'brands/'+n.toLowerCase().replaceAll(' ','-')+'/'}><img width="110" height="45" src={partners.find(p=>p.name===n)?.logo} alt={n}/></a>)}</div></div>
<section className="wrap blockTH" id="services">
<div className="kicker">{t('حلولنا','Expertise')}</div>
<div className="rowTH"><h2>{t('ماذا تحتاج منشأتك؟','What does your business need?')}</h2><a href={h+'services/'}>{t('جميع الخدمات','All services')}<Next size={18}/></a></div>
<div className="matrix">{list.map((key,i)=>{const Icon=glyphs[i];return <a key={key} href={h+paths[i]}>{!future&&<img loading="lazy" alt="" src={SERVICES[key].image.replace('1280','720')}/>}<Icon strokeWidth={1.45} size={32}/><h3>{labels[i]}</h3><p>{details[i]}</p><Out size={21}/></a>})}</div>
</section>
<section className="proof" id="projects"><div className="wrap">
<div><div className="kicker">{t('من مشاريعنا','Selected projects')}</div>
<div className="switches">{studies.map((pr,i)=><button key={i} aria-pressed={i===study} onClick={()=>pick(i)}>{pr.brand||'IT'}</button>)}</div></div>
<article aria-live="polite"><h2>{p.title}</h2><p>{p.text}</p><a href={h+'insights/'+current.study+'/'}>{t('اقرأ دراسة الحالة','Read the case study')} <Next size={18}/></a></article>
</div></section>
<div className="tailTH"><FaqSection/><ContactSection/></div>
</main><Footer/><WhatsAppWidget/><Chatbot/>
</div>}

function Rig({active}:{active:number}){
return <svg viewBox="0 0 650 480" aria-hidden="true" direction="ltr">
<defs>
<linearGradient id="cap" x2="1" y2="1"><stop stopColor="#1465ba"/><stop offset=".42" stopColor="#053c80"/><stop offset="1" stopColor="#07172e"/></linearGradient>
<linearGradient id="wall" x2="0" y2="1"><stop stopColor="#184883"/><stop offset="1" stopColor="#020b20"/></linearGradient>
<pattern id="pins" width="9" height="6" patternUnits="userSpaceOnUse"><circle cx="3" cy="2" r="1.35" fill="#3576a3"/></pattern>
<radialGradient id="power"><stop stopColor="#00f9ff" stopOpacity=".65"/><stop offset="1" stopColor="#007dff" stopOpacity="0"/></radialGradient>
</defs>
<ellipse cx="321" cy="305" rx="313" ry="170" fill="url(#power)"/>
{[0,1,2,3].map(i=><g key={i} transform={'translate(325 309) scale('+(i%2?1:-1)+' '+(i>1?-1:1)+')'}>{[0,1,2,3,4].map(j=><g key={j} transform={'translate('+j*16+' '+-j*8+')'}><path d="M0 0L195 98H244L320 136" stroke="#236bbc" strokeWidth="1" fill="none"/><path d="M0 0L195 98H244L320 136" className="signal" style={{animationDelay:-j*.73+'s'}} stroke="#52f6ff" strokeWidth="2" fill="none" strokeDasharray="25 340"/><circle cx="245" cy="98" r="3" fill="#8cfbff"/></g>)}</g>)}
{[0,1,2,3].map(i=><g key={i} style={{transform:'translateY('+(-i*65-(i===active?14:0))+'px)',transition:'transform .5s'}}>
<g transform="translate(325 307)" stroke={i===active?'#6affff':'#3288df'} strokeLinejoin="round">
<path d="M-177 0L0 88L177 0V37L0 125L-177 37Z" fill="url(#wall)"/>
<path d="M-177 0L0 -88L177 0L0 88Z" fill="url(#cap)"/>
<path d="M-160 0L0 -79L160 0L0 79Z" fill="none" opacity=".64"/>
<g transform="matrix(1 .497 0 1 -171 8)" stroke="none"><rect width="161" height="24" rx="2" fill="#020c1e"/>
{Array.from({length:10},(_,k)=><g key={k} transform={'translate('+(4+k*13)+' 4)'}><rect width="10" height="15" fill="#172e4a"/><rect x="1" y="1" width="8" height="10" fill="#020710"/><rect y="13" x="2" width="6" height="1.8" fill={k%3===0?'#ffc25a':'#5bffe6'}/></g>)}<circle cx="148" cy="12" r="4" fill="#0dfbff"/></g>
<g transform="matrix(1 -.497 0 1 8 93)" stroke="none"><rect width="159" height="25" fill="url(#pins)"/><rect x="112" y="5" width="42" height="15" fill="#0c234b"/><rect x="118" y="10" width="30" height="3" fill="#35dfff"/></g>
<path d="M-176 36L0 124L176 36" fill="none" stroke={i===active?'#caffff':'#2daaff'} strokeWidth={i===active?4:1.5} style={{filter:'drop-shadow(0 0 5px #00faff)'}}/>
{i===3&&<g transform="matrix(1 .5 -1 .5 0 0)" fill="none"><rect x="-46" y="-46" width="92" height="92" rx="9" stroke="#45edff" strokeWidth="2"/><rect x="-38" y="-38" width="76" height="76" fill="#071d44"/>{[0,90,180,270].map(a=><g key={a} transform={'rotate('+a+')'}>{[-24,-12,0,12,24].map(k=><path key={k} d={'M'+k+' 46v21l'+k/2+' 12v18'} stroke="#359add"/>)}</g>)}<path d="M0 -26L21 -17V-1Q20 15 0 27Q-20 15 -21 -1V-17Z M-10 -1L-3 6L11 -9" stroke="#64ffff" strokeWidth="4"/></g>}
</g></g>)}
</svg>}
