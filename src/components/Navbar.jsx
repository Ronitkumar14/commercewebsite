  import React from 'react'
  import { Link } from 'react-router-dom'
  const Navbar = () => {
    return (
    <nav className='bg-white shadow-sm sticky top-0 z-50 shadow-lg '>
      <div className='flex items-center justify-between p-4 '>
        <div className="logo  w-[25px] h-[27px] flex gap-1">
          <img src="/shopease.svg" alt="shopease" />
          <h1 className='text-xl font-bold text-brand'>ShopEase</h1>
        </div>
        <div>
          <ul className="flex gap-5 p-4 ">
              <li><Link to="/home"     className="hover:text-blue-400"> Home </Link> </li>
              <li><Link to="/products" className="hover:text-blue-400"> Products</Link></li>
              <li><Link to="/cart"     className="hover:text-blue-400"> Cart</Link></li>
              <li><Link to="/login"    className="hover:text-blue-400"> Login</Link></li> 
              <li><Link to="/Signup"   className="hover:text-blue-400"> Signup</Link></li> 
          </ul>
        </div>
      </div>
      </nav>
    )
  }

  export default Navbar
