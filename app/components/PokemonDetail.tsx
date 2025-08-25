'use client';

import { useQuery } from '@tanstack/react-query';
import { getPokemon } from '@/app/services/common';
import type { PokemonDetail } from '@/app/types/common';

interface PokemonDetailProps {
  pokemonName: string;
}

export default function PokemonDetail({ pokemonName }: PokemonDetailProps) {
  const { data: pokemon, isLoading, error, isError } = useQuery({
    queryKey: ['pokemon', pokemonName],
    queryFn: () => getPokemon(pokemonName),
    enabled: !!pokemonName,
    staleTime: 5 * 60 * 1000,
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center p-4">
        <div className="text-lg">Loading {pokemonName}...</div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex items-center justify-center p-4">
        <div className="text-lg text-red-600">
          Error loading {pokemonName}: {error?.message || 'Unknown error'}
        </div>
      </div>
    );
  }

  if (!pokemon) {
    return (
      <div className="flex items-center justify-center p-4">
        <div className="text-lg">No data found for {pokemonName}</div>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md border border-gray-200 dark:border-gray-700">
      <div className="flex items-center gap-4 mb-4">
        <img
          src={pokemon.sprites.other['official-artwork'].front_default}
          alt={pokemon.name}
          className="w-24 h-24 rounded-lg"
          onError={(e) => {
            e.currentTarget.src = pokemon.sprites.front_default;
          }}
        />
        <div>
          <h3 className="text-2xl font-bold capitalize">{pokemon.name}</h3>
          <p className="text-gray-600 dark:text-gray-400">#{pokemon.id}</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
          <h4 className="font-semibold mb-2">Types</h4>
          <div className="flex gap-2">
            {pokemon.types.map((type: { slot: number; type: { name: string; url: string } }) => (
              <span
                key={type.type.name}
                className="px-2 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded text-sm capitalize"
              >
                {type.type.name}
              </span>
            ))}
          </div>
        </div>
        <div>
          <h4 className="font-semibold mb-2">Stats</h4>
          <div className="space-y-1">
            {pokemon.stats.slice(0, 3).map((stat: { base_stat: number; effort: number; stat: { name: string; url: string } }) => (
              <div key={stat.stat.name} className="flex justify-between text-sm">
                <span className="capitalize">{stat.stat.name}:</span>
                <span className="font-medium">{stat.base_stat}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 text-sm">
        <div>
          <span className="text-gray-600 dark:text-gray-400">Height:</span>
          <span className="ml-2">{pokemon.height / 10}m</span>
        </div>
        <div>
          <span className="text-gray-600 dark:text-gray-400">Weight:</span>
          <span className="ml-2">{pokemon.weight / 10}kg</span>
        </div>
      </div>
    </div>
  );
}
