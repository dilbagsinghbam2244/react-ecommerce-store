import React, { useEffect, useState } from 'react'
import { useContext } from 'react'
import { useParams } from 'react-router-dom'
import { CartContext } from '../contexts/CartContext'
import { toast } from 'react-toastify'

const ProductDetails = () => {
    const [product,setProduct]= useState(null)
    const {addToCart,setCartItems}=useContext(CartContext)
        const {id}= useParams()
        useEffect(()=>{

async function fetchProduct(){
         const res= await fetch(`https://fakestoreapi.com/products/${id}`)
         const data= await res.json()
         setProduct(data)
}
fetchProduct()


        },[])
       

        
  return (
   !product?<div className='pt-18'>Loading product....</div> :<div className='pt-26 grid px-6 md:grid-cols-2 max-w-6xl mx-auto items-center gap-10'>
    <div >
        <img className='md:h-96 h-60 w-full object-contain' src={product.image} alt="" />
    </div>
    <div>
        <h1 className='md:text-3xl text-xl font-bold'>{product.title}</h1>
        <p className='md:text-2xl text-xl text-green-600 font-bold mt-4'>${product.price}</p>
        <p className='mt-4 text-gray-700'>{product.description}</p>
        <button onClick={()=>{
            addToCart(product)
            toast.success('Added to cart')
        }} className='mt-6 bg-black text-white px-6 py-3 rounded'>Add To Cart</button>
    </div>
   
   </div>
  )
}

export default ProductDetails