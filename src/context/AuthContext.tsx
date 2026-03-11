import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { AuthContextType, User } from '../types/auth';

interface StoredUser extends User {
  password: string;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Initialize auth state from localStorage
  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (error) {
        console.error('Failed to parse stored user:', error);
        localStorage.removeItem('user');
      }
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string): Promise<void> => {
    setIsLoading(true);
    try {
      // Simulate API call - replace with actual backend call
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // Validation
      if (!email || !password) {
        throw new Error('Email and password are required');
      }
      
      // Retrieve stored users from localStorage
      const storedUsers = JSON.parse(localStorage.getItem('users') || '[]');
      const foundUser = storedUsers.find((u: StoredUser) => u.email === email && u.password === password);
      
      if (!foundUser) {
        throw new Error('Invalid email or password');
      }
      
      const userWithoutPassword: User = {
        id: foundUser.id,
        email: foundUser.email,
        name: foundUser.name,
        createdAt: foundUser.createdAt,
        hasSeenTutorial: foundUser.hasSeenTutorial || false
      };
      setUser(userWithoutPassword);
      localStorage.setItem('user', JSON.stringify(userWithoutPassword));
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (email: string, name: string, password: string): Promise<void> => {
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // Validation
      if (!email || !name || !password) {
        throw new Error('All fields are required');
      }
      
      if (password.length < 6) {
        throw new Error('Password must be at least 6 characters');
      }
      
      // Email validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        throw new Error('Invalid email format');
      }
      
      // Check if user already exists
      const storedUsers = JSON.parse(localStorage.getItem('users') || '[]');
      if (storedUsers.some((u: StoredUser) => u.email === email)) {
        throw new Error('Email already registered');
      }
      
      // Create new user
      const newUser = {
        id: Date.now().toString(),
        email,
        name,
        password, // In production, this should be hashed on the server
        createdAt: new Date().toISOString()
      };
      
      storedUsers.push(newUser);
      localStorage.setItem('users', JSON.stringify(storedUsers));
      
      const userWithoutPassword: User = {
        id: newUser.id,
        email: newUser.email,
        name: newUser.name,
        createdAt: newUser.createdAt,
        hasSeenTutorial: false
      };
      setUser(userWithoutPassword);
      localStorage.setItem('user', JSON.stringify(userWithoutPassword));
    } finally {
      setIsLoading(false);
    }
  };

  const logout = (): void => {
    setUser(null);
    localStorage.removeItem('user');
  };

  const markTutorialAsSeen = (): void => {
    if (user) {
      const updatedUser = { ...user, hasSeenTutorial: true };
      setUser(updatedUser);
      localStorage.setItem('user', JSON.stringify(updatedUser));
    }
  };

  const updateProfile = async (updates: Partial<User>): Promise<void> => {
    if (!user) throw new Error('No user logged in');
    
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const updatedUser = { ...user, ...updates };
      setUser(updatedUser);
      localStorage.setItem('user', JSON.stringify(updatedUser));
      
      // Update in stored users array
      const storedUsers = JSON.parse(localStorage.getItem('users') || '[]');
      const userIndex = storedUsers.findIndex((u: StoredUser) => u.id === user.id);
      if (userIndex !== -1) {
        storedUsers[userIndex] = { ...storedUsers[userIndex], ...updates };
        localStorage.setItem('users', JSON.stringify(storedUsers));
      }
    } finally {
      setIsLoading(false);
    }
  };

  const sendEmailOTP = async (email: string): Promise<void> => {
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));

      // Generate and store OTP (in production, this would be sent via email)
      const otp = Math.floor(100000 + Math.random() * 900000).toString();
      localStorage.setItem(`email_otp_${email}`, JSON.stringify({
        otp,
        expiresAt: Date.now() + 5 * 60 * 1000 // 5 minutes
      }));

      // In production, send OTP via email service
      console.log(`OTP for ${email}: ${otp}`);
      alert(`OTP sent to ${email}: ${otp} (Check console for demo)`);
    } finally {
      setIsLoading(false);
    }
  };

  const verifyEmailOTP = async (email: string, otp: string): Promise<void> => {
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));

      const storedOTP = localStorage.getItem(`email_otp_${email}`);
      if (!storedOTP) {
        throw new Error('OTP not found or expired');
      }

      const { otp: storedOtpValue, expiresAt } = JSON.parse(storedOTP);

      if (Date.now() > expiresAt) {
        localStorage.removeItem(`email_otp_${email}`);
        throw new Error('OTP has expired');
      }

      if (otp !== storedOtpValue) {
        throw new Error('Invalid OTP');
      }

      // Update user verification status
      await updateProfile({ emailVerified: true });
      localStorage.removeItem(`email_otp_${email}`);
    } finally {
      setIsLoading(false);
    }
  };

  const sendPhoneOTP = async (phoneNumber: string): Promise<void> => {
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));

      // Generate and store OTP (in production, this would be sent via SMS)
      const otp = Math.floor(100000 + Math.random() * 900000).toString();
      localStorage.setItem(`phone_otp_${phoneNumber}`, JSON.stringify({
        otp,
        expiresAt: Date.now() + 5 * 60 * 1000 // 5 minutes
      }));

      // In production, send OTP via SMS service
      console.log(`OTP for ${phoneNumber}: ${otp}`);
      alert(`OTP sent to ${phoneNumber}: ${otp} (Check console for demo)`);
    } finally {
      setIsLoading(false);
    }
  };

  const verifyPhoneOTP = async (phoneNumber: string, otp: string): Promise<void> => {
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));

      const storedOTP = localStorage.getItem(`phone_otp_${phoneNumber}`);
      if (!storedOTP) {
        throw new Error('OTP not found or expired');
      }

      const { otp: storedOtpValue, expiresAt } = JSON.parse(storedOTP);

      if (Date.now() > expiresAt) {
        localStorage.removeItem(`phone_otp_${phoneNumber}`);
        throw new Error('OTP has expired');
      }

      if (otp !== storedOtpValue) {
        throw new Error('Invalid OTP');
      }

      // Update user phone verification status
      await updateProfile({ phoneVerified: true });
      localStorage.removeItem(`phone_otp_${phoneNumber}`);
    } finally {
      setIsLoading(false);
    }
  };

  const enableOTP = async (): Promise<void> => {
    if (!user) throw new Error('No user logged in');
    
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      
      await updateProfile({ otpEnabled: true });
    } finally {
      setIsLoading(false);
    }
  };

  const disableOTP = async (): Promise<void> => {
    if (!user) throw new Error('No user logged in');
    
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      
      await updateProfile({ otpEnabled: false });
    } finally {
      setIsLoading(false);
    }
  };

  const sendAccountOTP = async (method: 'email' | 'phone'): Promise<void> => {
    if (!user) throw new Error('No user logged in');
    
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));

      const contact = method === 'email' ? user.email : user.phoneNumber;
      if (!contact) {
        throw new Error(`${method === 'email' ? 'Email' : 'Phone number'} not found`);
      }

      // Generate and store OTP
      const otp = Math.floor(100000 + Math.random() * 900000).toString();
      localStorage.setItem(`account_otp_${user.id}`, JSON.stringify({
        otp,
        method,
        expiresAt: Date.now() + 5 * 60 * 1000 // 5 minutes
      }));

      // In production, send OTP via email/SMS service
      console.log(`Account OTP for ${contact}: ${otp}`);
      alert(`OTP sent to ${contact}: ${otp} (Check console for demo)`);
    } finally {
      setIsLoading(false);
    }
  };

  const verifyAccountOTP = async (otp: string): Promise<void> => {
    if (!user) throw new Error('No user logged in');
    
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));

      const storedOTP = localStorage.getItem(`account_otp_${user.id}`);
      if (!storedOTP) {
        throw new Error('OTP not found or expired');
      }

      const { otp: storedOtpValue, expiresAt } = JSON.parse(storedOTP);

      if (Date.now() > expiresAt) {
        localStorage.removeItem(`account_otp_${user.id}`);
        throw new Error('OTP has expired');
      }

      if (otp !== storedOtpValue) {
        throw new Error('Invalid OTP');
      }

      // OTP verified successfully - this could be used for additional security actions
      localStorage.removeItem(`account_otp_${user.id}`);
    } finally {
      setIsLoading(false);
    }
  };

  const value: AuthContextType = {
    user,
    isAuthenticated: !!user,
    isLoading,
    login,
    register,
    logout,
    markTutorialAsSeen,
    updateProfile,
    sendEmailOTP,
    verifyEmailOTP,
    sendPhoneOTP,
    verifyPhoneOTP,
    enableOTP,
    disableOTP,
    sendAccountOTP,
    verifyAccountOTP
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};
