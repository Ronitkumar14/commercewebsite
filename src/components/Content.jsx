import React from 'react'
import { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
const Content = ({cart,setCart}) => {
  const products=[
      {id:1, name:"Smart watch",price:30,images:["/watch.jpg"]},
      {id:2, name:"Shoes",price:50,images:["/shoes.jpg"]},
      {id:3, name:"Camera",price:7000,images:["/camera.jpg"]},
      {id:4,name:"T-shirt",price:20,images:["/t-shirt.jpg"]}
  ]
  useEffect(() => {
     AOS.init({ duration: 1000 }); // animation duration  
  }, [])
  
  return (
    <div className="content">
        <div className="head">
            <h1 className='text-center font-bold text-4xl m-14'>Featured Products</h1>
        </div>
        <div className="flex justify-between gap-4 ">
         {products.map((item)=>(
            <div key={item.id} className="cards grid grid-cols bg-white shadow-[0_0_25px_rgba(200,200,200,0.7)] gap-1 p-5 w-[80%] border-2  border-gray-900 rounded-[35px] " data-aos="fade-up">
              <span className='px-6'> <img src={item.images[0]} alt="item-image" width={250}  /> </span>
              <span >{item.name}</span>
              <span> Price: {item.price} $</span>
              <button className='border-2 border-black rounded-lg w-1/2 bg-gray-500' onClick={()=>{
                // Cart('product')
                // FIX: create a new object with 'title' key for cart
                // const itemwithname={...item,title: item.name}
                const itemWithTitle = {...item, title: item.name}
                setCart([...cart,itemWithTitle])
              }} >Add To Cart</button>
       </div>
         ))}
            
        </div>
    </div>
  )
}

export default Content
