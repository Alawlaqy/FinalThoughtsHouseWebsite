import type {ServiceSlug} from "@/content/services";
import type {LabId} from "@/seo";
type Pair = [string,string];
export interface LabTool {
 id: LabId; title: Pair; intro: Pair; service: ServiceSlug;
 fields: {key:string; label:Pair; initial:number; min?:number; max?:number; step?:number; options?:Pair[]; unit?:string}[];
 calc:(v:Record<string,number>,ar:boolean)=>{metrics:Pair[];note:string;error?:string};
}
