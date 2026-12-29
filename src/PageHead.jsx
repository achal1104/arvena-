import {Link} from 'react-router-dom';
const Img=({n,...p})=><img src={`/img/${n}.jpg`} alt="" {...p}/>;
const Text=({title,text,to,cta})=><div className="ph-text"><h1>{title}</h1><p>{text}</p><Link className="pill" to={to}>{cta} <i>↗</i></Link></div>;
const Chips=({items})=>items.map((t,i)=><span key={t} className={'chip c'+i}>✓ {t}</span>);
const HEAD={
 // full photo with a sliding glass panel
 '/how-it-works':()=><div className="ph ph-how"><Img n="interior" className="ph-bg"/><Text title="Renting made simple for both sides" text="We connect landlords and tenants, and stand guarantor between them." to="/rent" cta="Browse homes"/></div>,
 // centred title over a fan of photos
 '/rent':()=><div className="ph ph-rent"><Text title="Find your zero-deposit home" text="Villas, townhouses and apartments across Dubai." to="/verify" cta="Get verified"/><div className="fan">{['downtown','villa','bay'].map(n=><Img key={n} n={n}/>)}</div></div>,
 // arched photo with checks popping in
 '/verify':()=><div className="ph ph-verify"><Text title="Get verified once, rent with ease" text="Three checks stand between you and a zero-deposit home." to="/rent" cta="See homes first"/><div className="arch"><Img n="downtown"/><Chips items={['Credit score','Bank statement','Salary slips']}/></div></div>,
 // round photo with orbiting ring
 '/protection':()=><div className="ph ph-zero"><div className="orb"><Img n="villa"/><Chips items={['AED 0 deposit','Rent on the 1st','Damage cover']}/></div><Text title="Keep your savings, skip the deposit" text="Arvéna guarantees the rent and covers eligible damage, for a small monthly fee." to="/verify" cta="Check eligibility"/></div>,
 // black hero with a moving photo strip
 '/landlords':()=><div className="ph ph-owner"><Text title="Your rent, guaranteed on the 1st" text="Verified tenants, damage cover and help when a tenant defaults." to="/how-it-works" cta="How it works"/><div className="strip"><div>{[0,1].flatMap(k=>['villa','townhouse','gardenvilla','nightskyline','interior'].map(n=><Img key={k+n} n={n}/>))}</div></div></div>};
export default function PageHead({path}){const H=HEAD[path];return H?<H/>:null}
