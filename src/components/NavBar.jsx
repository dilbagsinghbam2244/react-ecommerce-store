import React from 'react'
import { Link } from 'react-router-dom'

const NavBar = () => {
  return (
    <nav className='py-4 bg-white  fixed z-20 w-full flex items-center gap-4 justify-between px-6 shadow-md'>
<h1 className='text-blue-600 text-2xl'>EasyShop</h1>
<div className='flex gap-6 text-gray-700 font-medium cursor-pointer'>
    <Link to='/'>Home</Link>
    <Link to='/products'>Products</Link>
    <Link to='/cart' >Cart</Link>
</div>

    </nav>
  )
}

export default NavBar