import axios from 'axios';
import React, { useEffect, useState } from 'react'
import Card from './Components/Card';

const App = () => {
  
  const [userData,setUserData]=useState([]);
  const [index,setindex]=useState(1);
  
  
  const getdata =async()=>{
    const response = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=10`)
    setUserData(response.data);
    // console.log(response.data);
    
    
  }

  useEffect(function(){
    getdata()
  },[index])

  let printUserdata = <h3 className='text-gray-300 text-xl font-semibold absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2'> Loading .....</h3>
  if(userData.length>0){
    printUserdata = userData.map(function(elem,idx) {
      return <div key={idx}>
        <Card elem ={elem}/>
      </div>
    })
  }

  return (
    <div className='bg-black p-4 h-screen overflow-auto text-white'>
      {/* <button onClick={getdata} className='bg-green-600 active:scale-95 mb-3 px-5 py-2 rounded text-white '>get data</button> */}
      <div className='flex h-[82%] flex-wrap gap-3 p-2'>
        {printUserdata}
      </div>

      <div className='flex justify-center gap-6 items-center p-4'>
        {/* <h1>{index}</h1> */}

        <button 
        style={{opacity: index ==1 ? 0.5 :1}}
        onClick={()=>{
          // console.log("prev");
          if(index>1){
          setindex(index-1)
          setUserData([])
          }

        }} className='bg-amber-400 text-black rounded px-4 py-2 font-semibold cursor-pointer active:scale-95'>Prev</button>

        <h1>Page {index}</h1>

        <button onClick={()=>{
          // console.log("next");
          setindex(index+1)
          setUserData([])




        }} className='bg-amber-400 text-black rounded px-4 py-2 font-semibold cursor-pointer active:scale-95'>Next</button>
      </div>
    </div>
  
  )
}


export default App
