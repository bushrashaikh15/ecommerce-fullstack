import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import {
    getAllProducts,
    deleteProduct
} from "../services/adminService";

export default function AdminProducts() {

    const [products, setProducts] = useState([]);

    useEffect(() => {
        loadProducts();
    }, []);

    const loadProducts = async () => {
        try {
            const data = await getAllProducts();
            setProducts(data);
        } catch (error) {
            console.log(error);
        }
    };

    const removeProduct = async (id) => {

        if (!window.confirm("Delete Product?")) return;

        await deleteProduct(id);

        loadProducts();
    };

    return (

        <MainLayout>

            <div className="container mt-5">

                <div className="page-header">

                    <h2>Manage Products</h2>

                    <Link
                        to="/admin/products/add"
                        className="add-btn"
                    >
                        + Add Product
                    </Link>

                </div>

                <table className="table admin-table">

                    <thead>

                        <tr>

                            <th>ID</th>

                            <th>Name</th>

                            <th>Price</th>

                            <th>Stock</th>

                            <th>Actions</th>

                        </tr>

                    </thead>

                    <tbody>

                        {products.map((product) => (

                            <tr key={product.productId}>

                                <td>{product.productId}</td>

                                <td>{product.productName}</td>

                                <td>₹ {product.price}</td>

                                <td>{product.stock}</td>

                                <td className="action-buttons">

                                    <Link
                                        to={`/admin/products/edit/${product.productId}`}
                                        className="edit-btn"
                                    >
                                        ✏ Edit
                                    </Link>

                                    <button
                                        className="delete-btn"
                                        onClick={() => removeProduct(product.productId)}
                                    >
                                        🗑 Delete
                                    </button>

                                </td>

                            </tr>

                        ))}

                    </tbody>

                </table>

            </div>

        </MainLayout>

    );
}