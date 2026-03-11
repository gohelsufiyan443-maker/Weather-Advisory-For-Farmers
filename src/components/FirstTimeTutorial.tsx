import { useState } from 'react';
import { X, ChevronLeft, ChevronRight, MapPin, Cloud, Calendar, AlertTriangle, Sprout } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';

interface FirstTimeTutorialProps {
  isOpen: boolean;
  onClose: () => void;
}

const getTutorialSteps = (t: (key: string) => string) => [
  {
    title: t('tutorial.welcomeTitle'),
    content: t('tutorial.welcomeContent'),
    icon: MapPin,
    highlight: null
  },
  {
    title: t('tutorial.addFarmTitle'),
    content: t('tutorial.addFarmContent'),
    icon: MapPin,
    highlight: 'add-farm-button'
  },
  {
    title: t('tutorial.currentConditionsTitle'),
    content: t('tutorial.currentConditionsContent'),
    icon: Cloud,
    highlight: 'current-conditions'
  },
  {
    title: t('tutorial.forecastTitle'),
    content: t('tutorial.forecastContent'),
    icon: Calendar,
    highlight: 'forecast-section'
  },
  {
    title: t('tutorial.alertsTitle'),
    content: t('tutorial.alertsContent'),
    icon: AlertTriangle,
    highlight: 'alerts-panel'
  },
  {
    title: t('tutorial.recommendationsTitle'),
    content: t('tutorial.recommendationsContent'),
    icon: Sprout,
    highlight: 'crop-recommendations'
  }
];

export default function FirstTimeTutorial({ isOpen, onClose }: FirstTimeTutorialProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const { markTutorialAsSeen } = useAuth();
  const { t } = useLanguage();

  const steps = getTutorialSteps(t);

  if (!isOpen) return null;

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      handleFinish();
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleFinish = () => {
    markTutorialAsSeen();
    onClose();
  };

  const handleSkip = () => {
    markTutorialAsSeen();
    onClose();
  };

  const step = steps[currentStep];
  const IconComponent = step.icon;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b border-gray-200">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
              <IconComponent className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900">{step.title}</h2>
              <p className="text-sm text-gray-500">Step {currentStep + 1} of {steps.length}</p>
            </div>
          </div>
          <button
            onClick={handleSkip}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        {/* Progress Bar */}
        <div className="px-6 py-2 bg-gray-50">
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-green-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
            ></div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <p className="text-gray-700 text-lg leading-relaxed mb-6">
            {step.content}
          </p>

          {/* Visual Aid */}
          <div className="bg-green-50 rounded-lg p-4 border border-green-200">
            <div className="flex items-center space-x-3">
              <IconComponent className="w-8 h-8 text-green-600" />
              <div>
                <p className="font-medium text-green-800">{t('tutorial.proTip')}</p>
                <p className="text-green-700 text-sm">
                  {currentStep === 0 && t('tutorial.proTipWelcome')}
                  {currentStep === 1 && t('tutorial.proTipFarm')}
                  {currentStep === 2 && t('tutorial.proTipConditions')}
                  {currentStep === 3 && t('tutorial.proTipForecast')}
                  {currentStep === 4 && t('tutorial.proTipAlerts')}
                  {currentStep === 5 && t('tutorial.proTipRecommendations')}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-between items-center p-6 border-t border-gray-200 bg-gray-50">
          <button
            onClick={handleSkip}
            className="text-gray-600 hover:text-gray-800 font-medium"
          >
            {t('tutorial.skipTutorial')}
          </button>

          <div className="flex space-x-3">
            <button
              onClick={handlePrevious}
              disabled={currentStep === 0}
              className="flex items-center px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronLeft size={18} className="mr-1" />
              {t('tutorial.previous')}
            </button>

            <button
              onClick={handleNext}
              className="flex items-center px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
            >
              {currentStep === steps.length - 1 ? t('tutorial.getStarted') : t('tutorial.next')}
              {currentStep < steps.length - 1 && <ChevronRight size={18} className="ml-1" />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}