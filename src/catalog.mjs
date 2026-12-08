export const tools=Object.freeze([
 {id:'wheekflow',name:'WHEEKFLOW',label:'ORÇAMENTOS',category:'Planejamento',stage:2,description:'Calcule preços e prepare orçamentos profissionais para serviços.',url:'https://wheekflow.eurobase.dev/',brand:'wheekflow'},
 {id:'queerion',name:'QUEERION',label:'BRIEFINGS',category:'Planejamento',stage:1,description:'Crie questionários, receba respostas e organize as necessidades do projeto.',url:'https://queerion.pages.dev/',brand:'queerion'},
 {id:'clausaris',name:'CLAUSARIS',label:'CONTRATOS E DOCUMENTOS',category:'Documentação',stage:3,description:'Componha minutas de documentos e contratos com orientações por cláusula.',url:'https://clausaris.pages.dev/',brand:'clausaris'},
 {id:'chromaart',name:'CHROMAART',label:'IDENTIDADE VISUAL',category:'Criação',stage:4,description:'Documente conceitos, assinaturas, cores e tipografia em manuais de marca.',url:'https://chromaart.pages.dev/',brand:'chromaart'},
 {id:'thenwhoven',name:'THENWHOVEN',label:'ANTERIORIDADE',category:'Documentação',stage:5,description:'Registre evidências digitais e confira hashes e referências temporais.',url:'https://thenwhoven.eurobase.dev/',brand:'thenwhoven'},
 {id:'packstree',name:'PACKSTREE',label:'PACOTES DE ENTREGA',category:'Entrega',stage:6,description:'Organize arquivos e exporte pacotes ZIP com manifesto de integridade.',url:'https://packstree.pages.dev/',brand:'packstree'},
 {id:'cronossom',name:'CRONOSSOM',label:'SONOPLASTIA',category:'Complementares',stage:null,description:'Organize cronogramas de sonoplastia para programações da igreja.',url:'https://cronossom.on.deploybase.dev/',brand:'cronossom'}
].map(Object.freeze));
export const categories=Object.freeze(['Todas','Planejamento','Documentação','Criação','Entrega','Complementares']);
const normalize=v=>String(v).normalize('NFD').replace(/\p{Diacritic}/gu,'').toLowerCase().trim();
export function safeFavorites(v){return Array.isArray(v)?[...new Set(v.filter(x=>tools.some(t=>t.id===x)))]:[]}
export function filterTools({query='',category='Todas',favoritesOnly=false,favorites=[]}={}){const words=normalize(query).split(/\s+/).filter(Boolean),ids=safeFavorites(favorites);return tools.filter(t=>(category==='Todas'||t.category===category)&&(!favoritesOnly||ids.includes(t.id))&&words.every(w=>normalize([t.name,t.label,t.category,t.description].join(' ')).includes(w)))}
export const workflow=Object.freeze(tools.filter(t=>t.stage!==null).sort((a,b)=>a.stage-b.stage));
