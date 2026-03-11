import { useState, useEffect } from 'react';
import { WeatherData } from '../types';
import { Farm } from '../types';
import { getWeatherData } from '../utils/weatherUtils';

export function useWeatherData(farm: Farm | null) {
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    if (!farm) {
      setWeatherData(null);
      return;
    }

    const fetchWeather = async () => {
      try {
        setIsLoading(true);
        const data = await getWeatherData(farm.location);
        setWeatherData(data);
        setError(null);
      } catch (err) {
        setError(err instanceof Error ? err : new Error('Failed to fetch weather data'));
      } finally {
        setIsLoading(false);
      }
    };

    fetchWeather();
  }, [farm]); // Refetch when farm changes

  return { weatherData, isLoading, error };
}
