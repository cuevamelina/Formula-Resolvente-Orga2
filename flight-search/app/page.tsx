"use client"

import { useState } from "react"

interface Flight {
  id: string
  airline: string
  departure: string
  arrival: string
  duration: string
  price: number
  stops: number
  date: string
}

export default function Home() {
  const [selectedMonth, setSelectedMonth] = useState<string>("november")
  const [sortBy, setSortBy] = useState<string>("price")
  const [maxStops, setMaxStops] = useState<number>(2)

  // Mock flight data for Rome to Buenos Aires (November & December 2025)
  const allFlights: Flight[] = [
    // November flights
    { id: "1", airline: "ITA Airways", departure: "08:30", arrival: "18:45", duration: "14h 15m", price: 687, stops: 1, date: "2025-11-05" },
    { id: "2", airline: "Air France", departure: "10:15", arrival: "22:30", duration: "16h 15m", price: 745, stops: 1, date: "2025-11-05" },
    { id: "3", airline: "Lufthansa", departure: "14:20", arrival: "05:35+1", duration: "19h 15m", price: 823, stops: 1, date: "2025-11-08" },
    { id: "4", airline: "Iberia", departure: "11:45", arrival: "23:20", duration: "15h 35m", price: 698, stops: 1, date: "2025-11-12" },
    { id: "5", airline: "KLM", departure: "09:00", arrival: "21:45", duration: "16h 45m", price: 756, stops: 1, date: "2025-11-15" },
    { id: "6", airline: "Turkish Airlines", departure: "16:30", arrival: "08:15+1", duration: "19h 45m", price: 654, stops: 1, date: "2025-11-18" },
    { id: "7", airline: "Air Europa", departure: "13:10", arrival: "01:25+1", duration: "16h 15m", price: 712, stops: 1, date: "2025-11-22" },
    { id: "8", airline: "LATAM", departure: "19:45", arrival: "09:30+1", duration: "17h 45m", price: 789, stops: 1, date: "2025-11-25" },
    { id: "9", airline: "Alitalia", departure: "07:15", arrival: "19:00", duration: "15h 45m", price: 672, stops: 1, date: "2025-11-28" },
    
    // December flights
    { id: "10", airline: "ITA Airways", departure: "08:30", arrival: "18:45", duration: "14h 15m", price: 892, stops: 1, date: "2025-12-03" },
    { id: "11", airline: "Air France", departure: "10:15", arrival: "22:30", duration: "16h 15m", price: 945, stops: 1, date: "2025-12-05" },
    { id: "12", airline: "Lufthansa", departure: "14:20", arrival: "05:35+1", duration: "19h 15m", price: 1023, stops: 1, date: "2025-12-08" },
    { id: "13", airline: "Iberia", departure: "11:45", arrival: "23:20", duration: "15h 35m", price: 898, stops: 1, date: "2025-12-10" },
    { id: "14", airline: "KLM", departure: "09:00", arrival: "21:45", duration: "16h 45m", price: 956, stops: 1, date: "2025-12-12" },
    { id: "15", airline: "Turkish Airlines", departure: "16:30", arrival: "08:15+1", duration: "19h 45m", price: 854, stops: 1, date: "2025-12-15" },
    { id: "16", airline: "Air Europa", departure: "13:10", arrival: "01:25+1", duration: "16h 15m", price: 1112, stops: 1, date: "2025-12-18" },
    { id: "17", airline: "LATAM", departure: "19:45", arrival: "09:30+1", duration: "17h 45m", price: 1289, stops: 1, date: "2025-12-20" },
    { id: "18", airline: "Alitalia", departure: "07:15", arrival: "19:00", duration: "15h 45m", price: 1372, stops: 1, date: "2025-12-22" },
    { id: "19", airline: "Emirates", departure: "22:00", arrival: "16:30+1", duration: "22h 30m", price: 1456, stops: 2, date: "2025-12-24" },
    { id: "20", airline: "Qatar Airways", departure: "23:15", arrival: "18:45+1", duration: "23h 30m", price: 1523, stops: 2, date: "2025-12-26" },
  ]

  const filteredFlights = allFlights
    .filter(flight => {
      const flightMonth = new Date(flight.date).getMonth()
      const monthMatch = selectedMonth === "november" ? flightMonth === 10 : flightMonth === 11
      return monthMatch && flight.stops <= maxStops
    })
    .sort((a, b) => {
      if (sortBy === "price") return a.price - b.price
      if (sortBy === "duration") return parseInt(a.duration) - parseInt(b.duration)
      return 0
    })

  const cheapestFlight = filteredFlights.length > 0 ? Math.min(...filteredFlights.map(f => f.price)) : 0

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <h1 className="text-3xl font-bold text-gray-900">Búsqueda de Vuelos</h1>
          <p className="mt-2 text-gray-600">Roma (FCO) → Buenos Aires (EZE)</p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Filters Section */}
        <div className="bg-white rounded-xl shadow-md p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Filtros de Búsqueda</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Month Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Mes de Viaje
              </label>
              <select
                value={selectedMonth}
                onChange={(e) => setSelectedMonth(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="november">Noviembre 2025</option>
                <option value="december">Diciembre 2025</option>
              </select>
            </div>

            {/* Sort Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Ordenar por
              </label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="price">Precio (menor a mayor)</option>
                <option value="duration">Duración (menor a mayor)</option>
              </select>
            </div>

            {/* Stops Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Escalas máximas: {maxStops}
              </label>
              <input
                type="range"
                min="0"
                max="2"
                value={maxStops}
                onChange={(e) => setMaxStops(parseInt(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
              />
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>Directo</span>
                <span>1 escala</span>
                <span>2 escalas</span>
              </div>
            </div>
          </div>
        </div>

        {/* Results Summary */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl shadow-md p-6 mb-8 text-white">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between">
            <div>
              <h3 className="text-2xl font-bold">
                {filteredFlights.length} vuelos encontrados
              </h3>
              <p className="mt-1 text-blue-100">
                {selectedMonth === "november" ? "Noviembre" : "Diciembre"} 2025
              </p>
            </div>
            {cheapestFlight > 0 && (
              <div className="mt-4 md:mt-0 bg-white/20 backdrop-blur-sm rounded-lg px-6 py-3">
                <p className="text-sm text-blue-100">Precio más bajo</p>
                <p className="text-3xl font-bold">€{cheapestFlight}</p>
              </div>
            )}
          </div>
        </div>

        {/* Flight Results */}
        <div className="space-y-4">
          {filteredFlights.length === 0 ? (
            <div className="bg-white rounded-xl shadow-md p-12 text-center">
              <p className="text-gray-500 text-lg">No se encontraron vuelos con los filtros seleccionados</p>
            </div>
          ) : (
            filteredFlights.map((flight) => (
              <div
                key={flight.id}
                className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300 p-6"
              >
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
                  {/* Airline and Date */}
                  <div className="flex-shrink-0">
                    <h3 className="text-lg font-semibold text-gray-900">{flight.airline}</h3>
                    <p className="text-sm text-gray-500 mt-1">
                      {new Date(flight.date).toLocaleDateString("es-ES", {
                        weekday: "short",
                        day: "numeric",
                        month: "short",
                      })}
                    </p>
                  </div>

                  {/* Flight Times */}
                  <div className="flex items-center gap-4 flex-1">
                    <div className="text-center">
                      <p className="text-2xl font-bold text-gray-900">{flight.departure}</p>
                      <p className="text-sm text-gray-500">FCO</p>
                    </div>

                    <div className="flex-1 flex flex-col items-center">
                      <p className="text-sm text-gray-500 mb-1">{flight.duration}</p>
                      <div className="w-full h-0.5 bg-gray-300 relative">
                        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-blue-600 rounded-full"></div>
                      </div>
                      <p className="text-xs text-gray-500 mt-1">
                        {flight.stops === 0 ? "Directo" : `${flight.stops} escala${flight.stops > 1 ? "s" : ""}`}
                      </p>
                    </div>

                    <div className="text-center">
                      <p className="text-2xl font-bold text-gray-900">{flight.arrival}</p>
                      <p className="text-sm text-gray-500">EZE</p>
                    </div>
                  </div>

                  {/* Price and Book Button */}
                  <div className="flex flex-col items-end gap-3 flex-shrink-0">
                    <div className="text-right">
                      <p className="text-3xl font-bold text-blue-600">€{flight.price}</p>
                      <p className="text-sm text-gray-500">por persona</p>
                    </div>
                    <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-2 rounded-lg transition-colors duration-200">
                      Ver detalles
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Info Footer */}
        <div className="mt-12 bg-blue-50 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-3">Información importante</h3>
          <ul className="space-y-2 text-sm text-gray-700">
            <li>• Los precios mostrados son aproximados y pueden variar según disponibilidad</li>
            <li>• Se recomienda reservar con anticipación para obtener mejores tarifas</li>
            <li>• Los vuelos en diciembre suelen ser más caros debido a la temporada alta</li>
            <li>• Verifica los requisitos de visa y documentación para viajar a Argentina</li>
          </ul>
        </div>
      </main>
    </div>
  )
}
