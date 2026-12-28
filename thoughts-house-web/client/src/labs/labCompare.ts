import type {LabTool} from "./labTypes";
export const sources = {
  FortiGate: "https://www.fortinet.com/products/management/fortimanager",
  Sophos: "https://www.sophos.com/en-us/content/synchronized-security",
  QNAP: "https://www.qnap.com/en/operating-system/quts-hero",
  Synology: "https://www.synology.com/en-global/dsm/feature/snapshot_replication",
};
export const comparisons:LabTool[] = [
 {id:"fortigate-vs-sophos",service:"firewall-installation",title:["FortiGate vs Sophos","مقارنة FortiGate وSophos"],
 intro:["Compare the management workflow for your environment. Check the exact model and licences separately.","قارن طريقة إدارة الحماية حسب بيئة عملك. تحقّق من الطراز والتراخيص لكل خيار."],
 fields:[
 {key:"priority",label:["Main priority","الأولوية"],initial:0,options:[["Manage multiple branches","إدارة عدة فروع"],["Endpoint integration","التكامل مع حماية الأجهزة"],["Replacing an appliance","استبدال الجهاز الحالي"]]},
 {key:"ha",label:["Continuity","استمرارية الخدمة"],initial:0,options:[["Single appliance","جهاز واحد"],["Standby required","جهاز احتياطي"]]}],
 calc:({priority,ha},ar)=>{
 const pick=(en:string,arabic:string)=>ar?arabic:en;
 const rows=[
 [pick("FortiManager for central policies","إدارة السياسات عبر FortiManager"),pick("Check branch policies in Sophos Central","راجع سياسات الفروع في Sophos Central"),pick("Test a shared policy and a branch exception on both platforms.","جرّب تطبيق سياسة مشتركة واستثناء لفرع واحد على النظامين.")],
 [pick("Check existing Fortinet integrations","تحقّق من تكاملات Fortinet الحالية"),pick("Security Heartbeat with Sophos Endpoint","ربط Sophos Endpoint عبر Security Heartbeat"),pick("Test compatibility with the endpoint licences you already own.","راجع توافق تراخيص حماية الأجهزة الحالية مع كل نظام.")],
 [pick("Verify rule migration and VPN support","راجع نقل القواعد وتوافق VPN"),pick("Verify rule mapping and endpoint links","راجع مطابقة القواعد وربط الأجهزة"),pick("Compare performance with the same controls enabled. Agree on a rollback plan.","قارن الأداء مع تفعيل نفس خصائص الفحص واتفق على خطة رجوع.")]];
 const [a,b,n]=rows[priority];
 return {metrics:[["FortiGate",a],["Sophos",b]],note:n+" "+(ha?pick("Verify failover and licensing on both units.","تحقّق من انتقال الخدمة وتراخيص الجهازين."):pick("Allow for downtime during maintenance.","خطّط لتوقف الخدمة أثناء الصيانة."))};
 }},
 {id:"qnap-vs-synology",service:"nas-storage",title:["QNAP vs Synology","مقارنة QNAP وSynology"],
 intro:["Choose a workload to compare storage features. Support varies by model and file system.","اختر الاستخدام لمقارنة خصائص التخزين. يختلف الدعم بحسب الطراز ونظام الملفات."],
 fields:[
 {key:"priority",label:["Workload","الاستخدام"],initial:0,options:[["File recovery","استعادة الملفات"],["Large project files","ملفات كبيرة"],["Remote backup","نسخ خارجية"]]},
 {key:"link",label:["Network speed","سرعة الشبكة"],initial:0,options:[["1 GbE","1 GbE"],["10 GbE","10 GbE"]]}],
 calc:({priority,link},ar)=>{
 const pick=(en:string,arabic:string)=>ar?arabic:en;
 const [a,b,n]=[
 [pick("ZFS snapshots on QuTS hero","لقطات ZFS على QuTS hero"),pick("Snapshot Replication on Btrfs","Snapshot Replication على Btrfs"),pick("Test restoring one folder. Local snapshots do not replace independent backups.","اختبر استعادة مجلد واحد. احتفظ بنسخة مستقلة إلى جانب اللقطات المحلية.")],
 [pick("Check QuTS hero memory and NIC options","راجع ذاكرة QuTS hero وبطاقات الشبكة"),pick("Check DSM volume limits and NIC options","راجع حدود وحدات DSM وبطاقات الشبكة"),pick("Test representative files with concurrent users before choosing a disk layout.","اختبر ملفات مماثلة مع عدة مستخدمين قبل اختيار توزيع الأقراص.")],
 [pick("Verify remote snapshot compatibility","تحقّق من توافق نسخ اللقطات عن بُعد"),pick("Verify Snapshot Replication target","تحقّق من توافق وجهة Snapshot Replication"),pick("Confirm destination support, retention and recovery time.","تحقّق من دعم الوجهة ومدة الاحتفاظ وزمن الاستعادة.")]][priority];
 return {metrics:[["QNAP",a],["Synology",b]],note:n+" "+(link?pick("Verify 10 GbE across the whole path.","تحقّق من دعم 10 GbE على كامل المسار."):pick("1 GbE has a theoretical limit of 125 MB/s per link.","الحد النظري لوصلة 1 GbE هو 125 ميجابايت في الثانية."))};
 }}
];
