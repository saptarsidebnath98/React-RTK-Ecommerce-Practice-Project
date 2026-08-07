import { useDispatch, useSelector } from 'react-redux'
import {addToCart} from '../features/cart/cartSlice.js';

const Product = ({ product }) => {
    const isDarkMode = useSelector((state) => state.darkMode.value);
    const dispatch = useDispatch();
    const productStyle = {
        backgroundColor: isDarkMode && "#1b2631",
        color: isDarkMode && "white"
    }

      const handleAddToCart = (item) => {
        dispatch(addToCart(item))
      }
    

    return (
        <li key={product.id} className="product" style={productStyle}>
            <span className="product_image">{product.image}</span>
            <span className="product_title">{product.name}</span>
            <span>₹{product.price}</span>
            <button className="add_to_cart" onClick={() => handleAddToCart(product)}>Add to Cart</button>
        </li>
    )
}

export default Product
