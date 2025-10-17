import React from 'react';
import "./Cart.css"
const Cart = ({cart, handleRemoveFromCart}) => {
    return (
        <div className='cart-container'>
            
            {
                cart.map(bottle =>
                    <div >
                        <img src={bottle.img} alt="" />
                        <button onClick={()=>handleRemoveFromCart(bottle.id)}><small>x</small></button>
                    </div>
                )
            }
        </div>
    );
};

export default Cart;