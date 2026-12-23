
import { Link, Outlet } from "react-router-dom";

export default function MainLayout() {
  return (
    <div>
      <nav className="navbar">
        <Link to="/" className="logo">
          Mini Store
        </Link>

        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/add-product">Add Product</Link>
        </div>
      </nav>

      <main>
        <Outlet />
      </main>
    </div>
  );
}