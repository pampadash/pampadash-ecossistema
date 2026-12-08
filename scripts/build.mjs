import {cpSync,mkdirSync,rmSync,readFileSync,writeFileSync} from 'node:fs';
import {releaseSettings,productionHome,productionLegal,legalPages} from './release.mjs';
import {tools} from '../src/catalog.mjs';
const release=process.argv.includes('--release'),version=JSON.parse(readFileSync('package.json','utf8')).version;
// Remova distribuição anterior inclusive quando um novo gate falhar.
rmSync('dist',{recursive:true,force:true});
if(release&&!/^\d+\.\d+\.\d+$/.test(version))throw Error('Somente versão estável pode gerar produção.');
const cfg=release?releaseSettings(version,JSON.parse(readFileSync('release-config.json','utf8'))):null;
mkdirSync('dist');cpSync('public','dist',{recursive:true});cpSync('src','dist/src',{recursive:true});cpSync('index.html','dist/index.html');
const read=p=>readFileSync('dist/'+p,'utf8'),write=(p,s)=>writeFileSync('dist/'+p,s);
// Conteúdo acessível sem JavaScript e links rastreáveis, sem duplicação na interface normal.
const fallback='<ul>'+tools.map(t=>`<li><a href="${t.url}" rel="noreferrer">${t.name} — ${t.label}</a></li>`).join('')+'</ul>';
write('index.html',read('index.html').replace(/<noscript>.*?<\/noscript>/s,`<noscript><p>Ative JavaScript para usar busca e favoritos.</p>${fallback}</noscript>`));
if(cfg){
 write('index.html',productionHome(read('index.html'),cfg));
 for(const slug of legalPages)write(`${slug}/index.html`,productionLegal(read(`${slug}/index.html`),cfg,slug));
 write('404.html',read('404.html').replace('href="./base.css"',`href="${cfg.site}base.css"`).replace('href="./index.html"',`href="${cfg.site}"`));
 write('robots.txt',`User-agent: *\nAllow: /\nSitemap: ${cfg.site}sitemap.xml\n`);
 write('sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${cfg.site}</loc></url></urlset>\n`);
 write('llms.txt',`# PAMPADASH — ECOSSISTEMA\n> Diferentes ferramentas. Infinitas possibilidades!\n\nCatálogo de aplicações independentes.\n${tools.map(t=>`- [${t.name}](${t.url}): ${t.description}`).join('\n')}\n`);
 // Pages não interpreta _headers. Política meta e rel noreferrer são efetivos no HTML.
 rmSync('dist/_headers',{force:true});write('.nojekyll','');
}else if(!read('index.html').includes('noindex,nofollow'))throw Error('Prévia deve permanecer não indexável.');
console.log(`Build estático em dist. ${release?'Produção configurada.':'Prévia não indexável.'}`);
