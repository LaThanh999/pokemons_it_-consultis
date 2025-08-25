'use client';

import { useQuery } from '@tanstack/react-query';
import type { Pokemon, PokemonType } from '@/app/types/common';
import { getPokemons, getPokemonsByType } from '@/app/services/common';
import { useUrlParams } from '@/app/hooks/useUrlParams';
import PokemonCard from './PokemonCard';
import Pagination from './Pagination';
import TypeFilter from './TypeFilter';

interface PokemonListClientProps {
  types: PokemonType[];
}

export default function PokemonListClient({ types }: PokemonListClientProps) {
  const validTypeNames = types.map(type => type.name);
  
  const { 
    getParam,
    setParam
  } = useUrlParams();

  const pageParam = getParam('page');
  const currentPage = (() => {
    if (!pageParam) return 1;
    const parsed = parseInt(pageParam, 10);
    return isNaN(parsed) || parsed < 1 ? 1 : parsed;
  })();

  const typesParam = getParam('types');
  const currentTypes = typesParam?.split(',').filter(Boolean) || [];
  const validatedTypes = currentTypes.filter(type => validTypeNames.includes(type));

  const limitParam = getParam('limit');
  const currentLimit = (() => {
    if (!limitParam) return 20;
    const parsed = parseInt(limitParam, 10);
    return isNaN(parsed) || parsed < 1 ? 20 : parsed;
  })();

  const setPage = (page: number) => setParam('page', page.toString());
  const setTypes = (types: string[]) => setParam('types', types.length > 0 ? types.join(',') : null);

  const itemsPerPage = currentLimit;
  const offset = (currentPage - 1) * itemsPerPage;

  const { 
    data: typeData, 
    isLoading: isLoadingType,
    error: typeError 
  } = useQuery({
    queryKey: ['pokemons-by-types', validatedTypes],
    queryFn: async () => {
      if (validatedTypes.length === 1) {
        return await getPokemonsByType(validatedTypes[0]);
      } else if (validatedTypes.length > 1) {
        const allResults = await Promise.all(
          validatedTypes.map(type => getPokemonsByType(type))
        );
        const allPokemon = allResults.flatMap(result => 
          result.pokemon.map((p: { pokemon: Pokemon }) => p.pokemon)
        );
        const uniquePokemon = allPokemon.filter((pokemon, index, self) => 
          index === self.findIndex(p => p.name === pokemon.name)
        );
        return { pokemon: uniquePokemon.map(p => ({ pokemon: p, slot: 1 })) };
      }
      return null;
    },
    enabled: validatedTypes.length > 0,
    staleTime: 5 * 60 * 1000,
  });

  const { 
    data: pokemonData, 
    isLoading: isLoadingPokemons,
    error: pokemonError 
  } = useQuery({
    queryKey: ['pokemons', currentPage, itemsPerPage],
    queryFn: () => getPokemons(itemsPerPage, offset),
    enabled: validatedTypes.length === 0,
    staleTime: 5 * 60 * 1000,
  });

  let pokemons: Pokemon[] = [];
  let totalPokemons = 0;
  let hasNextPage = false;
  let hasPreviousPage = false;
  let isLoading = false;
  let error = null;

  if (validatedTypes.length > 0) {
    isLoading = isLoadingType;
    error = typeError;
    if (typeData) {
      const allPokemons = typeData.pokemon.map((p: { pokemon: Pokemon }) => p.pokemon);
      totalPokemons = allPokemons.length;
      pokemons = allPokemons.slice(offset, offset + itemsPerPage);
      hasNextPage = offset + itemsPerPage < totalPokemons;
      hasPreviousPage = currentPage > 1;
    }
  } else {
    isLoading = isLoadingPokemons;
    error = pokemonError;
    if (pokemonData) {
      pokemons = pokemonData.results;
      totalPokemons = pokemonData.count;
      hasNextPage = !!pokemonData.next;
      hasPreviousPage = !!pokemonData.previous;
    }
  }

  const handleTypeChange = (types: string[]) => {
    setTypes(types);
  };

  const handlePageChange = (page: number) => {
    setPage(page);
  };

  const totalPages = Math.ceil(totalPokemons / itemsPerPage);

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Pokemon List
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            {validatedTypes.length > 0
              ? `Showing ${totalPokemons} Pokemon of types: ${validatedTypes.map(type => type.charAt(0).toUpperCase() + type.slice(1)).join(', ')}`
              : `Showing ${totalPokemons} Pokemon`}
          </p>
        </div>

        <TypeFilter selectedTypes={validatedTypes} onTypeChange={handleTypeChange} types={types} />

        <div className="flex items-center justify-center py-12">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          <span className="ml-3 text-lg text-gray-600 dark:text-gray-400">Loading Pokemon...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Pokemon List
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            {validatedTypes.length > 0
              ? `Showing ${totalPokemons} Pokemon of types: ${validatedTypes.map(type => type.charAt(0).toUpperCase() + type.slice(1)).join(', ')}`
              : `Showing ${totalPokemons} Pokemon`}
          </p>
        </div>

        <TypeFilter selectedTypes={validatedTypes} onTypeChange={handleTypeChange} types={types} />

        <div className="flex items-center justify-center py-12">
          <div className="text-center">
            <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-2">
              Error loading Pokemon
            </h2>
            <p className="text-gray-600 dark:text-gray-400">
              Please try again later.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Pokemon List
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          {validatedTypes.length > 0
            ? `Showing ${totalPokemons} Pokemon of types: ${validatedTypes.map(type => type.charAt(0).toUpperCase() + type.slice(1)).join(', ')}`
            : `Showing ${totalPokemons} Pokemon`}
        </p>
      </div>

      <TypeFilter selectedTypes={validatedTypes} onTypeChange={handleTypeChange} types={types} />

      {pokemons.length === 0 ? (
        <div className="text-center py-12">
          <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-2">
            No Pokemon Found
          </h3>
          <p className="text-gray-600 dark:text-gray-400">
            {validatedTypes.length > 0
              ? `No Pokemon found for types: ${validatedTypes.join(', ')}`
              : 'Try adjusting your filters or search terms.'}
          </p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 mb-8">
            {pokemons.map((pokemon) => (
              <PokemonCard key={pokemon.name} pokemon={pokemon} />
            ))}
          </div>

          {totalPages > 1 && (
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={handlePageChange}
              hasNextPage={hasNextPage}
              hasPreviousPage={hasPreviousPage}
            />
          )}
        </>
      )}
    </div>
  );
}
