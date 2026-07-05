import { useState } from "react";
import { useNavigate } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import { addProduct } from "../services/adminService";

export default function AddProduct() {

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

    const handleChange = (e) => {

        if (e.target.name === "categoryId") {

            setProduct({
                ...product,
                category: {
                    categoryId: e.target.value
                }
            });

        } else {

            setProduct({
                ...product,
                [e.target.name]: e.target.value
            });

        }
    };

    const saveProduct = async (e) => {

        e.preventDefault();

        try {

            await addProduct(product);

            alert("Product Added Successfully");

            navigate("/admin/products");

        } catch (error) {

            console.error(error);

            alert("Failed to add product.");

        }
    };

    return (

        <MainLayout>

            <div className="container mt-5">

                <div className="admin-form">

                    <h2>Add New Product</h2>

                    <form onSubmit={saveProduct}>

                        <input
                            className="form-control mb-3"
                            type="text"
                            name="productName"
                            placeholder="Product Name"
                            onChange={handleChange}
                            required
                        />

                        <input
                            className="form-control mb-3"
                            type="text"
                            name="description"
                            placeholder="Description"
                            onChange={handleChange}
                            required
                        />

                        <input
                            className="form-control mb-3"
                            type="number"
                            name="price"
                            placeholder="Price"
                            onChange={handleChange}
                            required
                        />

                        <input
                            className="form-control mb-3"
                            type="number"
                            name="stock"
                            placeholder="Stock"
                            onChange={handleChange}
                            required
                        />

                        <input
                            className="form-control mb-3"
                            type="text"
                            name="imageUrl"
                            placeholder="Image URL"
                            onChange={handleChange}
                            required
                        />

                        <input
                            className="form-control mb-4"
                            type="number"
                            name="categoryId"
                            placeholder="Category ID"
                            onChange={handleChange}
                            required
                        />

                        <button
                            type="submit"
                            className="add-product-btn"
                        >
                            + Save Product
                        </button>

                    </form>

                </div>

            </div>

        </MainLayout>

    );
}