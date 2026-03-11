import React, { useState, useEffect, useRef } from 'react';
import { X, Plus } from 'lucide-react';
import { Farm } from '../../types';
import { useFarms } from '../../hooks/useFarms';
import { Coordinates } from '../../utils/locationUtils';
import { addUserFarm } from '../../utils/farmUtils';
import { useLanguage } from '../../context/LanguageContext';
import { INDIAN_STATES, getStateByName } from '../../utils/indianStates';
import { createMap } from '../../utils/mapUtils';
import { Map as OLMap } from 'ol';

interface FarmSelectionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectFarm: (farm: Farm) => void;
  coordinates: Coordinates;
}

export default function FarmSelectionModal({
  isOpen,
  onClose,
  onSelectFarm,
  coordinates
}: FarmSelectionModalProps) {
  const { farms, isLoading, error } = useFarms(coordinates);
  const [showAddForm, setShowAddForm] = useState(false);
  const { t, currentLanguage } = useLanguage();
  const [selectedState, setSelectedState] = useState<string>('');
  const [mapCoordinates, setMapCoordinates] = useState<Coordinates | null>(null);
  const [isGeocoding, setIsGeocoding] = useState(false);
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<OLMap | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    size: '',
    latitude: '',
    longitude: '',
    crops: ''
  });

  // Handle state selection and geocoding
  useEffect(() => {
    if (selectedState) {
      setIsGeocoding(true);
      const state = getStateByName(selectedState);
      if (state) {
        const coordinates = { latitude: state.latitude, longitude: state.longitude };
        setMapCoordinates(coordinates);
        setFormData(prev => ({
          ...prev,
          latitude: coordinates.latitude.toFixed(4),
          longitude: coordinates.longitude.toFixed(4)
        }));
      }
      setIsGeocoding(false);
    } else {
      setMapCoordinates(null);
    }
  }, [selectedState]);

  // Initialize/update map when coordinates change
  useEffect(() => {
    if (mapCoordinates && mapRef.current) {
      // Clean up existing map
      if (mapInstanceRef.current) {
        mapInstanceRef.current.dispose();
      }

      // Create new map
      const mapId = 'farm-modal-map-' + Date.now();
      mapRef.current.id = mapId;
      mapInstanceRef.current = createMap(mapId, mapCoordinates);
    }

    return () => {
      // Cleanup on unmount
      if (mapInstanceRef.current) {
        mapInstanceRef.current.dispose();
        mapInstanceRef.current = null;
      }
    };
  }, [mapCoordinates]);

  if (!isOpen) return null;

  const handleClose = () => {
    setShowAddForm(false);
    setSelectedState('');
    setMapCoordinates(null);
    setFormData({ name: '', size: '', latitude: '', longitude: '', crops: '' });
    onClose();
  };

  const handleAddFarm = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !selectedState || !formData.size || !formData.latitude || !formData.longitude) {
      alert(t('farms.fillAllRequired'));
      return;
    }

    const newFarm: Farm = {
      id: `farm-${Date.now()}`,
      name: formData.name,
      size: parseFloat(formData.size),
      location: {
        latitude: parseFloat(formData.latitude),
        longitude: parseFloat(formData.longitude),
      },
      crops: formData.crops
        ? formData.crops.split(',').map((crop, index) => ({
            id: `crop-${index}`,
            name: crop.trim(),
            type: 'Crop',
            plantingDate: new Date(),
            harvestDate: new Date(Date.now() + 180 * 24 * 60 * 60 * 1000),
            irrigationType: 'drip' as const,
          }))
        : [],
    };

    addUserFarm(newFarm);
    setFormData({ name: '', size: '', latitude: '', longitude: '', crops: '' });
    setSelectedState('');
    setMapCoordinates(null);
    setShowAddForm(false);
    onSelectFarm(newFarm);
  };

  if (showAddForm) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50" key={currentLanguage}>
        <div className="bg-white rounded-lg w-full max-w-md p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold">{t('farms.addNewFarm')}</h2>
            <button
              onClick={() => setShowAddForm(false)}
              className="p-1 hover:bg-gray-100 rounded-full"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <form onSubmit={handleAddFarm} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {t('farms.farmName')} {t('farms.required')}
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600"
                placeholder={t('farms.farmNamePlaceholder')}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {t('farms.state')} {t('farms.required')}
              </label>
              <select
                value={selectedState}
                onChange={(e) => setSelectedState(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600"
              >
                <option value="">{t('farms.selectState')}</option>
                {INDIAN_STATES.map((state) => (
                  <option key={state.code} value={state.name}>
                    {state.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {t('farms.size')} ({t('dashboard.acres')}) {t('farms.required')}
              </label>
              <input
                type="number"
                value={formData.size}
                onChange={(e) => setFormData({ ...formData, size: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600"
                placeholder={t('farms.sizePlaceholder')}
                step="0.1"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {t('farms.latitude')} {t('farms.required')}
              </label>
              <input
                type="number"
                value={formData.latitude}
                onChange={(e) => setFormData({ ...formData, latitude: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600"
                placeholder={t('farms.latitudePlaceholder')}
                step="0.0001"
                readOnly={!!selectedState}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {t('farms.longitude')} {t('farms.required')}
              </label>
              <input
                type="number"
                value={formData.longitude}
                onChange={(e) => setFormData({ ...formData, longitude: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600"
                placeholder={t('farms.longitudePlaceholder')}
                step="0.0001"
                readOnly={!!selectedState}
              />
            </div>

            {isGeocoding && (
              <p className="text-blue-600 text-sm flex items-center">
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600 mr-2"></div>
                Finding location...
              </p>
            )}

            {mapCoordinates && (
              <div>
                <p className="text-sm text-gray-600 mb-2">{t('farms.locationPreview')}:</p>
                <div
                  ref={mapRef}
                  className="w-full h-48 border border-gray-300 rounded-lg"
                ></div>
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {t('farms.crops')}
              </label>
              <input
                type="text"
                value={formData.crops}
                onChange={(e) => setFormData({ ...formData, crops: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600"
                placeholder={t('farms.cropsPlaceholder')}
              />
            </div>

            <button
              type="submit"
              className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition font-medium"
            >
              {t('farms.addNewFarm')}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50" key={currentLanguage}>
      <div className="bg-white rounded-lg w-full max-w-md p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">{t('farms.selectFarm')}</h2>
          <button
            onClick={handleClose}
            className="p-1 hover:bg-gray-100 rounded-full"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {isLoading && (
          <div className="text-center py-8">
            <div className="animate-spin h-8 w-8 border-4 border-blue-500 border-t-transparent rounded-full mx-auto mb-2"></div>
            <p className="text-gray-600">{t('farms.loadingFarms')}</p>
          </div>
        )}

        {error && (
          <div className="text-center py-8">
            <p className="text-red-500">{t('common.error')} loading farms. Please try again.</p>
          </div>
        )}

        {!isLoading && !error && farms.length === 0 && (
          <div className="text-center py-8">
            <p className="text-gray-600">{t('farms.noFarmsFound')}</p>
          </div>
        )}

        <div className="space-y-2 max-h-96 overflow-y-auto">
          {farms.map((farm) => (
            <button
              key={`${farm.id}-${currentLanguage}`}
              onClick={() => onSelectFarm(farm)}
              className="w-full text-left p-4 hover:bg-gray-50 rounded-lg border border-gray-200 transition-colors"
            >
              <h3 className="font-medium">{farm.name}</h3>
              <p className="text-sm text-gray-600">
                <span>{t('farms.size')}</span>: {farm.size} {t('dashboard.acres')}
              </p>
              <p className="text-sm text-gray-600">
                <span>{t('farms.crops')}</span>: {farm.crops.map(crop => crop.name).join(', ')}
              </p>
            </button>
          ))}
        </div>

        <button
          onClick={() => setShowAddForm(true)}
          className="w-full mt-4 flex items-center justify-center gap-2 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition font-medium"
        >
          <Plus className="h-5 w-5" />
          {t('farms.addNewFarm')}
        </button>
      </div>
    </div>
  );
}
