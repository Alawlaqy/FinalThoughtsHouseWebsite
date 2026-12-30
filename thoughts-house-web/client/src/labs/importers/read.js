// Browser-only readers. Only the explicit product and quantity columns leave this module.
const digits=s=>String(s??"").replace(/[٠-٩]/g,x=>"٠١٢٣٤٥٦٧٨٩".indexOf(x))
export async function readList(file){
 if(!file.size||file.size>3000000)throw Error("size")
 const name=file.name.toLowerCase()
 let rows=[]
 if(name.endsWith(".xlsx")){
  const read=(await import("read-excel-file")).default
  rows=await read(file)
 }else if(name.endsWith(".pdf")){
  const pdf=await import("pdfjs-dist/build/pdf.mjs")
  pdf.GlobalWorkerOptions.workerSrc=(await import("pdfjs-dist/build/pdf.worker.min.mjs?url")).default
  const task=pdf.getDocument({data:await file.arrayBuffer(),isEvalSupported:false,useSystemFonts:true,disableFontFace:true})
  try{
   const doc=await task.promise
   if(doc.numPages>8)throw Error("pages")
   for(let n=1;n<=doc.numPages;n++){
    const page=await doc.getPage(n), lines=new Map()
    for(const item of (await page.getTextContent()).items){
     if(!item.str?.trim())continue
     const y=Math.round(item.transform[5]/3)
     lines.set(y,((lines.get(y)||"")+" "+item.str).trim())
    }
    for(const line of lines.values()){
     const m=digits(line).match(/^([\p{L}\d][\p{L}\d._/+()-]{1,79})\s*[,;|\s×]\s*(\d{1,4})$/u)
     if(m)rows.push([m[1],m[2]])
    }
   }
  }finally{await task.destroy()}
 }else if(name.endsWith(".csv")){
  rows=(await file.text()).split(/\r?\n/).map(s=>s.split(/[,;\t]/).map(v=>v.trim().replace(/^"|"$/g,"")))
 }else throw Error("format")
 if(rows.length>1000)throw Error("rows")
 const items=rows.map(([s,q])=>({sku:String(s??"").trim(),qty:digits(q).trim()})).filter(({sku,qty})=>sku.length>1&&sku.length<=80&&!/^[=+@-]/.test(sku)&&/^[1-9]\d{0,3}$/.test(qty))
 if(!items.length||items.length>30)throw Error("format")
 return items
}