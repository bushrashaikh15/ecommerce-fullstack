import { useEffect, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";

import { getCartItems } from "../services/cartService";
import { placeOrder } from "../services/orderService";


export default function Checkout() {


    const navigate = useNavigate();


    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");
    const userId = localStorage.getItem("userId");


    const [cartItems, setCartItems] = useState([]);
    const [total, setTotal] = useState(0);



    useEffect(() => {


        if(token && role === "USER") {

            loadCart();

        }


    }, []);



    const loadCart = async () => {


        try {


            const data = await getCartItems(userId);


            setCartItems(data);


            let sum = 0;


            data.forEach((item)=>{


                sum += item.product.price * item.quantity;


            });


            setTotal(sum);



        }
        catch(error){


            console.log(error);

            alert("Unable to load cart");


        }


    };





    const handleCheckout = async () => {

    try {

        const order = await placeOrder(userId);

        // Don't show success here.
        // Just go to the payment page.

        navigate(`/payment/${order.orderId}`);

    }
    catch (error) {

        console.log(error);

        alert("Checkout Failed");

    }

};


    // User not logged in

    if(!token){

        return <Navigate to="/login" replace />;

    }



    // Admin blocked

    if(role === "ADMIN"){

        return <Navigate to="/admin" replace />;

    }





    return (


        <MainLayout>


            <div className="container mt-5">


                <h2 className="mb-4">

                    Checkout

                </h2>



                {
                    cartItems.length === 0 ?


                    (

                        <h4>

                            Your cart is empty

                        </h4>


                    )


                    :


                    (


                    <>


                    <table className="table table-bordered">


                        <thead className="table-dark">


                            <tr>


                                <th>
                                    Product
                                </th>


                                <th>
                                    Price
                                </th>


                                <th>
                                    Quantity
                                </th>


                                <th>
                                    Total
                                </th>


                            </tr>


                        </thead>




                        <tbody>



                        {
                            cartItems.map((item)=>(


                                <tr key={item.cartItemId}>


                                    <td>

                                        {item.product.productName}

                                    </td>


                                    <td>

                                        ₹ {item.product.price}

                                    </td>


                                    <td>

                                        {item.quantity}

                                    </td>


                                    <td>

                                        ₹ {item.product.price * item.quantity}

                                    </td>


                                </tr>


                            ))

                        }


                        </tbody>


                    </table>





                    <h3>

                        Grand Total : ₹ {total}

                    </h3>




                    <button

                        className="btn btn-success btn-lg mt-3"

                        onClick={handleCheckout}

                    >

                        Place Order

                    </button>



                    </>


                    )


                }



            </div>


        </MainLayout>


    );


}