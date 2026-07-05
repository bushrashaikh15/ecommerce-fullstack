import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import {
    getCategoryById,
    updateCategory
} from "../services/adminService";

export default function EditCategory() {

    const { id } = useParams();

    const navigate = useNavigate();

    const [category, setCategory] = useState({

        categoryName: ""

    });

    useEffect(() => {

        loadCategory();

    }, []);

    const loadCategory = async () => {

        const data = await getCategoryById(id);

        setCategory(data);

    };

    const update = async (e) => {

        e.preventDefault();

        await updateCategory(id, category);

        alert("Category Updated");

        navigate("/admin/categories");

    };

    return (

        <MainLayout>

            <div className="container mt-5">

                <h2>Edit Category</h2>

                <form onSubmit={update}>

                    <input

                        className="form-control mb-3"

                        value={category.categoryName}

                        onChange={(e) =>
                            setCategory({

                                categoryName: e.target.value

                            })
                        }

                    />

                    <button className="btn btn-primary">

                        Update Category

                    </button>

                </form>

            </div>

        </MainLayout>

    );

}