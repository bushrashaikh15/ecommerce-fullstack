import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import { getProductById } from "../services/productService";
import { addToCart } from "../services/cartService";

export default function ProductDetails() {

    const { id } = useParams();
    const navigate = useNavigate();

    const [product, setProduct] = useState(null);

    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");
    const userId = localStorage.getItem("userId");

    useEffect(() => {
        loadProduct();
    }, [id]);

    const loadProduct = async () => {

        try {

            const data = await getProductById(id);
            setProduct(data);

        } catch (err) {

            console.error(err);
            alert("Unable to load product.");

        }

    };

    const handleAddToCart = async () => {

        if (!token) {

            alert("Please login first.");
            navigate("/login");
            return;

        }

        if (role === "ADMIN") {

            alert("Admin cannot purchase products.");
            return;

        }

        if (product.stock === 0) {

            alert("Product is out of stock.");
            return;

        }

        try {

            await addToCart(userId, product.productId, 1);
            alert("Product added to cart successfully.");

        } catch (err) {

            console.error(err);
            alert("Unable to add product.");

        }

    };

    if (!product) {

        return (

            <MainLayout>

                <h2 className="text-center mt-5">
                    Loading...
                </h2>

            </MainLayout>

        );

    }

    return (

        <MainLayout>

            <div className="container mt-5">

                <div
                    className="row align-items-center p-4"
                    style={{
                        background: "#fff",
                        borderRadius: "25px",
                        boxShadow: "0 20px 40px rgba(0,0,0,.12)"
                    }}
                >

                    <div className="col-md-5 text-center">

                        <img
                            src={product.imageUrl}
                            alt={product.productName}
                            className="img-fluid"
                            style={{
                                maxHeight: "420px",
                                objectFit: "contain",
                                transition: ".4s"
                            }}
                            onError={(e) => {
                                e.target.src =
                                    "https://placehold.co/500x400?text=No+Image";
                            }}
                        />

                    </div>

                    <div className="col-md-7">

                        <h1
                            style={{
                                fontWeight: "800",
                                marginBottom: "20px"
                            }}
                        >
                            {product.productName}
                        </h1>

                        <p
                            style={{
                                fontSize: "18px",
                                color: "#555",
                                lineHeight: "1.8"
                            }}
                        >
                            {product.description}
                        </p>

                        <h2
                            style={{
                                color: "#16a34a",
                                fontWeight: "700",
                                marginTop: "20px"
                            }}
                        >
                            ₹ {product.price}
                        </h2>

                        {/* Admin only */}

                        {role === "ADMIN" && (

                            <p
                                style={{
                                    fontSize: "18px",
                                    fontWeight: "600",
                                    marginTop: "20px"
                                }}
                            >
                                Available Stock :
                                <span
                                    style={{
                                        color: "#2563eb",
                                        marginLeft: "8px"
                                    }}
                                >
                                    {product.stock}
                                </span>
                            </p>

                        )}

                        {/* User only */}

                        {role !== "ADMIN" && (

                            <p
                                style={{
                                    fontSize: "18px",
                                    fontWeight: "600",
                                    marginTop: "20px"
                                }}
                            >
                                Status :
                                <span
                                    style={{
                                        marginLeft: "8px",
                                        color:
                                            product.stock === 0
                                                ? "#ef4444"
                                                : product.stock <= 5
                                                ? "#f59e0b"
                                                : "#16a34a"
                                    }}
                                >
                                    {product.stock === 0
                                        ? "Out of Stock"
                                        : product.stock <= 5
                                        ? "Limited Stock"
                                        : "In Stock"}
                                </span>
                            </p>

                        )}

                        <div className="mt-4">

                            {role === "USER" && (

                                <button
                                    onClick={handleAddToCart}
                                    disabled={product.stock === 0}
                                    className="product-btn-cart"
                                >
                                    {product.stock === 0
                                        ? "Out of Stock"
                                        : "Add To Cart"}
                                </button>

                            )}

                            {role === "ADMIN" && (

                                <button
                                    className="btn btn-secondary btn-lg"
                                    disabled
                                >
                                    Admin cannot purchase products
                                </button>

                            )}

                        </div>

                    </div>

                </div>

            </div>

        </MainLayout>

    );

}