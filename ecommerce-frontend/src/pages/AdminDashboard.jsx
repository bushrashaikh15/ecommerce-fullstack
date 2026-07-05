import { Link } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";

export default function AdminDashboard() {
  return (
    <MainLayout>
      <div className="container py-5">

        <div className="dashboard-header">
          <h1>Admin Dashboard</h1>
          <p>
            Manage products, categories, orders and payments from one place.
          </p>
        </div>

        <div className="row g-4 mt-4">

          <div className="col-lg-3 col-md-6">
            <div className="admin-card">
              <div className="admin-icon blue">
                <i className="bi bi-box-seam"></i>
              </div>

              <h4>Products</h4>

              <p>
                Add, edit and delete products from your store.
              </p>

              <Link
                to="/admin/products"
                className="admin-btn"
              >
                Manage Products
              </Link>
            </div>
          </div>

          <div className="col-lg-3 col-md-6">
            <div className="admin-card">
              <div className="admin-icon green">
                <i className="bi bi-grid"></i>
              </div>

              <h4>Categories</h4>

              <p>
                Organize your products into categories.
              </p>

              <Link
                to="/admin/categories"
                className="admin-btn"
              >
                Manage Categories
              </Link>
            </div>
          </div>

          <div className="col-lg-3 col-md-6">
            <div className="admin-card">
              <div className="admin-icon orange">
                <i className="bi bi-cart-check"></i>
              </div>

              <h4>Orders</h4>

              <p>
                View customer orders and update their status.
              </p>

              <Link
                to="/admin/orders"
                className="admin-btn"
              >
                Manage Orders
              </Link>
            </div>
          </div>

          <div className="col-lg-3 col-md-6">
            <div className="admin-card">
              <div className="admin-icon purple">
                <i className="bi bi-credit-card"></i>
              </div>

              <h4>Payments</h4>

              <p>
                Check successful and pending payments.
              </p>

              <Link
                to="/admin/payments"
                className="admin-btn"
              >
                Manage Payments
              </Link>
            </div>
          </div>

        </div>

      </div>
    </MainLayout>
  );
}