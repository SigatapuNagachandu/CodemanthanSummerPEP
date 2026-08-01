import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../services/api.js';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try {
      const savedUser = localStorage.getItem('codemanthan_user');
      return savedUser && savedUser !== 'undefined' ? JSON.parse(savedUser) : null;
    } catch (e) {
      console.error('Failed to parse user from localStorage:', e);
      localStorage.removeItem('codemanthan_user');
      return null;
    }
  });
  const [token, setToken] = useState(() => localStorage.getItem('codemanthan_token') || null);
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null); // { type: 'success' | 'error', message: string }

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 4500);
  };

  useEffect(() => {
    // Verify token and fetch latest user profile on mount
    const checkUser = async () => {
      if (token) {
        try {
          const res = await api.get('/auth/me');
          if (res.data.success) {
            setUser(res.data.user);
            localStorage.setItem('codemanthan_user', JSON.stringify(res.data.user));
          }
        } catch (error) {
          console.error('Session check failed:', error);
          logout();
        }
      }
    };
    checkUser();
  }, [token]);

  const login = async (email, password) => {
    setLoading(true);
    try {
      const res = await api.post('/auth/login', { email, password });
      if (res.data.success) {
        setToken(res.data.token);
        setUser(res.data.user);
        localStorage.setItem('codemanthan_token', res.data.token);
        localStorage.setItem('codemanthan_user', JSON.stringify(res.data.user));
        showToast(`OPERATION SUCCESS Logged in securely: ${res.data.user.name}!`, 'success');
        return { success: true, user: res.data.user };
      }
    } catch (error) {
      const msg = error.response?.data?.message || 'Login failed. Please verify credentials.';
      showToast(`OPERATION ERROR ${msg}`, 'error');
      return { success: false, message: msg };
    } finally {
      setLoading(false);
    }
  };

  const signup = async (userData) => {
    setLoading(true);
    try {
      const res = await api.post('/auth/signup', userData);
      if (res.data.success) {
        setToken(res.data.token);
        setUser(res.data.user);
        localStorage.setItem('codemanthan_token', res.data.token);
        localStorage.setItem('codemanthan_user', JSON.stringify(res.data.user));
        showToast(`OPERATION SUCCESS Account created securely: ${res.data.user.name}!`, 'success');
        return { success: true, user: res.data.user };
      }
    } catch (error) {
      const msg = error.response?.data?.message || 'Registration failed. Please try again.';
      showToast(`OPERATION ERROR ${msg}`, 'error');
      return { success: false, message: msg };
    } finally {
      setLoading(false);
    }
  };

  const demoLogin = async (roleType) => {
    const credentialsMap = {
      participant: { email: 'candidate@codemanthan.com', password: 'password123', label: 'Candidate' },
      organizer: { email: 'organizer@codemanthan.com', password: 'password123', label: 'Organizer' },
      judge: { email: 'judge@codemanthan.com', password: 'password123', label: 'Proctor/Judge' },
      admin: { email: 'admin@codemanthan.com', password: 'password123', label: 'Admin' },
    };
    const creds = credentialsMap[roleType] || credentialsMap.participant;
    showToast(`Initiating instant ${creds.label} demo authentication...`, 'success');
    return await login(creds.email, creds.password);
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem('codemanthan_token');
    localStorage.removeItem('codemanthan_user');
    showToast('OPERATION SUCCESS Signed out securely from CodeManthan Platform.', 'success');
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        login,
        signup,
        demoLogin,
        logout,
        showToast,
        toast,
        isAuthenticated: !!token && !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
