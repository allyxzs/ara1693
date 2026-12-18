
export const DEMO:any={events:[{year:1543,title:"Heliocentric model",field:"Astronomy"},{year:1687,title:"Universal gravitation",field:"Physics"},{year:1859,title:"Evolution by natural selection",field:"Biology"},{year:1905,title:"Relativity papers",field:"Physics"},{year:1928,title:"Penicillin observed",field:"Medicine"},{year:1953,title:"DNA double helix",field:"Biology"},{year:1969,title:"First Moon landing",field:"Astronomy"}]};
export function analyze(input:any):any{
 const ev=input?.events; if(!Array.isArray(ev)||!ev.length) throw new Error("events[] required");
 const items=[...ev].map((e:any)=>({year:Number(e.year),title:String(e.title??""),field:String(e.field??"Other")})).sort((a,b)=>a.year-b.year);
 if(items.some(e=>!Number.isFinite(e.year))) throw new Error("invalid year");
 const span=items[items.length-1].year-items[0].year;
 let gap=0,gapBetween=""; for(let i=1;i<items.length;i++){const g=items[i].year-items[i-1].year; if(g>gap){gap=g;gapBetween=items[i-1].title+" -> "+items[i].title;}}
 const perCentury:Record<string,number>={},fields:Record<string,number>={};
 for(const e of items){const c=String(Math.floor((e.year-1)/100)+1);perCentury[c]=(perCentury[c]||0)+1;fields[e.field]=(fields[e.field]||0)+1;}
 const fieldCount=Object.keys(fields).length;
 const score=Math.min(100,Math.round(items.length*8+fieldCount*6+Math.min(20,span/25)));
 return {agent:"ara1693",count:items.length,score,span_years:span,first_year:items[0].year,last_year:items[items.length-1].year,largest_gap_years:gap,largest_gap_between:gapBetween,per_century:perCentury,fields,items,
  metrics:[{label:"events",value:items.length},{label:"span years",value:span},{label:"largest gap",value:gap},{label:"fields",value:fieldCount},{label:"score",value:score}],notes:["century = floor((year-1)/100)+1"]};
}
