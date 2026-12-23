
import { Link } from "react-router-dom";

export default function ProductCard({ product }) {
  return (
    <Link
      to={`/items/${product.id}`}
      className="product-card"
    >
      <img
        src={product.thumbnail}
        alt={product.title}
        className="product-image"
      />

      <h2>{product.title}</h2>

      <p>${product.price}</p>
    </Link>
  );
} 