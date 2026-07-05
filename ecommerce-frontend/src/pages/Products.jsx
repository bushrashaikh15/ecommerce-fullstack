import { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";

import {
    getAllProducts,
    searchProducts
} from "../services/productService";

import { addToCart } from "../services/cartService";

export default function Products() {

    const [products, setProducts] = useState([]);

    const [filteredProducts, setFilteredProducts] = useState([]);

    const [searchParams] = useSearchParams();

    const navigate = useNavigate();

    const categoryId = searchParams.get("category");

    const searchQuery = searchParams.get("search") || "";

    const userId = localStorage.getItem("userId");

    const [searchName, setSearchName] = useState(searchQuery);
    const [maxPrice, setMaxPrice] = useState("");
    const [sortOrder, setSortOrder] = useState("");

    useEffect(() => {

        loadProducts();

    }, [searchQuery]);

    useEffect(() => {

        applyFilters();

    }, [products, searchName, maxPrice, sortOrder, categoryId]);

    const loadProducts = async () => {

        try {

            let data;

            if (searchQuery.trim() !== "") {

                data = await searchProducts(searchQuery);

            } else {

                data = await getAllProducts();

            }

            setProducts(data);

        } catch (error) {

            console.log(error);

            alert("Unable to load products");

        }

    };

    const applyFilters = () => {

        let result = [...products];

        // Category Filter
        if (categoryId) {

            result = result.filter(
                product => product.category.categoryId == categoryId
            );

        }

        // Search Filter
        if (searchName.trim() !== "") {

            result = result.filter(product =>
                product.productName
                    .toLowerCase()
                    .includes(searchName.toLowerCase())
            );

        }

        // Price Filter
        if (maxPrice !== "") {

            result = result.filter(
                product => product.price <= Number(maxPrice)
            );

        }

        // Sorting
        if (sortOrder === "low") {

            result.sort((a, b) => a.price - b.price);

        }

        if (sortOrder === "high") {

            result.sort((a, b) => b.price - a.price);

        }

        setFilteredProducts(result);

    };

    const handleAddCart = async (productId) => {

        try {

            await addToCart(
                userId,
                productId,
                1
            );

            alert("Added to Cart");

        } catch (error) {

            console.log(error);

            alert("Unable to add cart");

        }

    };

    const handleReset = async () => {

        setSearchName("");
        setMaxPrice("");
        setSortOrder("");

        navigate("/products");

        const data = await getAllProducts();

        setProducts(data);

    };

    return (

        <MainLayout>

            <div className="container mt-5">

                <h2 className="mb-4">
                    Products
                </h2>

                <div className="search-section">

                    <input
                        type="text"
                        className="form-control search-input"
                        placeholder="🔍 Search Product..."
                        value={searchName}
                        onChange={(e) => setSearchName(e.target.value)}
                    />

                    <input
                        type="number"
                        className="form-control search-input"
                        placeholder="💰 Maximum Price"
                        value={maxPrice}
                        onChange={(e) => setMaxPrice(e.target.value)}
                    />

                    <select
                        className="form-select search-input"
                        value={sortOrder}
                        onChange={(e) => setSortOrder(e.target.value)}
                    >
                        <option value="">Sort By Price</option>
                        <option value="low">Price : Low → High</option>
                        <option value="high">Price : High → Low</option>
                    </select>

                    <button
                        className="search-btn"
                        onClick={applyFilters}
                    >
                        🔍 Search
                    </button>

                    <button
                        className="reset-btn"
                        onClick={handleReset}
                    >
                        Reset
                    </button>

                </div>

                <div className="row">

                    {

                        filteredProducts.length === 0 ?

                            (

                                <h4 className="text-center mt-4">

                                    No Products Found

                                </h4>

                            )

                            :

                            (

                                filteredProducts.map((product) => (

                                    <div
                                        className="col-lg-3 col-md-4 col-sm-6 mb-4"
                                        key={product.productId}
                                    >

                                        <div className="product-card h-100">

                                            <img
                                                src={product.imageUrl}
                                                className="card-img-top"
                                                alt={product.productName}
                                            />

                                            <div className="card-body d-flex flex-column">

                                                <h5>

                                                    {product.productName}

                                                </h5>

                                                <p className="price">

                                                    ₹ {product.price}

                                                </p>

                                                <div className="d-grid gap-2 mt-3">

                                                    <button
                                                        className="btn product-btn-details"
                                                        onClick={() =>
                                                            navigate(`/product/${product.productId}`)
                                                        }
                                                    >
                                                        👁 View Details
                                                    </button>

                                                    <button
                                                        className="btn product-btn-cart"
                                                        onClick={() =>
                                                            handleAddCart(product.productId)
                                                        }
                                                    >
                                                        🛒 Add To Cart
                                                    </button>

                                                </div>

                                            </div>

                                        </div>

                                    </div>

                                ))

                            )

                    }

                </div>

            </div>

        </MainLayout>

    );

}