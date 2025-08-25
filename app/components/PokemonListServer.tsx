import { getPokemonTypes } from '@/app/services/common';
import PokemonListClient from './PokemonListClient';

export default async function PokemonListServer() {
  const typesData = await getPokemonTypes();
  
  return (
    <PokemonListClient types={typesData.results} />
  );
}
