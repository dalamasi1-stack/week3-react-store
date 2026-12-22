
function ProductDetails({ product, onClose }) {
  if (!product) return null;

  return (
    <div className="details-panel">
      <div className="details-header">
        <h2>Product Details</h2>

        <button
          onClick={onClose}
          className="close-button"
        >
          Close
        </button>
      </div>

      <div className="details-content">
        <img
          src={product.thumbnail}
          alt={product.title}
        />

        <div>
          <h3>{product.title}</h3>
          <p>{product.description}</p>
          <p>Price: ${product.price}</p>
          <p>Category: {product.category}</p>
          <p>Brand: {product.brand}</p>
          <p>Rating: {product.rating}</p>
          <p>Stock: {product.stock}</p>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
