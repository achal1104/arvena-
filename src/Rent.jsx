import {Link,useSearchParams} from 'react-router-dom';
import {homes} from './data';
import Card from './Card';
export default function Rent(){
  const [q,setQ]=useSearchParams();
  const area=q.get('area')||'',max=+q.get('max')||20000,beds=+q.get('beds')||0;
  const set=(k,v)=>{const n=new URLSearchParams(q);v?n.set(k,v):n.delete(k);setQ(n)};
  const list=homes.filter(x=>(!area||x.area===area)&&x.rent<=max&&(!beds||(beds===3?x.beds>=3:x.beds===beds)));
  return <section className="lav">
    <div className="line"><div><small>Verified Dubai inventory · {list.length} demo homes</small><h2>Zero-Deposit Apartments in Dubai</h2><p>AECB and salary verification with digital Ejari.</p></div>
      <Link className="btn alt" to="/homes/1">Calculate deposit savings →</Link></div><br/>
    <div className="rent">
      <aside className="card stack"><p className="line"><b>Filter Homes</b><span className="tag">AED 0 Deposit</span></p>
        <label>Dubai Neighbourhood<select value={area} onChange={e=>set('area',e.target.value)}><option value="">All Dubai</option>{[...new Set(homes.map(x=>x.area))].map(a=><option key={a}>{a}</option>)}</select></label>
        <label>Monthly Rent Budget<select value={max} onChange={e=>set('max',e.target.value)}>{[20000,15000,10000].map(v=><option key={v} value={v}>Up to AED {v.toLocaleString('en')} / mo</option>)}</select></label>
        <div>Bedrooms<div className="chips">{[[1,'1 Bed'],[2,'2 Beds'],[3,'3+ Beds']].map(([v,t])=><button key={v} className={beds===v?'btn':''} style={beds===v?{background:'#19181c',color:'#fff'}:{}} onClick={()=>set('beds',beds===v?'':v)}>{t}</button>)}</div></div>
        <div className="card lav"><b>Pre-Approve Once</b><p>Verify AECB and salary slips once for AED 0 deposit.</p><Link className="btn" to="/verify">Get Verified Now</Link></div>
      </aside>
      <div className="two-col">{list.length?list.map(x=><Card key={x.id} x={x}/>):<p>No homes match. Raise your budget or clear a filter.</p>}</div>
    </div></section>;
}
