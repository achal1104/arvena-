import {useState,useEffect} from 'react';
import {createRoot} from 'react-dom/client';
import {BrowserRouter,Routes,Route,Link,NavLink,useLocation,useNavigate,useSearchParams,useParams} from 'react-router-dom';
import {homes,aed,deposit} from './data';
import Home from './Home';
import Rent from './Rent';
import Detail from './Detail';
import {Protection,HowItWorks} from './Other';
import {Verify,Landlords} from './Pages';
import {useReveal} from './fx';
import PageHead from './PageHead';
import More from './More';
import '@fontsource-variable/manrope/wght.css';
import './index.css';

const nav=[['/','Home'],['/how-it-works','How It Works'],['/rent','Rent Homes'],['/featured','Featured Home'],['/protection','Zero-Deposit'],['/verify','Get Verified'],['/landlords','For Landlords']];
function Layout(){
  const {pathname}=useLocation();useReveal(pathname);const [open,setOpen]=useState(false);
  useEffect(()=>{document.body.className=pathname==='/'?'h':'';setOpen(false);scrollTo(0,0)},[pathname]);
  useEffect(()=>{const f=()=>document.documentElement.classList.toggle('s',scrollY>40);f();addEventListener('scroll',f,{passive:true});return ()=>removeEventListener('scroll',f)},[pathname]);
  return <>
    <div className="top"><header><Link to="/"><b className="logo"><svg viewBox="0 0 24 24" width="34" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M3 21V9l6-3v15M9 21V3l7 4v14M16 21V12l5 2v7M2 21h20"/></svg>ARVÉNA</b></Link>
      <button id="menu" type="button" aria-label={open?'Close menu':'Open menu'} aria-expanded={open} onClick={()=>setOpen(!open)}><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d={open?'M6 6l12 12M18 6L6 18':'M4 7h16M4 12h16M4 17h16'}/></svg></button>
      <nav className={open?'open':''}>{nav.map(([to,t])=><NavLink key={to} to={to} className={({isActive})=>isActive?'on':''}>{t}</NavLink>)}</nav>
      <Link className="go" to="/verify">Get Verified <i>↗</i></Link></header></div>
    <main key={pathname} className="page"><PageHead path={pathname}/><Routes>
      <Route path="/" element={<Home/>}/><Route path="/rent" element={<Rent/>}/>
      <Route path="/featured" element={<Detail/>}/><Route path="/homes/:id" element={<Detail/>}/>
      <Route path="/how-it-works" element={<HowItWorks/>}/>
      <Route path="/protection" element={<Protection/>}/><Route path="/verify" element={<Verify/>}/>
      <Route path="/landlords" element={<Landlords/>}/><Route path="*" element={<section><h1>Page not found</h1></section>}/>
    </Routes><More path={pathname}/></main>
    <footer><div className="cols">
      <div><b>Arvéna</b><p>A rental guarantor that connects landlords and tenants, with no security deposit.</p></div>
      {[['Explore',[['/rent','Rent homes'],['/featured','Featured home'],['/how-it-works','How it works']]],['Tenants',[['/protection','Zero-deposit plan'],['/verify','Get verified']]],['Landlords',[['/landlords','Owner dashboard'],['/protection','Rent guarantee']]]].map(([h,l])=><div key={h}><b>{h}</b>{l.map(([to,t])=><Link key={t} to={to}>{t}</Link>)}</div>)}
    </div><small>Fees: tenant 2.5%, landlord 2.0% a month. Damage cover is subject to limits and exclusions. Demo website: no real checks or payments. © 2026 Arvéna.</small></footer>
  </>;
}
createRoot(document.getElementById('root')).render(<BrowserRouter><Layout/></BrowserRouter>);
