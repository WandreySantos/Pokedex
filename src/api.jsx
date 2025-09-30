import axios from 'axios';

const api = axios.create({
  baseURL: 'https://pokeapi.co/api/v2',
});

export const getAllPokemons = async () => {
  try {
    const response = await api.get('/pokedex/1');

    const pokemons = response.data.pokemon_entries.map((entry) => entry);

    return pokemons;
  } catch (error) {
    console.error('Erro ao buscar pokémons:', error);
    return [];
  }
};
export const getAllnations = async () => {
  try {
    const response = await api.get('/pokedex/');

    const pokemons = response.data.results.map((entry) => entry);
    return pokemons;
  } catch (error) {
    console.error('Erro ao buscar pokémons:', error);
    return [];
  }
};
