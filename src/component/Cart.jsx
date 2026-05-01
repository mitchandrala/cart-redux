import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {useNavigate} from "react-router-dom"
// import { applytempUpdate, removeItemCart, updateTempQuantity } from '../features/Shopping/cartSlice';
import {decrementQuantity,removeItemCart, addToCart, updateQuantity, incrementQuantity } from '../features/Shopping/cartSlice'

const Cart = () => {
  let{item: cartItem, tempItem, totalPrice} = useSelector((state)=> state.cart);
  const navigate = useNavigate()
  let dispatch = useDispatch()

  function handleRemoveItem(id){
    dispatch(removeItemCart(id))
  }

  return (
    <>
    <div className="wrapper">
    <div className="cart-page-container">
        {cartItem.length===0?(<div className='cart-empty'><h5>Your Cart is Empty</h5><button onClick={()=> navigate("/")}>back to home</button></div>):(<div className="cart-container">
            <h2>Your cart</h2>
            { cartItem.map((item)=>{return <div className="cart-item" key={item.id}>
                <img src={item.image} alt={item.title} />
                <div className="cart-item-details">
                    <h3>{item.title}</h3>
                    <p>Price: {item.price}</p>
                    <div>
                       <input
                        type="number"
                        min="1"
                        value={item.quantity}
                        onChange={(e) =>
                          dispatch(updateQuantity({id: item.id,val: parseInt(e.target.value)}))
                        }
                        />
                        <button onClick={() =>dispatch(decrementQuantity(item.id))}  disabled={item.quantity === 1}>-</button>
                        <button onClick={() =>dispatch(incrementQuantity(item.id))}>+</button>
                       <button onClick={()=>dispatch(removeItemCart(item.id))}>Remove</button>
                    </div>
                </div>
            </div>})}
            <div className="cart-total">
                <p>total: {totalPrice.toFixed(2)}</p>
            </div>
            <button onClick={()=> navigate("/")}className="back-button">Back to shopping</button>
        </div>)}
    </div>
    </div>
    </>
  )
}

export default Cart
