import {useState} from 'react';
import {Link} from 'react-router-dom';
const u=id=>`https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1400&q=80`;
const L=['/img/interior.jpg','/img/downtown.jpg','/img/bay.jpg','/img/villa.jpg'];
// Remote Dubai photo, with a local photo if it cannot load
export const Pic=({id,n=0,alt='Dubai skyline and buildings'})=><img className="pic2" loading="lazy" src={u(id)} alt={alt} onError={e=>{e.currentTarget.onerror=null;e.currentTarget.src=L[n%4]}}/>;
const Cards=({items})=><div className="two-col">{items.map(([a,b])=><div className="card" key={a}><h3>{a}</h3><p>{b}</p></div>)}</div>;
const Sec=({title,text,children,lav})=><section className={lav?'lav':''}><h2>{title}</h2>{text&&<p>{text}</p>}<br/>{children}</section>;
const Band=({title,text,id,n,to,cta})=><section className="split"><div><h2>{title}</h2><p>{text}</p><br/><Link className="btn" to={to}>{cta}</Link></div><Pic id={id} n={n}/></section>;

export const Problem=()=><Sec lav title="Renting without the upfront burden" text="A deposit, post-dated cheques and move-out disputes make renting hard. Arvéna sits between landlord and tenant as guarantor.">
  <Cards items={[['The problem','Tenants lock up cash in a deposit. Landlords still risk late rent and damage.'],['Our answer','Approved tenants pay AED 0 deposit. Arvéna takes on the agreed risk.'],['For landlords','Rent on the 1st of every month, as the signed agreement sets out.'],['How we earn','A small percentage fee from both tenant and landlord.']]}/></Sec>;

export const Categories=()=><Sec title="Find the home that suits your life" text="Sample categories for demo.">
  <div className="tiles">{[['Apartments','1580674684081-7617fbf3d745'],['Villas','1518684079-3c830dcef090'],['Studios','1745750434535-5943ef2fd31a'],['Furnished homes','1611577810610-642f8ac05c32']].map(([t,id],i)=><Link key={t} to="/rent" className="tile"><Pic id={id} n={i} alt="Dubai photo"/><b>{t}</b></Link>)}</div></Sec>;

export const Journey=()=><Sec lav title="How Arvéna works">
  <div className="two-col">{[['Tenants',['Search homes','Book a viewing online','Submit credit score, bank statements and salary slips','Get approved','Sign digitally and move in with AED 0 deposit']],['Landlords',['List your property','We verify it','Review approved tenants','Sign the agreement','Receive rent on the 1st']]].map(([t,s])=><div className="card" key={t}><h3>{t}</h3><ol>{s.map(x=><li key={x}>{x}</li>)}</ol></div>)}</div></Sec>;

export const Areas=()=><Sec title="Explore Dubai neighbourhoods">
  <div className="tiles">{[['Downtown Dubai','1708361089093-beef4c4584e7'],['Dubai Marina','1580674684081-7617fbf3d745'],['Business Bay','1745750434535-5943ef2fd31a'],['Palm Jumeirah','1518684079-3c830dcef090']].map(([t,id],i)=><Link key={t} to={'/rent?area='+encodeURIComponent(t)} className="tile"><Pic id={id} n={i} alt="Dubai photo"/><b>{t}</b></Link>)}</div></Sec>;

export const Faq=()=><section className="faq"><div className="faq-side"><h2>Common questions</h2><p>Deposit, payments, damage and approval, answered in plain words.</p><Link className="btn" to="/verify">Check your eligibility</Link></div>
  <div>{[['Do I pay a security deposit?','No, if you are approved for the Arvéna guarantee.'],['What if a tenant stops paying?','The landlord is paid as agreed and Arvéna recovers the amount from the tenant.'],['What damage is covered?','Eligible verified damage within limits. Normal wear and tear is not covered.'],['How does Arvéna earn?','A small share of the rent: 2.5% from the tenant and 2.0% from the landlord each month.'],['Who carries the risk?','Arvéna does. That is why only tenants with a good credit history and enough income are approved.'],['Who can get approved?','Tenants who pass credit score, bank statement and salary checks.']].map(([q,a],i)=><details name="faq" key={q} open={i===0}><summary>{q}</summary><p>{a}</p></details>)}</div></section>;

export const Checks=()=><><Band title="Verify once, rent with confidence" text="We approve only tenants who can comfortably afford the rent. That is how the risk stays under control." id="1512453979798-5ea266f8880c" n={1} to="/verify" cta="Get Verified"/>
  <Sec lav title="What we check"><Cards items={[['Credit score','AECB credit history and repayment record.'],['Bank statements','Six months of income and spending.'],['Salary slips','Stable income compared with the rent.'],['Identity and job','Emirates ID or passport and employer confirmation.']]}/></Sec></>;

export function Payout(){
  const [r,setR]=useState(12000);const f=n=>'AED '+Math.round(n).toLocaleString('en');
  return <Sec title="Calculate your payout" text="Example fees: landlord 2%, tenant 2.5%."><div className="card stack"><input type="number" min="0" value={r} aria-label="Monthly rent in AED" onChange={e=>setR(Math.max(0,+e.target.value))}/><p>Landlord receives <b>{f(r*0.98)}</b> a month.</p><p>Tenant pays <b>{f(r*1.025)}</b> a month.</p></div></Sec>;
}
export const LandlordIntro=()=><><Band title="Your property, rent on the 1st" text="List once, meet verified tenants and follow payments in one place." id="1518684079-3c830dcef090" n={3} to="/how-it-works" cta="See how it works"/>
  <Sec lav title="Why landlords choose a guarantee"><Cards items={[['Guaranteed rent','Paid monthly under the agreement.'],['Damage protection','Eligible repairs within policy limits.'],['Default protection','Arvéna handles approved tenant defaults.'],['Digital management','Applications, agreement and payouts online.']]}/></Sec></>;
