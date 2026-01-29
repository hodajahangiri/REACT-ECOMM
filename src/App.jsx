import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import ProductSearch from "./pages/ProductSearch/ProductSearch";
import ProductDetail from "./pages/ProductDetail";
import Favorites from "./pages/Favorites";
import Checkout from "./pages/Checkout/Checkout";
import Cart from "./pages/Cart/Cart";
import Navbar from "./components/Navbar/Navbar";
import { ToastContainer } from 'react-toastify';
import { useState } from "react";

function App() {

  const [favorites, setFavorites] = useState([]);

  const toggleFavorite = productId => {
    setFavorites(prevFavorites => prevFavorites.includes(productId)
      ? prevFavorites.filter(id => id !== productId)
      : [...prevFavorites, productId]
    )
  }

  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home favorites={favorites} toggleFavorite={toggleFavorite}/>} />
        <Route path="/products/search" element={<ProductSearch  favorites={favorites} toggleFavorite={toggleFavorite}/>} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/favorites" element={<Favorites favorites={favorites} toggleFavorite={toggleFavorite}/>} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/products/:id" element={<ProductDetail favorites={favorites} toggleFavorite={toggleFavorite}/>} />
      </Routes>
      <ToastContainer
        position="bottom-right"
        autoClose={2000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={true}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
    </BrowserRouter>
  )
}

export default App
