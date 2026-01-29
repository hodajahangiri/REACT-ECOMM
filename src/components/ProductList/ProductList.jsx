import ProductCard from '../ProductCard/ProductCard'
import './ProductList.css'

function ProductList({products, favorites, toggleFavorite}) {
  return (
    <div className='card-list'>
        {
            products.map(product => (
                <ProductCard key={product.id} 
                product={product}
                isFavorited={favorites.includes(product.id)}
                toggleFavorite={toggleFavorite}/>
            ))
        }
    </div>
  )
}

export default ProductList