
import { Link } from "react-router-dom";

export default function ProductCard({ product }) {
  return (
    <Link
      to={`/items/${product._id}`}
      className="block w-full min-w-0 bg-white p-5 rounded-xl shadow-md hover:shadow-xl hover:-translate-y-1 transition duration-300 text-gray-800 no-underline focus-visible:outline-2 focus-visible:outline-blue-600"
    >
      <img
        src={product.image}
        alt={product.title}
        onError={(e) => {
          e.currentTarget.src =
            "https://placehold.co/300x200?text=Product";
        }}
        className="block w-full h-48 object-contain"
      />

      <h2 className="text-lg font-semibold mt-4 mb-2">
        {product.title}
      </h2>

      <p className="text-lg font-bold text-green-600">
        ${product.price}
      </p>
    </Link>
  );
}