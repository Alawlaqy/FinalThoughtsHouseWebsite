// Small bilingual nearest-prototype text classifier, trained from the service catalogue.
// Fit once on first interaction. Token and character n-gram features tolerate inflections.
export const topics=[
 ["branch-designer","ربط الفروع","Branch links","فروع فرع ربط الفروع فرعين vpn sdwan sd-wan mpls branches branch connect sites wan","كم فرعًا لديك؟ وأي تطبيق يجب أن يستمر عند تعطل الخط؟","How many sites and which applications must stay online?","قارن خطوط الربط وخطة التحويل الاحتياطي، ثم اختبر فرعين قبل التعميم.","Compare links and failover, then pilot two sites."],
 ["storage","تخزين الملفات","NAS storage","تخزين ملفات ناس تخزين شبكي storage nas qnap synology files للملفات تخزين الملفات تخزين أقراص تيرابايت","كم حجم الملفات اليوم وما معدل نموها؟","What is the current volume and annual growth?","احسب السعة بعد النمو واترك مساحة للقطات. خطّط لنسخة مستقلة واختبار استعادة.","Size for growth and snapshots. Plan an independent backup and a restore test."],
 ["firewall","الحماية","Security","فايروول جدار ناري جدران حماية الحماية سيبراني سيبرانية أمن امن firewall fortigate sophos security cybersecurity ransomware","كم عدد المستخدمين وما سرعة الاتصال المطلوبة مع الفحص؟","How many users and how much inspected traffic?","حدّد سرعة الفحص والاتصالات المتزامنة ومتطلبات VPN قبل اختيار الجهاز.","Confirm inspected throughput, simultaneous sessions and VPN needs before choosing hardware."],
 ["cisco","شبكات سيسكو","Switching","سيسكو سويتش سويتشات منافذ شبكات شبكة cisco switch switches switching network ports poe","كم جهازًا سلكيًا وكم منها يحتاج طاقة PoE؟","How many wired and powered endpoints?","احسب المنافذ والطاقة لكل طابق وتحقق من سرعة الوصلات الصاعدة.","Count ports and power per floor, then verify uplink speeds."],
 ["backup","النسخ الاحتياطي","Backup","نسخ احتياطي نسخ احتياطية استعادة نسخ احتياطي backup recovery backups cloud","ما أقصى مدة توقف ومقدار فقد البيانات المقبول؟","How much downtime and data loss can the business tolerate?","حدّد فترة الاحتفاظ ونسخة معزولة وجدول اختبار الاستعادة.","Specify retention, an isolated copy and a restore drill."],
 ["upgrade","استبدال الأجهزة","Replacement","استبدال ترقية موديل دعم انتهى 2960x upgrade replace replacement eol obsolete","ما رقم القطعة الكامل دون الرقم التسلسلي؟","What is the part number, without the serial?","تحقق من الدعم والتراخيص وتوافق الملحقات قبل الاستبدال.","Verify support, licensing and accessory compatibility."],
 ["smart-rfq","توريد","Procurement","توريد شراء اسعار عرض سعر أسعار اجهزة أجهزة توريد تراخيص quotation quote rfq buy equipment purchase hardware","ما رقم القطعة والكمية وموعد الاحتياج؟","Which parts, quantities and timeframe?","اجمع أرقام القطع وافصل التراخيص والتركيب عن الأجهزة في طلبك.","List part numbers and specify licences and installation separately."],
 ["wifi","واي فاي المنشآت","Business Wi-Fi","وايفاي واي فاي لاسلكي wifi wi-fi wireless تغطية","كم طابقًا وكم مستخدمًا متزامنًا؟","How many floors and concurrent users?","حدّد مناطق الكثافة ثم اطلب مسح تغطية قبل اعتماد مواضع النقاط.","Identify dense areas and request a survey before finalising access point locations."]
] as const
function vector(s:string){
 const f=new Map<string,number>()
 for(const word of s.toLowerCase().replace(/[أإآ]/g,"ا").split(/[^a-z0-9ء-ي]+/).filter(x=>x.length>1)){
  f.set(word,3)
  if(/^[وف][ء-ي]{3,}$/.test(word))f.set(word.slice(1),3)
  if(/^(?:و)?ال[ء-ي]{3,}$/.test(word))f.set(word.replace(/^(?:و)?ال/,""),3)
  for(let j=0;j<=word.length-3;j++)f.set("#"+word.slice(j,j+3),1)
 }
 return f
}
const examples=topics.map(t=>vector(t[3]))
export function classify(s:string){
 const v=vector(s)
 return examples.map((f,i)=>({i,score:[...f].reduce((n,[k,w])=>n+(v.get(k)||0)*w,0)}))
 .filter(x=>x.score>=6).sort((a,b)=>b.score-a.score).slice(0,4).map(x=>x.i)
}