import React, { useEffect, useState } from 'react';
import { use } from 'react';
import Bottle from './Bottle';
import "./bottles.css"
import { addToStoredCart, getStoredCart, removeFromCart } from '../../utilities/localStorage';
import Cart from '../Cart/Cart';

const Bottles = ({ bottlesPromise }) => {
    const bottles = use(bottlesPromise)
    const [cart, setCart] = useState([])

    useEffect(()=>{
        const storedCartIds = getStoredCart()
        // console.log(storedCartIds)
        const storedCart = []
        storedCartIds.map(id =>{
            // console.log(id)
            const cartBottle = bottles.find(bottle=>bottle.id===id);
            if(cartBottle){
                storedCart.push(cartBottle)
            }
            
        })
        console.log("storedCart : " ,storedCart)
        setCart(storedCart)
    },[bottles])

    const handleAddToCart=(bottle)=>{
        console.log(bottle)
        const newCart = [...cart, bottle]
        setCart(newCart)

        //save the bottle id in the localstorage
        addToStoredCart(bottle.id)
    }
    // console.log(bottles)
    const handleRemoveFromCart= id =>{
        // console.log("removed from cart", id)
        const remainingCart = cart.filter(bottle=>bottle.id !== id);
        setCart(remainingCart)
        removeFromCart(id)
    }
    return (
        <div>
            <h3>Bottles : {bottles.length}</h3>
            <h4>Added to cart : {cart.length}</h4>
            <Cart cart={cart} handleRemoveFromCart={handleRemoveFromCart}></Cart>
            <div className='bottles-container'>
                {
                
                bottles.map(bottle => <Bottle 
                    key={bottle.id} 
                    bottle={bottle}
                    handleAddToCart={handleAddToCart}
                    > </Bottle>)
            }
            </div>

        </div>
    );
};

export default Bottles;