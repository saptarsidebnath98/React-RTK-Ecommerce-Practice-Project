import { useDispatch, useSelector } from 'react-redux'
import {resetCart} from '../features/cart/cartSlice.js';

const Cart = () => {
    const cart = useSelector((state) => state.cartItems.value);
    const isDarkMode = useSelector((state) => state.darkMode.value);
    const dispatch = useDispatch();
    const cartStyle = {
        backgroundColor: isDarkMode && "#1d0515",
        color: isDarkMode && "white"
    }
    return (
        <div className="cart" style={cartStyle}>
            <h2>Cart</h2>
            <p>Total Items : {cart.length}</p>
            <p>Total Price : ₹{cart.reduce((total, currVal) => total + currVal.price, 0)}</p>
            <button onClick={() => dispatch(resetCart())}>Clear Cart</button>
            <ul className="cart_list">
                {cart.map((cartItem, index) => {
                    return (
                        <li key={index} className="cart_item">
                            <span className="product_image">{cartItem.image}</span>
                            <span className="product_title">{cartItem.name}</span>
                            <span>₹{cartItem.price}</span>
                        </li>
                    )
                })}
            </ul>
        </div>
    )
}

export default Cart
