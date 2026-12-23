
import { useParams, Link } from "react-router-dom";
import ProductDetails from "../components/ProductDetails";

export default function ProductDetailsPage({ products }) {
  const { id } = useParams();

  const product = products.find(
    (item) => item.id === Number(id)
  );

  if (!product) {
    return (
      <div className="message">
        <h2>Product not found</h2>
        <Link to="/">Back to Products</Link>
      </div>
    );
  }

  return (
    <div>
      <Link to="/" className="back-link">
        ← Back to Products
      </Link>

      <ProductDetails product={product} />
    </div>
  );
}
