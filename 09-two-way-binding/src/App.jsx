import React from 'react'
import { useState } from 'react'

const App = () => {

  const [title, settitle] = useState('')

  const submithandler =(elem)=>{
    elem.preventDefault()
    console.log(title);
    settitle('')
    
  }

  return (
    <div>
      
      <form onSubmit={(elem)=>{
        submithandler(elem)
      }} action="">
        <input type="text" placeholder='enter your name'
        value={title} 
        onChange={(e)=>{
          settitle(e.target.value);
          
        }}
        
        />
        <button >Submit</button>
      </form>
    </div>
  )
}

export default App
