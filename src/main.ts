
import {readFileSync} from "node:fs";
import {analyze,DEMO} from "./core.ts";
import {server,graficoSvg} from "./servidor.ts";
const [cmd,arg]=process.argv.slice(2);
if(cmd==="--version"||cmd==="version")console.log("ara1693 1.0.0");
else if(cmd==="demo")console.log(JSON.stringify(analyze(DEMO),null,2));
else if(cmd==="analyze")console.log(JSON.stringify(analyze(JSON.parse(readFileSync(arg,"utf8"))),null,2));
else if(cmd==="grafico")process.stdout.write(graficoSvg());
else if(cmd==="serve"){server().listen(16930,"127.0.0.1",()=>console.log("ara1693 http://127.0.0.1:16930"));}
else{console.log("usage: ara1693 demo|analyze <file.json>|grafico|serve|--version");process.exit(cmd?2:0);}
