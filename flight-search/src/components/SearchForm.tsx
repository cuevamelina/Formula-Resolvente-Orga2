import { useState } from 'react';
import type { SearchParams } from '../types/flight';

interface SearchFormProps {
  onSearch: (params: SearchParams) => void;
  loading: boolean;
  language: 'es' | 'it';
}

const translations = {
  es: {
    title: 'Buscar Vuelos Baratos',
    subtitle: 'Roma → Buenos Aires | Noviembre - Diciembre 2025',
    origin: 'Origen',
    destination: 'Destino',
    departure: 'Fecha de Salida',
    return: 'Fecha de Regreso',
    passengers: 'Pasajeros',
    tripType: 'Tipo de Viaje',
    oneWay: 'Solo Ida',
    roundTrip: 'Ida y Vuelta',
    search: 'Buscar Vuelos',
    searching: 'Buscando...',
  },
  it: {
    title: 'Cerca Voli Economici',
    subtitle: 'Roma → Buenos Aires | Novembre - Dicembre 2025',
    origin: 'Origine',
    destination: 'Destinazione',
    departure: 'Data di Partenza',
    return: 'Data di Ritorno',
    passengers: 'Passeggeri',
    tripType: 'Tipo di Viaggio',
    oneWay: 'Solo Andata',
    roundTrip: 'Andata e Ritorno',
    search: 'Cerca Voli',
    searching: 'Ricerca...',
  },
};

export const SearchForm = ({ onSearch, loading, language }: SearchFormProps) => {
  const t = translations[language];
  const [formData, setFormData] = useState<SearchParams>({
    origin: 'FCO',
    destination: 'EZE',
    departureDate: '2025-11-15',
    returnDate: '2025-12-15',
    adults: 1,
    tripType: 'round-trip',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(formData);
  };

  const handleTripTypeChange = (type: 'one-way' | 'round-trip') => {
    setFormData({
      ...formData,
      tripType: type,
      returnDate: type === 'round-trip' ? formData.returnDate : undefined,
    });
  };

  return (
    <div className="bg-white rounded-2xl shadow-2xl p-8 mb-8">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-2">{t.title}</h1>
        <p className="text-lg text-gray-600">{t.subtitle}</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="flex gap-4 justify-center mb-6">
          <button
            type="button"
            onClick={() => handleTripTypeChange('round-trip')}
            className={`px-6 py-2 rounded-lg font-medium transition-all ${
              formData.tripType === 'round-trip'
                ? 'bg-blue-600 text-white shadow-lg'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            {t.roundTrip}
          </button>
          <button
            type="button"
            onClick={() => handleTripTypeChange('one-way')}
            className={`px-6 py-2 rounded-lg font-medium transition-all ${
              formData.tripType === 'one-way'
                ? 'bg-blue-600 text-white shadow-lg'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            {t.oneWay}
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {t.origin}
            </label>
            <select
              value={formData.origin}
              onChange={(e) => setFormData({ ...formData, origin: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="FCO">Roma Fiumicino (FCO)</option>
              <option value="CIA">Roma Ciampino (CIA)</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {t.destination}
            </label>
            <select
              value={formData.destination}
              onChange={(e) => setFormData({ ...formData, destination: e.target.value })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="EZE">Buenos Aires Ezeiza (EZE)</option>
              <option value="AEP">Buenos Aires Aeroparque (AEP)</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {t.departure}
            </label>
            <input
              type="date"
              value={formData.departureDate}
              onChange={(e) => setFormData({ ...formData, departureDate: e.target.value })}
              min="2025-11-01"
              max="2025-12-31"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
            />
          </div>

          {formData.tripType === 'round-trip' && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {t.return}
              </label>
              <input
                type="date"
                value={formData.returnDate || ''}
                onChange={(e) => setFormData({ ...formData, returnDate: e.target.value })}
                min={formData.departureDate}
                max="2025-12-31"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {t.passengers}
            </label>
            <input
              type="number"
              value={formData.adults}
              onChange={(e) => setFormData({ ...formData, adults: parseInt(e.target.value) })}
              min="1"
              max="9"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-4 rounded-lg font-semibold text-lg hover:from-blue-700 hover:to-indigo-700 transition-all shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? t.searching : t.search}
        </button>
      </form>
    </div>
  );
};
