export const desk = {
  "smart-rfq":["TH Smart RFQ","طلب توريد ذكي","List equipment or licences, import a spreadsheet or text PDF and review quantities before requesting a quote.","رتّب الأجهزة والتراخيص والكميات يدويًا أو من ملف، وراجع القائمة قبل طلب التوريد."],
  "branch-designer":["TH Branch Designer","صمّم شبكة فروعك","Plan managed network services in Saudi Arabia. Compare IP VPN, SD-WAN and MPLS for secure branch networking, managed routers and network monitoring.","خطّط لربط فروع منشأتك في السعودية. قارن بين IP VPN وSD-WAN وMPLS وحدّد متطلبات إدارة الموجّهات ومراقبة الشبكة."],
  upgrade:["TH Upgrade","خطّة استبدال سيسكو","Check Cisco Catalyst 2960-X lifecycle dates and migration options by exact part number.","تحقق من مواعيد انتهاء البيع والدعم والبدائل لطرز محددة من سيسكو Catalyst 2960-X."],
  engineer:["TH AI Engineer","مستشارك التقني","Describe a business IT need, answer follow-up questions and review a preliminary technical brief.","صف احتياج منشأتك، وأجب عن أسئلة المتابعة لتجهيز تصور أولي يراجعه مهندس."]
} as const;
export type DeskId=keyof typeof desk;
export function isDesk(s:string):s is DeskId{return Object.prototype.hasOwnProperty.call(desk,s)}
