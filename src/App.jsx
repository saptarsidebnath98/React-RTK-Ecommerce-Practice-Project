import { useState } from "react"
import Cart from "./components/Cart"
import Navbar from "./components/Navbar"
import ProductsList from "./components/ProductsList"
import AlbumList from "./components/AlbumList";
import HarryPotterList from "./components/HarryPoterList";


function App() {

  const [text, setText] = useState("");

  const handleTextChange = (e) => {
    setText(e.target.value);
  }

  //search product handler
  const handleProductSearch = ( productsList) => {
    const pureSearchText = text.toLowerCase().trim();
    return productsList.filter((product) => product.name.toLowerCase().trim().includes(pureSearchText));
  }


  return (
    <>
      <header>
        <Navbar text={text} handleTextChange={handleTextChange}/>
      </header>
      <main>
        <section className="container">
          <ProductsList handleProductSearch={handleProductSearch} text={text}/>
          <Cart />
        </section>
        <AlbumList/>
        <HarryPotterList/>
      </main>
      <footer>
      </footer>
    </>
  )
}

export default App
