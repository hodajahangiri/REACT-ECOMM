import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import ProductDetailCard from "../components/ProductDetailCard/ProductDetailCard";
import ReviewsList from "../components/ReviewsList/ReviewsList";

function ProductDetail({favorites, toggleFavorite}) {

  // const params = useParams();
  // console.log(params.id)
  const { id } = useParams();

  const [product, setProduct] = useState();

  useEffect(() => {
    const getProduct = async () => {
      try {
        const response = await fetch(`https://dummyjson.com/products/${id}`);
        if (!response.ok) {
          throw new Error('Error' + response);
        }
        const data = await response.json();
        setProduct(data);
      } catch (error) {
        console.error(error);
      }
    }
    getProduct();
  }, []);

  return (
    <div>
      <ProductDetailCard product={product} toggleFavorite={toggleFavorite} isFavorited={favorites.includes(product?.id)}/>
      {/* In class practice */}
      {/* The reviews component to show the reviews */}
      <ReviewsList reviews={product?.reviews}/>
    </div>
  )
}

export default ProductDetail