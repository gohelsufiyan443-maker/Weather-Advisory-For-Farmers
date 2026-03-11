import { Sprout, Calendar, Droplets } from 'lucide-react';
import { useWeatherContext } from '../context/WeatherContext';
import { useLanguage } from '../context/LanguageContext';

export default function CropRecommendations() {
  const { weatherData, isLoading, selectedFarm } = useWeatherContext();
  const { t, currentLanguage } = useLanguage();

  if (!selectedFarm) {
    return (
      <div>
        <h2 className="text-xl font-semibold mb-4">{t('crops.cropInsights')}</h2>
        <p className="text-gray-500 py-4 text-center">{t('crops.selectFarmToViewInsights')}</p>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div>
        <h2 className="text-xl font-semibold mb-4">{t('crops.cropInsights')}</h2>
        <p className="text-gray-500 py-4 text-center">{t('crops.loadingInsights')}</p>
      </div>
    );
  }

  if (!weatherData || !weatherData.forecast) {
    return (
      <div>
        <h2 className="text-xl font-semibold mb-4">{t('crops.cropInsights')}</h2>
        <p className="text-gray-500 py-4 text-center">{t('crops.noData')}</p>
      </div>
    );
  }

  const nextDaysRainfall = weatherData.forecast.slice(0, 3).reduce((sum, day) => sum + day.precipitation, 0);
  const hasRainy = weatherData.forecast.slice(0, 3).some(day => day.description.toLowerCase().includes('rain'));
  const allClear = weatherData.forecast.slice(3, 7).every(day => day.description.toLowerCase() !== 'rainy');

  return (
    <div key={currentLanguage}>
      <h2 className="text-xl font-semibold mb-4">{t('crops.cropInsights')}</h2>
      <div className="space-y-4">
        <div className="bg-green-50 p-4 rounded-lg">
          <div className="flex items-start space-x-3">
            <Sprout className="h-5 w-5 text-green-600 mt-0.5" />
            <div>
              <p className="font-medium text-green-900">{t('crops.plantingConditions')}</p>
              <p className="text-sm text-green-800 mt-1">
                {selectedFarm.crops.length > 0 
                  ? t('crops.currentConditionsSuitable') + ' ' + selectedFarm.crops[0].name
                  : t('crops.addCropsForRecommendations')
                }
              </p>
            </div>
          </div>
        </div>

        <div className="bg-blue-50 p-4 rounded-lg">
          <div className="flex items-start space-x-3">
            <Droplets className="h-5 w-5 text-blue-600 mt-0.5" />
            <div>
              <p className="font-medium text-blue-900">{t('crops.irrigationStatus')}</p>
              <p className="text-sm text-blue-800 mt-1">
                {nextDaysRainfall.toFixed(1)}" {t('crops.rainfallExpectedIn3Days')} {hasRainy ? t('crops.irrigationNotNeeded') : t('crops.planIrrigationAccordingly')}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-yellow-50 p-4 rounded-lg">
          <div className="flex items-start space-x-3">
            <Calendar className="h-5 w-5 text-yellow-600 mt-0.5" />
            <div>
              <p className="font-medium text-yellow-900">{t('crops.weatherOutlook')}</p>
              <p className="text-sm text-yellow-800 mt-1">
                {allClear ? t('crops.clearWeatherWindow') : t('crops.mixedConditionsExpected')}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}