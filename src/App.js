import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './routes/Home';
import Services from './routes/Services';
import Blog from './routes/Blog';
import BlogDetails from './routes/BlogDetails';
import Contact from './routes/Contact';


export default function App(){
return (
<div className="app">
<Navbar />
<main className="container">
<Routes>
<Route path="/" element={<Home />} />
<Route path="/services" element={<Services />} />
<Route path="/blog" element={<Blog />} />
<Route path="/blog/:id" element={<BlogDetails />} />
<Route path="/contact" element={<Contact />} />
</Routes>
</main>
</div>
);
}