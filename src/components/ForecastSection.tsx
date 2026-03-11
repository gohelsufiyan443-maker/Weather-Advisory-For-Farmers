import React from 'react';
import { Cloud, Sun, CloudRain, Droplets } from 'lucide-react';
import { useWeatherContext } from '../context/WeatherContext';
import { useLanguage } from '../context/LanguageContext';

interface DayForecast {
  date: Date;
  highTemp: number;
  lowTemp: number;
  precipitation: number;
  humidity: number;
  windSpeed: number;
  description: string;
}

const getWeatherIcon = (description: string) => {
  const desc = description.toLowerCase();
  if (desc.includes('sunny')) return Sun;
  if (desc.includes('rainy') || desc.includes('rain')) return CloudRain;
  if (desc.includes('cloudy')) return Cloud;
  return Sun;
};

export default function ForecastSection() {
  const { weatherData, isLoading, selectedFarm } = useWeatherContext();
  const { t } = useLanguage();

  const getWeatherDescription = (description: string): string => {
    const desc = description.toLowerCase();
    if (desc.includes('sunny')) return t('forecast.sunny');
    if (desc.includes('rainy') || desc.includes('rain')) return t('forecast.rainy');
    if (desc.includes('cloudy') && desc.includes('partly')) return t('forecast.partlyCloudy');
    if (desc.includes('cloudy')) return t('forecast.cloudy');
    return description;
  };

  const getDayName = (date: Date, isToday: boolean): string => {
    if (isToday) return t('forecast.today');
    const dayIndex = date.getDay();
    const dayNames = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
    return t(`forecast.dayNames.${dayNames[dayIndex]}`);
  };

  const getMonthName = (monthIndex: number): string => {
    const months = ['january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december'];
    return t(`forecast.months.${months[monthIndex]}`);
  };

  const getLocalizedDate = (date: Date): string => {
    const day = date.getDate();
    const month = getMonthName(date.getMonth());
    return `${month} ${day}`;
  };

  if (!selectedFarm) {
    return (
      <div className="text-center py-8">
        <p className="text-gray-500">{t('forecast.selectFarmToViewForecast')}</p>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="text-center py-8">
        <p className="text-gray-500">{t('common.loading')}</p>
      </div>
    );
  }

  if (!weatherData || !weatherData.forecast) {
    return (
      <div className="text-center py-8">
        <p className="text-gray-500">{t('forecast.noForecastData')}</p>
      </div>
    );
  }

  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">{t('forecast.sevenDayForecast')}</h2>
      <div className="grid grid-cols-2 md:grid-cols-7 gap-4">
        {weatherData.forecast.map((day: DayForecast, index: number) => {
          const Icon = getWeatherIcon(day.description);
          const date = new Date(day.date);
          const dayName = getDayName(date, index === 0);
          const dateString = getLocalizedDate(date);
          const weatherDesc = getWeatherDescription(day.description);

          return (
            <div key={index} className="bg-gray-50 p-4 rounded-lg text-center hover:bg-gray-100 transition">
              <p className="font-medium text-sm">{dayName}</p>
              <p className="text-xs text-gray-600 mb-2">{dateString}</p>
              <Icon className="h-8 w-8 mx-auto my-2 text-blue-600" />
              <p className="text-sm mb-2">
                <span className="font-semibold">{Math.round(day.highTemp)}°</span> /{' '}
                <span className="text-gray-500">{Math.round(day.lowTemp)}°</span>
              </p>
              <p className="text-xs text-gray-600 capitalize mb-2">{weatherDesc}</p>
              <div className="flex items-center justify-center gap-1 text-xs text-blue-600">
                <Droplets size={14} />
                {Math.round(day.precipitation * 100)}%
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}