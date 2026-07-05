import { useEffect, useState } from "react";
import MainLayout from "../layouts/MainLayout";
import { getUserByEmail } from "../services/userService";

export default function Profile() {

    const [user, setUser] = useState(null);

    useEffect(() => {

        loadUser();

    }, []);

    const loadUser = async () => {

        try {

            const data = await getUserByEmail(

                localStorage.getItem("email")

            );

            setUser(data);

        }

        catch (error) {

            console.log(error);

        }

    };

    if (!user)

        return <h3 className="text-center mt-5">Loading...</h3>;

    return (

        <MainLayout>

            <div className="container mt-5">

                <div className="card shadow">

                    <div className="card-body">

                        <h2 className="mb-4">

                            My Profile

                        </h2>

                        <p>

                            <strong>Name :</strong>

                            {user.fullName}

                        </p>

                        <p>

                            <strong>Email :</strong>

                            {user.email}

                        </p>

                        <p>

                            <strong>Phone :</strong>

                            {user.phone}

                        </p>

                        <p>

                            <strong>Address :</strong>

                            {user.address}

                        </p>

                        <p>

                            <strong>Role :</strong>

                            {user.role}

                        </p>

                    </div>

                </div>

            </div>

        </MainLayout>

    );

}