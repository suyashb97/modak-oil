import { useState } from "react";
import products from "../data/products";
import ProductCard from "../components/ProductCard";
import PageBanner from "../components/PageBanner";

function Products() {

  const [category, setCategory] = useState("All");

  const filtered =
    category === "All"
      ? products
      : products.filter(p => p.category === category);

  return (
    <>
      <PageBanner 
        title="Our Products" 
        subtitle="Pure Oil & Nutritious Oil Cake"
      />

      <section className="container mx-auto py-12 px-4">

        <div className="flex justify-center gap-4 mb-10">
          {["All", "Oil", "Oil Cake"].map(cat => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-5 py-2 rounded-full transition ${
                category === cat
                  ? "bg-yellow-600 text-white"
                  : "bg-gray-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {filtered.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

      </section>
    </>
  );
}

export default Products;