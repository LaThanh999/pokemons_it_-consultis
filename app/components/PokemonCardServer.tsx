import { getPokemon } from '@/app/services/common';
import type { PokemonDetail } from '@/app/types/common';

interface PokemonCardServerProps {
  pokemon: {
    name: string;
    url: string;
  };
}

export default async function PokemonCardServer({ pokemon }: PokemonCardServerProps) {
  let pokemonDetail: PokemonDetail | null = null;
  let error: string | null = null;

  try {
    pokemonDetail = await getPokemon(pokemon.name);
  } catch (err) {
    error = 'Failed to load Pokemon data';
    console.error('Error fetching pokemon:', err);
  }

  if (error || !pokemonDetail) {
    return (
      <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-md border border-gray-200 dark:border-gray-700">
        <div className="text-center text-red-600 dark:text-red-400">
          Error loading {pokemon.name}
        </div>
      </div>
    );
  }

  const getTypeColor = (typeName: string) => {
    const colors: Record<string, string> = {
      normal: 'bg-gray-400',
      fire: 'bg-red-500',
      water: 'bg-blue-500',
      electric: 'bg-yellow-400',
      grass: 'bg-green-500',
      ice: 'bg-blue-200',
      fighting: 'bg-red-700',
      poison: 'bg-purple-500',
      ground: 'bg-yellow-600',
      flying: 'bg-indigo-400',
      psychic: 'bg-pink-500',
      bug: 'bg-green-400',
      rock: 'bg-yellow-800',
      ghost: 'bg-purple-700',
      dragon: 'bg-indigo-700',
      dark: 'bg-gray-800',
      steel: 'bg-gray-500',
      fairy: 'bg-pink-300',
    };
    return colors[typeName] || 'bg-gray-400';
  };

  return (
    <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-md border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-shadow cursor-pointer">
      <div className="text-center">
        <div className="relative mb-3">
          <img
            src={pokemonDetail.sprites.other['official-artwork'].front_default}
            alt={pokemonDetail.name}
            className="w-24 h-24 mx-auto rounded-lg"
            onError={(e) => {
              e.currentTarget.src = pokemonDetail!.sprites.front_default;
            }}
          />
          <div className="absolute -top-1 -right-1 bg-gray-100 dark:bg-gray-700 text-xs text-gray-600 dark:text-gray-400 px-1 py-0.5 rounded">
            #{pokemonDetail.id}
          </div>
        </div>
        
        <h3 className="font-semibold text-lg capitalize mb-2 text-gray-800 dark:text-gray-200">
          {pokemonDetail.name}
        </h3>
        
        <div className="flex justify-center gap-1 mb-3">
          {pokemonDetail.types.map((type: { slot: number; type: { name: string; url: string } }) => (
            <span
              key={type.type.name}
              className={`px-2 py-1 text-xs font-medium rounded-full text-white ${getTypeColor(type.type.name)}`}
            >
              {type.type.name.charAt(0).toUpperCase() + type.type.name.slice(1)}
            </span>
          ))}
        </div>
        
        <div className="grid grid-cols-2 gap-2 text-xs text-gray-600 dark:text-gray-400">
          <div>
            <span className="block font-medium">Height</span>
            <span>{pokemonDetail.height / 10}m</span>
          </div>
          <div>
            <span className="block font-medium">Weight</span>
            <span>{pokemonDetail.weight / 10}kg</span>
          </div>
        </div>
      </div>
    </div>
  );
}
