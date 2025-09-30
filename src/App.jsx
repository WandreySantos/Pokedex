import React, { useEffect, useState } from 'react';
import { getAllPokemons } from './api';
import PokeCard from './components/pokeCard';
import './styles/App.css';

function App() {
  const [pokedexes, setPokedexes] = useState([]);
  const [filteredPokemons, setFilteredPokemons] = useState([]);
  const [filterType, setFilterType] = useState('');

  useEffect(() => {
    async function fetchData() {
      const data = await getAllPokemons();
      setPokedexes(data);
      setFilteredPokemons(data); // começa mostrando todos
    }
    fetchData();
  }, []);

  // Função de filtro
  const handleFilter = (type) => {
    setFilterType(type);

    if (type === '') {
      setFilteredPokemons(pokedexes); // sem filtro → mostra todos
    } else {
      const filtered = pokedexes.filter((pokemon) =>
        pokemon.types?.some((t) => t.type.name === type)
      );
      setFilteredPokemons(filtered);
    }
  };

  return (
    <div className="pokedex">
      <div className="menu">
        <h1>POKEDEX</h1>

        {/* Busca */}
        <div className="menu-item">
          <input type="text" placeholder="Buscar Pokémon..." />
          <button>Buscar</button>
        </div>

        {/* Ordenar */}
        <div className="menu-item">
          <label>Ordenar por:</label>
          <select>
            <option value="text">Nação</option>
            <option value="name">Tipo</option>
          </select>
        </div>

        {/* Filtros por tipo */}
        <div className="menu-item">
          <label>Tipo:</label>
          <select
            value={filterType}
            onChange={(e) => handleFilter(e.target.value)}
          >
            <option value="">Todos</option>
            <option value="fire">Fogo</option>
            <option value="water">Água</option>
            <option value="grass">Planta</option>
            <option value="electric">Elétrico</option>
          </select>
        </div>
      </div>

      <div className="results">
        {filteredPokemons.length > 0 ? (
          filteredPokemons.map((pokemon) => (
            <PokeCard key={pokemon.name} pokemon={pokemon} />
          ))
        ) : (
          <p>Nenhum Pokémon encontrado</p>
        )}
      </div>
    </div>
  );
}

export default App;
