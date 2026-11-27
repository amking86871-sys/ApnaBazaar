import React, { createContext, useContext, useEffect, useState } from 'react';
import { Address, DemoUser } from '../types';

interface AuthContextValue {
  user: DemoUser | null;
  loginDemo: (params: {
    name?: string;
    email: string;
    phone?: string;
    city?: string;
    role?: DemoUser['role'];
  }) => void;
  signupDemo: (params: {
    name: string;
    email: string;
    phone: string;
    city: string;
    role?: DemoUser['role'];
  }) => void;
  logout: () => void;
  updateProfile: (patch: Partial<Pick<DemoUser, 'name' | 'phone' | 'city' | 'resellerStoreName' | 'payoutMethod' | 'role'>>) => void;
  addAddress: (address: Omit<Address, 'id'>) => void;
  removeAddress: (id: string) => void;
  setDefaultAddress: (id: string) => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

const STORAGE_KEY = 'apnabazaar_demo_user';

const DEFAULT_ADDRESSES: Address[] = [
  {
    id: 'addr-1',
    label: 'Home',
    recipientName: 'Ayesha Khan',
    phone: '0300-1234567',
    city: 'Lahore',
    street: 'House 18, Block C, Model Town, Lahore',
    isDefault: true,
  },
  {
    id: 'addr-2',
    label: 'Office',
    recipientName: 'Ayesha Khan',
    phone: '0300-1234567',
    city: 'Lahore',
    street: 'Suite 402, Gulberg III Commercial Zone, Lahore',
    isDefault: false,
  },
];

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<DemoUser | null>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as DemoUser) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    if (user) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
    } else {
      localStorage.removeItem(STORAGE_KEY);
    }
  }, [user]);

  const loginDemo: AuthContextValue['loginDemo'] = ({
    name,
    email,
    phone = '0300-1234567',
    city = 'Lahore',
    role = 'customer',
  }) => {
    const derivedName =
      name ||
      (role === 'admin'
        ? 'Admin Demo'
        : role === 'reseller'
          ? 'Sara Boutique (Reseller)'
          : email.split('@')[0] || 'Ayesha Khan');
    setUser({
      id: `demo-${role}`,
      name: derivedName,
      email,
      phone,
      city,
      role,
      resellerStoreName: role === 'reseller' ? 'Sara Closet PK' : undefined,
      payoutMethod: role === 'reseller' ? 'JazzCash · 0300-1234567' : undefined,
      addresses: DEFAULT_ADDRESSES.map((addr) => ({ ...addr, recipientName: derivedName })),
    });
  };

  const signupDemo: AuthContextValue['signupDemo'] = ({
    name,
    email,
    phone,
    city,
    role = 'customer',
  }) => {
    setUser({
      id: `demo-${Date.now()}`,
      name,
      email,
      phone,
      city,
      role,
      addresses: [
        {
          id: `addr-${Date.now()}`,
          label: 'Home',
          recipientName: name,
          phone,
          city,
          street: `Main Street, ${city}`,
          isDefault: true,
        },
      ],
    });
  };

  const logout = () => setUser(null);

  const updateProfile: AuthContextValue['updateProfile'] = (patch) => {
    setUser((prev) => (prev ? { ...prev, ...patch } : prev));
  };

  const addAddress: AuthContextValue['addAddress'] = (address) => {
    setUser((prev) => {
      if (!prev) return prev;
      const newAddr: Address = { ...address, id: `addr-${Date.now()}` };
      const existing = address.isDefault
        ? prev.addresses.map((a) => ({ ...a, isDefault: false }))
        : prev.addresses;
      return { ...prev, addresses: [...existing, newAddr] };
    });
  };

  const removeAddress = (id: string) => {
    setUser((prev) => {
      if (!prev) return prev;
      const filtered = prev.addresses.filter((a) => a.id !== id);
      if (filtered.length > 0 && !filtered.some((a) => a.isDefault)) {
        filtered[0] = { ...filtered[0], isDefault: true };
      }
      return { ...prev, addresses: filtered };
    });
  };

  const setDefaultAddress = (id: string) => {
    setUser((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        addresses: prev.addresses.map((a) => ({ ...a, isDefault: a.id === id })),
      };
    });
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loginDemo,
        signupDemo,
        logout,
        updateProfile,
        addAddress,
        removeAddress,
        setDefaultAddress,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
