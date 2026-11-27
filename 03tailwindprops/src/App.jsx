import { useState } from 'react'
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
 
/* 
what if i want to inject 20 cards, i cant just keep  writting <Card/> 20 times?
and what if i want cards to be displayed properly like have them in gridbox 4x5 box?
use below code!!
*/
/*
import Card from './components/Card'

// 20 sample users: User 1 to User 20
const users = Array.from({ length: 20 }, (_, i) => ({
  id: i + 1,
  username: `User ${i + 1}`,
}))

function App() {
  return (
    <>
      <h1 className="text-blue-500 bg-amber-100 p-2.5 rounded-b-md">
        Vite with tailwind
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 p-6">
        {users.map((user) => (
          <Card key={user.id} username= {user.username} />
        ))}
      </div>
    </>
  )
}

export default App
*/