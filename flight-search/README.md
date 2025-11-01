# 🛫 Buscador de Vuelos Roma → Buenos Aires

Aplicación web moderna para buscar los vuelos más baratos de Roma a Buenos Aires durante noviembre y diciembre de 2025.

## ✨ Características

- 🔍 Búsqueda de vuelos de ida y ida y vuelta
- 💰 Ordenamiento por precio (más baratos primero)
- 🎯 Filtros por precio máximo y número de escalas
- 🌍 Interfaz bilingüe (Español/Italiano)
- 📱 Diseño responsive y moderno
- ⚡ Construido con React + TypeScript + Vite + Tailwind CSS

## 🚀 Inicio Rápido

### Instalación

```bash
cd flight-search
npm install
```

### Desarrollo

```bash
npm run dev
```

La aplicación estará disponible en `http://localhost:5173`

### Build de Producción

```bash
npm run build
```

Los archivos estáticos se generarán en la carpeta `dist/`

## 🔑 Configuración de API Real (Opcional)

Por defecto, la aplicación usa datos de demostración. Para usar la API real de Amadeus:

1. Regístrate en [Amadeus for Developers](https://developers.amadeus.com)
2. Crea una aplicación y obtén tus credenciales (Client ID y Client Secret)
3. Copia `.env.example` a `.env.local`:
   ```bash
   cp .env.example .env.local
   ```
4. Edita `.env.local` con tus credenciales:
   ```
   VITE_AMADEUS_CLIENT_ID=tu_client_id
   VITE_AMADEUS_CLIENT_SECRET=tu_client_secret
   ```
5. Descomenta el código de integración real en `src/App.tsx`

## 📋 Rutas Disponibles

- **Origen**: Roma Fiumicino (FCO) o Roma Ciampino (CIA)
- **Destino**: Buenos Aires Ezeiza (EZE) o Buenos Aires Aeroparque (AEP)
- **Fechas**: Noviembre - Diciembre 2025

## 🛠️ Tecnologías

- **React 18** - Framework UI
- **TypeScript** - Tipado estático
- **Vite** - Build tool
- **Tailwind CSS** - Estilos
- **Axios** - Cliente HTTP
- **date-fns** - Manejo de fechas

## 📦 Estructura del Proyecto

```
flight-search/
├── src/
│   ├── components/
│   │   ├── SearchForm.tsx      # Formulario de búsqueda
│   │   ├── FlightCard.tsx      # Tarjeta de vuelo
│   │   └── FilterPanel.tsx     # Panel de filtros
│   ├── services/
│   │   └── flightService.ts    # Servicio de API
│   ├── types/
│   │   └── flight.ts           # Tipos TypeScript
│   ├── App.tsx                 # Componente principal
│   ├── index.css               # Estilos globales
│   └── main.tsx                # Punto de entrada
├── .env.example                # Ejemplo de variables de entorno
├── tailwind.config.js          # Configuración Tailwind
└── package.json
```

## 🎨 Características de UI

- Diseño moderno con gradientes y sombras
- Animaciones suaves en transiciones
- Tarjetas de vuelo con información clara
- Filtros interactivos en tiempo real
- Indicadores de carga
- Mensajes de estado informativos

## 📝 Notas

- La aplicación está optimizada para no requerir un servidor en ejecución después del build
- Los datos de demostración son generados aleatoriamente para simular resultados reales
- La integración con Amadeus API está lista pero requiere credenciales válidas

## 🌐 Idiomas Soportados

- 🇪🇸 Español
- 🇮🇹 Italiano

Cambia el idioma usando el botón en la esquina superior derecha de la aplicación.

## 📄 Licencia

MIT
