import { useState } from 'react';
import { useAuth } from '../context/AuthContext';

export default function SignIn() {
  const { signin } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [msg, setMsg] = useState('');

  const submit = async e => {
    e.preventDefault();
    try {
      await signin(email, password);
      setMsg('Signed in successfully!');
    } catch {
      setMsg('Invalid email or password');
    }
  };

  return (
    <div style={{maxWidth: 420, margin: '2rem auto'}}>
      <h2>Sign In</h2>
      <form onSubmit={submit}>
        <input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} style={{display:'block', width:'100%', margin:'8px 0'}}/>
        <input type="password" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} style={{display:'block', width:'100%', margin:'8px 0'}}/>
        <button>Sign In</button>
      </form>
      <p>{msg}</p>
    </div>
  );
}
