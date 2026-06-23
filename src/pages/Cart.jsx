import React, { useContext } from 'react'
import { CartContext } from '../contexts/CartContext'

const Cart = () => {
      
  const{cartItems,setCartItems} = useContext(CartContext)
  const removeItem = (id)=>{
    setCartItems((prev)=>(
        prev.filter((item)=>item.id!==id)
    ))
  }
  const removeQuantity = (id)=>{
    setCartItems((prev)=>prev.map((item)=>item.id==id&&item.quantity>1?{...item,quantity: item.quantity-1}:item))
  }
const addQuantity= (id)=>{
    setCartItems((prev)=>prev.map((item)=>item.id==id?{...item,quantity:item.quantity+1}:item))
}
const totalPrice= cartItems.reduce((acc,item)=>acc+item.price*item.quantity,0)
  return cartItems.length==0?(
    <div className='pt-24 text-center font-bold text-xl'>
        Your cart is empty
    </div>
  ):<div className='pt-24 px-8'>
    <h1 className='text-2xl text-center font-bold mb-4'>Shopping Cart</h1>
    <div className='text-2xl font-bold mb-8'>Total price: <span className='text-green-500'>${totalPrice}</span></div>
    {cartItems.map((item)=><div className='flex justify-around mb-4 gap-6 md:flex-row flex-col rounded-lg p-4 items-center max-w-7xl mx-auto border'>
        <img className='h-32 w-32 mx-auto sm:mx-0 object-contain ' src={item.image}/>
        <div className=' sm:text-left'>
            <h2 className='font-semibold'>{item.title}</h2>
            <p className='text-gray-600'>${item.price}</p>
        </div>
        <div className='flex flex-1 text-center gap-2 items-center'>
            <button onClick={()=>removeQuantity(item.id)} className='px-2 bg-gray-500'>-</button>
             <span>{item.quantity}</span>
            <button onClick={()=>addQuantity(item.id)} className='px-2 bg-gray-500'>+</button>
        </div>
        <button onClick={()=>removeItem(item.id)} className='text-red-500 '>Remove</button>
    </div>)}
    
  </div>
}

export default Cart