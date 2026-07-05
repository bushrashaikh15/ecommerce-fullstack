import { useEffect, useState } from "react";
import MainLayout from "../layouts/MainLayout";
import { getAllPayments } from "../services/adminService";

export default function AdminPayments() {

    const [payments, setPayments] = useState([]);

    useEffect(() => {

        loadPayments();

    }, []);

    const loadPayments = async () => {

        try {

            const data = await getAllPayments();

            setPayments(data);

        }

        catch (error) {

            console.log(error);

        }

    };

    return (

        <MainLayout>

            <div className="container mt-5">

                <h2 className="mb-4">

                    Manage Payments

                </h2>

                <table className="table table-bordered table-hover">

                    <thead>

                        <tr>

                            <th>Payment ID</th>

                            <th>Order ID</th>

                            <th>Amount</th>

                            <th>Status</th>

                        </tr>

                    </thead>

                    <tbody>

                        {

                            payments.map(payment => (

                                <tr key={payment.paymentId}>

                                    <td>{payment.paymentId}</td>

                                    <td>{payment.orders?.orderId}</td>

                                    <td>₹ {payment.amount}</td>

                                    <td>{payment.paymentStatus}</td>

                                </tr>

                            ))

                        }

                    </tbody>

                </table>

            </div>

        </MainLayout>

    );

}