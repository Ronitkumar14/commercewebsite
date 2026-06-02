import React from 'react'
import { useState } from 'react'
import { BrowserRouter as Router,Routes,Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Cart from './components/Cart'
import Products from './components/Products'
import Herosection from './components/Herosection'
import Content from './components/Content'
import Login from './components/Login'
import Signup from './components/Signup'
import Footer from './components/Footer'
const App = () => {
  const [cart, setCart] = useState([])
  return (
   <Router>
    <div className='bg-[oklch(96.7%_0.003_264.542)]'>
      <Navbar/>
      
    <Routes>
      <Route path='/'
      element={
      <>
      
      <Herosection/>
      <Content cart={cart} setCart={setCart} />
     </>
      }
      />

      <Route path='/home'
      element={
        <>
        <Herosection/>
        <Content cart={cart} setCart={setCart}/>
        </>
      }
      />

      <Route path='/products'
      element={<Products cart={cart} setCart={setCart}  />}
      />

      <Route path='/cart'
      element ={<Cart cart={cart} setCart={setCart} />}
      />

      <Route path='/Login'
      element={<Login/>}
      />
      <Route path='/Signup'
      element={<Signup/>}
      />

    </Routes>
    </div>
    <Footer/>
   </Router>
  )
}

export default App
