import React, {useEffect, useState} from 'react';
import ServiceCard from '../components/ServiceCard';
import SearchFilter from '../components/SearchFilter';
import servicesData from '../data/services.json';


export default function Services(){
const [query,setQuery] = useState('');
const [category,setCategory] = useState('All');
const [minPrice,setMinPrice]=useState('');
const [services,setServices]=useState([]);


useEffect(()=>{
// Load from local JSON (for WP REST: replace with axios.get('/wp-json/your-endpoint') )
setServices(servicesData);
},[]);


const filtered = services.filter(s=>{
const matchQ = (s.title + s.description).toLowerCase().includes(query.toLowerCase());
const matchCat = category==='All' ? true : s.category===category;
const numericPrice = Number(String(s.price).replace(/[^0-9]/g,'')) || 0;
const matchPrice = minPrice ? numericPrice >= Number(minPrice) : true;
return matchQ && matchCat && matchPrice;
});


const categories = ['All', ...Array.from(new Set(services.map(s=>s.category)))]


return (
<div>
<h2>Services</h2>
<SearchFilter value={query} onChange={setQuery}>
<select value={category} onChange={e=>setCategory(e.target.value)}>
{categories.map(c=> <option key={c} value={c}>{c}</option>)}
</select>
<input className="input" placeholder="Min price (numbers)" value={minPrice} onChange={e=>setMinPrice(e.target.value)} />
</SearchFilter>


<div className="grid">
{filtered.map(s=> <ServiceCard key={s.id} service={s} />)}
</div>
</div>
)
}