import React from 'react'
import Footer from './Components/Footer'
import Navbar from './Components/Navbar'
import Home from './Pages/Home'
import { Routes } from 'react-router-dom'

const App = () => {
  return (
    <div className='bg-black text-white h-screen'>
      <Navbar/>
      <Routes>
          <Routes></Routes>

      </Routes>
      <Footer/>
      
    </div>
  )
}

export default App
