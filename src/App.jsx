
import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch products");
        }
        return response.json();
      })
      .then((data) => {
        setProducts(data.products);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <div className="message">Loading products...</div>;
  }

  if (error) {
    return <div className="message error">Error: {error}</div>;
  }

  return (
    <div className="app">
      <h1 className="main-title">Products Store</h1>

      {products.length === 0 ? (
        <p>No products found.</p>
      ) : (
        <div className="products-grid">
          {products.map((product) => (
            <div
              key={product.id}
              onClick={() => setSelectedProduct(product)}
              className="product-card"
            >
              <img
                src={product.thumbnail}
                alt={product.title}
                className="product-image"
              />

              <h2>{product.title}</h2>
              <p>${product.price}</p>
            </div>
          ))}
        </div>
      )}

      {selectedProduct && (
        <div className="details-panel">
          <div className="details-header">
            <h2>Product Details</h2>

            <button
              onClick={() => setSelectedProduct(null)}
              className="close-button"
            >
              Close
            </button>
          </div>

          <div className="details-content">
            <img
              src={selectedProduct.thumbnail}
              alt={selectedProduct.title}
            />

            <div>
              <h3>{selectedProduct.title}</h3>
              <p>{selectedProduct.description}</p>
              <p>Price: ${selectedProduct.price}</p>
              <p>Category: {selectedProduct.category}</p>
              <p>Brand: {selectedProduct.brand}</p>
              <p>Rating: {selectedProduct.rating}</p>
              <p>Stock: {selectedProduct.stock}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
