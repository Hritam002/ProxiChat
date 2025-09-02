import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface User {
  id: string;
  username: string;
  status: 'online' | 'offline' | 'dnd';
  lastSeen: Date;
  device: string;
  joinedAt: Date;
}

interface AuthContextType {
  user: User | null;
  users: User[];
  login: (username: string, password: string) => boolean;
  register: (username: string, password: string) => boolean;
  logout: () => void;
  updateStatus: (status: User['status']) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<User | null>(null);
  const [users, setUsers] = useState<User[]>([]);

  useEffect(() => {
    const storedUser = localStorage.getItem('proxichat_user');
    const storedUsers = localStorage.getItem('proxichat_users');
    
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    
    if (storedUsers) {
      setUsers(JSON.parse(storedUsers));
    } else {
      // Initialize with some mock users
      const mockUsers = [
        {
          id: '2',
          username: 'sarah_mobile',
          status: 'online' as const,
          lastSeen: new Date(),
          device: 'iPhone 15',
          joinedAt: new Date(Date.now() - 86400000)
        },
        {
          id: '3',
          username: 'mike_laptop',
          status: 'offline' as const,
          lastSeen: new Date(Date.now() - 3600000),
          device: 'MacBook Pro',
          joinedAt: new Date(Date.now() - 172800000)
        },
        {
          id: '4',
          username: 'emma_tablet',
          status: 'dnd' as const,
          lastSeen: new Date(Date.now() - 1800000),
          device: 'Galaxy Tab',
          joinedAt: new Date(Date.now() - 259200000)
        }
      ];
      setUsers(mockUsers);
      localStorage.setItem('proxichat_users', JSON.stringify(mockUsers));
    }
  }, []);

  const getDeviceInfo = () => {
    const userAgent = navigator.userAgent;
    if (userAgent.includes('iPhone')) return 'iPhone';
    if (userAgent.includes('iPad')) return 'iPad';
    if (userAgent.includes('Android')) return 'Android Device';
    if (userAgent.includes('Mac')) return 'Mac';
    if (userAgent.includes('Windows')) return 'Windows PC';
    return 'Unknown Device';
  };

  const login = (username: string, password: string): boolean => {
    const existingUsers = JSON.parse(localStorage.getItem('proxichat_users') || '[]');
    const foundUser = existingUsers.find((u: User) => u.username === username);
    
    if (foundUser) {
      const updatedUser = { ...foundUser, status: 'online' as const, lastSeen: new Date() };
      setUser(updatedUser);
      localStorage.setItem('proxichat_user', JSON.stringify(updatedUser));
      return true;
    }
    
    return false;
  };

  const register = (username: string, password: string): boolean => {
    const existingUsers = JSON.parse(localStorage.getItem('proxichat_users') || '[]');
    
    if (existingUsers.some((u: User) => u.username === username)) {
      return false; // Username already exists
    }
    
    const newUser: User = {
      id: Date.now().toString(),
      username,
      status: 'online',
      lastSeen: new Date(),
      device: getDeviceInfo(),
      joinedAt: new Date()
    };
    
    const updatedUsers = [...existingUsers, newUser];
    setUsers(updatedUsers);
    setUser(newUser);
    localStorage.setItem('proxichat_users', JSON.stringify(updatedUsers));
    localStorage.setItem('proxichat_user', JSON.stringify(newUser));
    return true;
  };

  const logout = () => {
    if (user) {
      const updatedUsers = users.map(u => 
        u.id === user.id ? { ...u, status: 'offline' as const, lastSeen: new Date() } : u
      );
      setUsers(updatedUsers);
      localStorage.setItem('proxichat_users', JSON.stringify(updatedUsers));
    }
    setUser(null);
    localStorage.removeItem('proxichat_user');
  };

  const updateStatus = (status: User['status']) => {
    if (user) {
      const updatedUser = { ...user, status, lastSeen: new Date() };
      const updatedUsers = users.map(u => u.id === user.id ? updatedUser : u);
      
      setUser(updatedUser);
      setUsers(updatedUsers);
      localStorage.setItem('proxichat_user', JSON.stringify(updatedUser));
      localStorage.setItem('proxichat_users', JSON.stringify(updatedUsers));
    }
  };

  return (
    <AuthContext.Provider value={{
      user,
      users,
      login,
      register,
      logout,
      updateStatus
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}