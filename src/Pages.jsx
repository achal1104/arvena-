import Feature from './Feature';
import {useState} from 'react';
import {Link,useSearchParams} from 'react-router-dom';
import {aed,homes} from './data';
import {LandlordIntro} from './Content';
const MIN_SCORE=700,MAX_RENT_SHARE=1/3;
export function Verify(){
  const [q]=useSearchParams();const home=homes.find(h=>h.id===+q.get('home'));
  const [f,setF]=useState({score:'',salary:'',rent:home?.rent||''});const [files,setFiles]=useState({});const [res,setRes]=useState(null);
  const set=k=>e=>{setF({...f,[k]:e.target.value});setRes(null)};
  const submit=e=>{e.preventDefault();const score=+f.score,limit=+f.salary*MAX_RENT_SHARE,why=[];
    if(score<MIN_SCORE)why.push(`Credit score must be at least ${MIN_SCORE}.`);
    if(+f.rent>limit)why.push(`Rent must be ${aed(limit)} or less (one third of salary).`);
    setRes({why,limit,rent:+f.rent})};
  return <section className="lav vf">
    <form className="card" onSubmit={submit}><h2>Get verified for AED 0 deposit</h2>{home&&<p><b>Applying for {home.title}, {aed(home.rent)}/mo</b></p>}<p>Demo: files are not uploaded or read, and you type the numbers yourself.</p>
      {[['score','AECB credit score (300 to 900)',300,900],['salary','Monthly salary (AED)',1],['rent','Monthly rent you want (AED)',1]].map(([k,t,min,max])=><label key={k}>{t}<input type="number" required min={min} max={max} value={f[k]} onChange={set(k)}/></label>)}
      {[['bank','6-month bank statement (PDF)'],['slips','Last 3 salary slips (PDF)']].map(([k,t])=><label key={k}>{t}<input type="file" accept="application/pdf" required multiple={k==='slips'} onChange={e=>{setFiles({...files,[k]:e.target.files.length});setRes(null)}}/></label>)}
      <button>Check eligibility</button></form>
    <aside className="card stack" role="status">{!res?<><h3>Who gets approved</h3><p>Credit score of {MIN_SCORE} or more, rent up to one third of salary, a bank statement and salary slips.</p></>
      :res.why.length?<><h3>Not eligible yet</h3>{res.why.map(w=><p key={w}>{w}</p>)}</>
      :<><h3>Pre-approved (demo)</h3><p>A real approval would follow a review of your documents.</p>{[['Eligible rent limit',aed(res.limit)+'/mo'],['Security deposit','AED 0'],['Guarantor fee (2.5%)',aed(res.rent*0.025)+'/mo']].map(([a,b])=><p className="row" key={a}><span>{a}</span><b>{b}</b></p>)}<Link className="btn" to="/rent">Browse homes</Link></>}</aside></section>;
}
const list=[['Cayan Tower 1402 · Dubai Marina','Rohan Deshmukh (AECB 782)',11500],['Boulevard Point 804 · Downtown','Sarah Jenkins (AECB 790)',14200],['Executive Bay 311 · Business Bay','Arjun Nair (AECB 758)',7800]];
export function Landlords(){
  const [msg,setMsg]=useState('');const total=list.reduce((t,x)=>t+x[2],0);
  return <><Feature v="owner"/><section className="lav stack">
    <div className="card soft line"><div><small>Arvéna Owner Cockpit · Demo data</small><h2>Welcome back, Tariq Al Mansoor</h2><p>All 3 sample properties are under the 1st-of-month rent and damage guarantee.</p></div><span className="tag">Next payout: 1st Jan · {aed(total)}</span></div>
    <div className="tiles">{[['Monthly Guaranteed Rent',aed(total),'Paid on the 1st'],['Example Damage Cover',aed(total*5),'5x monthly rent'],['Verified Tenants','3 / 3','Credit and salary checked'],['Guarantor Fee (2.0%)',aed(total*0.02)+'/mo','From landlord']].map(([a,b,c])=><div className="card" key={a}><small>{a}</small><h3>{b}</h3><small>{c}</small></div>)}</div>
    <div className="card"><div className="line"><h3>Guaranteed Properties and Payouts</h3><button className="alt" onClick={()=>setMsg('Demo: claim noted, nothing was sent.')}>Report Damage Claim</button></div><p role="status">{msg}</p>
      <div className="scroll"><table><thead><tr>{['Property','Verified Tenant','Monthly Rent','Damage Cover','Status'].map(t=><th key={t}>{t}</th>)}</tr></thead><tbody>{list.map(([p,t,r])=><tr key={p}><td>{p}</td><td>{t}</td><td>{aed(r)}</td><td>{aed(r*5)}</td><td><span className="tag">Paid on 1st</span></td></tr>)}</tbody></table></div></div>
    <form className="card" onSubmit={e=>{e.preventDefault();setMsg('Demo: property noted, nothing was sent.');scrollTo(0,0)}}><h3>Add a property</h3>{['Property name','Area','Expected monthly rent (AED)'].map(p=><input key={p} required placeholder={p} aria-label={p}/>)}<button>Submit property</button></form></section></>;
}
