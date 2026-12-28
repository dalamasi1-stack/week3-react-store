import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center text-center py-20">
      <h1 className="text-7xl font-extrabold text-blue-700 mb-4">
        404
      </h1>

      <h2 className="text-3xl font-bold text-gray-800 mb-4">
        Page Not Found
      </h2>

      <p className="text-gray-600 text-lg mb-8">
        Sorry, the page you are looking for does not exist.
      </p>

      <Link
        to="/"
        className="bg-blue-700 hover:bg-blue-800 text-white font-semibold px-6 py-3 rounded-lg transition"
      >
        Back to Home
      </Link>
    </div>
  );
}