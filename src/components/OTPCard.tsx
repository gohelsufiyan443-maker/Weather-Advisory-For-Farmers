import { useState } from 'react';
import { Shield, CheckCircle, AlertCircle, X, Key, Mail } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import OTPInput from './OTPInput';

interface OTPCardProps {
  isVerified: boolean;
}

export default function OTPCard({ isVerified }: OTPCardProps) {
  const { user, sendEmailOTP, verifyEmailOTP, sendPhoneOTP, verifyPhoneOTP, isLoading } = useAuth();
  const [showOTPInput, setShowOTPInput] = useState(false);
  const [otpError, setOtpError] = useState('');
  const [selectedMethod, setSelectedMethod] = useState<'email' | 'phone' | null>(null);

  const handleSendOTP = async (method: 'email' | 'phone') => {
    try {
      setOtpError('');
      setSelectedMethod(method);

      if (method === 'email') {
        if (!user?.email) {
          throw new Error('Email not found');
        }
        await sendEmailOTP(user.email);
      } else {
        if (!user?.phoneNumber) {
          throw new Error('Phone number not found');
        }
        await sendPhoneOTP(user.phoneNumber);
      }
      setShowOTPInput(true);
    } catch (error) {
      setOtpError(error instanceof Error ? error.message : 'Failed to send OTP');
    }
  };

  const handleVerifyOTP = async (otp: string) => {
    try {
      setOtpError('');
      if (selectedMethod === 'email') {
        if (!user?.email) {
          throw new Error('Email not found');
        }
        await verifyEmailOTP(user.email, otp);
      } else {
        if (!user?.phoneNumber) {
          throw new Error('Phone number not found');
        }
        await verifyPhoneOTP(user.phoneNumber, otp);
      }
      setShowOTPInput(false);
      setSelectedMethod(null);
    } catch (error) {
      setOtpError(error instanceof Error ? error.message : 'Invalid OTP');
    }
  };

  const handleResendOTP = async () => {
    if (selectedMethod) {
      await handleSendOTP(selectedMethod);
    }
  };

  if (showOTPInput) {
    return (
      <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold text-gray-900">
            Verify Account Security
          </h3>
          <button
            onClick={() => {
              setShowOTPInput(false);
              setSelectedMethod(null);
            }}
            className="text-gray-400 hover:text-gray-600"
          >
            <X size={20} />
          </button>
        </div>

        <OTPInput
          onComplete={handleVerifyOTP}
          onResend={handleResendOTP}
          isLoading={isLoading}
          error={otpError}
          title={`Enter OTP sent to your ${selectedMethod}`}
          subtitle="OTP is valid for 5 minutes"
          resendText="Resend OTP"
        />
      </div>
    );
  }

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
            isVerified ? 'bg-green-100' : 'bg-blue-100'
          }`}>
            <Shield className={`w-5 h-5 ${isVerified ? 'text-green-600' : 'text-blue-600'}`} />
          </div>
          <div>
            <h3 className="font-medium text-gray-900">Account Security OTP</h3>
            <p className="text-sm text-gray-600">Two-factor authentication</p>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          {isVerified ? (
            <div className="flex items-center space-x-1 text-green-600">
              <CheckCircle size={16} />
              <span className="text-sm font-medium">Enabled</span>
            </div>
          ) : (
            <div className="flex space-x-2">
              <button
                onClick={() => handleSendOTP('email')}
                disabled={isLoading}
                className="flex items-center space-x-1 px-3 py-1 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 disabled:bg-gray-400 transition-colors"
              >
                <Mail size={14} />
                <span>{isLoading ? 'Sending...' : 'Email OTP'}</span>
              </button>
              <button
                onClick={() => handleSendOTP('phone')}
                disabled={isLoading}
                className="flex items-center space-x-1 px-3 py-1 bg-green-600 text-white text-sm rounded-lg hover:bg-green-700 disabled:bg-gray-400 transition-colors"
              >
                <Key size={14} />
                <span>{isLoading ? 'Sending...' : 'Phone OTP'}</span>
              </button>
            </div>
          )}
        </div>
      </div>

      {!isVerified && (
        <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
          <div className="flex items-center space-x-2">
            <AlertCircle className="w-4 h-4 text-blue-600" />
            <span className="text-sm text-blue-800">
              Enable two-factor authentication for enhanced account security. Receive OTP codes via email or phone.
            </span>
          </div>
        </div>
      )}
    </div>
  );
}