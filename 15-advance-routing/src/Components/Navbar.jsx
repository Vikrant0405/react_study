import React from 'react'

const Navbar = () => {
  return (
    <div className='flex justify-between px-8 py-4 bg-blue-400  '>
      <h2 className='text-xl font-semibold'>Coscit</h2>
      <div className='flex gap-8'>
        <a href="http://">Home</a>
        <a href="http://">About</a>
        <a href="http://">Contact</a>
      </div>
    </div>
  )
}

export default Navbar
