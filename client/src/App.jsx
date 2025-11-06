import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import AuthProvider from './context/AuthContext';
import SignIn from './pages/SignIn';
import Education from './pages/Education';
import Contact from './pages/Contact';

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <nav style={{display:'flex', gap:12, padding:'1rem'}}>
          <Link to="/">Home</Link>
          <Link to="/signin">Sign In</Link>
          <Link to="/education">Education</Link>
          <Link to="/contact">Contact</Link>
        </nav>
        <Routes>
          <Route path="/" element={<div style={{padding:'1rem'}}>Welcome to my Portfolio App</div>} />
          <Route path="/signin" element={<SignIn/>} />
          <Route path="/education" element={<Education/>} />
          <Route path="/contact" element={<Contact/>} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
