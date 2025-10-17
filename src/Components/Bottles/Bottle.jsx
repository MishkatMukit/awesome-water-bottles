import React from 'react';
import "./bottle.css"
const Bottle = ({bottle, handleAddToCart}) => {
    console.log(bottle)
    const {img, name, price, stock} = bottle
    return (
        <div className='card bottle'>
            
            <img src={img} alt="" />
            <h4>Name : {name}</h4>
            <p>Price : {price}</p>
            <p>{stock} remaining</p>
            <button onClick={()=>handleAddToCart(bottle)} className='btn-buy'>Buy Now</button>
        </div>
    );
};

export default Bottle;