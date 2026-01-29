import { useState, useEffect } from "react"
import ProductList from "../components/ProductList/ProductList";

function Home({favorites, toggleFavorite}) {

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    // InClass practice
    // API call on page load to the all products endpoint on the dummyjson API
    // set a state variable 'products' to the data returned from the api call

    // useEffect - Do something after the screen updates
    useEffect(() => {
        // code to run after render
        const fetchProducts = async () => {
            try {
                const response = await fetch("https://dummyjson.com/products?limit=10");
                const productData = await response.json();
                setProducts(productData.products);
                setLoading(false);
            } catch (error) {
                console.log(error);
            }
        };
        fetchProducts();
    }, []); // Empty dependency Array means this will only fire upon component mount (only first render)



    // My Code
    // const [products, setProducts] = useState([]);

    // useEffect(() => {
    //     const getProducts = async () => {
    //         try {
    //             const response = await fetch("https://dummyjson.com/products");
    //             const data = await response.json();
    //             if (response.ok) {
    //                 setProducts(data.products);
    //             }
    //         } catch (error) {
    //             console.error("Error: ", error);
    //         }
    //     }
    //     getProducts();
    // }, []);

    return (
        <>
        {loading && <h3>loading...</h3> }
        <ProductList products={products} favorites={favorites} toggleFavorite={toggleFavorite}/>
        </>
        // My Code
        // <div>
        //     <ul>
        //         {products.map(product => (
        //             <li key={product?.id}>
        //                 <img src={product?.thumbnail} alt={product?.title} />
        //                 <p>{product?.title}</p>
        //             </li>
        //         ))}
        //     </ul>
        // </div>
    )
}

export default Home