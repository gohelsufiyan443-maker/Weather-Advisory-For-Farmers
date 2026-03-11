import React from 'react';
import { Globe } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface LanguageSelectorProps {
  showLabel?: boolean;
}

export default function LanguageSelector({ showLabel = true }: LanguageSelectorProps) {
  const { currentLanguage, setLanguage, availableLanguages } = useLanguage();

  return (
    <div className="flex items-center space-x-2">
      {showLabel && (
        <Globe className="h-4 w-4 text-gray-600" />
      )}
      <select
        value={currentLanguage}
        onChange={(e) => setLanguage(e.target.value)}
        className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600 bg-white text-sm font-medium text-gray-700 cursor-pointer"
      >
        {availableLanguages.map((lang) => (
          <option key={lang.code} value={lang.code}>
            {lang.name}
          </option>
        ))}
      </select>
    </div>
  );
}
