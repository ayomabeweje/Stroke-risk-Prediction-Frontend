import { createContext, useState, useEffect,useContext } from 'react';
import { authService } from '../services/api';
import { objEmpty } from '../utils/helpers';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is logged in on mount
    const storedUser = localStorage.getItem('user');

    if (!objEmpty(storedUser)) {
      console.log("Store users", storedUser)
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const login = async (credentials) => {
  try {
    const response = await authService.login(credentials);
    if (!response.success) {
      return { 
        success: false, 
        error: error.response?.data?.detail || 'Login failed'
      };
    }

    const userData = {
      id: response.data.id,
      name: response.data.name,
      email: response.data.email,
    };
    console.log("uSER DARA", userData)
    localStorage.setItem('user', JSON.stringify(userData));
    setUser(userData);
    return { success: true };
  } catch (error) {
    return { 
      success: false, 
      error: error.response?.data?.detail || 'Login failed' // adjust key to match FastAPI error
    };
  }
};


  const register = async (userData) => {
    try {
      const response = await authService.register(userData);
      return { success: true, data: response.data };
    } catch (error) {
      return { 
        success: false, 
        error: error.response?.data?.message || 'Registration failed'
      };
    }
  };

  const logout = () => {
    authService.logout();
    setUser(null);
  };

  const value = {
    user,
    login,
    register,
    logout,
    isAuthenticated: !!user,
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}