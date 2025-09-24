import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import blogsData from '../data/blogs.json';


export default function BlogDetails(){
const { id } = useParams();
const navigate = useNavigate();
const post = blogsData.find(b=> String(b.id) === String(id));
if(!post) return <div>Post not found — <button className="btn" onClick={()=>navigate(-1)}>Go Back</button></div>
return (
<div>
<button className="btn" onClick={()=>navigate(-1)}>Back</button>
<h2>{post.title}</h2>
<img className="responsive" src={post.image} alt={post.title} />
<p>{post.content}</p>
</div>
)
}