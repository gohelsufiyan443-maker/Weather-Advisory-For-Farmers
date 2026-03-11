import { useState, useEffect } from 'react';
import { MapPin, LogOut } from 'lucide-react';
import WeatherMap from './WeatherMap';
import CurrentConditions from './CurrentConditions';
import ForecastSection from './ForecastSection';
import AlertsPanel from './AlertsPanel';
import CropRecommendations from './CropRecommendations';
import LanguageSelector from './LanguageSelector';
import FarmSelectionModal from './modals/FarmSelectionModal';
import FirstTimeTutorial from './FirstTimeTutorial';
import UserProfile from './UserProfile';
import { useFarmContext } from '../context/FarmContext';
import { useAuth } from '../context/AuthContext';
import { useWeatherContext } from '../context/WeatherContext';
import { useLanguage } from '../context/LanguageContext';
import { getUserLocation } from '../utils/locationUtils';
import { Coordinates } from '../utils/locationUtils';
import { Farm } from '../types';

export default function Dashboard() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showTutorial, setShowTutorial] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const { selectedFarm, setSelectedFarm } = useFarmContext();
  const { setSelectedFarm: setWeatherFarm } = useWeatherContext();
  const { user, logout } = useAuth();
  const { t } = useLanguage();
  const [coordinates, setCoordinates] = useState<Coordinates | null>(null);

  // Show tutorial for first-time users
  useEffect(() => {
    if (user && !user.hasSeenTutorial) {
      setShowTutorial(true);
    }
  }, [user]);

  // Sync selected farm to weather context whenever it changes
  useEffect(() => {
    console.log('Dashboard: Selected farm changed to:', selectedFarm?.name, selectedFarm?.location);
    setWeatherFarm(selectedFarm);
  }, [selectedFarm, setWeatherFarm]);

  const handleAddFarm = async () => {
    const location = await getUserLocation();
    setCoordinates(location);
    setIsModalOpen(true);
  };

  const handleSelectFarm = (farm: Farm) => {
    setSelectedFarm(farm);
    setIsModalOpen(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <div className="flex items-center">
              <MapPin className="h-8 w-8 text-green-600" />
              <h1 className="ml-2 text-2xl font-bold text-gray-900">
                {t('dashboard.farmWeatherInsights')}
              </h1>
            </div>
            <div className="flex items-center space-x-4">
              <LanguageSelector showLabel={false} />
              <div className="flex items-center px-4 py-2 bg-gray-100 rounded-lg">
                <span className="text-sm text-gray-700">{t('common.welcome')}, <span className="font-semibold">{user?.name}</span></span>
              </div>
              <button 
                onClick={() => setShowProfile(true)}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
              >
                Profile
              </button>
              <button 
                onClick={handleAddFarm}
                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
              >
                {selectedFarm ? t('dashboard.changeFarm') : t('dashboard.addFarm')}
              </button>
              <button 
                onClick={logout}
                className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition flex items-center gap-2"
              >
                <LogOut size={18} />
                {t('common.logout')}
              </button>
            </div>
          </div>
          {selectedFarm && (
            <div className="mt-2 text-sm text-gray-600">
              {t('dashboard.selectedFarm')}: {selectedFarm.name} ({selectedFarm.size} {t('dashboard.acres')})
            </div>
          )}
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-xl shadow-sm p-6 animate-fade-in-up">
              <CurrentConditions />
            </div>
            <div className="bg-white rounded-xl shadow-sm p-6 h-96 animate-fade-in-up animation-delay-300">
              <WeatherMap farm={selectedFarm || undefined} />
            </div>
            <div className="bg-white rounded-xl shadow-sm p-6 animate-fade-in-up animation-delay-600">
              <ForecastSection />
            </div>
          </div>
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-sm p-6 animate-fade-in-up animation-delay-300">
              <AlertsPanel />
            </div>
            <div className="bg-white rounded-xl shadow-sm p-6 animate-fade-in-up animation-delay-600">
              <CropRecommendations />
            </div>
          </div>
        </div>
      </main>

      {coordinates && (
        <FarmSelectionModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onSelectFarm={handleSelectFarm}
          coordinates={coordinates}
        />
      )}

      <FirstTimeTutorial
        isOpen={showTutorial}
        onClose={() => setShowTutorial(false)}
      />

      <UserProfile
        isOpen={showProfile}
        onClose={() => setShowProfile(false)}
      />
    </div>
  );
}