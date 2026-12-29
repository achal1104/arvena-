import {useState,useEffect} from 'react';
import Feature from './Feature';
import {Link,useNavigate} from 'react-router-dom';
import {homes,aed} from './data';
import Card from './Card';
import Showcase from './Showcase';
import {Problem,Areas,Faq} from './Content';
import {Owner} from './Other';
export default function Home(){
  return <>
    <section className="hx">
      <HeroSlides/>
      <h1>Your zero-deposit home in Dubai starts here</h1>
      <p>Skip the 5-month security deposit and post-dated cheques. Arvéna verifies your credit once and guarantees your landlord's rent on the 1st of every month.</p>
      <Link className="pill" to="/rent">Explore Properties <i>↗</i></Link>
      <div className="stats">{[['AED 0','Security Deposit'],['1st','Guaranteed Payout'],['148+','Verified Homes']].map(([a,b])=><div key={b}><b>{a}</b>{b}</div>)}</div>
      <Link className="adv" to="/verify"><img src="/img/advisors.jpg" alt="Sample advisor portraits"/><span><b>Meet Our Advisors</b><br/><small><span style={{color:'#f59e0b'}}>★★★★★</span> 5 / 5</small></span></Link>
    </section>
    <Search/><Problem/>
    <section><h2>Homes with AED 0 security deposit</h2><p>Sample listings for demo.</p><br/><div className="two-col">{homes.slice(0,6).map(x=><Card key={x.id} x={x}/>)}</div><br/><Link className="btn" to="/rent">View all {homes.length} homes</Link></section>
    <Feature v="home"/><Showcase/><Areas/><Owner/><Faq/></>;
}
function Search(){
  const go=useNavigate();
  return <form className="card find-bar" onSubmit={e=>{e.preventDefault();go('/rent?'+new URLSearchParams([...new FormData(e.currentTarget)].filter(x=>x[1])))}}>
    <label>Area<select name="area"><option value="">All Dubai</option>{[...new Set(homes.map(x=>x.area))].map(a=><option key={a}>{a}</option>)}</select></label>
    <label>Monthly rent up to<select name="max">{[20000,15000,10000].map(v=><option key={v} value={v}>{aed(v)}</option>)}</select></label>
    <label>Bedrooms<select name="beds"><option value="">Any</option><option value="1">1</option><option value="2">2</option><option value="3">3 or more</option></select></label>
    <button>Search homes</button></form>;
}
const SLIDES=['/img/hero.jpg','/img/hero2.jpg','/img/hero3.jpg'];
function HeroSlides(){
  const [i,show]=useState(0);
  // next photo every 4 seconds; a dot click restarts the wait
  useEffect(()=>{if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    const t=setTimeout(()=>show((i+1)%SLIDES.length),4000);return ()=>clearTimeout(t)},[i]);
  return <>
    <div className="slides" aria-hidden="true">{SLIDES.map((src,k)=>
      <img key={src} src={src} alt="" className={k===i?'on':''}/>)}</div>
    <div className="dots">{SLIDES.map((src,k)=><button key={src} type="button" aria-label={'Show photo '+(k+1)} aria-current={k===i} onClick={()=>show(k)}/>)}</div></>;
}
