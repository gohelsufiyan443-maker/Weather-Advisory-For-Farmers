export interface User {
  id: string;
  email: string;
  name: string;
  createdAt: string;
  hasSeenTutorial?: boolean;
  phoneNumber?: string;
  address?: string;
  farmArea?: number; // in acres
  age?: number;
  emailVerified?: boolean;
  phoneVerified?: boolean;
  otpEnabled?: boolean;
}

export interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, name: string, password: string) => Promise<void>;
  logout: () => void;
  markTutorialAsSeen: () => void;
  updateProfile: (updates: Partial<User>) => Promise<void>;
  sendEmailOTP: (email: string) => Promise<void>;
  verifyEmailOTP: (email: string, otp: string) => Promise<void>;
  sendPhoneOTP: (phoneNumber: string) => Promise<void>;
  verifyPhoneOTP: (phoneNumber: string, otp: string) => Promise<void>;
  enableOTP: () => Promise<void>;
  disableOTP: () => Promise<void>;
  sendAccountOTP: (method: 'email' | 'phone') => Promise<void>;
  verifyAccountOTP: (otp: string) => Promise<void>;
}
