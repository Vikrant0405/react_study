import React from 'react'
import Footer from './Components/Footer'
import Navbar from './Components/Navbar'
import Home from './Pages/Home'
import { Routes ,Route } from 'react-router-dom'
import About from './Pages/About'

const App = () => {
  return (
    <div className='bg-black text-white h-screen'>
      <Navbar/>
      <Routes>
          <Route path='/' element= {<Home/>}/>
          <Route path='/About' element= {<About/>}/>
          <Route path='/' element= {<Produ}/>

      </Routes>
      <Footer/>
      
    </div>
  )
}

export default App
