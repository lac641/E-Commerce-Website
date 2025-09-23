import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext'
import Title from './Title';
import ProductItem from './ProductItem';

const LatestCollection = () => {

  const {products} = useContext(ShopContext);
  const [latestProducts, setLatestProducts] =useState([]);

  useEffect(()=> {
setLatestProducts(products.slice(0,10));
  }, [products])
  
  return (
    <div className='my-10'>
<div className='text-center py-10 text-3xl'>
<Title text1={'LATEST'} text2={'COLLECTION'}/>
<p className='w-3/4 m-auto text-xs sm:text-sm md:text-base text-gray-600'>Discover the essence of modern elegance with Norah-Inspired’s latest collection. Each piece is thoughtfully designed to blend style, comfort, and sophistication, bringing out the best version of you. From vibrant casual wear to timeless classics, our new arrivals celebrate individuality and confidence. Every fabric is carefully selected for quality and durability, ensuring that you not only look stunning but feel comfortable all day long.</p>
</div>


{/* Rendering Products */}
<div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-y-6'>
{
  latestProducts.map((item, index)=> (
    <ProductItem key={index} id={item._id} image={item.image} name={item.name} price={item.price}/>
  ))
}
</div>

    </div>
  )
}

export default LatestCollection