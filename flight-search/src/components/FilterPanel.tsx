interface FilterPanelProps {
  maxPrice: number;
  onMaxPriceChange: (price: number) => void;
  selectedStops: number[];
  onStopsChange: (stops: number[]) => void;
  sortBy: 'price' | 'duration' | 'stops';
  onSortChange: (sort: 'price' | 'duration' | 'stops') => void;
  language: 'es' | 'it';
}

const translations = {
  es: {
    filters: 'Filtros',
    sort: 'Ordenar por',
    price: 'Precio',
    duration: 'Duración',
    stops: 'Escalas',
    maxPrice: 'Precio máximo',
    direct: 'Directo',
    oneStop: '1 escala',
    twoPlus: '2+ escalas',
  },
  it: {
    filters: 'Filtri',
    sort: 'Ordina per',
    price: 'Prezzo',
    duration: 'Durata',
    stops: 'Scali',
    maxPrice: 'Prezzo massimo',
    direct: 'Diretto',
    oneStop: '1 scalo',
    twoPlus: '2+ scali',
  },
};

export const FilterPanel = ({
  maxPrice,
  onMaxPriceChange,
  selectedStops,
  onStopsChange,
  sortBy,
  onSortChange,
  language,
}: FilterPanelProps) => {
  const t = translations[language];

  const handleStopToggle = (stop: number) => {
    if (selectedStops.includes(stop)) {
      onStopsChange(selectedStops.filter((s) => s !== stop));
    } else {
      onStopsChange([...selectedStops, stop]);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">{t.filters}</h2>

      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {t.sort}
          </label>
          <select
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value as 'price' | 'duration' | 'stops')}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="price">{t.price}</option>
            <option value="duration">{t.duration}</option>
            <option value="stops">{t.stops}</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {t.maxPrice}: €{maxPrice}
          </label>
          <input
            type="range"
            min="300"
            max="2000"
            step="50"
            value={maxPrice}
            onChange={(e) => onMaxPriceChange(parseInt(e.target.value))}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
          />
          <div className="flex justify-between text-xs text-gray-500 mt-1">
            <span>€300</span>
            <span>€2000</span>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">
            {t.stops}
          </label>
          <div className="space-y-2">
            {[
              { value: 0, label: t.direct },
              { value: 1, label: t.oneStop },
              { value: 2, label: t.twoPlus },
            ].map((option) => (
              <label key={option.value} className="flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={selectedStops.includes(option.value)}
                  onChange={() => handleStopToggle(option.value)}
                  className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                />
                <span className="ml-2 text-gray-700">{option.label}</span>
              </label>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
