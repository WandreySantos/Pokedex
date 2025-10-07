import { useEffect, useState } from 'react';
import './pokeCard.css';
import axios from 'axios';

export default function PokeCard({ pokemon }) {
  const [details, setDetails] = useState(null);
  const [id, setId] = useState(null); // id agora é estado

  // Pega o ID do primeiro pokedex_number
  useEffect(() => {
    async function fetchPokedexNumber() {
      try {
        const data = (await axios.get(pokemon.pokemon_species.url)).data;
        const firstId = data.pokedex_numbers[0]?.entry_number; // pega o primeiro índice
        setId(firstId); // atualiza o estado
      } catch (error) {
        console.error(error);
      }
    }

    fetchPokedexNumber();
  }, [pokemon.pokemon_species.url]);

  // Pega detalhes do Pokémon quando o ID estiver disponível
  useEffect(() => {
    if (!id) return;

    async function getPokemonDetails() {
      try {
        const response = await fetch(
          `https://pokeapi.co/api/v2/pokemon/${id}/`
        );
        const data = await response.json();
        setDetails(data);
      } catch (error) {
        console.error('Erro ao buscar Pokémon:', error);
      }
    }

    getPokemonDetails();
  }, [id]);

  const imageUrl = id
    ? `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`
    : '';

  return (
    <div className="pokeCard">
      {id ? (
        <img src={imageUrl} alt={pokemon.pokemon_species.name} />
      ) : (
        <p>Carregando imagem...</p>
      )}
      <h1>{pokemon.pokemon_species.name.toUpperCase()}</h1>
      <h3>Status</h3>

      {details ? (
        <ul>
          {details.stats.map((s) => (
            <li key={s.stat.name}>
              {s.stat.name.toUpperCase()}: {s.base_stat}
            </li>
          ))}
        </ul>
      ) : (
        <p>Carregando...</p>
      )}
    </div>
  );
}
