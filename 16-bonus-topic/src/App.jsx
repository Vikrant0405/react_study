import React from 'react'
import { useState } from "react";
const App = () => {

  const [theme , setTheme] = useState('light')
  return (
    <div>
      <h1>Theme is {theme}</h1>
      <Nab
    </div>
  )
}

export default App
