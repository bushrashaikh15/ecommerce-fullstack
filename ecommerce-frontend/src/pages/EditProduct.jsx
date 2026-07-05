import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import {
    getProductById,
    updateProduct
} from "../services/adminService";

export default function EditProduct() {

    const { id } = useParams();

    const navigate = useNavigate();

    const [product, setProduct] = useState({

        productName: "",

        description: "",

        price: "",

        stock: "",

        imageUrl: "",

        category: {

            categoryId: ""

        }

    });

    useEffect(() => {

        loadProduct();

    }, []);

    const loadProduct = async () => {

        const data = await getProductById(id);

        setProduct(data);

    };

    const handleChange = (e) => {

        if (e.target.name === "categoryId") {

            setProduct({

                ...product,

                category: {

                    categoryId: e.target.value

                }

            });

        }

        else {

            setProduct({

                ...product,

                [e.target.name]: e.target.value

            });

        }

    };

    const update = async (e) => {

        e.preventDefault();

        await updateProduct(id, product);

        alert("Product Updated");

        navigate("/admin/products");

    };

    return (

        <MainLayout>

            <div className="container mt-5">

                <h2>Edit Product</h2>

                <form onSubmit={update}>

                    <input
                        className="form-control mb-3"
                        name="productName"
                        value={product.productName}
                        onChange={handleChange}
                    />

                    <input
                        className="form-control mb-3"
                        name="description"
                        value={product.description}
                        onChange={handleChange}
                    />

                    <input
                        className="form-control mb-3"
                        name="price"
                        value={product.price}
                        onChange={handleChange}
                    />

                    <input
                        className="form-control mb-3"
                        name="stock"
                        value={product.stock}
                        onChange={handleChange}
                    />

                    <input
                        className="form-control mb-3"
                        name="imageUrl"
                        value={product.imageUrl}
                        onChange={handleChange}
                    />

                    <input
                        className="form-control mb-3"
                        name="categoryId"
                        value={product.category.categoryId}
                        onChange={handleChange}
                    />

                    <button className="btn btn-primary">

                        Update Product

                    </button>

                </form>

            </div>

        </MainLayout>

    );

}