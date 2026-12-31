import axios from 'axios'
import { useState } from 'react'

const App = () => {
  // async function getData(){
  //   // console.log('getdatat');
  //   const response = await fetch('https://jsonplaceholder.typicode.com/posts/1')
  //    console.log('response');
  // }

  // const getData = async () => {
  //   const response = await fetch('https://jsonplaceholder.typicode.com/posts')
  //   const data =await response.json()
  //   console.log(response);
  //   console.log(data);
    
  // }
  const [data, setdata] = useState([])
  const getData = async () =>{
   const response = await axios.get('https://picsum.photos/v2/list')

   setdata(response.data);
   

  }

  
  return (
    <div>
      <button  onClick={getData}>get data</button>
      <div>
        {data.map(function (){
          return 
        })}
      </div>
    </div>

  )
}

export default App
