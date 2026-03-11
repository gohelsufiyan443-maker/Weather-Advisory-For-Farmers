import { useState } from 'react';
import { CheckCircle, AlertCircle, Mail, Phone, Send, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import OTPInput from './OTPInput';

interface VerificationCardProps {
  type: 'email' | 'phone';
  value: string;
  isVerified: boolean;
}

export default function VerificationCard({ type, value, isVerified }: VerificationCardProps) {
  const { sendEmailOTP, verifyEmailOTP, sendPhoneOTP, verifyPhoneOTP, isLoading } = useAuth();
  const { t } = useLanguage();
  const [showOTPInput, setShowOTPInput] = useState(false);
  const [otpError, setOtpError] = useState('');

  const isEmail = type === 'email';

  const handleSendOTP = async () => {
    try {
      setOtpError('');
      if (isEmail) {
        await sendEmailOTP(value);
      } else {
        await sendPhoneOTP(value);
      }
      setShowOTPInput(true);
    } catch (error) {
      setOtpError(error instanceof Error ? error.message : 'Failed to send OTP');
    }
  };

  const handleVerifyOTP = async (otp: string) => {
    try {
      setOtpError('');
      if (isEmail) {
        await verifyEmailOTP(value, otp);
      } else {
        await verifyPhoneOTP(value, otp);
      }
      setShowOTPInput(false);
    } catch (error) {
      setOtpError(error instanceof Error ? error.message : 'Invalid OTP');
    }
  };

  const handleResendOTP = async () => {
    await handleSendOTP();
  };

  if (showOTPInput) {
    return (
      <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold text-gray-900">
            {isEmail ? t('verification.emailVerification') : t('verification.phoneVerification')}
          </h3>
          <button
            onClick={() => setShowOTPInput(false)}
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
          title={`${t('verification.enterOTP')} ${value}`}
          subtitle={t('verification.otpValidFor')}
          resendText={t('verification.resendOTP')}
        />
      </div>
    );
  }

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
            isVerified ? 'bg-green-100' : 'bg-yellow-100'
          }`}>
            {isEmail ? (
              <Mail className={`w-5 h-5 ${isVerified ? 'text-green-600' : 'text-yellow-600'}`} />
            ) : (
              <Phone className={`w-5 h-5 ${isVerified ? 'text-green-600' : 'text-yellow-600'}`} />
            )}
          </div>
          <div>
            <h3 className="font-medium text-gray-900">
              {isEmail ? t('verification.emailVerification') : t('verification.phoneVerification')}
            </h3>
            <p className="text-sm text-gray-600">{value}</p>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          {isVerified ? (
            <div className="flex items-center space-x-1 text-green-600">
              <CheckCircle size={16} />
              <span className="text-sm font-medium">{t('verification.verified')}</span>
            </div>
          ) : (
            <button
              onClick={handleSendOTP}
              disabled={isLoading}
              className="flex items-center space-x-1 px-3 py-1 bg-green-600 text-white text-sm rounded-lg hover:bg-green-700 disabled:bg-gray-400 transition-colors"
            >
              <Send size={14} />
              <span>{isLoading ? t('verification.sending') : t('verification.verify')}</span>
            </button>
          )}
        </div>
      </div>

      {!isVerified && (
        <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
          <div className="flex items-center space-x-2">
            <AlertCircle className="w-4 h-4 text-yellow-600" />
            <span className="text-sm text-yellow-800">
              {isEmail ? t('verification.emailVerifyMessage') : t('verification.phoneVerifyMessage')}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}