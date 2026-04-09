import { useState } from 'react'
import './App.css'
import Card from './components/Card.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <h1 className='bg-green-400 text-black p-4 rounded'>
        Tailwind CSS
      </h1>
    <Card username="Johne"/>
    <Card username="John Doe"/>
    </>
  )
}

export default App