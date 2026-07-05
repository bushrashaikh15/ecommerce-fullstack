import { useEffect, useState } from "react";
import {
    getAllProducts,
    searchProducts
} from "../../services/productService";
import ProductCard from "./ProductCard";

export default function ProductList({ search = "" }) {

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadProducts();
    }, [search]);

    const loadProducts = async () => {

    setLoading(true);

    try {

        console.log("Calling API...");

        const data = await getAllProducts();

        console.log("Received:", data);

        console.log("Is Array:", Array.isArray(data));

        console.log("Length:", data.length);

        setProducts(data);

    } catch (error) {

        console.error(error);

    } finally {

        setLoading(false);

    }

};
    console.log("Products State:", products);

    if (loading) {

        return (

            <div className="container mt-5 text-center">

                <h3>Loading Products...</h3>

            </div>

        );

    }

    return (

        <div className="container mt-4">

            {

                products.length === 0 ? (

                    <div className="text-center mt-5">

                        <h3>No Products Available</h3>

                    </div>

                ) : (

                    <div className="row">

                        {

                            products.map((product) => (

                                <div
                                    className="col-md-4 mb-4"
                                    key={product.productId}
                                >

                                    <ProductCard product={product} />

                                </div>

                            ))

                        }

                    </div>

                )

            }

        </div>

    );

}