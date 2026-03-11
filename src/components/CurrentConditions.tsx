import React from 'react';
import { Thermometer, Droplets, Wind, Compass } from 'lucide-react';
import { useWeatherContext } from '../context/WeatherContext';
import { useLanguage } from '../context/LanguageContext';

export default function CurrentConditions() {
  const { weatherData, isLoading, error, selectedFarm } = useWeatherContext();
  const { t } = useLanguage();

  if (!selectedFarm) {
    return (
      <div>
        <h2 className="text-xl font-semibold mb-4">{t('weather.currentConditions')}</h2>
        <p className="text-gray-500 py-8 text-center">{t('weather.selectFarmToView')}</p>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div>
        <h2 className="text-xl font-semibold mb-4">{t('weather.currentConditions')}</h2>
        <div className="text-center py-8">
          <div className="animate-spin h-8 w-8 border-4 border-blue-500 border-t-transparent rounded-full mx-auto mb-2"></div>
          <p className="text-gray-600">{t('common.loading')}</p>
        </div>
      </div>
    );
  }

  if (error || !weatherData) {
    return (
      <div>
        <h2 className="text-xl font-semibold mb-4">{t('weather.currentConditions')}</h2>
        <p className="text-red-500 py-8 text-center">{t('weather.failedToLoadWeather')}</p>
      </div>
    );
  }

  const { current } = weatherData;

  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">{t('weather.currentConditions')} - {selectedFarm.name}</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="flex items-center space-x-3 bg-blue-50 p-4 rounded-lg">
          <Thermometer className="h-6 w-6 text-blue-600" />
          <div>
            <p className="text-sm text-gray-500">{t('weather.temperature')}</p>
            <p className="text-xl font-semibold">{current.temperature.toFixed(1)}°F</p>
          </div>
        </div>
        <div className="flex items-center space-x-3 bg-blue-50 p-4 rounded-lg">
          <Droplets className="h-6 w-6 text-blue-600" />
          <div>
            <p className="text-sm text-gray-500">{t('weather.humidity')}</p>
            <p className="text-xl font-semibold">{current.humidity}%</p>
          </div>
        </div>
        <div className="flex items-center space-x-3 bg-blue-50 p-4 rounded-lg">
          <Wind className="h-6 w-6 text-blue-600" />
          <div>
            <p className="text-sm text-gray-500">{t('weather.windSpeed')}</p>
            <p className="text-xl font-semibold">{current.windSpeed.toFixed(1)} mph</p>
          </div>
        </div>
        <div className="flex items-center space-x-3 bg-blue-50 p-4 rounded-lg">
          <Compass className="h-6 w-6 text-blue-600" />
          <div>
            <p className="text-sm text-gray-500">{t('weather.windDirection')}</p>
            <p className="text-xl font-semibold">{current.windDirection}</p>
          </div>
        </div>
      </div>
    </div>
  );
}