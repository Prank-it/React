import {useState} from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  let [counter, setcounter] = useState(15);
  const addValue=() => {
    counter+=1;
    if(counter<=20)
    setcounter(counter);
    console.log("value added");
  }
  const subtractValue=() => {
    counter-=1;
    if(counter>=0)
    setcounter(counter);
    console.log ("value subtracted");
  }
  return (
    <>
    <h1>my name is prankit</h1>
    <h2> counter value : { counter}</h2>
    <button onClick={addValue}>add value</button>
    <br />
    <button onClick={subtractValue}>subtract value</button>
    </>
  )
}

export default App
