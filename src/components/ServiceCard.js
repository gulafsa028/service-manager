import React from 'react';
export default function ServiceCard({service}){
return (
<div className="card">
<img className="responsive" src={service.image} alt={service.title} />
<h3>{service.title}</h3>
<p>{service.description}</p>
<div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
<strong>{service.price}</strong>
<button className="btn">Book</button>
</div>
</div>
);
}