import { useEffect, useState } from "react";
import { useNavigate, Navigate } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import {
    getCartItems,
    removeFromCart,
    clearCart
} from "../services/cartService";

export default function Cart() {

    const navigate = useNavigate();

    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");
    const userId = localStorage.getItem("userId");

    const [cartItems, setCartItems] = useState([]);
    const [total, setTotal] = useState(0);

    useEffect(() => {

        if (token && role === "USER") {
            loadCart();
        }

    }, []);

    const loadCart = async () => {

        try {

            const data = await getCartItems(userId);

            setCartItems(data);

            let sum = 0;

            data.forEach((item) => {
                sum += item.product.price * item.quantity;
            });

            setTotal(sum);

        } catch (error) {

            console.error(error);
            alert("Unable to load cart.");

        }

    };

    const removeItem = async (id) => {

        try {

            await removeFromCart(id);

            loadCart();

        } catch (error) {

            console.error(error);
            alert("Unable to remove item.");

        }

    };

    const clearMyCart = async () => {

        try {

            await clearCart(userId);

            loadCart();

        } catch (error) {

            console.error(error);
            alert("Unable to clear cart.");

        }

    };

    if (!token) {
        return <Navigate to="/login" replace />;
    }

    if (role === "ADMIN") {
        return <Navigate to="/admin" replace />;
    }

    return (

        <MainLayout>

            <div className="container mt-5">

                <h2 className="mb-4 fw-bold">
                    My Cart
                </h2>

                {cartItems.length === 0 ? (

                    <h4>Cart is Empty</h4>

                ) : (

                    <>

                        <table className="table table-bordered table-hover align-middle">

                            <thead className="table-dark">

                                <tr>

                                    <th>Image</th>
                                    <th>Product</th>
                                    <th>Price</th>
                                    <th>Quantity</th>
                                    <th>Total</th>
                                    <th>Action</th>

                                </tr>

                            </thead>

                            <tbody>

                                {cartItems.map((item) => (

                                    <tr key={item.cartItemId}>

                                        <td style={{ width: "120px" }}>

                                            <img
                                                src={item.product.imageUrl}
                                                alt={item.product.productName}
                                                style={{
                                                    width: "90px",
                                                    height: "90px",
                                                    objectFit: "contain",
                                                    borderRadius: "10px",
                                                    border: "1px solid #ddd",
                                                    padding: "5px",
                                                    background: "#fff"
                                                }}
                                            />

                                        </td>

                                        <td className="fw-semibold">

                                            {item.product.productName}

                                        </td>

                                        <td>

                                            ₹ {item.product.price}

                                        </td>

                                        <td>

                                            {item.quantity}

                                        </td>

                                        <td className="fw-bold text-success">

                                            ₹ {item.product.price * item.quantity}

                                        </td>

                                        <td>

                                            <button
                                                className="btn btn-danger btn-sm"
                                                onClick={() => removeItem(item.cartItemId)}
                                            >
                                                Remove
                                            </button>

                                        </td>

                                    </tr>

                                ))}

                            </tbody>

                        </table>

                        <h3 className="mt-4">

                            Grand Total : <span className="text-success">₹ {total}</span>

                        </h3>

                        <button
                            className="btn btn-success mt-3"
                            onClick={() => navigate("/checkout")}
                        >
                            Proceed To Checkout
                        </button>

                        <button
                            className="btn btn-warning mt-3 ms-3"
                            onClick={clearMyCart}
                        >
                            Clear Cart
                        </button>

                    </>

                )}

            </div>

        </MainLayout>

    );

}