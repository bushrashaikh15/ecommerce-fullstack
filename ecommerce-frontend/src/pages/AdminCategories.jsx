import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import {
    getAllCategories,
    deleteCategory
} from "../services/adminService";

export default function AdminCategories() {

    const [categories, setCategories] = useState([]);

    useEffect(() => {

        loadCategories();

    }, []);

    const loadCategories = async () => {

        try {

            const data = await getAllCategories();

            setCategories(data);

        } catch (error) {

            console.log(error);

        }

    };

    const remove = async (id) => {

        if (!window.confirm("Delete Category?")) return;

        await deleteCategory(id);

        loadCategories();

    };

    return (

        <MainLayout>

            <div className="container mt-4">

                <div className="d-flex justify-content-between align-items-center mb-4">

                    <h2>Categories</h2>

                    <Link
                        to="/admin/categories/add"
                        className="add-product-btn"
                    >
                        + Add Category
                    </Link>

                </div>

                <div className="admin-table">

                    <table className="table table-hover mb-0">

                        <thead>

                            <tr>

                                <th>ID</th>

                                <th>Name</th>

                                <th>Actions</th>

                            </tr>

                        </thead>

                        <tbody>

                            {

                                categories.map((category) => (

                                    <tr key={category.categoryId}>

                                        <td>{category.categoryId}</td>

                                        <td>{category.categoryName}</td>

                                        <td className="action-buttons">

                                            <Link
                                                to={`/admin/categories/edit/${category.categoryId}`}
                                                className="edit-btn"
                                            >
                                                ✏ Edit
                                            </Link>

                                            <button
                                                className="delete-btn"
                                                onClick={() => remove(category.categoryId)}
                                            >
                                                🗑 Delete
                                            </button>

                                        </td>

                                    </tr>

                                ))

                            }

                        </tbody>

                    </table>

                </div>

            </div>

        </MainLayout>

    );

}