import { Suspense } from 'react'
import './App.css'
import Bottles from './Components/Bottles/Bottles'

function App() {

  const bottlesPromise = fetch('https://raw.githubusercontent.com/ProgrammingHero1/B11-awesome-water-bottles/refs/heads/main/public/bottles.json').then(res=>res.json())
  return (
    <>
      <h1>buy awesome water bottles</h1>
      <Suspense fallback={<h3>Bottles are loading...</h3>}>
          <Bottles bottlesPromise= {bottlesPromise}></Bottles>
      </Suspense>
    </>
  )
}

export default App
