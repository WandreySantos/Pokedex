import { useEffect, useState } from 'react';
import './pokeCard.css';

export default function PokeCard({ pokemon }) {
  const [details, setDetails] = useState(null);

  const id = pokemon.entry_number;
  const imageUrl = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`;
  const pokemonUrl = `https://pokeapi.co/api/v2/pokemon/${id}/`;

  useEffect(() => {
    async function getPokemonDetails() {
      try {
        const response = await fetch(pokemonUrl);
        const data = await response.json();
        setDetails(data);
      } catch (error) {
        console.error('Erro ao buscar Pokémon:', error);
      }
    }

    getPokemonDetails();
  }, [id]);

  return (
    <div className="pokeCard">
      <img src={imageUrl} alt={pokemon.pokemon_species.name} />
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
