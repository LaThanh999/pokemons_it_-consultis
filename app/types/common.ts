
export interface Pokemon {
  name: string;
  url: string;
}

export interface PokemonResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: Pokemon[];
}

export interface PokemonType {
  name: string;
  url: string;
}

export interface PokemonTypesResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: PokemonType[];
}

export interface PokemonByTypeResponse {
  id: number;
  name: string;
  pokemon: Array<{
    pokemon: Pokemon;
    slot: number;
  }>;
}

export interface PokemonDetail {
  id: number;
  name: string;
  height: number;
  weight: number;
  sprites: {
    front_default: string;
    front_shiny: string;
    other: {
      "official-artwork": {
        front_default: string;
      };
    };
  };
  types: Array<{
    slot: number;
    type: {
      name: string;
      url: string;
    };
  }>;
  stats: Array<{
    base_stat: number;
    effort: number;
    stat: {
      name: string;
      url: string;
    };
  }>;
}
