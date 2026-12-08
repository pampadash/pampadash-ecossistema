import {tools} from '../src/catalog.mjs';
const results=await Promise.all(tools.map(async t=>{try{const r=await fetch(t.url,{signal:AbortSignal.timeout(15000),redirect:'follow'});const type=r.headers.get('content-type')||'';const ok=r.ok&&new URL(r.url).protocol==='https:'&&type.includes('text/html');await r.body?.cancel();return {name:t.name,ok,detail:`HTTP ${r.status} · ${r.url}`}}catch(e){return {name:t.name,ok:false,detail:e.message}}}));
for(const r of results)console.log(`${r.ok?'OK':'PENDENTE'} ${r.name} — ${r.detail}`);if(results.some(r=>!r.ok))process.exitCode=1;
console.log('Confirme também visualmente a identidade e o funcionamento de cada destino. HTTP 200 não comprova a aplicação correta.');
