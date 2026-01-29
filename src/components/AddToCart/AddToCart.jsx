import "./AddToCart.css";
import { useCart } from "../../contexts/CartContext";

function AddToCart({ product }) {

  const { addToCart } = useCart()

  return (
    <button onClick={(event) => {
      event.stopPropagation();
      addToCart(product)
    }} className="add-to-card-button">AddToCart</button>
  )
}

export default AddToCart