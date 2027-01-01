import React from 'react'
import { Link } from 'react-router-dom'


const Navbar = () => {
  return (
    <div className='flex justify-between items-center px-8 py-4 bg-blue-400  '>
      <h2 className='text-2xl font-bold'>Coscit</h2>
      <div className='flex gap-8'>
        <Link to='/'>Home</Li>
        <Link to='/About'>About</Li>
        <Link to='/Product'>Product</Li>
        <Link
      </div>
    </div>
  )
}

export default Navbar
