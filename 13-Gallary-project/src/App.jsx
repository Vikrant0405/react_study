import axios from 'axios';
import React from 'react'

const App = () => {
  
  
  const getdata =(async function name(params) {
    
  })=>{
    const response = await axios.get('https://picsum.photos/v2/list?page=2&limit=100')
    console.log('aala ');
    
  }

  return (
    <div className='bg-black p-4 h-screen text-white'>
      <button onClick={getdata} className='bg-green-600 active:sca95 mb-3 px-5 py-2 rounded text-white '>get data</button>
    </div>
  
  )
}

export default App
