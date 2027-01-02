import React from 'react'
import Navbar from './Components/Navbar'
import { useState } from 'react'

const App = () => {

  const [state, setstate] = useState(initialState)
  return (
    <div>
      <Navbar/>
    </div>
  )
}

export default App
