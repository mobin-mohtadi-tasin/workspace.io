import React, { createContext, useContext, useState } from 'react';

const AuthContext = createContext();

const DEFAULT_USER = {
  name: 'Alex Mercer',
  role: 'Senior Product Designer',
  email: 'alex.mercer@workspace.io',
  avatarColor: 'from-pink-500 to-rose-500',
  joinedDate: 'October 2025'
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(DEFAULT_USER);
  const [isAuthenticated, setIsAuthenticated] = useState(true);

  const login = (name, role, email) => {
    // Generate a random avatar color gradient
    const gradients = [
      'from-pink-500 to-rose-500',
      'from-purple-500 to-indigo-500',
      'from-blue-500 to-cyan-500',
      'from-emerald-500 to-teal-500',
      'from-amber-500 to-orange-500'
    ];
    const randomGradient = gradients[Math.floor(Math.random() * gradients.length)];

    setUser({
      name: name || 'Guest User',
      role: role || 'Contributor',
      email: email || 'guest@workspace.io',
      avatarColor: randomGradient,
      joinedDate: new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
    });
    setIsAuthenticated(true);
  };

  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
  };

  const updateUserProfile = (updatedFields) => {
    setUser((prev) => {
      if (!prev) return null;
      return { ...prev, ...updatedFields };
    });
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, login, logout, updateUserProfile }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
