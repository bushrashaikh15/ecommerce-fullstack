import MainLayout from "../layouts/MainLayout";
import { Link, useNavigate } from "react-router-dom";


export default function Home() {


    const navigate = useNavigate();



    const categories = [


        {
            name:"Mobiles",
            icon:"📱",
            id:1
        },


        {
            name:"Laptops",
            icon:"💻",
            id:2
        },


        {
            name:"Electronics",
            icon:"📺",
            id:3
        },


        {
            name:"Accessories",
            icon:"🎧",
            id:4
        },


        {
            name:"Fashion",
            icon:"👕",
            id:5
        },


        {
            name:"Footwear",
            icon:"👟",
            id:6
        },


        {
            name:"Home & Kitchen",
            icon:"🏠",
            id:7
        },


        {
            name:"Books",
            icon:"📚",
            id:8
        },


        {
            name:"Gaming",
            icon:"🎮",
            id:9
        },


        {
            name:"Beauty",
            icon:"💄",
            id:10
        },


        {
            name:"Fitness",
            icon:"🏋️",
            id:11
        },


        {
            name:"Grocery",
            icon:"🛒",
            id:12
        }


    ];






    return (


        <MainLayout>



        <div className="container mt-5">



           <div className="hero text-center">



                <h1 className="display-4 fw-bold">

                    Welcome to ShopSphere

                </h1>




                <p className="lead mt-3">

                    Everything You Need, One Click Away.

                </p>





                <Link

                to="/products"

                className="btn btn-primary px-5 py-3 mt-3"

                >

                    🛍️ Shop Now


                </Link>




            </div>







            <h2 className="mt-5 mb-4 text-center">

                Shop By Category

            </h2>







            <div className="row">



            {

                categories.map((cat,index)=>(



                <div


                className="col-md-3 mb-4"


                key={index}



                onClick={()=>

                    navigate(`/products?category=${cat.id}`)

                }



                style={{

                    cursor:"pointer"

                }}



                >





                    <div className="category-card h-100">



                        <div className="card-body text-center">



                            <h1>

                                {cat.icon}

                            </h1>




                            <h4>

                                {cat.name}

                            </h4>




                        </div>



                    </div>




                </div>



                ))



            }



            </div>







        </div>





        </MainLayout>



    );


}