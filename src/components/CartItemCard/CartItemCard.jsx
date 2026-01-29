import './CartItemCard.css';
import { useCart } from '../../contexts/CartContext';

function CartItemCard({product}) {
    const {removeItem, updateQuantity} = useCart();

    const handleChange = (event) => {
        updateQuantity(product.id, parseInt(event.target.value));
        // console.log(typeof(event.target.value));
    };
  return (
    <div className='cartItemCard'> 
        <div className="left">
            <img src={product.thumbnail} alt={product.title} />       
        </div>
        <div className="card-info">
            <h4>{product.title}</h4>
            <p>Brand: {product.brand}</p>
            <p>Price: {product.price}</p>
            <button onClick={() => {removeItem(product.id)}}>Delete Item </button>
        </div>
        <div className="right">
            <p>qty: <input type='number' value={product.quantity}
            onChange={handleChange}
            /></p>
        </div>
    </div>
  )
}

export default CartItemCard