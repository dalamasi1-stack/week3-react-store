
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

  const inputStyle =
    "w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-800 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100";

  const labelStyle =
    "block text-sm font-semibold text-gray-700 mb-2";

  return (
    <div className="max-w-2xl mx-auto my-10 rounded-2xl bg-white p-6 sm:p-10 shadow-lg">
      <h1 className="text-3xl font-bold text-center text-gray-800 mb-8">
        Add New Product
      </h1>

      <form onSubmit={handleSubmit} className="flex flex-col gap-5">

        <div>
          <label htmlFor="title" className={labelStyle}>
            Product Name
          </label>
          <input
            id="title"
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            className={inputStyle}
            required
          />
        </div>

        <div>
          <label htmlFor="price" className={labelStyle}>
            Price
          </label>
          <input
            id="price"
            type="number"
            name="price"
            min="0.01"
            step="0.01"
            value={formData.price}
            onChange={handleChange}
            className={inputStyle}
            required
          />
        </div>

        <div>
          <label htmlFor="description" className={labelStyle}>
            Description
          </label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            className={`${inputStyle} min-h-32 resize-y`}
            required
          />
        </div>

        <div>
          <label htmlFor="category" className={labelStyle}>
            Category
          </label>
          <input
            id="category"
            type="text"
            name="category"
            value={formData.category}
            onChange={handleChange}
            className={inputStyle}
            required
          />
        </div>

        {error && (
          <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
            {error}
          </p>
        )}

        <button
          type="submit"
          className="mt-2 rounded-lg bg-blue-600 px-5 py-3 font-bold text-white transition hover:bg-blue-700 cursor-pointer"
        >
          Add Product
        </button>
      </form>
    </div>
  );
}