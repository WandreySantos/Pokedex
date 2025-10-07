import axios from 'axios';

const api = axios.create({
  baseURL: 'https://pokeapi.co/api/v2',
});

export const getPokemons = async (i) => {
  try {
    const response = await api.get(`/pokedex/${i}`);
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
    const nations = response.data.results.map((entry) => entry);

    return nations;
  } catch (error) {
    console.error('Erro ao buscar pokémons:', error);
    return [];
  }
};
export const getAllTypes = async () => {
  try {
    const response = await api.get('/type/');
    const nations = response.data.results.map((entry) => entry);

    return nations;
  } catch (error) {
    console.error('Erro ao buscar pokémons:', error);
    return [];
  }
};
