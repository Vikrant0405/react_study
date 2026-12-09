import React from 'react'
import Card from './component/Card'

const App = () => {
  return (
    <div className='Parent'>
      
      <Card user ='Vikrant' age ={18} img='https://images.unsplash.com/photo-1706191464633-fec36e145347?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D'/>
      <Card user ='Aman' age ={18} img ='https://images.unsplash.com/photo-1766230052161-1d329554ab70?q=80&w=1931&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D'/>
    </div>
  )
}

export default App
