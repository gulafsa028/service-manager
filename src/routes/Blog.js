import React, {useEffect, useState} from 'react';
import BlogCard from '../components/BlogCard';
import SearchFilter from '../components/SearchFilter';
import blogsData from '../data/blogs.json';


export default function Blog(){
const [query,setQuery]=useState('');
const [blogs,setBlogs]=useState([]);


useEffect(()=>{ setBlogs(blogsData); },[]);


const filtered = blogs.filter(b=> (b.title + b.excerpt).toLowerCase().includes(query.toLowerCase()));


return (
<div>
<h2>Blog</h2>
<SearchFilter value={query} onChange={setQuery} />
<div className="grid">
{filtered.map(b=> <BlogCard key={b.id} post={b} />)}
</div>
</div>
)
}