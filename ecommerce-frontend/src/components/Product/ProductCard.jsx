import { Link } from "react-router-dom";

export default function ProductCard({ product }) {

    return (

        <div
            className="card shadow-lg h-100"
            style={{
                borderRadius: "15px",
                overflow: "hidden",
                transition: "0.3s"
            }}
        >

            <div
                style={{
                    height: "250px",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    background: "#fff",
                    padding: "15px"
                }}
            >

                <img
                    src={product.imageUrl}
                    alt={product.productName}
                    style={{
                        maxHeight: "100%",
                        maxWidth: "100%",
                        objectFit: "contain"
                    }}
                    onError={(e) => {
                        e.target.src =
                            "https://placehold.co/300x250?text=No+Image";
                    }}
                />

            </div>

            <div className="card-body d-flex flex-column">

                <h5
                    className="card-title"
                    style={{
                        fontWeight: "600",
                        minHeight: "55px"
                    }}
                >
                    {product.productName}
                </h5>

                <p
                    className="card-text text-muted"
                    style={{
                        fontSize: "14px",
                        minHeight: "60px"
                    }}
                >
                    {product.description}
                </p>

                <h3 className="text-success fw-bold">
                    ₹ {product.price}
                </h3>

                <p className="mb-3">
                    <strong>Stock:</strong> {product.stock}
                </p>

                <Link
                    to={`/product/${product.productId}`}
                    className="btn btn-primary mt-auto"
                >
                    View Details
                </Link>

            </div>

        </div>

    );
}