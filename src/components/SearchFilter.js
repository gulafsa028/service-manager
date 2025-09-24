import React from 'react';
export default function SearchFilter({value,onChange,children}){
return (
<div>
<div className="searchbar">
<input className="input" placeholder="Search..." value={value} onChange={e=>onChange(e.target.value)} />
{children}
</div>
</div>
);
}