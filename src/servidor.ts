
import {createServer} from "node:http";
import {analyze,DEMO} from "./core.ts";
import {PAGE} from "./pagina.ts";
export function graficoSvg():string{const r=analyze(DEMO);const mx=Math.max(...r.metrics.map((m:any)=>Math.abs(m.value)),1);
 let bars="";r.metrics.forEach((m:any,i:number)=>{const w=Math.max(4,Math.abs(m.value)/mx*420),y=70+i*52;
 bars+=`<text x="30" y="${y+18}" fill="#dbeafe" font-size="15">${m.label}</text><rect x="230" y="${y}" width="${w.toFixed(1)}" height="26" rx="8" fill="#facc15"/><text x="${(240+w).toFixed(1)}" y="${y+18}" fill="#fff" font-size="15">${m.value}</text>`;});
 const h=90+r.metrics.length*52;
 return `<svg xmlns="http://www.w3.org/2000/svg" width="760" height="${h}" viewBox="0 0 760 ${h}"><rect width="760" height="${h}" rx="24" fill="#0b1220"/><text x="30" y="42" fill="#fff" font-size="24" font-family="sans-serif">Science History Timeline — demo</text>${bars}</svg>\n`;}
export function server(){return createServer((req,res)=>{const send=(code:number,type:string,body:string)=>{res.writeHead(code,{"Content-Type":type});res.end(body);};
 if(req.url==="/")return send(200,"text/html; charset=utf-8",PAGE);
 if(req.url==="/api/health")return send(200,"application/json",JSON.stringify({ok:true,agente:"ara1693",porta:16930}));
 if(req.url==="/api/demo")return send(200,"application/json",JSON.stringify({input:DEMO,result:analyze(DEMO)}));
 if(req.url==="/api/analyze"&&req.method==="POST"){let b="";req.on("data",c=>b+=c);req.on("end",()=>{try{send(200,"application/json",JSON.stringify(analyze(JSON.parse(b))));}catch(e:any){send(400,"application/json",JSON.stringify({error:String(e.message||e)}));}});return;}
 send(404,"application/json",'{"error":"not found"}');});}
