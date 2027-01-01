import React from 'react'
import { Link } from 'react-router-dom'


const Navbar = () => {
  return (
    <div className='flex justify-between items-center px-8 py-4 bg-blue-400  '>
      <h2 className='text-2xl font-bold'>Coscit</h2>
      <div className='flex gap-8'>
        <a className='text-lg font-semibold' href="/">Home</a>
        <a className='text-lg font-semibold' href="/About">About</a>
        <a className='text-lg font-semibold' href="/Product">Product</a>
        <Link
      </div>
    </div>
  )
}

export default Navbar
