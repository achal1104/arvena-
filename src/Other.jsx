import Feature from './Feature';
import {Link} from 'react-router-dom';
import {Journey,Faq,Checks,Payout,LandlordIntro} from './Content';
export const Model=()=><section className="lav"><h2>Zero deposit for tenants. 1st-of-month certainty for landlords.</h2><br/><div className="two-col">
  {[['1st-of-month rent payout','Paid under the signed agreement, even if an approved tenant defaults.'],['Property damage protection','Eligible verified damage, within policy limits and exclusions.'],['3-signal tenant underwriting','AECB credit score, bank statements and salary slips.'],['Small % fee, zero deposit','Tenant 2.5% and landlord 2.0% a month. Deposit AED 0.']].map(([a,b])=><div className="card" key={a}><h3>{a}</h3><p>{b}</p></div>)}</div></section>;
export const Owner=()=><section><div className="own split"><div><h2>List your Dubai property with 1st-of-month rent guaranteed</h2><p>Track applications, sign Ejari digitally and receive rent on the 1st.</p><br/><Link className="btn" to="/landlords">List property now</Link></div><img src="/img/owner.jpg" alt="Property owner in Dubai"/></div></section>;
export const Protection=()=><><Model/><Feature v="zero"/>
  <section><h2>Traditional renting vs Arvéna</h2><br/><div className="card scroll"><table><thead><tr><th></th><th>Traditional</th><th>With Arvéna</th></tr></thead><tbody>
    {[['Security deposit','Large upfront amount','AED 0'],['Tenant defaults','Landlord chases the tenant','Arvéna pays the landlord'],['House damage','Disputes over the deposit','Arvéna covers verified damage, within limits'],['Rent date','Depends on the tenant','1st of every month'],['Fee','None, but cash is locked','Tenant 2.5%, landlord 2.0% a month']].map(([a,b,c])=><tr key={a}><th>{a}</th><td>{b}</td><td>{c}</td></tr>)}</tbody></table></div></section>
  <Payout/></>;
export const HowItWorks=()=><><Journey/><Feature v="how"/><Checks/><Faq/></>;
