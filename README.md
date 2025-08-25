# Pokemon Explorer

A modern Pokemon application built with Next.js, React Query, and Axios that displays a list of Pokemon with pagination and type filtering capabilities.

## 🎯 Features

- **Pokemon List Display**: Browse through all Pokemon with beautiful cards showing images, types, and stats
- **Pagination**: Navigate through Pokemon with intuitive pagination controls
- **Type Filtering**: Filter Pokemon by their types (Fire, Water, Grass, etc.)
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Dark Mode Support**: Automatic dark/light mode based on system preferences
- **Real-time Data**: Uses PokeAPI for up-to-date Pokemon information
- **TypeScript**: Full type safety throughout the application

## 🛠️ Tech Stack

- **Next.js 15** - React framework with App Router
- **React Query (TanStack Query)** - Data fetching and caching
- **Axios** - HTTP client for API requests
- **TypeScript** - Type safety and better developer experience
- **Tailwind CSS** - Utility-first CSS framework
- **PokeAPI** - Pokemon data source

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd pokemons
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## 📁 Project Structure

```
pokemons/
├── app/
│   ├── components/
│   │   ├── PokemonCard.tsx      # Individual Pokemon card component
│   │   ├── PokemonList.tsx      # Main Pokemon list with pagination
│   │   ├── Pagination.tsx       # Pagination controls
│   │   ├── TypeFilter.tsx       # Type filtering component
│   │   └── PokemonDetail.tsx    # Detailed Pokemon view
│   ├── providers/
│   │   └── QueryProvider.tsx    # React Query provider setup
│   ├── services/
│   │   └── api.ts              # API service with Axios configuration
│   ├── layout.tsx              # Root layout with providers
│   └── page.tsx                # Main page component
├── public/                     # Static assets
└── README.md                   # Project documentation
```

## 🔧 Key Components

### Client Components
- **PokemonList**: Main component handling pagination and filtering logic
- **PokemonCard**: Displays individual Pokemon with detailed information
- **TypeFilter**: Provides type-based filtering with color-coded buttons
- **Pagination**: Navigation controls for browsing through Pokemon

### Server Components
- **Layout**: Root layout with React Query provider setup
- **Page**: Main page component (server-side rendered)

## 🎨 Features in Detail

### Pagination
- Shows 20 Pokemon per page
- Smart pagination with Previous/Next buttons
- Page numbers for direct navigation
- Handles both regular list and type-filtered results

### Type Filtering
- 18 Pokemon types available (Fire, Water, Grass, etc.)
- Color-coded type buttons
- Real-time filtering without page reload
- Resets pagination when changing types

### Pokemon Cards
- Official artwork images
- Pokemon ID and name
- Type badges with appropriate colors
- Height and weight information
- Loading states and error handling

## 🔌 API Integration

The application uses the [PokeAPI](https://pokeapi.co/) for all Pokemon data:

- **Base URL**: `https://pokeapi.co/api/v2`
- **Endpoints Used**:
  - `/pokemon` - Get Pokemon list with pagination
  - `/pokemon/{id}` - Get detailed Pokemon information
  - `/type` - Get all Pokemon types
  - `/type/{type}` - Get Pokemon by type

## 🎯 Understanding Client vs Server Components

This project demonstrates the proper use of Next.js 13+ App Router components:

### Server Components (Default)
- **Layout.tsx**: Wraps the app with providers
- **Page.tsx**: Main page structure
- **API Service**: Server-side API calls

### Client Components (with 'use client')
- **PokemonList**: Handles state management and user interactions
- **PokemonCard**: Individual Pokemon display with hover effects
- **TypeFilter**: Interactive filtering controls
- **Pagination**: Click handlers for navigation

## 🚀 Deployment

The application can be deployed to Vercel, Netlify, or any other hosting platform that supports Next.js.

### Vercel Deployment
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy automatically

## 📝 Development Notes

- **Code Quality**: Clean, well-organized code with proper TypeScript types
- **No 'any' Types**: All components use proper TypeScript interfaces
- **Error Handling**: Comprehensive error states and loading indicators
- **Performance**: Optimized with React Query caching and proper pagination

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- [PokeAPI](https://pokeapi.co/) for providing the Pokemon data
- [Next.js](https://nextjs.org/) for the amazing React framework
- [TanStack Query](https://tanstack.com/query) for data fetching
- [Tailwind CSS](https://tailwindcss.com/) for styling
