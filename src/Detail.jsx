import {useState} from 'react';
import {Link,useParams} from 'react-router-dom';
import {homes,aed,deposit} from './data';
export default function Detail(){
  const {id='1'}=useParams();const x=homes.find(h=>h.id===+id);const [msg,setMsg]=useState('');
  if(!x)return <section><h1>Home not found</h1><Link to="/rent">Back to homes</Link></section>;
  const fee=x.rent*0.025;
  const rows=[['Typical traditional deposit',<s>{aed(deposit(x))}</s>],['Arvéna security deposit','AED 0'],['Tenant guarantor fee (2.5%)',aed(fee)+' / mo'],[<b>Total monthly payment</b>,<b>{aed(x.rent+fee)} / mo</b>]];
  return <section className="lav">
    <div className="gal">{[x.img,...['/img/downtown.jpg','/img/bay.jpg','/img/interior.jpg'].filter(i=>i!==x.img)].slice(0,3).map(i=><img key={i} src={i} alt="Sample home photo"/>)}</div>
    <div className="det"><div className="stack">
      <div><span className="tag">AED 0 Security Deposit</span> <span className="tag">Digital Ejari</span><h1>{x.id===1?'Cayan Tower · 2 BHK Marina View':x.title}</h1><p>{x.id===1?'Al Emreef Street, Dubai Marina · 4 min walk to Marina Walk & Tram':x.area+' · '+x.extra}</p></div>
      <div className="card line">{[['Bedrooms',x.beds],['Bathrooms',x.baths],['Area',x.sq+' sq.ft'],['Cheques','Monthly (none)']].map(([a,b])=><p key={a}><small>{a}</small><br/><b>{b}</b></p>)}</div>
      <div className="card"><h3>How Arvéna protects this lease</h3><div className="two-col"><div className="soft"><b>Zero Deposit for You</b><p>Skip the {aed(deposit(x))} upfront deposit. Pay a 2.5% monthly guarantor fee.</p></div><div className="soft"><b>1st-of-Month Landlord Guarantee</b><p>Arvéna pays the owner on the 1st and covers eligible verified damage, within policy limits.</p></div></div></div>
      <div className="card"><h3>Required for zero-deposit approval</h3><p>AECB credit score, 6-month bank statement, salary slips and Emirates ID.</p></div></div>
      <aside className="card side stack"><p className="line"><span>Monthly Rent</span><span className="tag">0% Deposit</span></p><h2>{aed(x.rent)}</h2>
        {rows.map(([a,b],i)=><p className="row" key={i}><span>{a}</span><span>{b}</span></p>)}
        <p className="card row" style={{background:'#f3efe7'}}><span>Upfront cash saved</span><b>{aed(deposit(x))}</b></p>
        <Link className="btn" to={`/verify?home=${x.id}`}>Apply with Zero Deposit</Link>
        <button className="alt" onClick={()=>setMsg('Demo: viewing request noted, nothing was sent.')}>Schedule in-person or video viewing</button><p role="status">{msg}</p></aside>
    </div></section>;
}
