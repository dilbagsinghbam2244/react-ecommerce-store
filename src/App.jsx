import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Products from './pages/Products'
import NavBar from './components/NavBar'
import ProductDetails from './components/ProductDetails'
import CartProvider from './contexts/CartContext'
import { ToastContainer } from 'react-toastify'
import "react-toastify/dist/ReactToastify.css"
import Cart from './pages/Cart'


function App() {
 const [products,setProducts]= useState([])

  return (
    <>
    <CartProvider>
 <BrowserRouter>
 <NavBar/>
<Routes>
<Route path='/' element={<Home products={products} setProducts={setProducts} />}/>
<Route path='/products' element={<Products products={products} setProducts={setProducts}/>}/>
<Route path='/product/:id' element={<ProductDetails/>}/>
<Route path='/cart' element={<Cart/>} />
</Routes>


 </BrowserRouter>
 </CartProvider>
        <ToastContainer position='top-right' style={{zIndex:9999}}/>         
    </>
  )
}

export default App
