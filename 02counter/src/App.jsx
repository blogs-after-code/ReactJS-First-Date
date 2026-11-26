import { useState } from 'react'
import './App.css'

function App() {
  // state (hooks)
  const [counter, setCounter] = useState(15);
  // counter is variable and setCounter is function which will update the value of counter variable. useState is a hook.
  const addVlaue = () => {
    setCounter(counter + 1);
  }

  const removeValue = () => {
    setCounter(counter - 1);
  } 

  return (
    <>
      <h1>React course with Hitesh Sir</h1>
      <h2> <b>Counter App</b></h2>
      <h2>Counter Value: {counter} </h2>
      <button
      onClick={addVlaue}>
        add vaule</button> { "   "}
      <button
       onClick={removeValue}>remove vaule</button>
      <p>footer: {counter} </p>
    </>
  )
}

export default App
