import React from 'react'


const Navbar = () => {
  return (
    <div className='flex justify-between items-center px-8 py-4 bg-blue-400  '>
      <h2 className='text-2xlxl font-bold'>Coscit</h2>
      <div className='flex gap-8'>
        <a className='text-lg font-bold' href="http://">Home</a>
        <a className='text-lg font-bold' href="http://">About</a>
        <a className='text-lg font-bold' href="http://">Contact</a>
      </div>
    </div>
  )
}

export default Navbar
