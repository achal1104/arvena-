import {useEffect,useState} from 'react';
const calm=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
// Animates blocks as they scroll into view. Nothing is hidden beforehand.
export function useReveal(key){useEffect(()=>{
  if(calm())return;
  const io=new IntersectionObserver(es=>es.filter(e=>e.isIntersecting).forEach((e,i)=>{io.unobserve(e.target);
    e.target.animate([{opacity:0,translate:'0 48px'},{opacity:1,translate:'0 0'}],{duration:700,delay:(i%4)*110,easing:'cubic-bezier(.2,.7,.2,1)',fill:'backwards'})}));
  document.querySelectorAll('section h2,.card,.tile,.wide,.slider,.panel,footer .cols>div').forEach(el=>io.observe(el));
  return ()=>io.disconnect();
},[key])}
// Auto-advance for sliders. Pauses on hover or keyboard focus.
export function useAuto(next,dep,ms=5000){
  const [paused,setPaused]=useState(false);
  useEffect(()=>{if(paused||calm())return;const t=setTimeout(next,ms);return ()=>clearTimeout(t)},[dep,paused]);
  return {paused,hold:{onMouseEnter:()=>setPaused(true),onMouseLeave:()=>setPaused(false),onFocus:()=>setPaused(true),onBlur:()=>setPaused(false)}};
}
