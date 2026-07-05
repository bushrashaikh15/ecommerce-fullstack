import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";

import {

    getOrderById,

    getOrderItems

} from "../services/orderService";

export default function OrderDetails() {

    const { id } = useParams();

    const [order, setOrder] = useState(null);

    const [items, setItems] = useState([]);

    useEffect(() => {

        loadData();

    }, []);

    const loadData = async () => {

        try {

            const orderData = await getOrderById(id);

            setOrder(orderData);

            const itemData = await getOrderItems(id);

            setItems(itemData);

        }

        catch (error) {

            console.log(error);

        }

    };

    if (!order) {

        return <h3 className="text-center mt-5">Loading...</h3>;

    }

    return (

        <MainLayout>

            <div className="container mt-5">

                <div className="card shadow p-3 mb-4">

                    <h3>

                        Order #{order.orderId}

                    </h3>

                    <p>

                        <b>Status :</b> {order.orderStatus}

                    </p>

                    <p>

                        <b>Total :</b> ₹{order.totalAmount}

                    </p>

                    <p>

                        <b>Date :</b> {order.orderDate}

                    </p>

                </div>

                <h3 className="mb-3">

                    Ordered Products

                </h3>

                {

                    items.map(item => (

                        <div

                            className="card shadow mb-3"

                            key={item.orderItemId}

                        >

                            <div className="row g-0">

                                <div className="col-md-3">

                                    <img

                                        src={item.product.imageUrl}

                                        className="img-fluid"

                                        alt={item.product.productName}

                                        style={{

                                            height: "200px",

                                            objectFit: "contain"

                                        }}

                                    />

                                </div>

                                <div className="col-md-9">

                                    <div className="card-body">

                                        <h4>

                                            {item.product.productName}

                                        </h4>

                                        <p>

                                            {item.product.description}

                                        </p>

                                        <h5>

                                            ₹{item.price}

                                        </h5>

                                        <p>

                                            Quantity : {item.quantity}

                                        </p>

                                    </div>

                                </div>

                            </div>

                        </div>

                    ))

                }

            </div>

        </MainLayout>

    );

}