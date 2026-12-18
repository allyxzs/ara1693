
import {test} from "node:test"; import assert from "node:assert";
import {readFileSync,existsSync} from "node:fs";
import {analyze,DEMO} from "../src/core.ts";
import {PAGE} from "../src/pagina.ts";
import {server,graficoSvg} from "../src/servidor.ts";
test("demo analyzes with score and metrics",()=>{const r=analyze(DEMO);assert.ok(r.count>0);assert.ok(r.score>=0&&r.score<=100);assert.equal(r.metrics.length,5);});
test("invalid input throws",()=>assert.throws(()=>analyze({})));
test("trilingual dictionaries have identical keys",()=>{const m=PAGE.match(/const I18N=(\{.*?\});\n/);assert.ok(m);
 const d=JSON.parse(m[1]);const k=Object.keys(d.en).sort();
 assert.deepEqual(Object.keys(d.pt).sort(),k);assert.deepEqual(Object.keys(d.es).sort(),k);
 assert.ok(PAGE.includes("localStorage")&&PAGE.includes('data-lang="pt"')&&PAGE.includes('data-lang="es"'));});
test("three READMEs exist and cross-link",()=>{for(const f of ["README.md","README.pt-BR.md","README.es.md"]){assert.ok(existsSync(f),f);
 const t=readFileSync(f,"utf8");assert.ok(t.includes("README.pt-BR.md")&&t.includes("README.es.md")&&t.includes("assets/demo.gif"));}});
test("grafico svg deterministic",()=>assert.equal(graficoSvg(),graficoSvg()));
test("health endpoint",async()=>{const srv=server();await new Promise<void>(r=>srv.listen(0,"127.0.0.1",r));
 const port=(srv.address() as any).port;const h=await (await fetch(`http://127.0.0.1:${port}/api/health`)).json();
 assert.deepEqual(h,{ok:true,agente:"ara1693",porta:16930});srv.close();});
