import {Link} from 'react-router-dom';
import {aed,deposit} from './data';
export default function Card({x}){
  return <article className="card home pc">
    <img src={x.img} alt={x.title}/><span className="badge">AED 0 Deposit</span>{x.tag&&<span className="badge r">{x.tag}</span>}
    <div><p className="line"><small>{x.area}</small><span className="green">{x.status}</span></p>
      <h3>{x.title}</h3><p>{x.beds} Bed{x.beds>1?'s':''} · {x.baths} Baths · {x.sq.toLocaleString('en')} sq.ft · {x.extra}</p>
      <div className="price line"><span>{aed(x.rent)}/mo<br/><small>Saves about {aed(deposit(x))} deposit</small></span><Link className="btn" to={`/homes/${x.id}`}>View home</Link></div>
    </div></article>;
}
