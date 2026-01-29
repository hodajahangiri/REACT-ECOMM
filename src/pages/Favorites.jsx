import { useEffect, useState } from 'react';
import ProductList from '../components/ProductList/ProductList';

function Favorites({ toggleFavorite, favorites }) {

  const [favoriteProducts, setFavoriteProducts] = useState();

  useEffect(() => {
    const fetchFavoriteProducts = async () => {
      try {
        const productPromises = favorites.map(id => fetch(`https://dummyjson.com/products/${id}`).then(res => res.json()));
        const products = await Promise.all(productPromises);
        setFavoriteProducts(products);
      } catch (error) {
        console.error('Error fetching favorite products:', error)
      }
    }
    fetchFavoriteProducts();
  }, [favorites]);

  return (
    <div>
      <h1>My Favorites</h1>
      {favoriteProducts && <ProductList products={favoriteProducts}
        favorites={favorites} toggleFavorite={toggleFavorite} />}
    </div>
  )
}

export default Favorites