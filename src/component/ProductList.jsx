import React, { useEffect, useState } from 'react'
import Navbar from './Navbar'
import { useDispatch, useSelector } from 'react-redux';
import { fetchProduct } from '../features/Shopping/productSlice';
import { addToCart } from '../features/Shopping/cartSlice';

const ProductList = () => {

    const {item: products, status} = useSelector((state)=>state.products);
    const dispatch = useDispatch();

    useEffect(()=>{
        if(status==='idle'){
            dispatch(fetchProduct())
        }
    },[status]);

    if(status==="loading"){
        return <h5>Loading.....</h5>
    }

    if(status==="failed"){
        return <h5>Something went wrong</h5>
    }


  return (
    <>
    <Navbar/>
    <div className="product-list">
        {products.map((product)=>(
        <div key={product.id}className="product-card">
            <img src={product.image} alt={product.title} />
            <h2>{product.title.length>=20? `${product.title.slice(0,20)}`: product.title}</h2>
            <p>Price: {product.price}</p>
            <button onClick={()=> dispatch(addToCart(product))}>Add to cart</button>
        </div>
        ))}
    </div>
    </>
  )
}

export default ProductList
