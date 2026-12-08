// Envelopes V11: sete capítulos, posição determinada exclusivamente pela rolagem.
export const CHAPTERS=Object.freeze(['cronossom','wheekflow','thenwhoven','clausaris','queerion','chromaart','packstree']);
export const clamp=n=>Math.max(0,Math.min(1,Number.isFinite(n)?n:0));
export function smoothstep(p,a,b){const t=clamp((p-a)/(b-a));return t*t*(3-2*t)}
export function heroProgress(top,height,viewport){return clamp(-top/Math.max(1,height-viewport))}
const sides=[0,1,-1,1,-1,1,0];
export function heroFrame(progress,departure=0){
 const p=clamp(progress),q=p*CHAPTERS.length,chapter=Math.min(CHAPTERS.length-1,Math.floor(q)),exit=1-smoothstep(departure,.10,.85);
 const alpha=[],y=[],detail=[],z=[];
 for(let i=0;i<CHAPTERS.length;i++){
  const local=q-i,enter=i===0?1:smoothstep(local,-.28,.20),leave=i===6?0:smoothstep(local,.68,1.20);
  alpha.push(enter*(1-leave)*(i===6?exit:1));y.push(108*(1-enter)-114*leave);detail.push(i===0?1:smoothstep(local,-.12,.34));z.push(0-100*(1-enter)-90*leave);
 }
 let side=sides[0];for(let i=1;i<sides.length;i++)side+=(sides[i]-sides[i-1])*smoothstep(q,i-.32,i+.28);
 const centerEnd=smoothstep(q,6.52,6.92);
 return {p,chapter,alpha,y,detail,z,exit,side,down:smoothstep(q,.4,1.4)*(1-centerEnd),scale:1-.29*smoothstep(q,.3,1.4)+.13*centerEnd+.035*Math.sin(p*Math.PI*6),rotation:1080*smoothstep(p,0,1),tilt:13*Math.sin(q*Math.PI*.65),depth:-70*smoothstep(q,.2,1.3)+52*Math.sin(q*Math.PI*.5)**2+40*centerEnd};
}
export function approach(current,target,elapsed){const next=current+(target-current)*(1-Math.pow(.72,Math.max(0,elapsed)/(1000/60)));return Math.abs(target-next)<=.0006?target:next}
