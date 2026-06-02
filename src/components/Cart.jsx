import React from 'react'

const Cart = ({cart,setCart}) => {
  return (
    <>
        <h1 className='text-center p-4 font-bold text-4xl '>Cart items</h1>
    <div className='flex justify-center items-center gap-5 m-3'> 
        {cart.map(item=>(
            <div key={item.id} className="grid grid-cols  mx-auto items-center w-1/4 p-4 rounded-[25px] bg-white shadow-[0_0_25px_rgba(200,200,200,0.7)] border border-gray-900" data-aos="fade-up">
                <div className='w-[250px] h-[300px] flex items-center justify-center mb-2' 
                        ><img src={item.images[0]} alt={item.image} className='max-w-full max-h-full  '  />
                </div>
                <span className='px-5  truncate text-center w-[250px]'>Product-title- {item.title}</span>
                <span className='px-5'>Price: {item.price} $</span>
            <button className='rounded-lg bg-black text-white w-1/2 m-6' 
            onClick={()=>setCart(cart.filter(cartitem=>cartitem.id !==item.id))}
            >
                Remove
            </button>
             </div>
        ))}
    </div>
    </>
  )
}

export default Cart
