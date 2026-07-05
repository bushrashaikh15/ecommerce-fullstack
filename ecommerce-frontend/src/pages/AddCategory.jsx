import { useState } from "react";
import { useNavigate } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import { addCategory } from "../services/adminService";

export default function AddCategory() {

    const navigate = useNavigate();

    const [category, setCategory] = useState({

        categoryName: ""

    });

    const handleChange = (e) => {

        setCategory({

            categoryName: e.target.value

        });

    };

    const saveCategory = async (e) => {

        e.preventDefault();

        await addCategory(category);

        alert("Category Added Successfully");

        navigate("/admin/categories");

    };

    return (

        <MainLayout>

            <div className="container mt-5">

                <h2>Add Category</h2>

                <form onSubmit={saveCategory}>

                    <input

                        className="form-control mb-3"

                        placeholder="Category Name"

                        value={category.categoryName}

                        onChange={handleChange}

                    />

                    <button className="btn btn-success">

                        Save Category

                    </button>

                </form>

            </div>

        </MainLayout>

    );

}