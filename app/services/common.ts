import axios from "@/app/config/axios";
import type { Pokemon } from "@/app/types/common";


export const getPokemons = async (limit: number = 20, offset: number = 0) => {
  const response = await axios.get(
    `/pokemon?limit=${limit}&offset=${offset}`
  );
  return response.data;
};

export const getPokemon = async (nameOrId: string | number) => {
  const response = await axios.get(`/pokemon/${nameOrId}`);
  return response.data;
};

export const getPokemonTypes = async () => {
  const response = await axios.get("/type");
  return response.data;
};

export const getPokemonsByType = async (typeName: string) => {
  const response = await axios.get(`/type/${typeName}`);
  return response.data;
};

export const getPokemonSpecies = async (nameOrId: string | number) => {
  const response = await axios.get(`/pokemon-species/${nameOrId}`);
  return response.data;
};

export const searchPokemons = async (query: string) => {
  const response = await axios.get(`/pokemon?limit=1000`);
  const pokemons = response.data.results;
  return pokemons.filter((pokemon: Pokemon) =>
    pokemon.name.toLowerCase().includes(query.toLowerCase())
  );
};
