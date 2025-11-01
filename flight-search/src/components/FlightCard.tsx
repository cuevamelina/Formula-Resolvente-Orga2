import type { Flight } from '../types/flight';

interface FlightCardProps {
  flight: Flight;
  language: 'es' | 'it';
}

const translations = {
  es: {
    stops: (n: number) => n === 0 ? 'Directo' : n === 1 ? '1 escala' : `${n} escalas`,
    duration: 'Duración',
    outbound: 'Ida',
    return: 'Vuelta',
    book: 'Reservar',
  },
  it: {
    stops: (n: number) => n === 0 ? 'Diretto' : n === 1 ? '1 scalo' : `${n} scali`,
    duration: 'Durata',
    outbound: 'Andata',
    return: 'Ritorno',
    book: 'Prenota',
  },
};

const airlineNames: { [key: string]: string } = {
  ITA: 'ITA Airways',
  AZ: 'Alitalia',
  AR: 'Aerolíneas Argentinas',
  LA: 'LATAM',
  AF: 'Air France',
  KL: 'KLM',
  LH: 'Lufthansa',
  BA: 'British Airways',
};

export const FlightCard = ({ flight, language }: FlightCardProps) => {
  const t = translations[language];

  return (
    <div className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-shadow p-6 border border-gray-200">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-xl font-bold text-gray-800">
            {airlineNames[flight.airline] || flight.airline}
          </h3>
          <p className="text-sm text-gray-500">{t.stops(flight.stops)}</p>
        </div>
        <div className="text-right">
          <p className="text-3xl font-bold text-blue-600">
            €{flight.price.toFixed(2)}
          </p>
          <p className="text-xs text-gray-500">{flight.currency}</p>
        </div>
      </div>

      <div className="space-y-4">
        <div className="border-l-4 border-blue-500 pl-4">
          <p className="text-xs text-gray-500 mb-1">{t.outbound}</p>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-2xl font-bold text-gray-800">{flight.departure.time}</p>
              <p className="text-sm text-gray-600">{flight.departure.airport}</p>
              <p className="text-xs text-gray-500">{flight.departure.date}</p>
            </div>
            <div className="flex-1 mx-4">
              <div className="border-t-2 border-dashed border-gray-300 relative">
                <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 bg-white px-2">
                  <span className="text-xs text-gray-500">{flight.duration}</span>
                </div>
              </div>
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold text-gray-800">{flight.arrival.time}</p>
              <p className="text-sm text-gray-600">{flight.arrival.airport}</p>
              <p className="text-xs text-gray-500">{flight.arrival.date}</p>
            </div>
          </div>
        </div>

        {flight.returnFlight && (
          <div className="border-l-4 border-green-500 pl-4">
            <p className="text-xs text-gray-500 mb-1">{t.return}</p>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-2xl font-bold text-gray-800">
                  {flight.returnFlight.departure.time}
                </p>
                <p className="text-sm text-gray-600">{flight.returnFlight.departure.airport}</p>
                <p className="text-xs text-gray-500">{flight.returnFlight.departure.date}</p>
              </div>
              <div className="flex-1 mx-4">
                <div className="border-t-2 border-dashed border-gray-300 relative">
                  <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 bg-white px-2">
                    <span className="text-xs text-gray-500">{flight.returnFlight.duration}</span>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold text-gray-800">
                  {flight.returnFlight.arrival.time}
                </p>
                <p className="text-sm text-gray-600">{flight.returnFlight.arrival.airport}</p>
                <p className="text-xs text-gray-500">{flight.returnFlight.arrival.date}</p>
              </div>
            </div>
          </div>
        )}
      </div>

      <button className="w-full mt-6 bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-3 rounded-lg font-semibold hover:from-blue-700 hover:to-indigo-700 transition-all shadow-md hover:shadow-lg">
        {t.book}
      </button>
    </div>
  );
};
