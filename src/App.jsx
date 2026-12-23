
import { useState, useEffect } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import MainLayout from "./layouts/MainLayout.jsx";
import Home from "./pages/Home.jsx";
import ProductDetailsPage from "./pages/ProductDetails.jsx";
import AddProduct from "./pages/AddProduct.jsx";
import NotFound from "./pages/NotFound.jsx";

import "./App.css";

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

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

  function handleAddProduct(newProduct) {
    setProducts((prevProducts) => [
      newProduct,
      ...prevProducts,
    ]);
  }

  if (loading) {
    return <div className="message">Loading products...</div>;
  }

  if (error) {
    return (
      <div className="message error">
        Error: {error}
      </div>
    );
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route
            path="/"
            element={<Home products={products} />}
          />

          <Route
            path="/items/:id"
            element={
              <ProductDetailsPage products={products} />
            }
          />

          <Route
            path="/add-product"
            element={
              <AddProduct onAddProduct={handleAddProduct} />
            }
          />

          <Route
            path="*"
            element={<NotFound />}
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App; 