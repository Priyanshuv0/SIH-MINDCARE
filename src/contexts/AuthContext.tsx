import React, { createContext, useContext, useState } from 'react';

interface User {
  id: string;
  email?: string;
  phone?: string;
  name: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (credentials: any) => Promise<void>;
  register: (userData: any) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);

  const login = async (credentials: any) => {
    // Mock login logic - in production, integrate with Supabase Auth
    const mockUser: User = {
      id: '1',
      email: credentials.email,
      phone: credentials.phone,
      name: 'Student User'
    };
    setUser(mockUser);
  };

  const register = async (userData: any) => {
    // Mock registration logic - in production, integrate with Supabase Auth
    const newUser: User = {
      id: Date.now().toString(),
      email: userData.email,
      phone: userData.phone,
      name: userData.name || 'New Student'
    };
    setUser(newUser);
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{
      user,
      isAuthenticated: !!user,
      login,
      register,
      logout
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};