
import ProductList from "../components/ProductList";

export default function Home({ products }) {
  return (
    <div className="w-full">
      <h1 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-10">
        Products Store
      </h1>

      {products.length === 0 ? (
        <p className="text-center text-gray-500 text-lg py-10">
          No products found.
        </p>
      ) : (
        <ProductList products={products} />
      )}
    </div>
  );
}