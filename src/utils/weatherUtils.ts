import { WeatherData } from '../types';
import { Coordinates } from './locationUtils';

// Mock weather data generator based on location
export const getWeatherData = async (coordinates: Coordinates): Promise<WeatherData> => {
  // Simulate API call delay
  await new Promise(resolve => setTimeout(resolve, 500));

  // Generate mock weather data based on coordinates
  // In a real app, this would call a weather API like OpenWeatherMap
  
  // Temperature varies by latitude (North = cooler, South = warmer)
  const latitudeFactor = (coordinates.latitude + 90) / 180; // 0 to 1, where 0 = far north, 1 = far south
  const baseTemp = 45 + latitudeFactor * 40; // Range from 45°F to 85°F based on latitude
  const temp = baseTemp + (Math.random() * 15 - 7.5); // Add some variation
  
  const humidity = 40 + Math.random() * 50; // Humidity between 40-90%
  const windSpeed = Math.random() * 15 + 2; // Wind speed between 2-17 mph
  const windDirections = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
  const windDirection = windDirections[Math.floor(Math.random() * windDirections.length)];
  const precipitation = Math.random() * 2; // Precipitation between 0-2 inches

  return {
    current: {
      temperature: Math.round(temp * 10) / 10,
      humidity: Math.round(humidity),
      windSpeed: Math.round(windSpeed * 10) / 10,
      windDirection,
      precipitation: Math.round(precipitation * 100) / 100,
    },
    forecast: generateForecast(coordinates),
    alerts: generateAlerts(),
  };
};

function generateForecast(coordinates: Coordinates) {
  const forecast = [];
  const now = new Date();

  // Calculate base temperature range based on latitude
  const latitudeFactor = (coordinates.latitude + 90) / 180; // 0 to 1
  const baseTempRange = 45 + latitudeFactor * 40; // Base temperature
  
  // Add seasonal variation (simplified - just use current month)
  const currentMonth = new Date().getMonth();
  const seasonalOffset = Math.sin((currentMonth / 12) * Math.PI * 2) * 15; // -15 to +15 based on season
  
  // Longitude affects precipitation patterns (simplified)
  const longitudeFactor = (coordinates.longitude + 180) / 360; // 0 to 1

  for (let i = 1; i <= 7; i++) {
    const date = new Date(now);
    date.setDate(date.getDate() + i);

    // Create weather patterns that vary by location
    const dayVariation = Math.sin((i / 7) * Math.PI) * 10; // Temperature variation across the week
    const highTemp = baseTempRange + seasonalOffset + dayVariation + Math.random() * 8 - 4;
    const lowTemp = highTemp - (8 + Math.random() * 8); // Low temp is 8-16 degrees lower

    // Precipitation varies by longitude (western regions may have different patterns)
    const precipitationBase = longitudeFactor * 1.5;
    const precipitation = Math.max(0, precipitationBase + (Math.random() * 1.5 - 0.75));

    // Weather description based on precipitation and temperature
    const precipChance = precipitation > 0.7 ? Math.random() > 0.3 : Math.random() > 0.6;
    let description: string;

    if (precipChance) {
      description = precipitation > 1 ? 'Rainy' : 'Partly Cloudy';
    } else {
      description = ['Sunny', 'Cloudy'][Math.floor(Math.random() * 2)];
    }

    // Humidity correlates with precipitation
    const humidity = precipChance ? 60 + Math.random() * 30 : 40 + Math.random() * 30;

    forecast.push({
      date,
      highTemp: Math.round(highTemp * 10) / 10,
      lowTemp: Math.round(lowTemp * 10) / 10,
      precipitation: Math.round(precipitation * 100) / 100,
      humidity: Math.round(humidity),
      windSpeed: 2 + Math.random() * 15,
      description,
    });
  }

  return forecast;
}

function generateAlerts() {
  const alerts = [];
  const random = Math.random();

  if (random > 0.7) {
    alerts.push({
      id: '1',
      type: 'frost' as const,
      severity: 'low' as const,
      message: 'Frost possible tonight. Protect sensitive crops.',
      startTime: new Date(),
      endTime: new Date(Date.now() + 12 * 60 * 60 * 1000),
    });
  }

  if (random > 0.8) {
    alerts.push({
      id: '2',
      type: 'drought' as const,
      severity: 'medium' as const,
      message: 'Extended dry period expected. Plan irrigation accordingly.',
      startTime: new Date(),
      endTime: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    });
  }

  return alerts;
}
