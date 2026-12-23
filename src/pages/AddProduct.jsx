
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AddProduct({ onAddProduct }) {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    price: "",
    description: "",
    category: "",
  });

  const [error, setError] = useState("");

  function handleChange(e) {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (
      !formData.title.trim() ||
      !formData.price ||
      !formData.description.trim() ||
      !formData.category.trim()
    ) {
      setError("Please fill in all fields.");
      return;
    }

    if (Number(formData.price) <= 0) {
      setError("Price must be greater than zero.");
      return;
    }

    const newProduct = {
      id: Date.now(),
      title: formData.title.trim(),
      price: Number(formData.price),
      description: formData.description.trim(),
      category: formData.category.trim(),
      brand: "New Brand",
      rating: 0,
      stock: 1,
      thumbnail: "https://placehold.co/300x200?text=New+Product",
    };

    onAddProduct(newProduct);
    navigate("/");
  }

  return (
    <div className="form-container">
      <h1>Add New Product</h1>

      <form onSubmit={handleSubmit}>
        <label>Product Name</label>
        <input
          type="text"
          name="title"
          value={formData.title}
          onChange={handleChange}
          required
        />

        <label>Price</label>
        <input
          type="number"
          name="price"
          min="0.01"
          step="0.01"
          value={formData.price}
          onChange={handleChange}
          required
        />

        <label>Description</label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          required
        />

        <label>Category</label>
        <input
          type="text"
          name="category"
          value={formData.category}
          onChange={handleChange}
          required
        />

        {error && <p className="error">{error}</p>}

        <button type="submit">Add Product</button>
      </form>
    </div>
  );
}