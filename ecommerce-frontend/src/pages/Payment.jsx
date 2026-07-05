import { useEffect, useRef, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";

import {
    createPayment,
    updatePaymentStatus,
} from "../services/paymentService";

export default function Payment() {

    const { orderId } = useParams();

    const navigate = useNavigate();

    const [payment, setPayment] = useState(null);

    const hasLoaded = useRef(false);

    const userName = localStorage.getItem("name");
    const userEmail = localStorage.getItem("email");

    useEffect(() => {

        if (hasLoaded.current) return;

        hasLoaded.current = true;

        loadPayment();

    }, []);

    const loadPayment = async () => {

        try {

            const razorOrder = await createPayment(orderId);

            console.log("Razor Order:", razorOrder);

            setPayment({
                amount: razorOrder.amount / 100,
                razorpayOrderId: razorOrder.id,
                paymentId: razorOrder.paymentId,
            });

        } catch (error) {

            console.error(error);

            alert("Unable to create payment.");

        }

    };

    const payNow = () => {

        if (!payment) return;

        const options = {

            key: "rzp_test_T34Qaik3uhJId6",

            amount: payment.amount * 100,

            currency: "INR",

            name: "ShopSphere",

            description: "Secure Shopping Payment",

            order_id: payment.razorpayOrderId,

            handler: async function () {

                try {

                    await updatePaymentStatus(
                        payment.paymentId,
                        "SUCCESS"
                    );

                    alert("Payment Successful");

                    navigate("/orders");

                } catch (error) {

                    console.log(error);

                    alert("Payment status update failed.");

                }

            },

            prefill: {

                name: userName || "Customer",

                email: userEmail || "customer@gmail.com",

            },

            theme: {

                color: "#ec4899",

            },

            modal: {

                ondismiss: async function () {

                    try {

                        await updatePaymentStatus(
                            payment.paymentId,
                            "FAILED"
                        );

                    } catch (e) {

                        console.log(e);

                    }

                    alert("Payment Cancelled");

                }

            }

        };

        const razorpay = new window.Razorpay(options);

        razorpay.open();

    };

    if (!payment) {

        return (

            <MainLayout>

                <h3 className="text-center mt-5">

                    Loading Payment...

                </h3>

            </MainLayout>

        );

    }

    return (

        <MainLayout>

            <div className="container mt-5">

                <div
                    className="card shadow-lg mx-auto"
                    style={{ maxWidth: "500px" }}
                >

                    <div className="card-body text-center">

                        <h2 className="mb-4">

                            ShopSphere Payment

                        </h2>

                        <h4 className="mb-3">

                            Amount to Pay

                        </h4>

                        <h1 className="text-success">

                            ₹ {payment.amount}

                        </h1>

                        <button
                            className="btn btn-success btn-lg mt-4"
                            onClick={payNow}
                        >

                            Pay Now

                        </button>

                    </div>

                </div>

            </div>

        </MainLayout>

    );

}