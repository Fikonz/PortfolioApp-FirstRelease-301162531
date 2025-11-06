import { createContext, useContext, useState } from 'react';
import http from '../api/http';

const Ctx = createContext(null);
export const useAuth = () => useContext(Ctx);

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem('user') || 'null')
  );

  const signin = async (email, password) => {
    const { data } = await http.post('/auth/signin', { email, password });
    localStorage.setItem('token', data.token);
    localStorage.setItem('user', JSON.stringify(data.user));
    setUser(data.user);
    return data.user;
  };

  const signout = () => { localStorage.clear(); setUser(null); };

  return (
    <Ctx.Provider value={{ user, signin, signout }}>
      {children}
    </Ctx.Provider>
  );
}
