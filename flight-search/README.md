# Buscador de Vuelos Baratos 🛫

Aplicación web para buscar vuelos baratos desde Palermo (PMO) a Buenos Aires (EZE) entre finales de noviembre y enero.

## Características ✨

- **Búsqueda de vuelos** con selección de fechas de salida y regreso
- **Filtros avanzados**:
  - Número máximo de escalas (directo, 1 escala, 2 escalas)
  - Ordenamiento por precio o duración
- **Interfaz moderna y responsive** con Tailwind CSS
- **Resultados detallados** mostrando:
  - Aerolínea
  - Horarios de salida y llegada
  - Duración del vuelo
  - Número de escalas
  - Precio en USD
  - Fecha del vuelo

## Tecnologías 🛠️

- **Next.js 16** - Framework React con App Router
- **TypeScript** - Tipado estático
- **Tailwind CSS** - Estilos modernos y responsive
- **React** - Biblioteca de UI

## Instalación 📦

```bash
cd flight-search
npm install
```

## Uso 🚀

### Modo desarrollo
```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

### Producción
```bash
npm run build
npm start
```

## Cómo usar la aplicación 📱

1. **Selecciona las fechas**: Elige tu fecha de salida y regreso (entre nov 2024 - ene 2025)
2. **Configura filtros**: Selecciona el número máximo de escalas y cómo ordenar los resultados
3. **Busca vuelos**: Haz clic en "Buscar Vuelos"
4. **Revisa resultados**: Explora las opciones disponibles y selecciona tu vuelo preferido

## Estructura del proyecto 📁

```
flight-search/
├── app/
│   ├── layout.tsx      # Layout principal
│   ├── page.tsx        # Página de búsqueda de vuelos
│   └── globals.css     # Estilos globales
├── public/             # Archivos estáticos
└── package.json        # Dependencias
```

## Notas 📝

- Esta es una aplicación de demostración con datos simulados
- Los precios y horarios son generados aleatoriamente
- Para integrar con APIs reales de vuelos, considera servicios como:
  - Skyscanner API
  - Amadeus API
  - Kiwi.com API

## Licencia 📄

MIT
