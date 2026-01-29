import './ProductDetailCard.css';
import AddToCart from '../AddToCart/AddToCart';
import RatingStars from '../RatingStars';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHeart as faHeartEmpty } from '@fortawesome/free-regular-svg-icons';
import { faHeart as faHeartFilled } from '@fortawesome/free-solid-svg-icons';

function ProductDetailCard({ product , toggleFavorite, isFavorited}) {
    // Potentially add a carousel
    return (
        <div className='container'>
            <img src={product?.thumbnail} alt={product?.title} />
            <div className='info-box'>
                <h2>{product?.title}</h2>
                <h4>{product?.brand}</h4>
                <hr />
                <p><b>Description:</b></p>
                <p>{product?.description}</p>
                <p><b>Price:</b> ${product?.price}</p>
                <RatingStars rating={product?.rating}/>
                <FontAwesomeIcon
                icon={isFavorited ? faHeartFilled : faHeartEmpty}
                size='2x'
                color='#b1001d'
                onClick={() =>toggleFavorite(product.id)} />
                <p><b>Stock:</b> {product?.availabilityStatus}</p>
                <AddToCart product={product} />
            </div>
            {/* <div>
                <p><b>Category:</b> {product?.category}</p>
                <p><b>Dimension:</b> {product?.dimensions.width} * {product?.dimensions.height} * {product?.dimensions.depth} (inches)</p>
                <p><b>warranty:</b> {product?.warrantyInformation}</p>
                <p><b>Shipping:</b> {product?.shippingInformation}</p>
                <p><b>Return Policy:</b> {product?.returnPolicy}</p>
                <p><b>InStock:</b> {product?.stock}</p>
            </div> */}
        </div>
    )
}

export default ProductDetailCard