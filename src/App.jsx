import React ,{useState} from 'react'
import SideNav from './components/SideNav'
import Header from './components/Header'
import PokeCard from './components/PokeCard'


const App = () => {
  const [selectedPokemon,setSelectedPokemon] = useState(1)
  return (
    <div>
      <Header />
      <SideNav selectedPokemon={selectedPokemon}
      setSelectedPokemon={setSelectedPokemon} />
      <PokeCard selectedPokemon={selectedPokemon}/>
    </div>
  )
}

export default App