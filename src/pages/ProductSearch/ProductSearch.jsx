import { useState, useEffect } from "react"
import ProductList from "../../components/ProductList/ProductList";
import './ProductSearch.css';

function ProductSearch({favorites, toggleFavorite}) {

  const [search, setSearch] = useState("");
  const [searchSubmitted, setSearchSubmitted] = useState("");
  const [products, setProducts] = useState([]);

  const handleSubmit = event =>{
    event.preventDefault();
    setSearchSubmitted(search);
    setSearch(""); //clearing the input
  }

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch(`https://dummyjson.com/products/search?q=${searchSubmitted}`);
        const productData = await response.json();
        setProducts(productData.products);
      } catch (error) {
        console.log(error)
      };
    };
    fetchProducts();
  },[searchSubmitted]);

  return (
    <div className="search-page-container">
      <h1>Search</h1>
      <form className="search-form" onSubmit={handleSubmit}>
        <input 
        type="text" 
        name="search" 
        value={search} 
        onChange={e => setSearch(e.target.value)}
        placeholder="Search for products..."
        />
        <button type="submit">Search</button>
      </form>
      <ProductList products={products} favorites={favorites} toggleFavorite={toggleFavorite}/>
    </div>
  )
}

export default ProductSearch