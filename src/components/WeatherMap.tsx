import React, { useEffect, useRef, useState } from 'react';
import { Map as OLMap } from 'ol';
import { MapPin } from 'lucide-react';
import { fromLonLat } from 'ol/proj';
import 'ol/ol.css';
import { createMap } from '../utils/mapUtils';
import { getUserLocation } from '../utils/locationUtils';
import { useWeatherContext } from '../context/WeatherContext';
import { useLanguage } from '../context/LanguageContext';
import { Farm } from '../types';

interface WeatherMapProps {
  farm?: Farm;
}

export default function WeatherMap({ farm }: WeatherMapProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<OLMap | null>(null);
  const { selectedFarm } = useWeatherContext();
  const { t } = useLanguage();
  const [mapReady, setMapReady] = useState(false);
  
  const activeFarm = farm || selectedFarm;

  // Initialize map on component mount
  useEffect(() => {
    const initializeMap = async () => {
      try {
        if (mapRef.current && !mapInstanceRef.current) {
          const coordinates = activeFarm?.location || await getUserLocation();
          console.log('Initializing map with coordinates:', coordinates);
          mapInstanceRef.current = createMap('map', coordinates);
          setMapReady(true);
        }
      } catch (error) {
        console.error('Error initializing map:', error);
      }
    };

    initializeMap();

    return () => {
      // Don't clean up on unmount to preserve the map
    };
  }, [activeFarm?.location]);

  // Update map when farm changes - with proper check
  useEffect(() => {
    if (!mapReady || !mapInstanceRef.current || !activeFarm?.location) {
      return;
    }

    const { latitude, longitude } = activeFarm.location;
    console.log('Updating map to farm location:', { name: activeFarm.name, latitude, longitude });
    
    const view = mapInstanceRef.current.getView();
    const newCenter = fromLonLat([longitude, latitude]);
    
    console.log('New center coordinates (projected):', newCenter);
    
    view.animate({
      center: newCenter,
      zoom: 12,
      duration: 1000
    });
  }, [mapReady, activeFarm?.id, activeFarm?.location, activeFarm?.name]);

  const handleCenterMap = () => {
    if (mapInstanceRef.current && activeFarm?.location) {
      const { latitude, longitude } = activeFarm.location;
      const view = mapInstanceRef.current.getView();
      const newCenter = fromLonLat([longitude, latitude]);
      view.animate({
        center: newCenter,
        zoom: 12,
        duration: 1000
      });
    }
  };

  return (
    <div className="h-full">
      <h2 className="text-xl font-semibold mb-4">{t('map.weatherMap')} - {activeFarm?.name || t('map.selectFarmToViewMap')}</h2>
      <div className="relative h-[calc(100%-2rem)] bg-gray-100 rounded-lg overflow-hidden">
        <div 
          id="map" 
          ref={mapRef} 
          className="absolute inset-0 w-full h-full"
          style={{ background: '#f3f4f6' }}
        />
        <div className="absolute bottom-4 right-4 space-y-2">
          <button 
            onClick={handleCenterMap}
            disabled={!activeFarm}
            className="flex items-center space-x-2 bg-white px-3 py-2 rounded-lg shadow-sm hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <MapPin className="h-4 w-4" />
            <span>{t('map.centerMap')}</span>
          </button>
        </div>
      </div>
    </div>
  );
}