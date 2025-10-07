import React, { useEffect, useState } from 'react';
import { getPokemons, getAllnations, getAllTypes } from './api';
import PokeCard from './components/pokeCard';
import './styles/App.css';

function App() {
  const [pokedexes, setPokedexes] = useState([]);
  const [filteredPokemons, setFilteredPokemons] = useState([]);
  const [filterType, setFilterType] = useState([]);

  const [filterNation, setFilterNation] = useState([]);
  const [Nation, setNation] = useState(''); // ID da nação selecionada

  // Busca as nações e salva ID + nome
  useEffect(() => {
    async function fetchNations() {
      const data = await getAllnations();
      const nations = data.map((entry, index) => ({
        id: index + 1, // ID começa em 1
        name: entry.name,
        url: entry.url,
      }));

      const data2 = await getAllTypes();
      const types = data2.map((entry, index) => ({
        id: index + 1,
        name: entry.name,
      }));

      setFilterNation(nations);
      setFilterType(types);
    }
    fetchNations();
  }, []);

  // Busca os pokémons da região selecionada
  const fetchPokemons = async (nationId) => {
    const data = await getPokemons(nationId); // função da API já aceita ID
    setPokedexes(data);
    setFilteredPokemons(data); // começa mostrando todos
  };

  // Sempre que Nation mudar, busca os pokémons
  useEffect(() => {
    if (Nation) fetchPokemons(Nation);
  }, [Nation]);

  // Atualiza filtro de tipo + nação
  const handleFilter = (newType = filterType, newNation = Nation) => {
    setFilterType(newType);
    setNation(newNation);

    let filtered = pokedexes;

    // Filtro por tipo
    if (newType) {
      filtered = filtered.filter((pokemon) =>
        pokemon.types?.some((t) => t.type.name === newType)
      );
    }

    // Filtro por nação (opcional, se já veio filtrado da API, pode não precisar)
    if (newNation) {
      filtered = filtered.filter((pokemon) =>
        pokemon.pokedex_region
          ?.toLowerCase()
          .includes(
            filterNation.find((n) => n.id === newNation)?.name.toLowerCase() ||
              ''
          )
      );
    }

    setFilteredPokemons(filtered);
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

        {/* Filtro por nação */}
        <div className="menu-item">
          <label>Nação:</label>
          <select
            value={Nation}
            onChange={(e) => {
              const selectedId = Number(e.target.value);
              setNation(selectedId);
            }}
          >
            <option value="">Todas</option>
            {filterNation.map((option) => (
              <option key={option.id} value={option.id}>
                {option.name.charAt(0).toUpperCase() + option.name.slice(1)}
              </option>
            ))}
          </select>
        </div>

        {/* Filtro por tipo */}
        <div className="menu-item">
          <label>Tipo:</label>
          <select
            value={filterType}
            onChange={(e) => handleFilter(e.target.value, Nation)}
          >
            <option value="">Todas</option>
            {filterType.map((option) => (
              <option key={option.id} value={option.id}>
                {option.name.charAt(0).toUpperCase() + option.name.slice(1)}
              </option>
            ))}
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
