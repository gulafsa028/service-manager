import React from 'react';
import { NavLink } from 'react-router-dom';
export default function Navbar(){
return (
<nav className="nav">
<div style={{fontWeight:700}}>Service Manager</div>
<div>
<NavLink to="/">Home</NavLink>
<NavLink to="/services">Services</NavLink>
<NavLink to="/blog">Blog</NavLink>
<NavLink to="/contact">Contact</NavLink>
</div>
</nav>
);
}