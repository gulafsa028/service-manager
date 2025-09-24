
import React from 'react';
import { Link } from 'react-router-dom';
export default function BlogCard({post}){
return (
<div className="card">
<img className="responsive" src={post.image} alt={post.title} />
<h3>{post.title}</h3>
<p>{post.excerpt}</p>
<Link to={`/blog/${post.id}`} className="btn">Read More</Link>
</div>
);
}