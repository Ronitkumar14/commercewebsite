import React from 'react'
import { useNavigate } from 'react-router-dom';
import { useState,useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import axios from 'axios';

const Products = ({cart,setCart}) => {
    // const navigate=useNavigate()
    const [products, setproducts] = useState([]);
    const [loading, setloading] = useState(true);
    const [category, setcategory] = useState('all')
    useEffect(() => {
      AOS.init({duration:1000}); // duration = 1 second
    }, [])

    useEffect(() => {
        const fetchdata=async()=>{
            setloading(true)
            try{
                let url='';
                if(category==='men'){
                    url='https://dummyjson.com/products/category/mens-shirts?select=images,price,title'
                }
                else if(category==='women'){
                    url='https://dummyjson.com/products/category/womens-dresses?select=images,price,title'
                }
                
                else{
                    url='https://dummyjson.com/products?select=images,price,title'
                }
                // const res=await axios.get(url);
                const res = await axios.get(url)
                setproducts(res.data.products); 
                AOS.refresh();  

            }catch(error){
                console.error(error);
            }finally{
                setloading(false);
            }
            AOS.refreshHard();
        }
        fetchdata();
    }, [category]) //category jab change hojae tu phr se data fetch hojae category ke hissab se!!!!!
    // why i couldn't made an state of cart by creating the file name that called as cart.jsx
    //Ans---->Jab tu Products.jsx me “Add to Cart” karega,
    //wo Cart.jsx ke andar wali state tak reach hi nahi kar paayega
    
    
    
  return <>
    <div className="mx-2  p-2 mx-auto border-4 border-black rounded-lg w-1/4">
        <div className="flex items-center justify-center gap-6 mx-auto ">
            <label htmlFor="All" className='transition-all duration-300 hover:scale-110 hover:text-blue-500 cursor-pointer'>
                <input type="radio" name='category' value="all" checked={category==='all'} onChange={()=>setcategory('all')} />
                ALL
            </label>
            <label htmlFor="Men" className='transition-all duration-300 hover:scale-110 hover:text-blue-500 cursor-pointer'>
                <input type="radio" name='category' value="men" checked={category==='men'} onChange={()=>setcategory('men')} />
            MEN
            </label>
            <label htmlFor="women" className='transition-all duration-300 hover:scale-110 hover:text-blue-500 cursor-pointer'>
                <input type="radio" name='category' value="women" checked={category==='women'} onChange={()=>setcategory('women')} />
                WOMEN
            </label>
            
            
        </div>
    </div>
        <div id='products-section' className="content grid grid-cols-4 gap-12 p-6">
            {loading? (
                <p> loading the data......</p>
            ):(
                products.map(product=>(
                    <div key={product.id} className="flex flex-col items-center p-4 rounded-[25px] bg-white shadow-[0_0_25px_rgba(200,200,200,0.7)] border border-gray-900" data-aos="fade-up">

                        <div className='w-[250px] h-[300px] flex items-center justify-center mb-2' //mb-2 dene se main product ki image or product ke name ke darmiyaan spacing add hogi he!

                        ><img src={product.images[0]} alt={product.title} className='max-w-full max-h-full  '  />
                         </div>
                        {/* truncate → agar title bohot lamba ho to wo ellipsis (…) me cut ho jata hai, aur image ke upar nahi aata */}
                        <span className='p-2 truncate text-center w-[250px]'> Product-title- {product.title}</span>
                        <span className='p-2'>price: {product.price} $ </span>
                        <button onClick={()=>
                            //jab customer button pr click krta he tu wo addtocart ke andr store ho jata he
                           setCart([...cart,product])
                        } className='rounded-lg bg-black text-white w-1/2 '>Add to cart</button>
                    </div>
                ))
            )}
        </div>
  )
   </>  
}

export default Products
