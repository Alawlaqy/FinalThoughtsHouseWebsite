import {useEffect,useState} from "react"
import {whatsappUrl} from "./leads"
import type {Language} from "@/seo"
const intents:[RegExp,string,string][]=[
 [/smart-rfq|it-supply|hardware-supplier/,"ناقش قائمة التوريد","Discuss my parts list"],
 [/upgrade/,"تحقق من بديل جهازي","Check a replacement"],
 [/managed-network-services|branch-designer|connect-branch|network-infrastructure|network-solutions/,"استشر مهندس ربط الفروع","Discuss branch connectivity"],
 [/firewall|forti|sophos/,"استشر مهندس جدران الحماية","Ask about firewalls"],
 [/nas-|storage|raid|qnap|synology|backup/,"استشر مهندس التخزين","Ask a storage engineer"],
 [/cisco|poe/,"أرسل موديل السويتش المطلوب","Discuss a switch model"],
 [/cyber|edr-|security/,"ناقش احتياجات الحماية","Review security needs"],
 [/wifi-/,"خطط لتغطية منشأتك","Plan business Wi-Fi"],
 [/labs/,"ناقش الخطة مع مهندس","Discuss my plan"]
]
export function useWhatsapp(lang:Language){
 const [path,set]=useState("")
 useEffect(()=>set(location.pathname),[])
 const context=intents.find(([re])=>re.test(path))
 const label=context?.[lang==="ar"?1:2]??(lang==="ar"?"تواصل معنا عبر واتساب":"Chat on WhatsApp")
 const text=path&&typeof document!=="undefined"?(lang==="ar"?"مرحبًا بيت الأفكار، أحتاج استشارة بخصوص ":"Hello Thoughts House, I need help with ")+(document.querySelector("h1")?.textContent?.trim().slice(0,110)||label)+"\nhttps://www.thoughtshouse.com"+path:undefined
 return {label,url:whatsappUrl(lang,text)}
}