import React from 'react'
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom'

const Navbar = () => {
  let{item} = useSelector((state)=> state.cart);
  // console.log(item.length);
  return (
    <>
    <nav>
        <h5>Shopping Cart</h5>
        <div>
        <Link to="/">Home</Link>
        <Link to="/cart">Cart ({item.length})</Link>
        </div>
    </nav>  
    </>
  )
}

export default Navbar
