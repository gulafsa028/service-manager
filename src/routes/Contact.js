import React, {useState} from 'react';


export default function Contact(){
const [form,setForm]=useState({name:'',email:'',message:''});
const [submissions,setSubmissions]=useState([]);


function handleSubmit(e){
e.preventDefault();
// Simple client-side validation
if(!form.name || !form.email) return alert('Name and email required');
// Mock reCAPTCHA check: (in real: integrate google reCAPTCHA)
const entry = {...form, date: new Date().toISOString()};
setSubmissions(prev=>[entry, ...prev]);
setForm({name:'',email:'',message:''});
alert('Message stored (mock).');
}


return (
<div>
<h2>Contact</h2>
<form onSubmit={handleSubmit} style={{maxWidth:600}}>
<input className="input" placeholder="Name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} />
<input className="input" placeholder="Email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} />
<textarea className="input" placeholder="Message" value={form.message} onChange={e=>setForm({...form,message:e.target.value})} />
{/* Placeholder for reCAPTCHA - explain in README how to add */}
<button className="btn" type="submit">Submit</button>
</form>


<h3>Mock submissions</h3>
<div>
{submissions.map((s,i)=> (
<div className="card" key={i} style={{marginBottom:8}}>
<div><strong>{s.name}</strong> — {s.email}</div>
<div>{s.message}</div>
<div style={{fontSize:12,color:'#666'}}>{s.date}</div>
</div>
))}
</div>
</div>
)
}