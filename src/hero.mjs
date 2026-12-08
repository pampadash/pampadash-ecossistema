import {heroFrame,heroProgress,approach,clamp,CHAPTERS} from './hero-motion.mjs';
export function mountHero(story){
 if(!story)return;
 const stage=story.querySelector('.hero-stage'),chapters=[...story.querySelectorAll('.story-chapter')],layers=[...story.querySelectorAll('[data-layer]')],toggle=story.querySelector('#hero-motion'),next=story.querySelector('#hero-next-scene'),skip=story.querySelector('#hero-skip'),mq=matchMedia('(prefers-reduced-motion: reduce)');
 if(!stage||chapters.length!==CHAPTERS.length||!toggle||!next||!skip)return;
 let raf=0,p=0,target=0,visible=true,dirty=true,departure=0,lastTime=0,lastChapter=-1,manual=false;const previous=new WeakMap();
 const reduced=()=>manual||mq.matches;
 function write(el,k,v){let cache=previous.get(el);if(!cache){cache=new Map();previous.set(el,cache)}const val=v.toFixed(4);if(cache.get(k)!==val){el.style.setProperty(k,val);cache.set(k,val)}}
 function draw(){const f=heroFrame(p,departure);for(const k of ['side','down','scale','rotation','tilt','depth','exit','p'])write(story,'--'+k,f[k]);for(const el of layers){const i=Number(el.dataset.layer);write(el,'--alpha',f.alpha[i]);write(el,'--y',f.y[i]);write(el,'--blur',f.alpha[i]>0&&f.alpha[i]<1?4*(1-f.alpha[i]):0);write(el,'--detail',f.detail[i]);write(el,'--z',f.z[i]);}if(lastChapter!==f.chapter){chapters.forEach((el,i)=>{if(i!==f.chapter&&el.contains(document.activeElement))next.focus({preventScroll:true});el.inert=i!==f.chapter;el.setAttribute('aria-hidden',String(i!==f.chapter))});story.dataset.chapter=String(f.chapter+1);story.querySelector('#hero-chapter-count').textContent=`${f.chapter+1}/7`;next.textContent=f.chapter===6?'Concluir ↓':'Continuar ↓';lastChapter=f.chapter;}}
 function tick(now){raf=0;if(!visible||reduced()||document.hidden)return;if(dirty){const b=story.getBoundingClientRect(),h=stage.offsetHeight;target=heroProgress(b.top,b.height,h);departure=clamp((h-b.bottom)/Math.max(1,h));dirty=false;}p=approach(p,target,Math.min(64,Math.max(1,now-lastTime)));lastTime=now;draw();if(p!==target)raf=requestAnimationFrame(tick)}
 function schedule(){dirty=true;if(!visible||reduced()||document.hidden||raf)return;lastTime=performance.now();raf=requestAnimationFrame(tick)}
 function sync(){story.dataset.reduced=String(reduced());if(raf)cancelAnimationFrame(raf);raf=0;if(reduced()){p=target=departure=0;draw()}else schedule();toggle.hidden=mq.matches;toggle.textContent=manual?'Ativar animações':'Reduzir movimento';toggle.setAttribute('aria-pressed',String(manual));next.hidden=reduced();}
 function goCatalog(){document.getElementById('catalogo').scrollIntoView({behavior:'instant',block:'start'});document.getElementById('catalog-title').focus({preventScroll:true})}
 next.addEventListener('click',()=>{if(reduced()||lastChapter===CHAPTERS.length-1){goCatalog();return;}const b=story.getBoundingClientRect(),travel=b.height-stage.offsetHeight;scrollTo({top:scrollY+b.top+travel*(lastChapter+1.45)/CHAPTERS.length,behavior:'smooth'})});
 skip.addEventListener('click',e=>{e.preventDefault();goCatalog();history.replaceState(null,'','#catalogo')});
 toggle.addEventListener('click',()=>{const b=story.getBoundingClientRect(),inside=b.top<=0&&b.bottom>0;manual=!manual;sync();if(inside)scrollTo({top:scrollY+story.getBoundingClientRect().top,behavior:'instant'})});
 if('IntersectionObserver'in window)new IntersectionObserver(([e])=>{visible=e.isIntersecting;story.dataset.visible=String(visible);if(visible)schedule();else if(raf){cancelAnimationFrame(raf);raf=0}}).observe(story);
 if('ResizeObserver'in window)new ResizeObserver(schedule).observe(stage);
 addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule,{passive:true});mq.addEventListener('change',sync);document.addEventListener('visibilitychange',()=>{story.dataset.pageHidden=String(document.hidden);if(document.hidden&&raf){cancelAnimationFrame(raf);raf=0}else schedule()});
 story.dataset.enhanced='true';draw();sync();
}
