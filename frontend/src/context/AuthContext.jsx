import { createContext, useContext, useEffect, useState } from 'react';
import { authService } from '../services/authService';
import { api, token } from '../services/api';
const Ctx = createContext();
export const useAuth = () => useContext(Ctx);
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null), [loading, setLoading] = useState(!!token.get());
  useEffect(() => { if (token.get()) authService.me().then(setUser).catch(() => token.clear()).finally(() => setLoading(false)); }, []);
  useEffect(() => { const h = () => { authService.logout(); setUser(null); }; window.addEventListener('sf-unauth', h); return () => window.removeEventListener('sf-unauth', h); }, []);
  const value = {
    user, loading,
    login: async (e, p) => setUser(await authService.login(e, p)),
    register: async (n, e, p) => setUser(await authService.register(n, e, p)),
    logout: () => { authService.logout(); setUser(null); },
    updateProfile: async (body) => setUser((await api.put('/users/profile', body)).user),
  };
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
