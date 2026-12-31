import React from 'react';

const Button = () => {
	return (
		<div>
			<div className='flex justify-center gap-6 items-center p-4'>
        {/* <h1>{index}</h1> */}

        <button onClick={()=>{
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
	);
};

export default Button;
