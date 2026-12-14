import React, { useState } from 'react'
import { X } from "lucide-react";
const App = () => {
  const [title, settitle] = useState('')
  const [detail, setdetail] = useState('')
  const [task, settask] = useState([])


  const submithandler =(e)=>{
    e.preventDefault()

    const copyTask=[...task];

    copyTask.push({title,detail})

    settask(copyTask)
    console.log(copyTask);
    

    settitle('')
    setdetail('')
    
  }

  const deleteNote =(idx)=>{
    const copyTask=[...task]
    // console.log(idx);
     copyTask.splice(idx,1)
     settask(copyTask)
    
  }
  

  return (
    <div className='h-screen lg:flex bg-amber-200  font-medium'>
      
      <form onSubmit={(e)=>{
        submithandler(e)
      }} className='flex   gap-4  items-start flex-col lg:w-1/2 p-10'>

          <h1 className=' text-2xl font-bold'> Add Notes</h1>

          <input type="text" 
           placeholder='Enter Task'
           value={title}
           onChange={(e)=>{
           settitle(e.target.value)
           }}
          className='px-5 py-2 border-2 rounded w-full  va'/>
          
          <textarea type="text" placeholder='Enter Details Task' 
          value={detail}
          onChange={(e)=>{
            setdetail(e.target.value)
          }}
          className='px-5 py-2 border-2 rounded  h-40 w-full'/>

          <button className='bg-amber-700 px-2 py-5 rounded w-full active:bg-amber-400'>Add Notes</button>
        
       
      </form>
      
      <div className=' lg:w-1/2  bg-gray-900 p-5 lg:border-l-2 border-amber-50 '>

        <h1 className='text-amber-50 text-2xl   font-bold'>Notes</h1>

        <div className="flex flex-wrap h-full  p-10 gap-5 mt-5 overflow-auto items-start justify-start">
            
           {task.map(function(elem,idx){


            return <div key={idx} className="h-50 w-40 rounded-2xl pt-9 pb-4 px-4 bg-[url('https://th.bing.com/th/id/OIP.rQE-2z4GsRRsCjlZrqiffwHaKX?w=132&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3')] bg-cover relative flex justify-between flex-col">
              <div>
              
              <h3 className='text-xl font-bold leading-tight'>{elem.title}</h3>
              <p className='mt-2 leading-tight font-medium text-gray-600'>{elem.detail}</p>
              </div>
              <button onClick={()=>{
                deleteNote(idx)
              }} className='bg-red-500 w-full  active:bg-amber-400 p-1.5 rounded text-white font-bold cursor-pointer active:scale-96'>Delete</button>

              

              </div>
          })}
        </div>
      </div>
    </div>
  )
}

export default App
