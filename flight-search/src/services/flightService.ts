import axios from 'axios';
import type { Flight, SearchParams } from '../types/flight';

const AMADEUS_API_URL = 'https://test.api.amadeus.com/v2';

export class FlightService {
  private accessToken: string | null = null;
  private clientId: string;
  private clientSecret: string;

  constructor(clientId: string, clientSecret: string) {
    this.clientId = clientId;
    this.clientSecret = clientSecret;
  }

  async authenticate(): Promise<void> {
    try {
      const response = await axios.post(
        'https://test.api.amadeus.com/v1/security/oauth2/token',
        new URLSearchParams({
          grant_type: 'client_credentials',
          client_id: this.clientId,
          client_secret: this.clientSecret,
        }),
        {
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
          },
        }
      );
      this.accessToken = response.data.access_token;
    } catch (error) {
      console.error('Authentication failed:', error);
      throw new Error('Failed to authenticate with Amadeus API');
    }
  }

  async searchFlights(params: SearchParams): Promise<Flight[]> {
    if (!this.accessToken) {
      await this.authenticate();
    }

    try {
      const queryParams: any = {
        originLocationCode: params.origin,
        destinationLocationCode: params.destination,
        departureDate: params.departureDate,
        adults: params.adults,
        max: 50,
        currencyCode: 'EUR',
      };

      if (params.tripType === 'round-trip' && params.returnDate) {
        queryParams.returnDate = params.returnDate;
      }

      const response = await axios.get(`${AMADEUS_API_URL}/shopping/flight-offers`, {
        headers: {
          Authorization: `Bearer ${this.accessToken}`,
        },
        params: queryParams,
      });

      return this.transformFlightData(response.data.data);
    } catch (error: any) {
      if (error.response?.status === 401) {
        await this.authenticate();
        return this.searchFlights(params);
      }
      console.error('Flight search failed:', error);
      throw new Error('Failed to search flights');
    }
  }

  private transformFlightData(data: any[]): Flight[] {
    return data.map((offer: any) => {
      const outbound = offer.itineraries[0];
      const inbound = offer.itineraries[1];
      const firstSegment = outbound.segments[0];
      const lastSegment = outbound.segments[outbound.segments.length - 1];

      const flight: Flight = {
        id: offer.id,
        price: parseFloat(offer.price.total),
        currency: offer.price.currency,
        airline: firstSegment.carrierCode,
        departure: {
          airport: firstSegment.departure.iataCode,
          time: new Date(firstSegment.departure.at).toLocaleTimeString('es-ES', {
            hour: '2-digit',
            minute: '2-digit',
          }),
          date: new Date(firstSegment.departure.at).toLocaleDateString('es-ES'),
        },
        arrival: {
          airport: lastSegment.arrival.iataCode,
          time: new Date(lastSegment.arrival.at).toLocaleTimeString('es-ES', {
            hour: '2-digit',
            minute: '2-digit',
          }),
          date: new Date(lastSegment.arrival.at).toLocaleDateString('es-ES'),
        },
        duration: outbound.duration.replace('PT', '').toLowerCase(),
        stops: outbound.segments.length - 1,
      };

      if (inbound) {
        const returnFirstSegment = inbound.segments[0];
        const returnLastSegment = inbound.segments[inbound.segments.length - 1];
        flight.returnFlight = {
          departure: {
            airport: returnFirstSegment.departure.iataCode,
            time: new Date(returnFirstSegment.departure.at).toLocaleTimeString('es-ES', {
              hour: '2-digit',
              minute: '2-digit',
            }),
            date: new Date(returnFirstSegment.departure.at).toLocaleDateString('es-ES'),
          },
          arrival: {
            airport: returnLastSegment.arrival.iataCode,
            time: new Date(returnLastSegment.arrival.at).toLocaleTimeString('es-ES', {
              hour: '2-digit',
              minute: '2-digit',
            }),
            date: new Date(returnLastSegment.arrival.at).toLocaleDateString('es-ES'),
          },
          duration: inbound.duration.replace('PT', '').toLowerCase(),
        };
      }

      return flight;
    });
  }
}

export const generateMockFlights = (params: SearchParams): Flight[] => {
  const mockFlights: Flight[] = [];
  const airlines = ['ITA', 'AZ', 'AR', 'LA', 'AF', 'KL', 'LH', 'BA'];
  const basePrice = params.tripType === 'round-trip' ? 650 : 400;

  for (let i = 0; i < 20; i++) {
    const airline = airlines[Math.floor(Math.random() * airlines.length)];
    const stops = Math.floor(Math.random() * 3);
    const priceVariation = Math.random() * 500;
    const price = basePrice + priceVariation + (stops * 50);

    const flight: Flight = {
      id: `flight-${i}`,
      price: Math.round(price * 100) / 100,
      currency: 'EUR',
      airline,
      departure: {
        airport: params.origin,
        time: `${8 + Math.floor(Math.random() * 14)}:${Math.floor(Math.random() * 6) * 10}`,
        date: params.departureDate,
      },
      arrival: {
        airport: params.destination,
        time: `${8 + Math.floor(Math.random() * 14)}:${Math.floor(Math.random() * 6) * 10}`,
        date: params.departureDate,
      },
      duration: `${14 + Math.floor(Math.random() * 8)}h ${Math.floor(Math.random() * 60)}m`,
      stops,
    };

    if (params.tripType === 'round-trip' && params.returnDate) {
      flight.returnFlight = {
        departure: {
          airport: params.destination,
          time: `${8 + Math.floor(Math.random() * 14)}:${Math.floor(Math.random() * 6) * 10}`,
          date: params.returnDate,
        },
        arrival: {
          airport: params.origin,
          time: `${8 + Math.floor(Math.random() * 14)}:${Math.floor(Math.random() * 6) * 10}`,
          date: params.returnDate,
        },
        duration: `${14 + Math.floor(Math.random() * 8)}h ${Math.floor(Math.random() * 60)}m`,
      };
    }

    mockFlights.push(flight);
  }

  return mockFlights.sort((a, b) => a.price - b.price);
};
