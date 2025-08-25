'use client';

import type { PokemonType } from '@/app/types/common';

interface TypeFilterProps {
  selectedTypes: string[];
  onTypeChange: (types: string[]) => void;
  types: PokemonType[];
}

export default function TypeFilter({ selectedTypes, onTypeChange, types }: TypeFilterProps) {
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
    <div className="mb-6">
      <h3 className="text-lg font-semibold mb-3 text-gray-800 dark:text-gray-200">
        Filter by Type
      </h3>
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => onTypeChange([])}
          className={`px-3 py-1 text-sm font-medium rounded-full border transition-colors cursor-pointer ${
            selectedTypes.length === 0
              ? 'bg-blue-600 text-white border-blue-600'
              : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50 dark:bg-gray-800 dark:text-gray-300 dark:border-gray-600 dark:hover:bg-gray-700'
          }`}
        >
          All Types
        </button>
        {types.map((type: PokemonType) => (
            <button
              key={type.name}
              onClick={() => {
                const isSelected = selectedTypes.includes(type.name);
                if (isSelected) {
                  onTypeChange(selectedTypes.filter(t => t !== type.name));
                } else {
                  onTypeChange([...selectedTypes, type.name]);
                }
              }}
              className={`px-3 py-1 text-sm font-medium rounded-full border transition-colors cursor-pointer ${
                selectedTypes.includes(type.name)
                  ? `${getTypeColor(type.name)} text-white border-transparent`
                  : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50 dark:bg-gray-800 dark:text-gray-300 dark:border-gray-600 dark:hover:bg-gray-700'
              }`}
            >
              {type.name.charAt(0).toUpperCase() + type.name.slice(1)}
            </button>
          ))}
      </div>
    </div>
  );
}
