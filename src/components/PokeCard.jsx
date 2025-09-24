import React, { useEffect, useState } from 'react'
import { getFullPokedexNumber } from '../utils'
import TypeCard from './TypeCard'

const PokeCard = ({ selectedPokemon }) => {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(false)

  const {name,height,abilites,types,stats,moves,sprites} = data ||  {}

  useEffect(() => {
    if (!selectedPokemon) return

    async function fetchPokemonData() {
      setLoading(true)
      try {
        const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${selectedPokemon}`)
        if (!res.ok) throw new Error("❌ Bad response " + res.status)

        const pokemonData = await res.json()
        setData(pokemonData)
      } catch (error) {
        console.error("❌ Fetch error:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchPokemonData()
  }, [selectedPokemon])

  // 🟢 Debug UI rendering
  console.log("🎨 Rendering with data:", data)

  if (loading  ) return <div className="poke-card">Loading...</div>

  if (!data) return <div className="poke-card">Select a Pokémon</div>

return (
  <div className="poke-card border rounded-lg p-4 shadow-md text-center bg-white">
    {loading && <p>Loading...</p>}

    {data ? (
      <>
        <h4 className="poke-card">
          #{getFullPokedexNumber(selectedPokemon)} {data.name.toUpperCase()}
        </h4>
        <h2>{name}</h2>
        <img
          src={data.sprites?.front_default}
          alt={data.name}
          className=""
        />
        <div className="type-container">
            {types.map((typeObj,typeIndex) => {
                return (
                    <TypeCard key={typeIndex} type={typeObj}/>
                )
            }
                
            )}
        </div>
      </>
    ) : (
      <p>Select a Pokémon</p>
    )}
  </div>
)

}

export default PokeCard
