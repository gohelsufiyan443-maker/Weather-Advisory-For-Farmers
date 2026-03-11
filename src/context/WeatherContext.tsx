import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { WeatherData, Farm } from '../types';
import { getWeatherData } from '../utils/weatherUtils';

interface WeatherContextType {
  weatherData: WeatherData | null;
  isLoading: boolean;
  error: Error | null;
  selectedFarm: Farm | null;
  setSelectedFarm: (farm: Farm | null) => void;
}

const WeatherContext = createContext<WeatherContextType | undefined>(undefined);

export const WeatherProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [selectedFarm, setSelectedFarm] = useState<Farm | null>(null);
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    if (!selectedFarm) {
      setWeatherData(null);
      return;
    }

    const fetchWeather = async () => {
      try {
        setIsLoading(true);
        console.log('Fetching weather for farm:', selectedFarm.name, 'Location:', selectedFarm.location);
        const data = await getWeatherData(selectedFarm.location);
        setWeatherData(data);
        setError(null);
      } catch (err) {
        setError(err instanceof Error ? err : new Error('Failed to fetch weather data'));
      } finally {
        setIsLoading(false);
      }
    };

    fetchWeather();
  }, [selectedFarm]);

  return (
    <WeatherContext.Provider value={{ weatherData, isLoading, error, selectedFarm, setSelectedFarm }}>
      {children}
    </WeatherContext.Provider>
  );
};

export const useWeatherContext = (): WeatherContextType => {
  const context = useContext(WeatherContext);
  if (!context) {
    throw new Error('useWeatherContext must be used within WeatherProvider');
  }
  return context;
};
