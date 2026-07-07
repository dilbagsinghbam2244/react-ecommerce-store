import React, { useEffect, useState } from 'react'
import { fetchProducts } from '../services/api'
import ProductCard from '../components/ProductCard'

const Products = ({products,setProducts}) => {
 
    const [loading,setLoading] = useState(true)
    const [search,setSearch] = useState('')
    const filteredProducts=products.filter((product)=>product.title.toLowerCase().includes(search.toLowerCase()))
    useEffect(()=>{

const getData = async ()=>{
    const data= await fetchProducts()
    
    setProducts(data)
    setLoading(false)
    
    
}
getData()

    },[])
   return loading?(
    <div className='p-18'>
        Loading products...
    </div>
  ):  <div className='pt-26 pl-8 pr-8'>
    <div>
    <input onChange={(e)=>{
        setSearch(e.target.value)
    }} value={search} className='border px-4 py-2 max-w-3xl mb-4 rounded-lg outline-none' placeholder='Search your products....'/>
   
    </div>
        <h1 className='text-3xl font-bold mb-6'>Products </h1>
        <div className='grid grid-cols-1 md:grid-cols-4 gap-6'>
       {
        filteredProducts.map((product)=><ProductCard key={product.id}  title={product.title} product={product} id={product.id} price={product.price} image={product.image}/>)
       }
        </div>
    </div>
}

export default Products