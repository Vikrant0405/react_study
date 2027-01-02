import React from 'react'
import Navbar from './Components/Navbar'
import { useState } from 'react'

const App = () => {

  const [theme, settheme] = useState('')
  return (
    <div>
      <Navbar/>
    </div>
  )
}

export default App
