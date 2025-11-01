import { useState, useMemo } from 'react';
import { SearchForm } from './components/SearchForm';
import { FlightCard } from './components/FlightCard';
import { FilterPanel } from './components/FilterPanel';
import type { Flight, SearchParams } from './types/flight';
import { generateMockFlights } from './services/flightService';

function App() {
  const [language, setLanguage] = useState<'es' | 'it'>('es');
  const [flights, setFlights] = useState<Flight[]>([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  
  const [maxPrice, setMaxPrice] = useState(2000);
  const [selectedStops, setSelectedStops] = useState<number[]>([0, 1, 2]);
  const [sortBy, setSortBy] = useState<'price' | 'duration' | 'stops'>('price');

  const handleSearch = async (params: SearchParams) => {
    setLoading(true);
    setSearched(true);
    
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      const mockFlights = generateMockFlights(params);
      setFlights(mockFlights);
    } catch (error) {
      console.error('Error searching flights:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredAndSortedFlights = useMemo(() => {
    let filtered = flights.filter(
      (flight) =>
        flight.price <= maxPrice &&
        (selectedStops.includes(flight.stops) || 
         (selectedStops.includes(2) && flight.stops >= 2))
    );

    filtered.sort((a, b) => {
      if (sortBy === 'price') {
        return a.price - b.price;
      } else if (sortBy === 'stops') {
        return a.stops - b.stops;
      } else {
        const aDuration = parseInt(a.duration);
        const bDuration = parseInt(b.duration);
        return aDuration - bDuration;
      }
    });

    return filtered;
  }, [flights, maxPrice, selectedStops, sortBy]);

  const translations = {
    es: {
      title: 'Buscador de Vuelos',
      noResults: 'No se encontraron vuelos',
      noResultsDesc: 'Intenta ajustar tus filtros o realizar una nueva búsqueda',
      resultsFound: (n: number) => `${n} vuelo${n !== 1 ? 's' : ''} encontrado${n !== 1 ? 's' : ''}`,
      apiNote: 'Nota: Usando datos de demostración',
      apiInstructions: 'Para usar datos reales de Amadeus API:',
      step1: '1. Regístrate en',
      step2: '2. Obtén tus credenciales API (Client ID y Client Secret)',
      step3: '3. Crea un archivo .env.local con:',
      step4: '4. Descomenta el código de API real en App.tsx',
    },
    it: {
      title: 'Ricerca Voli',
      noResults: 'Nessun volo trovato',
      noResultsDesc: 'Prova a modificare i filtri o effettua una nuova ricerca',
      resultsFound: (n: number) => `${n} vol${n !== 1 ? 'i' : 'o'} trovat${n !== 1 ? 'i' : 'o'}`,
      apiNote: 'Nota: Utilizzo dati dimostrativi',
      apiInstructions: 'Per utilizzare dati reali da Amadeus API:',
      step1: '1. Registrati su',
      step2: '2. Ottieni le tue credenziali API (Client ID e Client Secret)',
      step3: '3. Crea un file .env.local con:',
      step4: '4. Decommenta il codice API reale in App.tsx',
    },
  };

  const t = translations[language];

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-end mb-4">
          <button
            onClick={() => setLanguage(language === 'es' ? 'it' : 'es')}
            className="px-4 py-2 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow font-medium text-gray-700"
          >
            {language === 'es' ? '🇮🇹 Italiano' : '🇪🇸 Español'}
          </button>
        </div>

        <SearchForm onSearch={handleSearch} loading={loading} language={language} />

        {searched && !loading && (
          <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mb-6 rounded-lg">
            <p className="font-semibold text-blue-800">{t.apiNote}</p>
            <p className="text-sm text-blue-700 mt-2">{t.apiInstructions}</p>
            <ol className="text-sm text-blue-700 mt-2 space-y-1">
              <li>{t.step1} <a href="https://developers.amadeus.com" target="_blank" rel="noopener noreferrer" className="underline font-medium">developers.amadeus.com</a></li>
              <li>{t.step2}</li>
              <li>{t.step3}</li>
              <pre className="bg-blue-100 p-2 rounded mt-1 text-xs">
                VITE_AMADEUS_CLIENT_ID=tu_client_id{'\n'}
                VITE_AMADEUS_CLIENT_SECRET=tu_client_secret
              </pre>
              <li>{t.step4}</li>
            </ol>
          </div>
        )}

        {searched && !loading && flights.length > 0 && (
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            <div className="lg:col-span-1">
              <FilterPanel
                maxPrice={maxPrice}
                onMaxPriceChange={setMaxPrice}
                selectedStops={selectedStops}
                onStopsChange={setSelectedStops}
                sortBy={sortBy}
                onSortChange={setSortBy}
                language={language}
              />
            </div>

            <div className="lg:col-span-3">
              <div className="mb-4">
                <h2 className="text-2xl font-bold text-gray-800">
                  {t.resultsFound(filteredAndSortedFlights.length)}
                </h2>
              </div>

              {filteredAndSortedFlights.length === 0 ? (
                <div className="bg-white rounded-xl shadow-lg p-12 text-center">
                  <p className="text-xl font-semibold text-gray-700">{t.noResults}</p>
                  <p className="text-gray-500 mt-2">{t.noResultsDesc}</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {filteredAndSortedFlights.map((flight) => (
                    <FlightCard key={flight.id} flight={flight} language={language} />
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {loading && (
          <div className="flex justify-center items-center py-20">
            <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600"></div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
