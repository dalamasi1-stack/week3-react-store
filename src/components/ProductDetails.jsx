
function ProductDetails({ product, onClose }) {
  if (!product) return null;

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 md:p-10 mt-6">
      <div className="flex justify-between items-center gap-4 border-b pb-5">
        <h2 className="text-2xl font-bold text-gray-800">
          Product Details
        </h2>

        {onClose && (
          <button
            onClick={onClose}
            className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-lg transition"
          >
            Close
          </button>
        )}
      </div>

      <div className="flex flex-col md:flex-row items-center md:items-start gap-8 mt-6">
        <img
          src={product.thumbnail}
          alt={product.title}
          className="w-full md:w-80 h-72 object-contain rounded-xl"
        />

        <div className="flex-1 space-y-4">
          <h3 className="text-2xl font-bold text-gray-800">
            {product.title}
          </h3>

          <p className="text-gray-600 leading-7">
            {product.description}
          </p>

          <p className="text-green-600 text-xl font-bold">
            Price: ${product.price}
          </p>

          <p className="text-gray-700">
            Category: {product.category}
          </p>

          <p className="text-gray-700">
            Brand: {product.brand}
          </p>

          <p className="text-gray-700">
            Rating: {product.rating}
          </p>

          <p className="text-gray-700">
            Stock: {product.stock}
          </p>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;