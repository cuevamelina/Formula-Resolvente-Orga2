"use client"

import { useState } from 'react'

interface Flight {
  id: string
  airline: string
  departure: string
  arrival: string
  duration: string
  price: number
  stops: number
  departureDate: string
}

export default function Home() {
  const [departureDate, setDepartureDate] = useState('')
  const [returnDate, setReturnDate] = useState('')
  const [flights, setFlights] = useState<Flight[]>([])
  const [sortBy, setSortBy] = useState<'price' | 'duration'>('price')
  const [maxStops, setMaxStops] = useState<number>(2)

  const generateFlights = (): Flight[] => {
    const airlines = ['Aerolíneas Argentinas', 'LATAM', 'Flybondi', 'JetSmart', 'Copa Airlines']
    const mockFlights: Flight[] = []
    
    const startDate = new Date(departureDate || '2024-11-25')
    const endDate = new Date(returnDate || '2025-01-31')
    
    for (let i = 0; i < 15; i++) {
      const randomDate = new Date(startDate.getTime() + Math.random() * (endDate.getTime() - startDate.getTime()))
      const dateStr = randomDate.toISOString().split('T')[0]
      
      mockFlights.push({
        id: `flight-${i}`,
        airline: airlines[Math.floor(Math.random() * airlines.length)],
        departure: '08:00',
        arrival: '11:30',
        duration: `${Math.floor(Math.random() * 5) + 10}h ${Math.floor(Math.random() * 60)}m`,
        price: Math.floor(Math.random() * 500) + 200,
        stops: Math.floor(Math.random() * 3),
        departureDate: dateStr
      })
    }
    
    return mockFlights
  }

  const handleSearch = () => {
    let results = generateFlights()
    
    results = results.filter(flight => flight.stops <= maxStops)
    
    results.sort((a, b) => {
      if (sortBy === 'price') {
        return a.price - b.price
      } else {
        return parseInt(a.duration) - parseInt(b.duration)
      }
    })
    
    setFlights(results)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-bold text-gray-800 mb-2 text-center">
            Vuelos Baratos
          </h1>
          <p className="text-xl text-gray-600 mb-8 text-center">
            Palermo (PMO) → Buenos Aires (EZE)
          </p>

          <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Fecha de Salida
                </label>
                <input
                  type="date"
                  value={departureDate}
                  onChange={(e) => setDepartureDate(e.target.value)}
                  min="2024-11-25"
                  max="2025-01-31"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Fecha de Regreso
                </label>
                <input
                  type="date"
                  value={returnDate}
                  onChange={(e) => setReturnDate(e.target.value)}
                  min="2024-11-25"
                  max="2025-01-31"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Escalas Máximas
                </label>
                <select
                  value={maxStops}
                  onChange={(e) => setMaxStops(Number(e.target.value))}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value={0}>Directo</option>
                  <option value={1}>1 escala</option>
                  <option value={2}>2 escalas</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Ordenar por
                </label>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as 'price' | 'duration')}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="price">Precio más bajo</option>
                  <option value="duration">Duración más corta</option>
                </select>
              </div>
            </div>

            <button
              onClick={handleSearch}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-8 rounded-lg transition duration-200 transform hover:scale-[1.02]"
            >
              Buscar Vuelos
            </button>
          </div>

          {flights.length > 0 && (
            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">
                {flights.length} vuelos encontrados
              </h2>
              
              {flights.map((flight) => (
                <div
                  key={flight.id}
                  className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow duration-200 p-6"
                >
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-3">
                        <h3 className="text-lg font-bold text-gray-800">
                          {flight.airline}
                        </h3>
                        <span className="px-3 py-1 bg-blue-100 text-blue-800 text-sm font-semibold rounded-full">
                          {flight.stops === 0 ? 'Directo' : `${flight.stops} escala${flight.stops > 1 ? 's' : ''}`}
                        </span>
                      </div>
                      
                      <div className="grid grid-cols-3 gap-4 text-center">
                        <div>
                          <p className="text-2xl font-bold text-gray-800">{flight.departure}</p>
                          <p className="text-sm text-gray-600">PMO</p>
                        </div>
                        
                        <div className="flex flex-col items-center justify-center">
                          <p className="text-sm text-gray-600 mb-1">{flight.duration}</p>
                          <div className="w-full h-0.5 bg-gray-300 relative">
                            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-0 h-0 border-l-8 border-l-gray-300 border-y-4 border-y-transparent"></div>
                          </div>
                        </div>
                        
                        <div>
                          <p className="text-2xl font-bold text-gray-800">{flight.arrival}</p>
                          <p className="text-sm text-gray-600">EZE</p>
                        </div>
                      </div>
                      
                      <p className="text-sm text-gray-500 mt-3">
                        Fecha: {new Date(flight.departureDate).toLocaleDateString('es-AR', { 
                          weekday: 'short', 
                          year: 'numeric', 
                          month: 'short', 
                          day: 'numeric' 
                        })}
                      </p>
                    </div>

                    <div className="flex flex-col items-center md:items-end gap-2 md:min-w-[180px]">
                      <div className="text-right">
                        <p className="text-3xl font-bold text-blue-600">
                          ${flight.price}
                        </p>
                        <p className="text-sm text-gray-600">USD por persona</p>
                      </div>
                      <button className="w-full md:w-auto bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-200">
                        Seleccionar
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {flights.length === 0 && (
            <div className="bg-white rounded-xl shadow-md p-12 text-center">
              <p className="text-gray-600 text-lg">
                Selecciona tus fechas y haz clic en "Buscar Vuelos" para ver las opciones disponibles
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
