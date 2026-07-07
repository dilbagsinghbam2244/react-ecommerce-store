import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import { fetchProducts } from '../services/api'

const Home = ({}) => {
    const [featuredProducts,setFeaturedProducts]= useState([])
    useEffect(()=>{
        const getData= async ()=>{
                 const data = await  fetchProducts()
                 setFeaturedProducts(data)
        }
        getData()
    },[])
    console.log(featuredProducts.slice(0,4))
  return (
    <div>
        <section className='px-4 justify-center m flex items-center min-h-[40vh] '>
            <div className='mt-18'>
                <h1 className='mb-4 text-5xl font-bold'>Discover Amazing products</h1>
                <p className='mb-6 text-gray-600 text-lg'>Shop the latest trends at the best prices.</p>
                <Link to='/products' className='bg-black text-white rounded-lg px-6 py-3'>Shop Now</Link>
            </div>
        </section>
        <section className='max-w-6xl mx-auto px-4 py-12'>
            <h2 className='text-3xl font-bold text-center mb-8'>Categories</h2>
            <div className='grid grid-cols-2 md:grid-cols-4 gap-4 '>
                <div className='border text-center rounded-lg p-6 shadow'>
                    Electronics
                </div>
                 <div className='border text-center rounded-lg p-6 shadow'>
                   Fashion
                </div>
                 <div className='border text-center rounded-lg p-6 shadow'>
                   Shoes
                </div>
                 <div className='border text-center rounded-lg p-6 shadow'>
                   Watches
                </div>
            </div>
            

        </section>
        <section>
            <div>
                <h2 className='text-3xl text-center font-bold mb-8 '>Why Choose Us</h2>
                <div className='grid grid-cols-3 gap-6'>
                    <div className='shadow p-6 text-center rounded-lg'>
                        Fast Delivery
                    </div>
                    <div className='shadow p-6 text-center rounded-lg'>
                        Secure Payment
                    </div>
                    <div className=' shadow p-6 text-center rounded-lg'>
                        Easy Returns
                    </div>
                </div>
            </div>
        </section>
        <section className='w-full max-w-6xl mx-auto px-4 py-12'>
            <h2 className='text-3xl font-bold text-center mb-8'>Featured Products</h2>
            <div className='grid grid-cols-2 md:grid-cols-4 gap-4'>
        {featuredProducts.slice(0,4).map((product)=>(<div key={product.id} className='p-4 border shadow rounded-lg '>
            <img className='object-contain overflow-hidden h-40 w-full' src={product.image}/>
           
            <h3 className='mt-3'>{product.title}</h3>
            <p className='text-green-600'>${product.price}</p>
           

        </div>))}
            </div>
            <div className='text-center mt-8'>
                <Link className='bg-black text-white px-6 py-3 rounded-lg' to='/products'>View All Products</Link>
            </div>
        </section>
    </div>
  )
}

export default Home