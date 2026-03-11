import { useState, useEffect, useRef } from 'react';
import { User, MapPin, Phone, Mail, Calendar, Save, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { geocodeAddress, Coordinates } from '../utils/locationUtils';
import { createMap } from '../utils/mapUtils';
import { Map as OLMap } from 'ol';
import VerificationCard from './VerificationCard';

interface UserProfileProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function UserProfile({ isOpen, onClose }: UserProfileProps) {
  const { user, updateProfile, isLoading } = useAuth();
  const { t } = useLanguage();

  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phoneNumber: user?.phoneNumber || '',
    address: user?.address || '',
    farmArea: user?.farmArea?.toString() || '',
    age: user?.age?.toString() || ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [mapCoordinates, setMapCoordinates] = useState<Coordinates | null>(null);
  const [isGeocoding, setIsGeocoding] = useState(false);
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<OLMap | null>(null);

  // Geocode address when it changes
  useEffect(() => {
    const geocodeAddressAsync = async () => {
      if (formData.address.trim()) {
        setIsGeocoding(true);
        try {
          const coordinates = await geocodeAddress(formData.address);
          setMapCoordinates(coordinates);
        } catch (error) {
          console.error('Error geocoding address:', error);
          setMapCoordinates(null);
        } finally {
          setIsGeocoding(false);
        }
      } else {
        setMapCoordinates(null);
      }
    };

    const debounceTimer = setTimeout(geocodeAddressAsync, 1000); // Debounce for 1 second
    return () => clearTimeout(debounceTimer);
  }, [formData.address]);

  // Initialize/update map when coordinates change
  useEffect(() => {
    if (mapCoordinates && mapRef.current) {
      // Clean up existing map
      if (mapInstanceRef.current) {
        mapInstanceRef.current.dispose();
      }

      // Create new map
      const mapId = 'profile-map-' + Date.now(); // Unique ID for each map instance
      mapRef.current.id = mapId;
      mapInstanceRef.current = createMap(mapId, mapCoordinates);
    }

    return () => {
      // Cleanup on unmount
      if (mapInstanceRef.current) {
        mapInstanceRef.current.dispose();
        mapInstanceRef.current = null;
      }
    };
  }, [mapCoordinates]);

  if (!isOpen || !user) return null;

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Invalid email format';
    }

    if (formData.phoneNumber && !/^\+?[\d\s\-()]{10,}$/.test(formData.phoneNumber)) {
      newErrors.phoneNumber = 'Invalid phone number format';
    }

    if (formData.farmArea && (isNaN(Number(formData.farmArea)) || Number(formData.farmArea) <= 0)) {
      newErrors.farmArea = 'Farm area must be a positive number';
    }

    if (formData.age && (isNaN(Number(formData.age)) || Number(formData.age) <= 0 || Number(formData.age) > 120)) {
      newErrors.age = 'Age must be a valid number between 1 and 120';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    try {
      const updates = {
        name: formData.name,
        email: formData.email,
        phoneNumber: formData.phoneNumber || undefined,
        address: formData.address || undefined,
        farmArea: formData.farmArea ? Number(formData.farmArea) : undefined,
        age: formData.age ? Number(formData.age) : undefined
      };

      await updateProfile(updates);
      onClose();
    } catch (error) {
      console.error('Failed to update profile:', error);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b border-gray-200">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
              <User className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900">User Profile</h2>
              <p className="text-sm text-gray-500">Manage your personal information</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6 max-h-[calc(90vh-140px)] overflow-y-auto">
          {/* Name */}
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
              Full Name *
            </label>
            <div className="relative">
              <User className="absolute left-3 top-3 text-gray-400" size={20} />
              <input
                id="name"
                type="text"
                value={formData.name}
                onChange={(e) => handleInputChange('name', e.target.value)}
                className={`w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 ${
                  errors.name ? 'border-red-300' : 'border-gray-300'
                }`}
                placeholder="Enter your full name"
              />
            </div>
            {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
          </div>

          {/* Email */}
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
              Email Address *
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-3 text-gray-400" size={20} />
              <input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => handleInputChange('email', e.target.value)}
                className={`w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 ${
                  errors.email ? 'border-red-300' : 'border-gray-300'
                }`}
                placeholder="Enter your email"
              />
            </div>
            {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
          </div>

          {/* Phone Number */}
          <div>
            <label htmlFor="phoneNumber" className="block text-sm font-medium text-gray-700 mb-2">
              Phone Number
            </label>
            <div className="relative">
              <Phone className="absolute left-3 top-3 text-gray-400" size={20} />
              <input
                id="phoneNumber"
                type="tel"
                value={formData.phoneNumber}
                onChange={(e) => handleInputChange('phoneNumber', e.target.value)}
                className={`w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 ${
                  errors.phoneNumber ? 'border-red-300' : 'border-gray-300'
                }`}
                placeholder="+1 (555) 123-4567"
              />
            </div>
            {errors.phoneNumber && <p className="text-red-500 text-sm mt-1">{errors.phoneNumber}</p>}
          </div>

          {/* Address */}
          <div>
            <label htmlFor="address" className="block text-sm font-medium text-gray-700 mb-2">
              Address
            </label>
            <div className="relative">
              <MapPin className="absolute left-3 top-3 text-gray-400" size={20} />
              <textarea
                id="address"
                value={formData.address}
                onChange={(e) => handleInputChange('address', e.target.value)}
                rows={3}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                placeholder="Enter your address"
              />
            </div>
            {isGeocoding && (
              <p className="text-blue-600 text-sm mt-2 flex items-center">
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600 mr-2"></div>
                Finding location...
              </p>
            )}
            {mapCoordinates && (
              <div className="mt-4">
                <p className="text-sm text-gray-600 mb-2">Location Preview:</p>
                <div
                  ref={mapRef}
                  className="w-full h-48 border border-gray-300 rounded-lg"
                ></div>
              </div>
            )}
          </div>

          {/* Farm Area */}
          <div>
            <label htmlFor="farmArea" className="block text-sm font-medium text-gray-700 mb-2">
              Farm Area (acres)
            </label>
            <input
              id="farmArea"
              type="number"
              min="0"
              step="0.1"
              value={formData.farmArea}
              onChange={(e) => handleInputChange('farmArea', e.target.value)}
              className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 ${
                errors.farmArea ? 'border-red-300' : 'border-gray-300'
              }`}
              placeholder="Enter farm area in acres"
            />
            {errors.farmArea && <p className="text-red-500 text-sm mt-1">{errors.farmArea}</p>}
          </div>

          {/* Age */}
          <div>
            <label htmlFor="age" className="block text-sm font-medium text-gray-700 mb-2">
              Age
            </label>
            <div className="relative">
              <Calendar className="absolute left-3 top-3 text-gray-400" size={20} />
              <input
                id="age"
                type="number"
                min="1"
                max="120"
                value={formData.age}
                onChange={(e) => handleInputChange('age', e.target.value)}
                className={`w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 ${
                  errors.age ? 'border-red-300' : 'border-gray-300'
                }`}
                placeholder="Enter your age"
              />
            </div>
            {errors.age && <p className="text-red-500 text-sm mt-1">{errors.age}</p>}
          </div>

          {/* Submit Button */}
          <div className="flex justify-end space-x-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isLoading}
              className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:bg-gray-400 transition-colors flex items-center gap-2"
            >
              <Save size={18} />
              {isLoading ? 'Saving...' : 'Save Profile'}
            </button>
          </div>
        </form>

        {/* Verification Section */}
        <div className="border-t border-gray-200 pt-6 mt-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">{t('verification.accountVerification')}</h3>
          <div className="space-y-4">
            {user?.email && (
              <VerificationCard
                type="email"
                value={user.email}
                isVerified={user.emailVerified || false}
              />
            )}
            {user?.phoneNumber && (
              <VerificationCard
                type="phone"
                value={user.phoneNumber}
                isVerified={user.phoneVerified || false}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}