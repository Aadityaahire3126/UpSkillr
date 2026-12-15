import React, {createContext, useContext, useMemo, useState} from 'react';
const AuthContext = createContext(null);
export function AuthProvider({children}) {
  const [token,setToken] = useState(()=>localStorage.getItem('upskill_token'));
  const [user,setUser] = useState(()=>{try{return JSON.parse(localStorage.getItem('upskill_user')||'null')}catch{return null}});
  function signIn(data) {
    if (data.token) { localStorage.setItem('upskill_token',data.token); setToken(data.token); }
    if (data.user) { localStorage.setItem('upskill_user',JSON.stringify(data.user)); setUser(data.user); }
  }
  function signOut() { localStorage.removeItem('upskill_token'); localStorage.removeItem('upskill_user'); setToken(null); setUser(null); }
  const value = useMemo(()=>({token,user,isAuthenticated:Boolean(token),signIn,signOut}),[token,user]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
export function useAuth(){const value=useContext(AuthContext);if(!value)throw new Error('useAuth must be used inside AuthProvider');return value;}
