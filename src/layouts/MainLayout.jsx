
import { Link, Outlet } from "react-router-dom";

export default function MainLayout() {
  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-blue-700 text-white px-6 py-4 flex items-center justify-between shadow-md">
        <Link to="/" className="text-2xl font-bold hover:text-blue-200">
          Mini Store
        </Link>

        <div className="flex gap-6">
          <Link to="/" className="hover:text-blue-200 transition">
            Home
          </Link>

          <Link to="/add-product" className="hover:text-blue-200 transition">
            Add Product
          </Link>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <Outlet />
      </main>
    </div>
  );
}