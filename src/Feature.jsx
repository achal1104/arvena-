// import {useState} from 'react';
// import {Link} from 'react-router-dom';
// import {useAuto} from './fx';
// const V={
//  home:{title:'Rent your home without a security deposit',text:'Arvéna stands guarantor for approved tenants, so your savings stay with you.',btn:['/rent','View homes to rent'],more:['/how-it-works','How renting works'],
//   slides:[['interior','Family homes','Bright, roomy homes with AED 0 deposit.'],['downtown','Downtown living','Wake up to a Burj Khalifa view.'],['bay','Premium apartments','High ceilings and open city views.']]},
//  how:{title:'One simple process from search to move in',text:'Find a home, get verified once, sign online and move in.',btn:['/verify','Get verified'],more:['/rent','Browse homes'],
//   slides:[['villa','Find a home','Search by area, budget and bedrooms.'],['gardenvilla','Get verified','Credit score, bank statement and salary slips.'],['interior','Move in','Sign digitally and pay AED 0 deposit.']]},
//  zero:{title:'Keep your cash, not a locked deposit',text:'The traditional 5-month deposit is replaced by our guarantee and a small monthly fee.',btn:['/verify','Check eligibility'],more:['/how-it-works','See the process'],
//   slides:[['townhouse','AED 0 deposit','Approved tenants pay no security deposit.'],['residence','Damage covered','Eligible damage is paid, within limits.'],['interior','Small fee','Tenant 2.5% and landlord 2.0% a month.']]},
//  owner:{title:'Your rent arrives on the 1st of every month',text:'If an approved tenant defaults, Arvéna pays you and recovers the money from the tenant.',btn:['/how-it-works','How it works for owners'],more:['/protection','What is covered'],
//   slides:[['villa','Guaranteed rent','Paid monthly under the signed agreement.'],['gardenvilla','Damage protection','Eligible repairs within policy limits.'],['townhouse','Verified tenants','Credit and income checked first.']]}};
// export default function Feature({v}){
//   const c=V[v],n=c.slides.length;const [i,setI]=useState(0);const [img,h,t]=c.slides[i];
//   const {paused,hold}=useAuto(()=>setI((i+1)%n),i);
//   return <section className="feature">
//     <div className={paused?'slider paused':'slider'} {...hold}><img key={img} src={`/img/${img}.jpg`} alt={h}/><div className="cap" key={h}><h3>{h}</h3><p>{t}</p></div>
//       <div className="arrows"><button aria-label="Previous slide" onClick={()=>setI((i+n-1)%n)}>‹</button><button aria-label="Next slide" onClick={()=>setI((i+1)%n)}>›</button></div>
//       <div className="bar">{c.slides.map((s,k)=><i key={s[1]} className={k===i?'on':''}/>)}</div></div>
//     <div className="panel"><h2>{c.title}</h2><p>{c.text}</p><Link className="white" to={c.btn[0]}>{c.btn[1]}</Link><Link className="more" to={c.more[0]}>{c.more[1]} →</Link>
//       <svg viewBox="0 0 120 80" width="150" aria-hidden="true"><rect x="8" y="4" width="104" height="72" rx="14" fill="#eef0fb"/><g stroke="#e8b423" strokeWidth="9" fill="none" strokeLinecap="round"><circle cx="42" cy="40" r="14"/><path d="M56 40h38M82 40v13M94 40v10"/></g></svg></div></section>;
// }
import {useState} from 'react';
import {Link} from 'react-router-dom';
import {useAuto} from './fx';
const V={
 home:{head:'Why rent with Arvéna',title:'Rent your home without a security deposit',text:'Arvéna stands guarantor for approved tenants, so your savings stay with you.',btn:['/rent','View homes to rent'],more:['/how-it-works','How renting works'],
  slides:[['interior','Family homes','Bright, roomy homes with AED 0 deposit.'],['downtown','Downtown living','Wake up to a Burj Khalifa view.'],['bay','Premium apartments','High ceilings and open city views.']]},
 how:{head:'How renting works',title:'One simple process from search to move in',text:'Find a home, get verified once, sign online and move in.',btn:['/verify','Get verified'],more:['/rent','Browse homes'],
  slides:[['villa','Find a home','Search by area, budget and bedrooms.'],['gardenvilla','Get verified','Credit score, bank statement and salary slips.'],['interior','Move in','Sign digitally and pay AED 0 deposit.']]},
 zero:{head:'Zero-deposit renting',title:'Keep your cash, not a locked deposit',text:'The traditional 5-month deposit is replaced by our guarantee and a small monthly fee.',btn:['/verify','Check eligibility'],more:['/how-it-works','See the process'],
  slides:[['townhouse','AED 0 deposit','Approved tenants pay no security deposit.'],['residence','Damage covered','Eligible damage is paid, within limits.'],['interior','Small fee','Tenant 2.5% and landlord 2.0% a month.']]},
 owner:{head:'For property owners',title:'Your rent arrives on the 1st of every month',text:'If an approved tenant defaults, Arvéna pays you and recovers the money from the tenant.',btn:['/how-it-works','How it works for owners'],more:['/protection','What is covered'],
  slides:[['villa','Guaranteed rent','Paid monthly under the signed agreement.'],['gardenvilla','Damage protection','Eligible repairs within policy limits.'],['townhouse','Verified tenants','Credit and income checked first.']]}};
export default function Feature({v}){
  const c=V[v],n=c.slides.length;const [i,setI]=useState(0);const [img,h,t]=c.slides[i];
  const {paused,hold}=useAuto(()=>setI((i+1)%n),i);
  return <>
    <h2 style={{margin:'48px 4% 0',textAlign:'center',fontSize:'clamp(1.8rem,3.5vw,3rem)'}}>{c.head}</h2>
    <section className="feature" style={{marginTop:20}}>
      <div className={paused?'slider paused':'slider'} {...hold}><img key={img} src={`/img/${img}.jpg`} alt={h}/><div className="cap" key={h}><h3>{h}</h3><p>{t}</p></div>
        <div className="arrows"><button aria-label="Previous slide" onClick={()=>setI((i+n-1)%n)}>‹</button><button aria-label="Next slide" onClick={()=>setI((i+1)%n)}>›</button></div>
        <div className="bar">{c.slides.map((s,k)=><i key={s[1]} className={k===i?'on':''}/>)}</div></div>
      <div className="panel"><h2>{c.title}</h2><p>{c.text}</p><Link className="white" to={c.btn[0]}>{c.btn[1]}</Link><Link className="more" to={c.more[0]}>{c.more[1]} →</Link>
        <svg viewBox="0 0 120 80" width="150" aria-hidden="true"><rect x="8" y="4" width="104" height="72" rx="14" fill="#eef0fb"/><g stroke="#e8b423" strokeWidth="9" fill="none" strokeLinecap="round"><circle cx="42" cy="40" r="14"/><path d="M56 40h38M82 40v13M94 40v10"/></g></svg></div>
    </section>
  </>;
}