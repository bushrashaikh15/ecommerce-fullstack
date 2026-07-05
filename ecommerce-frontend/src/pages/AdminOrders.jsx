import { useEffect, useState } from "react";
import MainLayout from "../layouts/MainLayout";
import { getAllOrders } from "../services/adminService";

export default function AdminOrders() {

    const [orders, setOrders] = useState([]);

    useEffect(() => {

        loadOrders();

    }, []);

    const loadOrders = async () => {

        try {

            const data = await getAllOrders();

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

                    Manage Orders

                </h2>

                <table className="table table-bordered table-hover">

                    <thead>

                        <tr>

                            <th>Order ID</th>

                            <th>User</th>

                            <th>Date</th>

                            <th>Total</th>

                            <th>Status</th>

                        </tr>

                    </thead>

                    <tbody>

                        {

                            orders.map(order => (

                                <tr key={order.orderId}>

                                    <td>{order.orderId}</td>

                                    <td>{order.user?.fullName}</td>

                                    <td>{order.orderDate}</td>

                                    <td>₹ {order.totalAmount}</td>

                                    <td>{order.orderStatus}</td>

                                </tr>

                            ))

                        }

                    </tbody>

                </table>

            </div>

        </MainLayout>

    );

}