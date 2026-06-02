import React from 'react'
import { useNavigate } from 'react-router-dom'

const Herosection = () => {
    const navigate=useNavigate();
  return (
    <div className=' max-w-7xl '>
        <div className='flex flex-col justify-center gap-4 bg-[url(./image2.jpg)] bg-cover bg-center h-[75vh] w-[100vw] pl-8'>
                <h1 className='text-6xl text-white font-extrabold leading-tight text-gray-900 '>
                Welcome to our Store
            </h1>
            <p className='text-white text-lg'>
                Browse our collections of products
            </p>
            <button className='rounded-lg bg-black text-white w-[10%] h-[4vh] hover:bg-gray-800 transition duration-300' onClick={()=>{
                //usenavigate page switch krdega (from herosection page to product.jsx)
                navigate('/products')
                // navigate('/prducts')
            }}>
                Shop now
            </button>
        </div>
    </div>
  )
}

export default Herosection
