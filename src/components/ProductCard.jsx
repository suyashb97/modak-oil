function ProductCard({ product }) {
  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition">
      <img
        src={product.image}
        alt={product.name}
        className="w-full h-56 object-cover"
      />

      <div className="p-4">
        <h3 className="text-xl font-semibold mb-2">{product.name}</h3>
        <p className="text-gray-600 text-sm mb-3">
          {product.description}
        </p>
        <span className="bg-yellow-600 text-white px-3 py-1 rounded text-sm">
          {product.size}
        </span>
      </div>
    </div>
  );
}

export default ProductCard;