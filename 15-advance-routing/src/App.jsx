import React from 'react'
import Footer from './Components/Footer'
import Navbar from './Components/Navbar'
import Home from './Pages/Home'
import { Routes ,Route } from 'react-router-dom'

const App = () => {
  return (
    <div className='bg-black text-white h-screen'>
      <Navbar/>
      <Routes>
          <Route path='/' element= {<Home/>}/>
          <Route path='/About' element= {<Abou}/>
          <Route path='/' element= {<Home}/>

      </Routes>
      <Footer/>
      
    </div>
  )
}

export default App
