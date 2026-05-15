import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

const ADMIN_USER = 'admin';
const ADMIN_PASS = '123456';
const SESSION_KEY = 'cdp_admin_session';

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return localStorage.getItem(SESSION_KEY) === 'true';
  });

  const login = (usuario, clave) => {
    // En producción esto debería validarse contra Supabase
    if (usuario === ADMIN_USER && clave === ADMIN_PASS) {
      localStorage.setItem(SESSION_KEY, 'true');
      setIsAuthenticated(true);
      return true;
    }
    return false;
  };

  const logout = () => {
    localStorage.removeItem(SESSION_KEY);
    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
