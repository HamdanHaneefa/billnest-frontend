import { createContext, useContext, useState, useEffect } from 'react';
import { authService } from '../services';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [token, setToken] = useState(localStorage.getItem('authToken'));

  useEffect(() => {
    if (token) {
      loadUser();
    } else {
      setLoading(false);
    }
  }, [token]);

  const loadUser = async () => {
    try {
      // Check if using demo token
      if (token && token.startsWith('demo-token-')) {
        // Load user from localStorage for demo mode
        const storedUser = localStorage.getItem('demoUser');
        if (storedUser) {
          setUser(JSON.parse(storedUser));
          setLoading(false);
          return;
        }
      }
      
      const response = await authService.getCurrentUser();
      setUser(response.data);
    } catch (error) {
      console.error('Failed to load user:', error);
      // Don't logout on error in demo mode
      if (!token || !token.startsWith('demo-token-')) {
        logout();
      }
    } finally {
      setLoading(false);
    }
  };

  const login = async (credentials) => {
    try {
      // Demo mode - accepts any credentials or specific demo ones
      const demoEmail = 'admin@example.com';
      const demoPassword = 'password';
      
      // Allow demo credentials or any email/password for testing
      if (credentials.email && credentials.password) {
        // Create a mock token and user
        const mockToken = 'demo-token-' + Date.now();
        const mockUser = {
          id: 1,
          name: credentials.email === demoEmail ? 'Demo Admin' : 'User',
          email: credentials.email,
          role: 'admin'
        };
        
        localStorage.setItem('authToken', mockToken);
        localStorage.setItem('demoUser', JSON.stringify(mockUser));
        setToken(mockToken);
        setUser(mockUser);
        return { success: true };
      }
      
      // If backend is available, try real authentication
      const response = await authService.login(credentials);
      const { token, user } = response.data;
      localStorage.setItem('authToken', token);
      setToken(token);
      setUser(user);
      return { success: true };
    } catch (error) {
      // If backend fails, still allow demo login
      if (credentials.email && credentials.password) {
        const mockToken = 'demo-token-' + Date.now();
        const mockUser = {
          id: 1,
          name: 'Demo User',
          email: credentials.email,
          role: 'user'
        };
        
        localStorage.setItem('authToken', mockToken);
        localStorage.setItem('demoUser', JSON.stringify(mockUser));
        setToken(mockToken);
        setUser(mockUser);
        return { success: true };
      }
      
      return { 
        success: false, 
        error: error.response?.data?.message || 'Login failed. Please check your credentials.' 
      };
    }
  };

  const logout = () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('demoUser');
    setToken(null);
    setUser(null);
  };

  const value = {
    user,
    token,
    loading,
    login,
    logout,
    isAuthenticated: !!token,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
