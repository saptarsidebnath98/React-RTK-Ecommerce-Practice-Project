import { useEffect, useState } from "react"
import products from "../data/products"
import Product from "./Product"
import { useSelector } from "react-redux";

const ProductsList = ({ handleProductSearch, text }) => {

  const [searchedProducts, setSearchedProducts] = useState(products);

  const isDarkMode = useSelector((state) => state.darkMode.value);
  

  const productListStyle = {
    backgroundColor: isDarkMode && "#0d1321",
    color: isDarkMode && "white"
  }


  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setSearchedProducts(handleProductSearch(products))

    }, 3000);

    return () => clearTimeout(timeoutId);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text])

  

  return (
    <div className='products_list' style={productListStyle}>
      <h2>Products List</h2>
      <ul className="products_list_container">
        {searchedProducts.length === 0 && <p>No products to show...</p>}
        {searchedProducts.map(( product) => {
          return (
            <Product key={product.id} product={product} isDarkMode={isDarkMode} />
          )
        })}
      </ul>
    </div>
  )
}

export default ProductsList
