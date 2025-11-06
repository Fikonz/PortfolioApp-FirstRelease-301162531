import { useState } from 'react';
import http from '../api/http';

export default function Contact() {
  const [f, setF] = useState({ name:'', email:'', subject:'', message:'' });
  const [ok, setOk] = useState('');

  const submit = async e => {
    e.preventDefault();
    await http.post('/contact', f);
    setOk('Message sent!');
    setF({ name:'', email:'', subject:'', message:'' });
  };

  const bind = k => ({ value: f[k], onChange: e=>setF({...f, [k]: e.target.value}) });

  return (
    <div style={{maxWidth: 520, margin:'2rem auto'}}>
      <h2>Contact</h2>
      <form onSubmit={submit}>
        <input placeholder="Name" {...bind('name')} style={{display:'block', width:'100%', margin:'8px 0'}}/>
        <input placeholder="Email" {...bind('email')} style={{display:'block', width:'100%', margin:'8px 0'}}/>
        <input placeholder="Subject" {...bind('subject')} style={{display:'block', width:'100%', margin:'8px 0'}}/>
        <textarea placeholder="Message" {...bind('message')} style={{display:'block', width:'100%', margin:'8px 0', height:120}}/>
        <button>Send</button>
      </form>
      <p>{ok}</p>
    </div>
  );
}
