import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";

import { getUserOrders } from "../services/orderService";

export default function Orders() {

    const navigate = useNavigate();

    const [orders, setOrders] = useState([]);

    const userId = localStorage.getItem("userId");

    useEffect(() => {

        loadOrders();

    }, []);

    const loadOrders = async () => {

        try {

            const data = await getUserOrders(userId);

            setOrders(data);

        }
        catch (error) {

            console.log(error);

        }

    };

    return (

        <MainLayout>

            <div className="container mt-5">

                <h2 className="mb-4">

                    My Orders

                </h2>

                {

                    orders.map(order => (

                        <div

                            key={order.orderId}

                            className="order-card mb-4"

                            style={{ cursor: "pointer" }}

                            onClick={() =>

                                navigate(`/orders/${order.orderId}`)

                            }

                        >

                            <div className="card-body">

                                <h4>

                                    Order ID : {order.orderId}

                                </h4>

                                <p>

                                    Amount : ₹{order.totalAmount}

                                </p>

                                <p>

                                    Status : {order.orderStatus}

                                </p>

                            </div>

                        </div>

                    ))

                }

            </div>

        </MainLayout>

    );

}