import React from 'react'
import Footer from './Components/Footer'
import Navbar from './Components/Navbar'
import Home from './Pages/Home'

const App = () => {
  return (
    <div className='bg-black text-white h-screen'>
      <Navbar/>
      <Home/>
      <Footer/>
      
    </div>
  )
}

export default App
