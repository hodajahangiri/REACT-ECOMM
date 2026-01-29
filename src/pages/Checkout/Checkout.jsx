import CheckoutForm from "../../components/CheckoutForm/CheckoutForm";
import './Checkout.css';

function Checkout() {
  return (
    <div className="checkout-page-container">
      <h1 style={{
        color: "var(--light-bronze)",
        fontSize: "2rem",
        marginBottom: "24px",
        letterSpacing: "1px"
      }}>Checkout</h1>
      <CheckoutForm/>
    </div>
  )
}

export default Checkout