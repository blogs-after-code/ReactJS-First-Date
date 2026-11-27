import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Card from './components/Card'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <h1 className= 'text-blue-500 bg-amber-100 p-2.5 rounded-b-md'>Vite with tailwind</h1>
      <Card username="Divyansh Seth" />
      <Card />
      <Card />
      <Card />
    </>
  )
}

export default App
