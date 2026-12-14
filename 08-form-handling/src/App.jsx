import React from 'react'

const App = () => {

  const submithandler =(elem)=>{
    elem.preventDefault()
    console.log('hello');
    
  }

  return (
    <div>
      
      <form onSubmit={(elem)=>{
        submithandler(elem)
      }} action="">
        <input type="text" placeholder='enter your name' />
        <button >Submit</button>
      </form>
    </div>
  )
}

export default App
