const getCartFromLocalStorage=()=>{
    const storedCartStarting = localStorage.getItem('cart')
    if(storedCartStarting){
        const storedCart = JSON.parse(storedCartStarting)
        return storedCart;
    }
    return [];
}
const saveCartToLocalStorage=(cart)=>{
    const cartStringified = JSON.stringify(cart)
    localStorage.setItem('cart', cartStringified);
}
const addItemToCartLocalStorage= id =>{
    const cart = getCartFromLocalStorage()
    const newCart = [...cart, id]
    saveCartToLocalStorage(newCart)
}
const removeFromLocalStorage = id =>{
    const storedCart = getCartFromLocalStorage()
    const remainingCart  = storedCart.filter(storedID=> storedID !== id);
    saveCartToLocalStorage(remainingCart)
}
export { 
        getCartFromLocalStorage as getStoredCart, addItemToCartLocalStorage as addToStoredCart,
        removeFromLocalStorage as removeFromCart
}