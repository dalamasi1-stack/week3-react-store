
import ProductList from "../components/ProductList";

export default function Home({ products }) {
  return (
    <div className="app">
      <h1 className="main-title">Products Store</h1>

      {products.length === 0 ? (
        <p>No products found.</p>
      ) : (
        <ProductList products={products} />
      )}
    </div>
  );
}