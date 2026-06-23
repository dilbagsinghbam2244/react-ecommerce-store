import React, { createContext, useState } from 'react'
  export const CartContext = createContext()
const CartProvider = ({children}) => {
    const [cartItems,setCartItems]= useState([])
    const addToCart=(product)=>{
                    const exist = cartItems.find((item)=>item.id==product.id)
                    if(!exist){
                    setCartItems((prev)=>[...prev,{...product,quantity:1}])
                    return
                    }
            
                    setCartItems((prev)=>prev.map((item)=>item.id==product.id?{...item,quantity:item.quantity+1}:item))

          
        
    }
    console.log(cartItems)
  return (
    <CartContext.Provider value={{setCartItems,cartItems,addToCart}}>
       {children}
    </CartContext.Provider>
  )
}

export default CartProvider