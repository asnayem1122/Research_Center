import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, Role } from '../types';

interface AuthContextType {
  user: User | null;
  role: Role;
  login: (email: string, role?: Role) => Promise<boolean>;
  logout: () => void;
  switchRole: (role: Role) => void;
  isAuthenticated: boolean;
}

const mockUsers: Record<Role, User> = {
  admin: {
    id: 'usr-admin-01',
    name: 'Prof. Dr. Hu Guoqing',
    email: 'airicinstitute@gmail.com',
    role: 'admin',
    avatar: '/prof-dr-hu-guoqing.jpg',
    title: 'Chief Advisor & Professor, Ph.D. Supervisor (SCUT)',
    department: 'Chief Advisory Directorate & Supreme Governance',
  },
  researcher: {
    id: 'usr-researcher-02',
    name: 'Mashkurul Alam Ohi',
    email: 'ohi@AIRIC.org',
    role: 'researcher',
    avatar: '/mashkurul-alam-ohi.png',
    title: 'Research Scientist (NLP, Deep Learning & Transformers)',
    department: 'Foundational AI & Natural Language Processing Lab',
  },
  guest: {
    id: 'usr-guest-00',
    name: 'Guest Visitor',
    email: 'airicinstitute@gmail.com',
    role: 'guest',
    avatar: '/AIRIC-logo.jpg',
  }
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [role, setRole] = useState<Role>(() => {
    const saved = localStorage.getItem('AIRIC-auth-role') as Role;
    return saved && ['admin', 'researcher', 'guest'].includes(saved) ? saved : 'guest';
  });

  const [user, setUser] = useState<User | null>(() => {
    const savedRole = (localStorage.getItem('AIRIC-auth-role') as Role) || 'guest';
    return savedRole === 'guest' ? null : mockUsers[savedRole];
  });

  useEffect(() => {
    localStorage.setItem('AIRIC-auth-role', role);
    if (role === 'guest') {
      setUser(null);
    } else {
      setUser(mockUsers[role]);
    }
  }, [role]);

  const login = async (email: string, targetRole: Role = 'researcher'): Promise<boolean> => {
    // In mock mode, if email contains 'admin', treat as admin
    const resolvedRole: Role = email.toLowerCase().includes('admin') ? 'admin' : targetRole;
    setRole(resolvedRole);
    setUser(mockUsers[resolvedRole]);
    return true;
  };

  const logout = () => {
    setRole('guest');
    setUser(null);
  };

  const switchRole = (newRole: Role) => {
    setRole(newRole);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        role,
        login,
        logout,
        switchRole,
        isAuthenticated: role !== 'guest',
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};
