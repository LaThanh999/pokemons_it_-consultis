'use client';

import { useQuery } from '@tanstack/react-query';
import Image from 'next/image';
import { getPokemon } from '@/app/services/common';
import type { PokemonDetail } from '@/app/types/common';

interface PokemonCardProps {
  pokemon: {
    name: string;
    url: string;
  };
}

export default function PokemonCard({ pokemon }: PokemonCardProps) {
  const { data: pokemonDetail, isLoading, error } = useQuery({
    queryKey: ['pokemon', pokemon.name],
    queryFn: () => getPokemon(pokemon.name),
    staleTime: 5 * 60 * 1000, 
  });

  if (isLoading) {
    return (
      <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-md border border-gray-200 dark:border-gray-700 animate-pulse">
        <div className="w-16 h-16 bg-gray-200 dark:bg-gray-700 rounded-full mx-auto mb-2"></div>
        <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded mb-2"></div>
        <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-3/4 mx-auto"></div>
      </div>
    );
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
    <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-md border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-all duration-300 cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 hover:scale-105 focus:scale-105 transform">
      <div className="text-center">
        <div className="mb-3">
          <div className="relative w-24 h-24 mx-auto">
            {(pokemonDetail.sprites.other['official-artwork'].front_default || pokemonDetail.sprites.front_default) ? (
              <Image
                src={pokemonDetail.sprites.other['official-artwork'].front_default || pokemonDetail.sprites.front_default}
                alt={pokemonDetail.name}
                fill
                className="rounded-lg object-contain"
                sizes="96px"
                priority={false}
              />
            ) : (
              <div className="w-full h-full bg-gray-200 dark:bg-gray-700 rounded-lg flex items-center justify-center">
                <span className="text-gray-500 dark:text-gray-400 text-xs">No Image</span>
              </div>
            )}
          </div>
        </div>
        
        <h3 className="font-semibold text-lg capitalize mb-2 text-gray-800 dark:text-gray-200">
          {pokemonDetail.name}
        </h3>
        
        <div className="flex justify-center gap-1">
          {pokemonDetail.types.map((type: { slot: number; type: { name: string; url: string } }) => (
            <span
              key={type.type.name}
              className={`px-2 py-1 text-xs font-medium rounded-full text-white ${getTypeColor(type.type.name)}`}
            >
              {type.type.name.charAt(0).toUpperCase() + type.type.name.slice(1)}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
