import { AlertTriangle, ThermometerSnowflake, Cloud, Droplets } from 'lucide-react';
import { useWeatherContext } from '../context/WeatherContext';
import { useLanguage } from '../context/LanguageContext';

const getAlertIcon = (type: string) => {
  switch (type) {
    case 'frost':
      return ThermometerSnowflake;
    case 'storm':
      return Cloud;
    case 'drought':
      return Droplets;
    default:
      return AlertTriangle;
  }
};

export default function AlertsPanel() {
  const { weatherData, isLoading, selectedFarm } = useWeatherContext();
  const { t } = useLanguage();

  if (!selectedFarm) {
    return (
      <div>
        <div className="flex items-center space-x-2 mb-4">
          <AlertTriangle className="h-5 w-5 text-red-500" />
          <h2 className="text-xl font-semibold">{t('alerts.weatherAlerts')}</h2>
        </div>
        <p className="text-gray-500 py-4 text-center">{t('alerts.selectFarmToViewAlerts')}</p>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div>
        <div className="flex items-center space-x-2 mb-4">
          <AlertTriangle className="h-5 w-5 text-red-500" />
          <h2 className="text-xl font-semibold">{t('alerts.weatherAlerts')}</h2>
        </div>
        <p className="text-gray-500 py-4 text-center">{t('alerts.loadingAlerts')}</p>
      </div>
    );
  }

  const alerts = weatherData?.alerts || [];

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'low':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  if (alerts.length === 0) {
    return (
      <div>
        <div className="flex items-center space-x-2 mb-4">
          <AlertTriangle className="h-5 w-5 text-green-500" />
          <h2 className="text-xl font-semibold">{t('alerts.weatherAlerts')}</h2>
        </div>
        <p className="text-gray-500 py-4 text-center">{t('alerts.noActiveAlerts')}</p>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center space-x-2 mb-4">
        <AlertTriangle className="h-5 w-5 text-red-500" />
        <h2 className="text-xl font-semibold">{t('alerts.weatherAlerts')}</h2>
      </div>
      <div className="space-y-3">
        {alerts.map((alert) => {
          const Icon = getAlertIcon(alert.type);
          return (
            <div
              key={alert.id}
              className={`p-4 rounded-lg border ${getSeverityColor(alert.severity)}`}
            >
              <div className="flex items-start space-x-3">
                <Icon className="h-5 w-5 mt-0.5" />
                <div>
                  <p className="font-medium">{alert.message}</p>
                  <p className="text-sm mt-1 opacity-75">
                    {new Date(alert.startTime).toLocaleDateString()}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}