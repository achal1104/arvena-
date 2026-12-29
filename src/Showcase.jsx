import {useState} from 'react';
import {Link} from 'react-router-dom';
import {useAuto} from './fx';
const P=[['villa','Private pool villa'],['skyline','Dubai Marina skyline'],['interior','Bright family living room'],['downtown','Downtown Dubai']];
export default function Showcase(){
  const [a,setA]=useState(0);
  const {hold}=useAuto(()=>setA((a+1)%P.length),a,3500);
  return <section className="show"><div><h2>Looking for your next home in Dubai?</h2><p>Villas, marina towers and family homes, all with AED 0 deposit once you are approved.</p><Link className="pill" to="/rent">Explore properties <i>↗</i></Link></div>
    <div className="deck" {...hold}>{P.map(([f,t],i)=>{const d=(i-a+P.length)%P.length;return <button key={f} className={'d'+d} onClick={()=>setA((a+(d||1))%P.length)} aria-label={d?'Show '+t:t+', show next photo'}><img src={`/img/${f}.jpg`} alt={t}/></button>})}</div></section>;
}
