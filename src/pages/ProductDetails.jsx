
import { useParams, Link } from "react-router-dom";
import ProductDetails from "../components/ProductDetails";

export default function ProductDetailsPage({ products }) {
  const { id } = useParams();

  const product = products.find(
    (item) => item.id === Number(id)
  );

  if (!product) {
    return (
      <div className="text-center py-16">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">
          Product not found
        </h2>

        <Link
          to="/"
          className="text-blue-600 font-semibold hover:underline"
        >
          Back to Products
        </Link>
      </div>
    );
  }

  return (
    <div className="w-full">
      <Link
        to="/"
        className="inline-block mb-6 text-blue-600 font-semibold hover:text-blue-800 hover:underline"
      >
        ← Back to Products
      </Link>

      <ProductDetails product={product} />
    </div>
  );
}