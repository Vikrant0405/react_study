import React, { useState } from 'react'

const App = () => {

  const [num, setnum] = useState({user:'vikrant', age:'age'})

  const btnclick =() =>{
    const newnum ={...num}
    newnum.user='aman'
    setnum(newnum)
  }


  return (
    <div>
      <h1>{num.user},{num.age}</h1>
      <button onClick={btnclick}>click</button>
    </div>
  )
}

export default App
