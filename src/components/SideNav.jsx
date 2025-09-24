import React from 'react'
import { first151Pokemon, getFullPokedexNumber } from '../utils'

const SideNav = ({ setSelectedPokemon }) => {
  return (
    <nav>
      <div className={'header'}>
        <h1 className='text-gradient'>Pokedex</h1>
      </div>

      <input type="text" />

      {first151Pokemon.map((pokemon, pokemonIndex) => {
        return (
          <button
            key={pokemonIndex}
            className={'nav-card'}
            onClick={() => setSelectedPokemon(pokemonIndex + 1)} // +1 because Pokédex starts at 1 not 0
          >
            <p>{getFullPokedexNumber(pokemonIndex + 1)}</p>
            <p>{pokemon}</p>
          </button>
        )
      })}
    </nav>
  )
}

export default SideNav
